import type { ReadingPassage } from "@/lib/types";

// N3 reading passages set H (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN3H: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n3-71 — Sleep and daily rhythm
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-71",
    title: "睡眠[すいみん]の質[しつ]と生活[せいかつ]リズム",
    titleReading: "すいみんのしつとせいかつりずむ",
    level: "N3",
    summary: "Why cutting sleep backfires, experts' tips for a steady rhythm — fixed wake times, light, less phone and caffeine — and treating sleep as an investment.",
    estMinutes: 4,
    tags: ["sleep", "health"],
    body: [
      "現代[げんだい]社会[しゃかい]では、睡眠[すいみん]についての悩[なや]みを持[も]つ人[ひと]が増[ふ]えていると言[い]われている。仕事[しごと]や勉強[べんきょう]が忙[いそが]しいと、睡眠[すいみん]時間[じかん]を削[けず]ってしまいがちだ。しかし、睡眠[すいみん]は体[からだ]と脳[のう]を休[やす]ませるための重要[じゅうよう]な時間[じかん]であり、削[けず]りすぎると集中[しゅうちゅう]力[りょく]や判断[はんだん]力[りょく]が落[お]ちてしまう。睡眠[すいみん]を我慢[がまん]して勉強[べんきょう]しても、効率[こうりつ]はむしろ悪[わる]くなるという研究[けんきゅう]結果[けっか]もある。",
      "良[よ]い睡眠[すいみん]のためには、生活[せいかつ]リズムを整[ととの]えることが大切[たいせつ]だ。専門家[せんもんか]によると、毎日[まいにち]できるだけ同[おな]じ時間[じかん]に起[お]き、朝[あさ]に太陽[たいよう]の光[ひかり]を浴[あ]びると、体[からだ]のリズムが整[ととの]いやすいそうだ。夜[よる]は、寝[ね]る前[まえ]のスマホの使[つか]いすぎに注意[ちゅうい]しよう。画面[がめん]の光[ひかり]が脳[のう]を刺激[しげき]し、眠[ねむ]りを浅[あさ]くする原因[げんいん]になるという。カフェインを含[ふく]む飲[の]み物[もの]も、午後[ごご]の遅[おそ]い時間[じかん]は避[さ]けたほうがよい。",
      "また、睡眠[すいみん]の必要[ひつよう]量[りょう]は、人[ひと]によって違[ちが]う。「一日[いちにち]七[しち]時間[じかん]寝[ね]なければならない」というわけではなく、日中[にっちゅう]に強[つよ]い眠気[ねむけ]を感[かん]じなければ、自分[じぶん]に合[あ]った時間[じかん]は確保[かくほ]できていると考[かんが]えてよいだろう。大事[だいじ]なのは、睡眠[すいみん]を「時間[じかん]のむだ」と見[み]なすことなく、健康[けんこう]への投資[とうし]として前[まえ]向[む]きに捉[とら]える姿勢[しせい]だ。よく眠[ねむ]れる人[ひと]は、日中[にっちゅう]のパフォーマンスも高[たか]く、心[こころ]の安定[あんてい]も保[たも]ちやすいとされる。"
    ],
    translation: [
      "In modern society, it is said that the number of people with worries about sleep is increasing. When work or study is busy, people tend to cut back on sleep time. However, sleep is important time for resting the body and brain, and cutting it too much lowers concentration and judgment. There are even research results showing that studying while enduring lack of sleep makes efficiency worse instead.",
      "For good sleep, it is important to organize one's daily rhythm. According to experts, if you wake at about the same time every day and get sunlight in the morning, your body's rhythm tends to become orderly. At night, be careful not to overuse your smartphone before bed. The light of the screen stimulates the brain and is said to cause shallow sleep. Drinks containing caffeine should also be avoided in the late afternoon.",
      "Also, the necessary amount of sleep differs from person to person. It is not a matter of \"having to sleep seven hours a day\"; if you do not feel strong sleepiness during the day, you can consider that you have secured the time that suits you. What matters is an attitude of viewing sleep not as \"wasted time\" but positively, as an investment in health. People who sleep well are said to show high daytime performance and find it easier to keep mental stability."
    ],
    questions: [
      {
        q: "What happens when people cut sleep too much, according to the passage?",
        choices: ["They become more creative", "Their concentration and judgment decline", "They need less food", "Their memory improves"],
        answerIndex: 1,
        explanation: "Cutting sleep too much lowers concentration and judgment (削りすぎると集中力や判断力が落ちてしまう)."
      },
      {
        q: "What morning habit do experts recommend for a good rhythm?",
        choices: ["Exercising for an hour", "Drinking coffee immediately", "Skipping breakfast", "Waking at about the same time and getting sunlight"],
        answerIndex: 3,
        explanation: "Waking at the same time daily and bathing in morning sunlight helps regulate the body's rhythm (毎日できるだけ同じ時間に起き、朝に太陽の光を浴びると…整いやすい)."
      },
      {
        q: "Why should smartphone use before bed be limited?",
        choices: ["It wastes electricity", "Its light stimulates the brain and causes shallow sleep", "It heats up the room", "It damages eyes permanently"],
        answerIndex: 1,
        explanation: "Screen light stimulates the brain and makes sleep shallow (画面の光が脳を刺激し、眠りを浅くする原因になる)."
      },
      {
        q: "How can a person judge whether their sleep time is sufficient?",
        choices: ["By counting hours exactly", "If they feel no strong sleepiness during the day, their suitable amount is secured", "By comparing with friends", "If they wake before the alarm always"],
        answerIndex: 1,
        explanation: "If there is no strong daytime sleepiness, one can consider the needed sleep secured (日中に強い眠気を感じなければ…確保できていると考えてよい)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-72 — Gift-giving culture
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-72",
    title: "贈[おく]り物[もの]に込[こ]められた心[こころ]",
    titleReading: "おくりものにこめられたこころ",
    level: "N3",
    summary: "Japan's seasonal gift customs, the burden that obligatory return gifts can create, the rise of cash and gift cards, and the feeling over the form.",
    estMinutes: 5,
    tags: ["gift-giving", "culture"],
    body: [
      "日本[にほん]には、季節[きせつ]や行事[ぎょうじ]に合[あ]わせて贈[おく]り物[もの]をする文化[ぶんか]が昔[むかし]からある。夏[なつ]と冬[ふゆ]には、日[ご]頃[ろ]お世話[せわ]になっている人[ひと]に感謝[かんしゃ]を伝[つた]える贈[ぞう]り物[もの]をする習慣[しゅうかん]があり、また、引[ひ]っ越[こ]しの挨拶[あいさつ]や、お礼[れい]の気持[きも]ちを表[あらわ]すときにも物[もの]を贈[おく]る。贈[おく]り物[もの]自体[じたい]の価値[かち]よりも、そこに込[こ]められた気持[きも]ちが大切[たいせつ]だとされる。だからこそ、品物[しなもの]を選[えら]ぶときには、相手[あいて]の好[この]みや年齢[ねんれい]、ライフスタイルをよく考[かんが]えることになる。",
      "しかしながら、贈[おく]り物[もの]には難[むずか]しさも伴[ともな]う。重[かさ]ねるうちに、お返[かえ]しの関係[かんけい]が義務[ぎむ]のようになり、両[りょう]者[しゃ]の負担[ふたん]が増[ふ]えてしまうこともある。そのため、最近[さいきん]は現金[げんきん]やギフト券[けん]で気持[きも]ちを伝[つた]える人[ひと]も増[ふ]えた。実用[じつよう]的[てき]で相手[あいて]が望[のぞ]むものを確実[かくじつ]に渡[わた]せる一方[いっぽう]で、「気持[きも]ちがこもっていない」と感[かん]じる人[ひと]もいる。贈[おく]る側[がわ]と受[う]け取[と]る側[がわ]、それぞれの価値観[かちかん]の違[ちが]いが現[あらわ]れる場面[ばめん]だ。",
      "贈[おく]り物[もの]文化[ぶんか]をどう捉[とら]えるかは、時代[じだい]とともに変[か]わってきている。若[わか]い世代[せだい]の中[なか]には、「面倒[めんどう]なことはしたくない」と、こうした習慣[しゅうかん]を簡素化[かんそか]しようとする動[うご]きもある。一方[いっぽう]で、手[て]作[づく]りの品[しな]や手紙[てがみ]が特別[とくべつ]な喜[よろこ]びを与[あた]えるという意見[いけん]も根強[ねづよ]い。大切[たいせつ]なのは、形式[けいしき]にとらわれすぎず、相手[あいて]を思[おも]う気持[きも]ちを伝[つた]えることではないだろうか。どんな形[かたち]であれ、心[こころ]のこもった贈[おく]り物[もの]は、人[ひと]と人[ひと]とのつながりを深[ふか]くするのだ。"
    ],
    translation: [
      "In Japan, there has long been a culture of giving gifts in tune with seasons and events. In summer and winter there is a custom of sending gifts to convey gratitude to people one is usually indebted to, and gifts are also given as greetings when moving or to express thanks. It is held that, more than the value of the gift itself, the feeling put into it is important. Precisely for that reason, when choosing a present, one carefully considers the other person's tastes, age, and lifestyle.",
      "However, gift-giving also comes with difficulties. As exchanges are repeated, the relationship of return gifts can become like an obligation, increasing the burden on both sides. For that reason, recently people conveying their feelings with cash or gift certificates have increased too. While it is practical and certainly delivers what the recipient wants, some people feel \"there is no heart in it.\" It is a scene where the differing values of the giver and the receiver appear.",
      "How gift culture is viewed has been changing with the times. Among the younger generation, there are movements to simplify such customs, saying they do not want to do troublesome things. On the other hand, the opinion that handmade items and letters give special joy is also deep-rooted. What matters is probably conveying the feeling of caring for the other person without being too bound by form. Whatever the form, heartfelt gifts deepen the bonds between people."
    ],
    questions: [
      {
        q: "When do Japanese people traditionally give gifts, according to the passage?",
        choices: ["Only on birthdays", "Only at weddings", "In summer and winter to thank people, and also for moving greetings or thanks", "Only when someone gets promoted"],
        answerIndex: 2,
        explanation: "Seasonal gifts of thanks in summer and winter, plus moving greetings and expressions of gratitude are customary (夏と冬には…感謝を伝える贈り物をする習慣があり / 引っ越しの挨拶や…)."
      },
      {
        q: "What problem can develop as gift exchanges are repeated?",
        choices: ["Gifts become illegal", "Prices collapse", "The return-gift relationship becomes obligation-like and burdens both parties", "Shops run out of stock"],
        answerIndex: 2,
        explanation: "Repeated exchanges can turn return gifts into a duty, raising the burden on both sides (お返しの関係が義務のようになり、両者の負担が増えてしまうこともある)."
      },
      {
        q: "What is said about cash and gift certificates?",
        choices: ["They are banned in offices", "They are practical and reliable, but some feel they lack heart", "They are more expensive than goods", "They are only for children"],
        answerIndex: 1,
        explanation: "They surely deliver what the recipient wants, yet some feel no heart is in them (実用的で…確実に渡せる一方で、「気持ちがこもっていない」と感じる人もいる)."
      },
      {
        q: "What does the author conclude is most important in gift-giving?",
        choices: ["Choosing the most expensive item", "Conveying the feeling of caring, without being bound by form", "Following every old rule exactly", "Giving money always"],
        answerIndex: 1,
        explanation: "The feeling of thinking of the recipient matters more than the form (形式にとらわれすぎず、相手を思う気持ちを伝えることではないだろうか)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-73 — Public libraries
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-73",
    title: "図書館[としょかん]という公共[こうきょう]空間[くうかん]",
    titleReading: "としょかんというこうきょうくうかん",
    level: "N3",
    summary: "Libraries as free, multifunctional public spaces — events, study, community — the management challenges they face, and users' role in keeping them alive.",
    estMinutes: 4,
    tags: ["public libraries", "community"],
    body: [
      "図書館[としょかん]は、誰[だれ]でも無料[むりょう]で利用[りよう]できる貴重[きちょう]な公共[こうきょう]施設[しせつ]だ。本[ほん]を借[か]りるだけでなく、館内[かんない]で調[しら]べ物[もの]をしたり、静[しず]かな環境[かんきょう]で勉強[べんきょう]したりすることもできる。最近[さいきん]では、インターネットの普及[ふきゅう]により、本[ほん]の需要[じゅよう]が減[へ]っていると言[い]われることもある。だが、図書館[としょかん]の役割[やくわり]は、単[たん]に本[ほん]を貸[か]す場[ば]所[しょ]だけではない。",
      "実際[じっさい]、近年[きんねん]の図書館[としょかん]は、多様[たよう]な機能[きのう]を持[も]つ空間[くうかん]へと進化[しんか]している。子[こ]ども向[む]け[け]のお話[はなし]の会[かい]や、講演会[こうえんかい]、工作[こうさく]教室[きょうしつ]など、地域[ちいき]の人[ひと]たちが集[あつ]まるイベントが行[おこ]われることもある。さらに、会[かい]議[ぎ]や勉強[べんきょう]に使[つか]える貸[か]しスペースを設[もう]ける図書館[としょかん]も増[ふ]えた。読書[どくしょ]が好[す]きな人[ひと]だけでなく、あらゆる年代[ねんだい]の人[ひと]にとっての「居場所[いばしょ]」になりつつあるのだ。",
      "もっとも、図書館[としょかん]を運営[うんえい]する側[がわ]には課題[かだい]もある。古[ふる]い本[ほん]をどう入[い]れ替[か]えるか、職員[しょくいん]の人[ひと]手[て]が足[た]りない、といった問題[もんだい]が指摘[してき]されている。また、無料[むりょう]で開[ひら]かれているからこそ、マナーを守[まも]らない利用者[りようしゃ]がいると、他[た]の人[ひと]の迷惑[めいわく]になってしまう。公共[こうきょう]の施設[しせつ]は、利用者[りようしゃ]一人[ひとり]の意識[いしき]によって維持[いじ]されるものだ。図書館[としょかん]をこれからも活[い]かしていくためには、私[わたし]たち利用者[りようしゃ]の協力[きょうりょく]が欠[か]かせない。"
    ],
    translation: [
      "Libraries are precious public facilities that anyone can use for free. Not only borrowing books, but also doing research inside the building or studying in a quiet environment is possible. Recently, it is sometimes said that demand for books is decreasing due to the spread of the internet. But the role of libraries is not merely a place to lend books.",
      "In fact, libraries in recent years have evolved into spaces with diverse functions. Events where local people gather, such as storytelling sessions for children, lectures, and craft classes, are also held. Furthermore, libraries that provide rentable spaces usable for meetings or study have increased. They are becoming a \"place to belong\" not only for people who love reading but for people of all generations.",
      "That said, the operators of libraries also have challenges. Problems such as how to replace old books and a shortage of staff have been pointed out. Also, precisely because they are open for free, if there are users who do not observe manners, it becomes a nuisance to others. Public facilities are maintained by the awareness of each user. To keep making use of libraries from now on, the cooperation of us users is indispensable."
    ],
    questions: [
      {
        q: "What can people do at libraries besides borrowing books?",
        choices: ["Buy cheap books", "Research, study in quiet surroundings, and attend local events", "Rent apartments", "Watch paid movies"],
        answerIndex: 1,
        explanation: "Libraries offer research and quiet study, plus events like storytelling and lectures (調べ物をしたり…勉強したりする / お話の会や講演会、工作教室など)."
      },
      {
        q: "What recent evolution of libraries is described?",
        choices: ["They became bookstores", "They closed in rural areas", "They became multifunctional spaces, including rentable meeting or study rooms", "They started charging entrance fees"],
        answerIndex: 2,
        explanation: "Libraries have evolved into diverse spaces and some offer rentable rooms for meetings or study (多様な機能を持つ空間へと進化している / 貸しスペースを設ける図書館も増えた)."
      },
      {
        q: "What management challenges are pointed out?",
        choices: ["Too many visitors and noise", "Replacing old books and staff shortages", "High electricity bills", "Competition from universities"],
        answerIndex: 1,
        explanation: "How to replace old books and lack of staff are cited problems (古い本をどう入れ替えるか、職員の人手が足りない…問題が指摘されている)."
      },
      {
        q: "According to the passage, what do public facilities depend on?",
        choices: ["Government subsidies alone", "Volunteer staff only", "The awareness and cooperation of each user", "Digital technology"],
        answerIndex: 2,
        explanation: "Public facilities are maintained by each user's awareness, and users' cooperation is indispensable (公共の施設は、利用者一人の意識によって維持されるものだ)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-74 — New Year customs
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-74",
    title: "お正月[しょうがつ]の過[す]ごし方[かた]",
    titleReading: "おしょうがつのすごしかた",
    level: "N3",
    summary: "Japan's New Year traditions — family gatherings, first shrine visits — how styles are changing with nuclear families and takeout, and the spirit behind the form.",
    estMinutes: 4,
    tags: ["new year", "seasonal customs"],
    body: [
      "お正月[しょうがつ]は、日本[にほん]で最[もっと]も大切[たいせつ]な行事[ぎょうじ]の一[ひと]つとされている。家族[かぞく]が集[あつ]まり、特別[とくべつ]な料[りょう]理[り]を食[た]べて、一[いち]年[ねん]の幸[しあわ]せを願[ねが]う。大晦日[おおみそか]の夜[よる]には年越[としこ]しの準備[じゅんび]をし、元旦[がんたん]には初詣[はつもうで]に出[で]かける家[か]庭[てい]も多[おお]い。一[いち]年[ねん]の終[お]わりと始[はじ]まりを、節目[ふしめ]としてしっかり意識[いしき]するのは、日本[にほん]の文化[ぶんか]らしいところだ。",
      "お正月[しょうがつ]の過[す]ごし方[かた]も、時代[じだい]とともに変[か]わってきている。昔[むかし]は親戚[しんせき]が集[あつ]まってにぎやかに過[す]ごす家庭[かてい]が多[おお]かったが、最近[さいきん]は核家族化[かくかぞくか]が進[すす]み、家族[かぞく]だけで静[しず]かに過[す]ごすことも増[ふ]えた。旅行[りょこう]に出[で]かける人[ひと]や、海外[かいがい]で年[とし]を越[こ]す人[ひと]もいる。また、実家[じっか]へ帰[かえ]らないことによって、親[おや]世代[せだい]と子[こ]世代[せだい]の間[あいだ]で気持[きも]ちのずれが生[しょう]じることもあるようだ。",
      "一方[いっぽう]で、お正月[しょうがつ]の伝統[でんとう]を見直[みなお]す動[うご]きもある。「おせち料[りょう]理[り]を作[つく]るのは大変[たいへんだ」と、外[がい]食[しょく]やデリバリーを利用[りよう]する家[か]庭[てい]が増[ふ]えている。これは悪[わる]いことばかりではない。負担[ふたん]が減[へ]ることで、家族[かぞく]が楽[たの]しく過[す]ごせる時間[じかん]が増[ふ]えるのだ。大切[たいせつ]なのは、伝統[でんとう]を形[かたち]どおりに守[まも]ることではなく、その背景[はいけい]にある「新[しん]年[ねん]を祝[いわ]う気持[きも]ち」を次[つぎ]の世代[せだい]に伝[つた]えていくことではないだろうか。"
    ],
    translation: [
      "New Year is considered one of the most important events in Japan. Families gather, eat special dishes, and wish for happiness in the coming year. Many households prepare for New Year's Eve on the night of December 31st, and on New Year's Day they go out for the first shrine visit of the year. Firmly recognizing the end and start of a year as a milestone is a characteristically Japanese cultural trait.",
      "The way of spending New Year has also been changing with the times. In the past, many households spent it lively with relatives gathered, but recently, as nuclear families have advanced, spending it quietly with just the immediate family has increased too. There are also people who go traveling or spend the year-end overseas. Moreover, by not returning to one's parents' home, a gap in feelings sometimes seems to arise between the parents' generation and the children's generation.",
      "On the other hand, there are also movements rethinking New Year traditions. Households using restaurants or delivery are increasing, saying that making New Year's dishes is hard work. This is not entirely bad. As the burden decreases, the time families can spend happily increases. What matters is probably not preserving tradition exactly as a form, but passing on the \"feeling of celebrating the new year\" behind it to the next generation."
    ],
    questions: [
      {
        q: "What do many Japanese households do around New Year?",
        choices: ["Close all shops and sleep for a week", "Gather as family, eat special dishes, and make the first shrine visit", "Travel abroad only", "Work overtime as usual"],
        answerIndex: 1,
        explanation: "Families gather, eat special dishes, and many go for the first shrine visit (家族が集まり、特別な料理を食べて…元旦には初詣に出かける家庭も多い)."
      },
      {
        q: "How have New Year spending styles changed?",
        choices: ["They have not changed at all", "Relatives now visit every week", "Nuclear families spend quietly, some travel, and not returning to parents' homes can create emotional gaps", "Everyone must work"],
        answerIndex: 2,
        explanation: "With nuclear families, quiet family New Years increased; some travel, and skipping the parents' home can cause feeling gaps (核家族化が進み…気持ちのずれが生じることもある)."
      },
      {
        q: "Why is the shift to takeout New Year dishes \"not entirely bad\"?",
        choices: ["It makes dishes tastier", "It is cheaper forever", "Because less burden means more enjoyable family time", "Because it preserves recipes"],
        answerIndex: 2,
        explanation: "As the burden decreases, time families can happily spend together increases (負担が減ることで、家族が楽しく過ごせる時間が増えるのだ)."
      },
      {
        q: "What does the author say should really be passed on to the next generation?",
        choices: ["The exact recipes of old dishes", "The custom of long train rides", "The feeling of celebrating the new year behind the traditions", "Strict rules about clothing"],
        answerIndex: 2,
        explanation: "Not the exact form but the feeling of celebrating the new year behind it should be conveyed (その背景にある「新年を祝う気持ち」を次の世代に伝えていくこと)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-75 — Cooking at home
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-75",
    title: "自炊[じすい]の喜[よろこ]びと課題[かだい]",
    titleReading: "じすいのよろこびとかだい",
    level: "N3",
    summary: "Why people keep cooking at home despite its time and waste challenges, the rise of batch cooking, and the advice to continue in a relaxed, imperfect way.",
    estMinutes: 4,
    tags: ["cooking", "daily life"],
    body: [
      "自炊[じすい]とは、自分[じぶん]で食事[しょくじ]を作[つく]ることだ。外食[がいしょく]や惣菜[そうざい]が普及[ふきゅう]した現代[げんだい]でも、自炊[じすい]を続[つづ]ける人[ひと]は多[おお]い。理由[りゆう]は人[ひと]それぞれだが、経済的[けいざいてき]な負担[ふたん]を減[へ]らせることや、栄養[えいよう]バランスを管理[かんり]しやすいことが挙[あ]げられる。また、料理[りょうり]の過程[かてい]そのものを楽[たの]しむ人[ひと]も少[すく]なくない。市販[しはん]の物[もの]にはない味[あじ]が、自宅[じたく]のキッチンから生[う]まれるのだ。",
      "一方[いっぽう]で、自炊[じすい]には難[むずか]しさもある。まず、時間[じかん]がかかる。仕事[しごと]で疲[つか]れて帰宅[きたく]した後[あと]に、料理[りょうり]の準備[じゅんび]から片付[かたづ]けまでするのは、想像[そうぞう]以上[いじょう]に大変[たいへんだ。そのため、週末[しゅうまつ]に一[いっ]週[しゅう]間[かん]分[ぶん]を作[つく]っておく「作[つく]り置[お]き」という方法[ほうほう]が注目[ちゅうもく]されている。また、一人[ひとり]暮[ぐら]しでは、材料[ざいりょう]が余[あま]りがちになり、食品[しょくひん]ロスにつながるという問題[もんだい]もある。",
      "自炊[じすい]を長[ちょう]く続[つづ]けるこつは、完璧[かんぺき]を目指[めざ]さないことだと言[い]われる。毎日[まいにち]手[て]の込[こ]んだ料[りょう]理[り]を作[つく]ろうとすると、必[かなら]ず挫折[ざせつ]する。たまには外食[がいしょく]や市販品[しはんひん]に頼[たよ]り、ゆるく続[つづ]けるほうが、結局[けっきょく]は長続[ながつづ]きするのだ。料理[りょうり]は生活[せいかつ]の一部[いちぶ]であり、義務[ぎむ]ではない。食[た]べることの喜[よろこ]びを、自分[じぶん]らしいペースで見[み]つけられるかどうかが、豊[ゆた]かな食生活[しょくせいかつ]への鍵[かぎ]だろう。"
    ],
    translation: [
      "Cooking for oneself means making one's own meals. Even in the modern age when eating out and prepared foods have spread, many people continue cooking at home. The reasons differ from person to person, but reducing the financial burden and being able to manage nutritional balance are cited. Also, not a few people enjoy the cooking process itself. A taste that commercial products do not have is born from the kitchen at home.",
      "On the other hand, cooking for oneself has difficulties too. First, it takes time. After coming home tired from work, doing everything from preparing the meal to cleaning up is harder than one imagines. For that reason, the method of \"batch cooking,\" making a week's worth on the weekend, has drawn attention. Also, for people living alone, ingredients tend to be left over, leading to the problem of food waste.",
      "The trick to continuing home cooking for a long time is said to be not aiming for perfection. If you try to make elaborate dishes every day, you will surely get frustrated. Relying sometimes on eating out or commercial products and continuing loosely ends up lasting longer. Cooking is a part of life, not a duty. Whether you can find the joy of eating at your own pace is probably the key to a rich food life."
    ],
    questions: [
      {
        q: "What reasons for cooking at home are mentioned in the passage?",
        choices: ["Saving money, managing nutrition, and enjoying the process", "Impressing neighbors", "Avoiding all vegetables", "Copying restaurant menus exactly"],
        answerIndex: 0,
        explanation: "Lower financial burden, easier nutrition management, and enjoyment of the process are cited (経済的な負担を減らせることや、栄養バランスを管理しやすい…過程そのものを楽しむ人も)."
      },
      {
        q: "What makes home cooking difficult after a workday?",
        choices: ["Kitchens are too small", "Ingredients are always expensive", "Everything from preparation to cleanup takes time when one is already tired", "Recipes are hard to find"],
        answerIndex: 2,
        explanation: "Preparing the meal and cleaning up after returning tired is harder than imagined (仕事で疲れて帰宅した後に…想像以上に大変だ)."
      },
      {
        q: "What are \"tsukurioki\" and the problem of people living alone described as?",
        choices: ["Batch cooking on weekends, and leftover ingredients leading to food waste", "A cooking school and an exam", "A restaurant chain and a delivery app", "Canning food and freezing rice"],
        answerIndex: 0,
        explanation: "Tsukurioki is making a week's food on the weekend; solo dwellers often waste leftover ingredients (週末に一週間分を作っておく「作り置き」 / 材料が余りがちになり、食品ロスに)."
      },
      {
        q: "What is the secret to continuing home cooking long term?",
        choices: ["Buying the best equipment", "Cooking elaborate meals daily", "Not aiming for perfection and continuing in a relaxed way, sometimes relying on eating out", "Never eating out at all"],
        answerIndex: 2,
        explanation: "Not aiming for perfection and loosely continuing — sometimes using restaurants or ready-made food — lasts longer (完璧を目指さない…ゆるく続けるほうが、結局は長続きする)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-76 — Houseplants
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-76",
    title: "観葉植物[かんようしょくぶつ]のある生活[せいかつ]",
    titleReading: "かんようしょくぶつのあるせいかつ",
    level: "N3",
    summary: "The calming effect of greenery at home, basic care knowledge like light and watering, the patience plants teach, and their value in a digital age.",
    estMinutes: 4,
    tags: ["houseplants", "lifestyle"],
    body: [
      "最近[さいきん]、自宅[じたく]やオフィスで観葉植物[かんようしょくぶつ]を育[そだ]てる人[ひと]が増[ふ]えている。緑[みどり]のある空間[くうかん]は、目[め]の疲[つか]れを癒[いや]し、心[こころ]を落[お]ち着[つ]かせる効果[こうか]があると言[い]われる。育[そだ]てること自体[じたい]も楽[たの]しく、水[みず]をやる日[ひ]を楽[たの]しみにして生活[せいかつ]にリズムができるという人[ひと]もいる。まさに、手軽[てがる]に自然[しぜん]を身近[みぢか]に感[かん]じる方法[ほうほう]だと言[い]えるだろう。",
      "ただし、観葉植物[かんようしょくぶつ]を元気[げんき]に育[そだ]てるには、少[すこ]しばかりの知識[ちしき]と観察[かんさつ]が必要[ひつよう]だ。植物[しょくぶつ]ごとに、光[ひかり]の量[りょう]や水[みず]の頻度[ひんど]、適[てき]した温度[おんど]が違[ちが]う。日差[ひざ]しの少[すく]ない部屋[へや]に置[お]いたり、水[みず]をやりすぎたりすると、枯[か]れてしまうこともある。言[い]い換[か]えれば、植物[しょくぶつ]の様子[ようす]をよく観察[かんさつ]すれば、必要[ひつよう]なことが自然[しぜん]に分[わ]かってくる。失敗[しっぱい]を恐[おそ]れず、少[すこ]しずつ学[まな]んでいけばよいのだ。",
      "面白[おもしろ]いのは、植物[しょくぶつ]を育[そだ]てる経験[けいけん]が、人[ひと]の性格[せいかく]にも影響[えいきょう]するという指摘[してき]だ。毎日[まいにち]少[すこ]しずつ手[て]をかけて育[そだ]てるうちに、忍耐強[にんたいづよ]さや計画性[けいかくせい]が身[み]につくというのである。まさに、植物[しょくぶつ]は言葉[ことば]を話[はな]さないが、その姿[すがた]で手入[てい]れの必要[ひつよう]を伝[つた]えてくれる。デジタル機器[きき]が生活[せいかつ]を占[し]める割合[わりあい]が高[たか]くなった今[いま]、命[いのち]あるものと向[む]き合[あ]う時間[じかん]は、私[わたし]たちに貴重[きちょう]な気付[きづ]きを与[あた]えてくれるだろう。"
    ],
    translation: [
      "Recently, the number of people growing houseplants at home or in offices has increased. Spaces with greenery are said to have the effect of healing eye fatigue and calming the mind. Growing them is itself fun, and some people say that looking forward to watering days gives rhythm to their life. It can truly be called an easy way to feel nature close at hand.",
      "However, raising houseplants healthily requires a little knowledge and observation. Each plant differs in the amount of light, the frequency of watering, and the suitable temperature. If placed in a room with little sunlight or watered too much, they can wither. In other words, if you observe the plant's condition well, what is needed comes to be understood naturally. You should just learn little by little without fearing failure.",
      "What is interesting is the observation that the experience of growing plants also influences a person's character. It is said that, while caring for them a little every day, patience and planning ability are acquired. Truly, plants do not speak, but they convey the need for care through their appearance. Now that digital devices occupy a high proportion of life, time spent facing living things probably gives us precious realizations."
    ],
    questions: [
      {
        q: "What effects are spaces with greenery said to have?",
        choices: ["They raise room temperature sharply", "They heal eye fatigue and calm the mind", "They reduce electricity bills", "They make rooms look smaller"],
        answerIndex: 1,
        explanation: "Green spaces heal tired eyes and settle the heart (緑のある空間は、目の疲れを癒し、心を落ち着かせる効果がある)."
      },
      {
        q: "Why can houseplants wither, according to the passage?",
        choices: ["Because they are expensive", "Because their needs for light, water frequency, and temperature differ, and wrong placement or overwatering harms them", "Because they hate people", "Because they grow too fast"],
        answerIndex: 1,
        explanation: "Plants differ in light, watering frequency, and temperature; poor placement or too much water makes them wither (日差しの少ない部屋に置いたり、水をやりすぎたりすると、枯れてしまうこともある)."
      },
      {
        q: "What personal qualities are said to grow through caring for plants?",
        choices: ["Patience and planning ability", "Speed and competitiveness", "Memory and hearing", "Stress and impatience"],
        answerIndex: 0,
        explanation: "While tending plants a little every day, patience and planning ability are acquired (忍耐強さや計画性が身につく)."
      },
      {
        q: "What is the author's point about plants in a digital age?",
        choices: ["Plants should replace all devices", "Digital devices help plants grow", "Time facing living things gives us precious realizations now that devices dominate life", "Plants are only for old people"],
        answerIndex: 2,
        explanation: "In an age when digital devices occupy much of life, time with living things provides precious awareness (命あるものと向き合う時間は…貴重な気付きを与えてくれるだろう)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-77 — Public baths
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-77",
    title: "公衆浴場[こうしゅうよくじょう]という文化[ぶんか]",
    titleReading: "こうしゅうよくじょうというぶんか",
    level: "N3",
    summary: "Japan's shared-bath culture from sento history to modern spa baths, the special comfort they offer, and the basic manners that keep shared spaces clean.",
    estMinutes: 5,
    tags: ["public baths", "culture"],
    body: [
      "日本[にほん]には、みんなで大[おお]きな浴槽[よくそう]に入[はい]るという、世界[せかい]でも珍[めずら]しい入浴[にゅうよく]文化[ぶんか]がある。昔[むかし]は家[いえ]にお風呂[ふろ]がない家[か]庭[てい]も多[おお]く、近所[きんじょ]の人[ひと]たちは銭湯[せんとう]に通[かよ]っていた。湯船[ゆぶね]に浸[ひた]りながら話[はな]すことによって、住民[じゅうみん]同士[どうし]の交流[こうりゅう]も生[う]まれていたのだ。現在[げんざい]では家庭[かてい]の浴室[よくしつ]が普及[ふきゅう]し、銭湯[せんとう]の数[かず]は年々[ねんねん]減[へ]っているが、公共[こうきょう]浴場[よくじょう]には、それとは違[ちが]う魅力[みりょく]がある。",
      "銭湯[せんとう]では、広[ひろ]い浴槽[よくそう]でゆったりと体[からだ]を伸[の]ばすことができる。家[いえ]のお風呂[ふろ]では感[かん]じられない開放感[かいほうかん]があり、血液[けつえき]の循環[じゅんかん]も促[うなが]されるため、疲[つか]れの取[と]れ方[かた]が違[ちが]うと感[かん]じる人[ひと]も多[おお]い。また、露天風呂[ろてんぶろ]やサウナを備[そな]えた施設[しせつ]も増[ふ]え、若[わか]い世代[せだい]の間[あいだ]でも人気[にんき]が高[たか]まっている。お湯[ゆ]への文化[ぶんか]は、温泉地[おんせんち]や旅館[りょかん]の人気[にんき]にも表[あらわ]れていると言[い]えるだろう。",
      "一方[いっぽう]、公共[こうきょう]浴場[よくじょう]を利用[りよう]する際[さい]には、特有[とくゆう]のマナーを守[まも]る必要[ひつよう]がある。入[はい]る前[まえ]に体[からだ]をしっかり洗[あら]うこと、タオルをお湯[ゆ]に浸[ひた]さないことなどは、基本[きほん]中[ちゅう]の基本[きほん]だ。これらは単[たん]なる規則[きそく]ではなく、みんなで使[つか]う場[ば]所[しょ]を清潔[せいけつ]に保[たも]つための知恵[ちえ]である。公衆浴場[こうしゅうよくじょう]という文化[ぶんか]を次[つぎ]の世代[せだい]に残[のこ]すためには、こうしたマナーの意義[いぎ]を理解[りかい]し、実践[じっせん]していくことが大切[たいせつ]だろう。"
    ],
    translation: [
      "In Japan there is a bathing culture rare in the world: everyone enters one large bathtub. In the past, many households had no bath at home, and neighborhood people went to public bathhouses. By talking while soaked in the tub, interaction among residents was also born. Nowadays, home bathrooms have spread and the number of sento is decreasing year by year, but public baths have a different charm.",
      "At a sento, you can stretch your body leisurely in a wide tub. There is an open feeling that cannot be felt in a home bath, and blood circulation is also promoted, so many people feel that fatigue is relieved differently. Also, facilities with open-air baths and saunas have increased, and their popularity is rising even among the younger generation. The culture of hot water can be said to be reflected in the popularity of hot spring areas and inns as well.",
      "On the other hand, when using public baths, it is necessary to observe their particular manners. Washing the body well before entering and not soaking one's towel in the water are the most basic of basics. These are not mere rules but wisdom for keeping a place used by everyone clean. To leave the culture of public baths to the next generation, understanding the meaning of these manners and practicing them is probably important."
    ],
    questions: [
      {
        q: "What role did sento play in local communities in the past?",
        choices: ["They served as banks", "They functioned as schools", "They created interaction among residents who talked while bathing", "They were used as hospitals"],
        answerIndex: 2,
        explanation: "Talking while soaking in the tub produced exchange among residents (湯船に浸りながら話すことによって、住民同士の交流も生まれていた)."
      },
      {
        q: "Why do many people feel fatigue is relieved differently at public baths?",
        choices: ["The water is colder", "Because of the open feeling of wide tubs and improved blood circulation", "Because they are silent", "Because towels are provided"],
        answerIndex: 1,
        explanation: "The openness unmatched at home and promoted circulation change how tiredness lifts (家のお風呂では感じられない開放感があり、血液の循環も促されるため)."
      },
      {
        q: "What are cited as the most basic manners in public baths?",
        choices: ["Bringing your own soap and chair", "Washing the body before entering and not soaking the towel in the water", "Talking loudly with strangers", "Staying for only five minutes"],
        answerIndex: 1,
        explanation: "Wash thoroughly before entering and keep towels out of the water — basics of basics (入る前に体をしっかり洗うこと、タオルをお湯に浸さないことなどは、基本中の基本だ)."
      },
      {
        q: "How does the author characterize these bath manners?",
        choices: ["As old rules that should be abandoned", "As optional suggestions", "As wisdom for keeping shared spaces clean, not mere rules", "As government regulations with fines"],
        answerIndex: 2,
        explanation: "The manners are wisdom to keep a shared place clean, not simply rules (これらは単なる規則ではなく…清潔に保つための知恵である)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-78 — Neighborhood relations
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-78",
    title: "近所[きんじょ]付[つ]き合[あ]いの距離[きょり]感[かん]",
    titleReading: "きんじょつきあいのきょりかん",
    level: "N3",
    summary: "Balancing privacy and connection with neighbors: why loose ties matter in disasters, how interference causes trouble, and the ideal of mutual respect.",
    estMinutes: 4,
    tags: ["neighbor relations", "community"],
    body: [
      "アパートやマンションなどで隣人[となりびと]と暮[く]らすとき、避[さ]けて通[とお]れないのが近所付[きんじょつ]き合[あ]いだ。ごみの出[だ]し方[かた]や騒音[そうおん]、共用部[きょうようぶ]の使[つか]い方[かた]など、隣[となり]同士[どうし]で気[き]をつけるべきことは多[おお]い。昔[むかし]の日本[にほん]では、お祭[まつ]りや町内会[ちょうないかい]を通[つう]じて近所[きんじょ]との結[むす]びつきが強[つよ]かった。しかし現代[げんだい]では、プライバシーを重視[じゅうし]する風潮[ふうちょう]もあり、適度[てきど]な距離[きょり]を保[たも]つことが求[もと]められるようになった。",
      "とはいえ、近所付[きんじょつ]き合[あ]いが完全[かんぜん]になくてよいというわけでもない。非常事態[ひじょうじたい]が起[お]きたとき、隣[となり]の顔[かお]も知[し]らないのでは、助[たす]け合[あ]いが難[むずか]しい。大[おお]きな災害[さいがい]の際[さい]、地域[ちいき]のつながりがあったことが救命率[きゅうめいりつ]に影響[えいきょう]したという報告[ほうこく]もある。挨拶[あいさつ]を交[か]わす、困[こま]っていそうなときには声[こえ]をかける——そうした小[ちい]さな行動[こうどう]の積[つ]み重[かさ]ねが、いざというときの支[さ]えになるのだ。",
      "一方[いっぽう]で、距離[きょり]を詰[つ]めすぎるとトラブルになる場合[ばあい]もある。子[こ]どもの教育[きょういく]方針[ほうしん]や生活[せいかつ]リズムについて、必要[ひつよう]以上[いじょう]に口[くち]を出[だ]されると、不快[ふかい]に感[かん]じる人[ひと]もいる。大切[たいせつ]なのは、「干渉[かんしょう]するのではなく、見守[みまも]る」姿勢[しせい]だろう。近所付[きんじょつ]き合[あ]いとは、互[たが]いの生活[せいかつ]を尊重[そんちょう]しながら、緩[ゆる]やかなつながりを保[たも]つことだ。そのバランス感覚[かんかく]こそが、現代[げんだい]の都市[とし]生活[せいかつ]を快適[かいてき]にする鍵[かぎ]なのだ。"
    ],
    translation: [
      "When living with neighbors in apartments or condominiums, what cannot be avoided is neighborhood relations. There are many things neighbors should be careful about, such as how to put out trash, noise, and the use of shared areas. In old Japan, ties with neighbors were strong through festivals and neighborhood associations. But in modern times, with a trend of valuing privacy, maintaining an appropriate distance has come to be required.",
      "That said, it is not that having no neighborhood relations at all is fine either. In an emergency, if you do not even know your neighbor's face, mutual help is difficult. There are also reports that, at the time of major disasters, having local connections influenced survival rates. Exchanging greetings, speaking up when someone seems to be in trouble — the accumulation of such small actions becomes support in an emergency.",
      "On the other hand, closing the distance too much can also cause trouble. When people are spoken to unnecessarily about child-rearing policies or life rhythms, some feel uncomfortable. What matters is probably the attitude of \"watching over rather than interfering.\" Neighborhood relations mean maintaining a loose connection while respecting each other's lives. That sense of balance is the very key that makes modern urban life comfortable."
    ],
    questions: [
      {
        q: "How have neighborhood ties changed in modern Japan?",
        choices: ["They have become stronger than ever", "Festivals were banned", "With privacy valued, maintaining an appropriate distance is now expected", "Neighbors must share meals daily"],
        answerIndex: 2,
        explanation: "Modern trends value privacy, so moderate distance is required (プライバシーを重視する風潮もあり、適度な距離を保つことが求められるようになった)."
      },
      {
        q: "Why is some neighborhood connection still necessary?",
        choices: ["To borrow tools", "For neighborhood watch meetings", "Because in emergencies mutual help is hard without knowing one's neighbors; ties affected disaster survival rates", "Because landlords demand it"],
        answerIndex: 2,
        explanation: "In emergencies, help is difficult if you don't know your neighbor's face; local ties influenced survival rates (非常事態…助け合いが難しい / 救命率に影響したという報告もある)."
      },
      {
        q: "What kind of behavior can cause trouble with neighbors?",
        choices: ["Exchanging simple greetings", "Picking up trash together", "Speaking up when someone seems in trouble", "Speaking unnecessarily about others' child-rearing or lifestyle"],
        answerIndex: 3,
        explanation: "Unneeded comments on parenting policies or life rhythms make some people uncomfortable (必要以上に口を出されると、不快に感じる人もいる)."
      },
      {
        q: "What is the author's ideal for neighborhood relations?",
        choices: ["Total involvement in each other's lives", "Complete separation with zero contact", "Respecting each other while maintaining a loose connection", "Following the neighborhood leader's orders"],
        answerIndex: 2,
        explanation: "The ideal is mutual respect with a relaxed bond — watching over rather than interfering (互いの生活を尊重しながら、緩やかなつながりを保つこと)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-79 — AI in daily life
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-79",
    title: "AIとの新[あたら]しい付[つ]き合[あ]い方[かた]",
    titleReading: "エーアイとのあたらしいつきあいかた",
    level: "N3",
    summary: "AI already working in everyday services, the worries about errors, data and jobs, what history shows about new technology, and keeping human judgment final.",
    estMinutes: 5,
    tags: ["AI", "technology"],
    body: [
      "近年[きんねん]、AI（人工知能[じんこうちのう]）という言葉[ことば]をよく耳[みみ]にするようになった。スマートフォンの中[なか]の音声助手[おんせいじょしゅ]、ネット通販[つうはん]のおすすめ商品[しょうひん]、翻訳[ほんやく]ソフト——もう私[わたし]たちの生活[せいかつ]のあちこちでAIが動[はたら]いている。面倒[めんどう]な作業[さぎょう]を任[まか]せたり、大量[たいりょう]の情報[じょうほう]を整理[せいり]してもらったりすることで、時間[じかん]を大[おお]きく節約[せつやく]できるようになった。AIはもはや、遠[とお]い未来[みらい]の話[はなし]ではなく、現実[げんじつ]の道具[どうぐ]なのだ。",
      "しかし、AIに任[まか]せすぎることへの警戒心[けいかいしん]も高[たか]まっている。AIが間違[まちが]った情報[じょうほう]を出[だ]すことや、個[こ]人[じん]のデータがどう使[つか]われるのか分[わ]からないことが不安[ふあん]の原因[げんいん]である。また、「AIに仕事[しごと]を取[と]られるのではないか」という心配[しんぱい]の声[こえ]もある。歴史的[れきしてき]に見[み]れば、新[あたら]しい技術[ぎじゅつ]が現[あらわ]れるたびに、同[おな]じような不安[ふあん]が生[しょう]じ、社会[しゃかい]は変[か]わりながら適応[てきおう]してきた。それでも、変化[へんか]の速[はや]さが過去[かこ]と違[ちが]うという指摘[してき]には耳[みみ]を傾[かたむ]ける必要[ひつよう]があるだろう。",
      "大切[たいせつ]なのは、AIを正[ただ]しく理解[りかい]し、上手[じょうず]に使[つか]いこなす力[ちから]だと言[い]えよう。便利[べんり]な道具[どうぐ]であるからこそ、それに依存[いぞん]せず、自分[じぶん]の頭[あたま]で考[かんが]え、確[かく]認[にん]する習慣[しゅうかん]が必要[ひつよう]だ。AIが出[だ]す答[こた]えは、あくまでも参考[さんこう]にすぎない。道具[どうぐ]を使[つか]うのは人間[にんげん]であり、最終的[さいしゅうてき]に判断[はんだん]するのも人間[にんげん]である。技術[ぎじゅつ]の進歩[しんぽ]がどんなに速[はや]くても、それをどう使[つか]うかを決[き]めるのは、私[わたし]たち自身[じしん]なのだ。"
    ],
    translation: [
      "In recent years, we often hear the word AI (artificial intelligence). The voice assistant inside smartphones, recommended products in online shopping, translation software — AI is already working in various parts of our lives. By entrusting it with troublesome tasks or having it organize large amounts of information, we have come to save time greatly. AI is no longer a story of the distant future but a tool of reality.",
      "However, vigilance against leaving too much to AI is also rising. AI producing wrong information, and not knowing how personal data is used, are causes of anxiety. There are also voices worrying that \"jobs might be taken by AI.\" Looking historically, every time new technology appeared, similar anxiety arose, and society adapted while changing. Even so, we probably need to lend an ear to the observation that the speed of change differs from the past.",
      "It can be said that what matters is the ability to understand AI correctly and handle it skillfully. Precisely because it is a convenient tool, habits of not depending on it, thinking with one's own head, and confirming things are necessary. The answers AI produces are, after all, merely references. It is humans who use the tools, and it is also humans who make the final judgments. However fast technological progress may be, it is we ourselves who decide how to use it."
    ],
    questions: [
      {
        q: "Where is AI already working, according to the passage?",
        choices: ["Only in research labs", "In voice assistants, shopping recommendations, and translation software", "Only in hospitals", "Nowhere yet in daily life"],
        answerIndex: 1,
        explanation: "AI already operates in smartphone assistants, online shop recommendations, and translation (スマートフォンの中の音声助手…翻訳ソフト——もう…あちこちでAIが動いている)."
      },
      {
        q: "What causes of anxiety about AI are mentioned?",
        choices: ["Its high price and heavy weight", "Wrong information, unclear use of personal data, and fear of job loss", "Slow internet connections", "Its colorful design"],
        answerIndex: 1,
        explanation: "Mistaken outputs, unknown data use, and worries about jobs being taken are cited (間違った情報を出すことや…データがどう使われるのか分からない / 仕事を取られるのではないか)."
      },
      {
        q: "What does history show about new technologies, according to the passage?",
        choices: ["They were always rejected", "They caused no social change", "Similar anxieties arose each time, and society adapted while changing", "They disappeared quickly"],
        answerIndex: 2,
        explanation: "Each new technology brought similar anxiety, and society adapted through change (新しい技術が現れるたびに、同じような不安が生じ、社会は変わりながら適応してきた)."
      },
      {
        q: "What attitude does the author recommend toward AI?",
        choices: ["Obey all its outputs", "Ban it from homes and offices", "Understand it, avoid dependence, verify, and keep final judgment human", "Let it decide everything"],
        answerIndex: 2,
        explanation: "Think with your own head and confirm; AI answers are only references, and humans make the final judgment (依存せず…確認する習慣が必要 / 最終的に判断するのも人間である)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-80 — Time sense across cultures
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-80",
    title: "「時間[じかん]」に対[たい]する感[かん]覚[かく]の国[くに]差[さ]",
    titleReading: "じかんにたいするかんかくのくにさ",
    level: "N3",
    summary: "Japan's strict punctuality versus flexible time cultures, the values behind them, the troubles travelers face, and the humility of accepting different standards.",
    estMinutes: 4,
    tags: ["time sense", "cross-cultural"],
    body: [
      "日本[にほん]では、約束[やくそく]の時間[じかん]に遅[おく]れることは、大[おお]きなマナー違反[いはん]だとされている。打[う]ち合[あ]わせに五分前[ごふんまえ]に着[つ]くのが普通[ふつう]だし、電車[でんしゃ]は数分[すうふん]の遅[おく]れでも謝[あやま]るアナウンスが流[なが]れる。これは世界的[せかいてき]に見[み]ると、特殊[とくしゅ]な時間[じかん]感覚[かんかく]だと言[い]われる。海外[かいがい]のなかには、パーティーに三十分[さんじゅっぷん]遅[おく]れて来[き]るのが常識[じょうしき]とされる国[くに]もあり、遅刻[ちこく]の考[かんが]え方[かた]は文化[ぶんか]によって大[おお]きく異[こと]なるのだ。",
      "この違[ちが]いは、単[たん]なる習慣[しゅうかん]の差[さ]ではなく、その背後[はいご]にある価値観[かちかん]の違[ちが]いを映[うつ]している。時間[じかん]を細[こま]かく区[く]切[ぎ]って管理[かんり]する文化[ぶんか]では、約束[やくそく]は他人[たにん]との契約[けいやく]のように扱[あつ]われる。一方[いっぽう]、時間[じかん]を柔軟[じゅうなん]に捉[とら]える文化[ぶんか]では、人[ひと]との関係[かんけい]のほうが、厳密[げんみつ]な時刻[じこく]よりも重視[じゅうし]される。どちらが優[ゆう]れているというものではなく、それぞれの社会[しゃかい]で合[あ]う合[あ]わないがあるということだ。",
      "海外[かいがい]で暮[く]らす人[ひと]の多[おお]くは、この違[ちが]いに戸惑[とまど]う経験[けいけん]を持[も]つという。日本式[にほんしき]に早[はや]く着[つ]きすぎると、ホスト側[がわ]の準備[じゅんび]を引[ひ]き受[う]けてしまうことにもなりかねないし、現地[げんち]式[しき]に遅[おく]れても、それが許[ゆる]される場[ば]合[あい]ばかりではない。異[い]文化[ぶんか]の中[なか]で大切[たいせつ]なのは、相手[あいて]の時間感覚[じかんかんかく]を観察[かんさつ]し、柔軟[じゅうなん]に対応[たいおう]する姿勢[しせい]だ。自分[じぶん]の常識[じょうしき]が世界[せかい]の標準[ひょうじゅん]ではないと認[みと]めること——それが、異文化理解[いぶんかりかい]の最初[さいしょ]の一歩[いっぽ]なのだろう。"
    ],
    translation: [
      "In Japan, being late for an appointed time is considered a major breach of manners. Arriving five minutes early for a meeting is normal, and even for a few minutes' delay, trains run announcements of apology. Seen globally, this is said to be a special sense of time. Among other countries there are some where arriving thirty minutes late to a party is the norm; ideas about lateness differ greatly by culture.",
      "This difference is not merely a difference of habit; it reflects a difference in the values behind it. In cultures that manage time divided into fine units, appointments are treated like contracts with others. On the other hand, in cultures that grasp time flexibly, human relationships are valued more than exact clock times. Neither is superior; each fits or does not fit within its own society.",
      "Most people living overseas are said to have the experience of being confused by this difference. Arriving too early in the Japanese way can end up taking on the host's preparation, while being late in the local way is not always accepted either. In a different culture, what matters is the attitude of observing the other's sense of time and responding flexibly. Accepting that your own common sense is not the world's standard — that is probably the first step to understanding other cultures."
    ],
    questions: [
      {
        q: "How punctual is Japan considered, according to the passage?",
        choices: ["More relaxed than most countries", "Average worldwide", "Special: arriving five minutes early is normal and trains apologize for small delays", "Late arrivals are always welcome"],
        answerIndex: 2,
        explanation: "Japan's sense of time is globally special — five minutes early is standard and trains apologize for minutes of delay (打ち合わせに五分前に着くのが普通だし…謝るアナウンスが流れる)."
      },
      {
        q: "What do the differences in time sense reflect, according to the author?",
        choices: ["Differences in clock quality", "Underlying values: time as a contract versus relationships valued over exact times", "Weather differences", "Income levels"],
        answerIndex: 1,
        explanation: "It is a difference of values behind the habits — appointments as contracts vs. prioritizing human relations (その背後にある価値観の違いを映している)."
      },
      {
        q: "What trouble can arise abroad from Japanese-style punctuality?",
        choices: ["Missing all trains", "Getting fined by police", "Arriving too early can take on the host's preparation; being late the local way is not always accepted either", "Restaurants close early"],
        answerIndex: 2,
        explanation: "Being too early burdens the host's preparations, and local-style lateness is not always forgiven (早く着きすぎると…準備を引き受けてしまうことにもなりかねない)."
      },
      {
        q: "What is presented as the first step to understanding other cultures?",
        choices: ["Always following Japanese manners", "Avoiding foreign parties", "Learning the local language perfectly first", "Accepting that one's own common sense is not the world's standard and adapting flexibly"],
        answerIndex: 3,
        explanation: "Recognizing your common sense is not the global standard and observing the host's time sense flexibly is the first step (自分の常識が世界の標準ではないと認めること——それが…最初の一歩)."
      }
    ]
  }
];
