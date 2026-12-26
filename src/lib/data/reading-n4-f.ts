import type { ReadingPassage } from "@/lib/types";

// N4 reading passages set F (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN4F: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n4-51 — A summer memory
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-51",
    title: "夏[なつ]の思[おも]い出[で]",
    titleReading: "なつのおもいで",
    level: "N4",
    summary: "Ken looks back on childhood summers at his grandmother's house by the sea, playing with his cousins, and watching fireworks.",
    estMinutes: 4,
    tags: ["seasons", "memories", "family"],
    body: [
      "子[こ]どもの時[とき]、毎年[まいとし]の夏[なつ]に、祖母[そぼ]の家[いえ]へ行[い]きました。祖母[そぼ]の家[いえ]は、海[うみ]の近[ちか]くにある小[ちい]さな町[まち]です。電車[でんしゃ]で三時間[さんじかん]ぐらいかかりますが、退屈[たいくつ]しません。窓[まど]の外[そと]を見[み]ていると、青[あお]い海[うみ]が見[み]えてきました。",
      "朝[あさ]から、いとこと一緒[いっしょ]に海[うみ]へ行[い]きました。砂[すな]で城[しろ]を作[つく]ったり、泳[およ]いだりしました。波[なみ]が高[たか]い日[ひ]は、危[あぶ]ないから深[ふか]いところに入[はい]ってはいけません。祖母[そぼ]はいつも「気[き]をつけてね」と言[い]いました。昼[ひる]ごはんは、祖母[そぼ]が作[つく]ったおにぎりです。海[うみ]のそばで食[た]べるおにぎりは、今[いま]でも一番[いちばん]の味[あじ]だと思[おも]います。",
      "夜[よる]は、みんなで花火[はなび]を見[み]に行[い]きました。川[かわ]のそばに座[すわ]って待[ま]っていると、暗[くら]い空[そら]に大[おお]きな花[はな]が咲[さ]きました。あまりのきれいさに、言葉[ことば]が出[で]ませんでした。祖母[そぼ]の手[て]をつないで、体[からだ]が少[すこ]し震[ふる]えたのを覚[おぼ]えています。今[いま]も夏[なつ]の夜[よる]に花火[はなび]を見[み]ると、あの頃[ごろ]を思[おも]い出[だ]します。"
    ],
    translation: [
      "When I was a child, I went to my grandmother's house every summer. My grandmother's house is in a small town near the sea. It takes about three hours by train, but I never got bored. When I looked out of the window, the blue sea came into view.",
      "From morning, I went to the sea with my cousins. We made castles out of sand and swam. On days when the waves were high, we were not allowed to go into the deep places because it was dangerous. Grandmother always said, “Be careful.” Lunch was rice balls that grandmother made. Even now, I think rice balls eaten by the sea are the best taste.",
      "In the evening, we all went to see the fireworks. When we sat by the river and waited, big flowers bloomed in the dark sky. It was so beautiful that no words came out. I remember holding grandmother's hand and trembling a little. Even now, when I see fireworks on a summer night, I remember those days."
    ],
    questions: [
      {
        q: "Where did the writer go every summer as a child?",
        choices: ["To a town near the mountains", "To his grandmother's house near the sea", "To a big city by bus", "To his uncle's farm"],
        answerIndex: 1,
        explanation: "The passage says his grandmother's house is in a small town near the sea (海の近くにある小さな町)."
      },
      {
        q: "What did the writer eat for lunch by the sea?",
        choices: ["Curry rice", "Sandwiches", "Rice balls his grandmother made", "Ramen noodles"],
        answerIndex: 2,
        explanation: "Lunch was the onigiri his grandmother made (昼ごはんは、祖母が作ったおにぎりです)."
      },
      {
        q: "Why couldn't the children go into the deep water?",
        choices: ["Because the water was cold", "Because grandmother was sleeping", "Because there were no lifeguards", "Because the waves were high and it was dangerous"],
        answerIndex: 3,
        explanation: "On days with high waves it was dangerous, so they were not allowed into deep water (波が高い日は、危ないから深いところに入ってはいけません)."
      },
      {
        q: "How does the writer feel now when he sees summer fireworks?",
        choices: ["He finds them too noisy", "He remembers his childhood days", "He wants to move to the sea", "He thinks they are dangerous"],
        answerIndex: 1,
        explanation: "When he sees fireworks on a summer night, he remembers those days (あの頃を思い出します)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-52 — A hot spring trip
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-52",
    title: "温泉[おんせん]旅行[りょこう]",
    titleReading: "おんせんりょこう",
    level: "N4",
    summary: "After exam week, Yumi and a friend take a one-night hot spring trip and learn the rules of the bath.",
    estMinutes: 4,
    tags: ["travel", "japan", "trip"],
    body: [
      "試験[しけん]が終[お]わったら、友達[ともだち]と旅行[りょこう]に行[い]こうと計画[けいかく]していました。先週[せんしゅう]、山[やま]の中[なか]の温泉[おんせん]に一泊[いっぱく]してきました。電車[でんしゃ]とバスで四時間[よじかん]もかかりましたが、着[つ]いたとき、空気[くうき]がきれいで、すぐに気[き]持ち[もち]がよくなりました。",
      "ホテルの部屋[へや]は和室[わしつ]で、畳[たたみ]の上[うえ]に布団[ふとん]がありました。初[はじ]めて畳[たたみ]に座[すわ]ったので、少[すこ]し変[へん]な感[かん]じでしたが、慣[な]れるととても楽[らく]でした。友達[ともだち]は布団[ふとん]に入[い]ったら、すぐに寝[ね]てしまいました。私[わたし]もつかれていたので、よく眠[ねむ]りました。",
      "温泉[おんせん]に入[はい]る前[まえ]に、旅館[りょかん]の人[ひと]がルールを教[おし]えてくれました。まず、体[からだ]をきれいに洗[あら]ってから入[はい]ります。タオルをお湯[ゆ]に入[い]れてはいけません。最初[さいしょ]は熱[あつ]いと感[かん]じましたが、少[すこ]し入[はい]ると、体[からだ]がぽかぽかにあたたかくなりました。外[そと]の雪山[ゆきやま]を見[み]ながらの温泉[おんせん]は最高[さいこう]でした。今度[こんど]は家族[かぞく]を連[つ]れて行[い]きたいです。"
    ],
    translation: [
      "I had planned to go on a trip with my friend once the exams were over. Last week I stayed one night at a hot spring in the mountains. It took a whole four hours by train and bus, but when we arrived, the air was clean and I immediately felt better.",
      "The hotel room was a Japanese-style room, with a futon on the tatami. It was my first time sitting on tatami, so it felt a little strange, but once I got used to it, it was very comfortable. As soon as my friend got into the futon, she fell asleep. I was tired too, so I slept well.",
      "Before entering the hot spring, a person at the inn taught us the rules. First, you wash your body well and then get in. You must not put your towel in the hot water. At first it felt hot, but once I got in a little, my body became nice and warm. The hot spring while looking at the snowy mountains outside was the best. Next time I want to take my family."
    ],
    questions: [
      {
        q: "Why did Yumi go to the hot spring?",
        choices: ["She had a business meeting", "She wanted to relax after her exams", "Her family lives near the inn", "She wanted to study Japanese"],
        answerIndex: 1,
        explanation: "She had planned a trip once the exams ended (試験が終わったら…旅行に行こうと計画していました)."
      },
      {
        q: "What was the hotel room like?",
        choices: ["A Western room with beds", "A small room with no window", "A Japanese room with tatami and futon", "A room shared with strangers"],
        answerIndex: 2,
        explanation: "The room was a Japanese-style room with a futon on the tatami (部屋は和室で、畳の上に布団がありました)."
      },
      {
        q: "Which of the following is NOT allowed at the hot spring?",
        choices: ["Washing your body before entering", "Soaking slowly in the hot water", "Looking at the snowy mountains", "Putting your towel in the hot water"],
        answerIndex: 3,
        explanation: "You must not put the towel in the hot water (タオルをお湯に入れてはいけません)."
      },
      {
        q: "What does Yumi want to do next time?",
        choices: ["Take her family to the hot spring", "Climb the snowy mountain", "Stay for three nights", "Learn to make tatami"],
        answerIndex: 0,
        explanation: "She wants to take her family next time (今度は家族を連れて行きたいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-53 — A part-time job at a café
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-53",
    title: "カフェでのアルバイト",
    titleReading: "かえでのあるばいと",
    level: "N4",
    summary: "Daiki works part-time at a café near his university, learns to make coffee, and dreams of opening his own café.",
    estMinutes: 4,
    tags: ["work", "part-time job", "daily life"],
    body: [
      "大学[だいがく]の近[ちか]くのカフェで、三[さん]か月[げつ]前[まえ]からアルバイトをしています。週[しゅう]に三日[みっか]働[はたら]いています。最初[さいしょ]は、オーダーを覚[おぼ]えるのが大変[たいへん]でした。メニューも多[おお]いし、お客[きゃく]さんがたくさん来[き]る日[ひ]は、とてもつかれます。でも、店長[てんちょう]がやさしく教[おし]えてくれるので、少[すこ]しずつ覚[おぼ]えられました。",
      "最近[さいきん]、コーヒーを作[つく]れるようになりました。機械[きかい]の使[つか]い方[かた]もわかって、ラテも作[つく]れます。仕事[しごと]で難[むずか]しいのは、忙[いそが]しいときに間違[まちが]えないことです。私[わたし]は一度[いちど]、コーヒーとお茶[ちゃ]を間違[まちが]えて持[も]って行[い]ってしまいました。お客[きゃく]さんは怒[おこ]らずに、「気[き]にしないで」と言[い]ってくれました。",
      "このアルバイトのおかげで、朝[あさ]早[はや]く起[お]きる習慣[しゅうかん]がつきました。お金[かね]も貯[た]まるので、来月[らいげつ]、カメラを買[か]うつもりです。いつか自分[じぶん]のカフェを持[も]つのが夢[ゆめ]です。そのためには、もっと勉強[べんきょう]もしなければなりません。毎日[まいにち]は大変[たいへん]ですが、がんばろうと思[おも]っています。"
    ],
    translation: [
      "I have been working part-time at a café near my university for three months now. I work three days a week. At first, it was hard to memorize the orders. There are many items on the menu, and on days when many customers come, I get very tired. But the manager teaches me kindly, so I was able to learn little by little.",
      "Recently, I have become able to make coffee. I now understand how to use the machine, and I can make lattes too. The difficult part of the job is not making mistakes when we are busy. Once, I mistakenly brought coffee instead of tea. The customer didn't get angry and said, “Don't worry about it.”",
      "Thanks to this part-time job, I have developed the habit of getting up early in the morning. I am also saving money, so I plan to buy a camera next month. My dream is to have my own café someday. For that, I must also study more. Every day is hard, but I intend to do my best."
    ],
    questions: [
      {
        q: "How often does Daiki work at the café?",
        choices: ["Every day", "Three days a week", "Only weekends", "Once a month"],
        answerIndex: 1,
        explanation: "He works three days a week (週に三日働いています)."
      },
      {
        q: "What mistake did he make at work?",
        choices: ["He broke a cup", "He forgot an order completely", "He brought coffee instead of tea", "He gave back the wrong change"],
        answerIndex: 2,
        explanation: "He mistakenly brought coffee instead of tea (コーヒーとお茶を間違えて持って行ってしまいました)."
      },
      {
        q: "What does he plan to buy next month?",
        choices: ["A new phone", "A computer", "A bicycle", "A camera"],
        answerIndex: 3,
        explanation: "He is saving money to buy a camera next month (来月、カメラを買うつもりです)."
      },
      {
        q: "What is Daiki's dream?",
        choices: ["To become a manager quickly", "To open his own café", "To work abroad", "To quit university"],
        answerIndex: 1,
        explanation: "His dream is to have his own café someday (いつか自分のカフェを持つのが夢です)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-54 — A letter to grandmother
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-54",
    title: "おばあちゃんへの手紙[てがみ]",
    titleReading: "おばあちゃんへのてがみ",
    level: "N4",
    summary: "A letter from Aiko to her grandmother thanking her for a knitted sweater and describing her school life.",
    estMinutes: 3,
    tags: ["letter", "family", "daily life"],
    body: [
      "おばあちゃん、元気[げんき]ですか。東京[とうきょう]はもう桜[さくら]の季節[きせつ]が終[お]わって、緑[みどり]が多[おお]くなりました。私[わたし]は学校[がっこう]に慣[な]れて、毎日[まいにち]楽[たの]しく過[す]ごしています。クラスに友達[ともだち]ができて、お昼[ひる]ごはんも一緒[いっしょ]に食[た]べています。",
      "この前[まえ]送[おく]ってくれたセーター、ありがとうございます。少[すこ]し大[おお]きいですが、寒[さむ]い日[ひ]に着[き]ると、とてもあたたかくて、おばあちゃんのことを思[おも]い出[だ]します。母[はは]は「編[あ]むのが大変[たいへん]だったでしょう」と言[い]っていました。今度[こんど]、私[わたし]も何[なに]か編[あ]んでみようと思[おも]っています。",
      "六月[ろくがつ]に、おばあちゃんの家[いえ]へ行[い]く予定[よてい]です。そのとき、学校[がっこう]の写真[しゃしん]を持[も]って行[い]きますね。六月[ろくがつ]なら、梅[うめ]の実[み]を取[と]るお手伝[てつだ]いもできます。早[はや]く会[あ]えるのを楽[たの]しみにしています。体[からだ]に気[き]をつけてください。　あいこより"
    ],
    translation: [
      "Grandma, how are you? In Tokyo, the cherry blossom season is already over, and there is much more green now. I have gotten used to school, and I spend every day happily. I have made friends in my class, and we eat lunch together.",
      "Thank you very much for the sweater you sent me the other day. It is a little big, but when I wear it on cold days, it is very warm and reminds me of you. Mom said, “It must have been hard to knit.” This time, I think I will try knitting something too.",
      "I plan to visit your house in June. At that time, I will bring photos of my school. In June, I can also help you pick the plums. I am looking forward to seeing you soon. Please take care of yourself. From Aiko"
    ],
    questions: [
      {
        q: "Why did Aiko write to her grandmother?",
        choices: ["To invite her to Tokyo", "To thank her for the sweater and share news", "To ask for money", "To say she cannot visit anymore"],
        answerIndex: 1,
        explanation: "She thanks her for the sweater and writes about her life (セーター、ありがとうございます…毎日楽しく過ごしています)."
      },
      {
        q: "What did Aiko's mother say about the sweater?",
        choices: ["It was too small", "It was old-fashioned", "Knitting it must have been hard", "It should be washed by hand"],
        answerIndex: 2,
        explanation: "Her mother said knitting it must have been hard (編むのが大変だったでしょう)."
      },
      {
        q: "When will Aiko visit her grandmother?",
        choices: ["In June", "In April", "During summer vacation", "Next year"],
        answerIndex: 0,
        explanation: "She plans to visit in June (六月に、おばあちゃんの家へ行く予定です)."
      },
      {
        q: "What can Aiko help with during her visit?",
        choices: ["Cooking lunch", "Picking plums", "Cleaning the house", "Knitting a sweater"],
        answerIndex: 1,
        explanation: "In June she can help pick the plums (梅の実を取るお手伝いもできます)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-55 — The town festival
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-55",
    title: "町[まち]の祭[まつ]り",
    titleReading: "まちのまつり",
    level: "N4",
    summary: "A neighborhood summer festival with a dance team, food stalls, and a first look at the mikoshi procession.",
    estMinutes: 4,
    tags: ["festival", "community", "culture"],
    body: [
      "八月[はちがつ]の終[お]わりに、私[わたし]の町[まち]では毎年[まいとし]お祭[まつ]りがあります。今年[ことし]は初[はじ]めて、友達[ともだち]と一緒[いっしょ]に踊[おど]りのチームに入[はい]りました。一[いっ]か月[げつ]ぐらい前[まえ]から、週末[しゅうまつ]ごとに練習[れんしゅう]しました。最初[さいしょ]は、みんなと手[て]や足[あし]の動[うご]きが合[あ]いませんでしたが、だんだんうまくなりました。",
      "お祭[まつ]りの日[ひ]、広[ひろ]い公園[こうえん]にはたくさんの人[ひと]が集[あつ]まりました。屋台[やたい]では焼[や]きそばやたこ焼[や]きを売[う]っていました。私[わたし]はかき氷[こおり]を食[た]べました。そのあと、いよいよ踊[おど]りです。音楽[おんがく]が流[なが]れて、みんなが一緒[いっしょ]に動[うご]き出[だ]しました。きっと変[へん]だったと思[おも]いますが、見[み]ていた人[ひと]が「がんばれ」と声[こえ]をかけてくれて、とてもうれしかったです。",
      "最後[さいご]には、「わっしょい、わっしょい」という声[こえ]と一緒[いっしょ]に、大[おお]きな神輿[みこし]が運[はこ]ばれてきました。重[おも]そうですが、みんな楽[たの]しそうでした。来年[らいねん]は、私[わたし]も神輿[みこし]をかついでみたいです。町[まち]の大切[たいせつ]な行事[ぎょうじ]なので、これからも続[つづ]いてほしいです。"
    ],
    translation: [
      "At the end of August, there is a festival in my town every year. This year, for the first time, I joined a dance team with my friends. From about a month before, we practiced every weekend. At first, my hand and leg movements didn't match everyone else's, but we gradually got better.",
      "On the day of the festival, many people gathered in the big park. The food stalls were selling yakisoba and takoyaki. I ate shaved ice. After that, it was finally time to dance. The music started, and everyone began to move together. I'm sure we looked funny, but the people watching called out, “Go for it!”, so I was very happy.",
      "At the end, along with shouts of “Wasshoi, wasshoi,” the big mikoshi was carried along. It looked heavy, but everyone seemed to be enjoying it. Next year, I want to try carrying the mikoshi too. Since it is an important event for our town, I hope it continues forever."
    ],
    questions: [
      {
        q: "What did the writer do for the festival this year?",
        choices: ["Sold yakisoba at a food stall", "Joined a dance team", "Carried the mikoshi", "Played music in a band"],
        answerIndex: 1,
        explanation: "This year she joined a dance team with friends (踊りのチームに入りました)."
      },
      {
        q: "What did the writer eat at the festival?",
        choices: ["Yakisoba", "Takoyaki", "Shaved ice", "Cotton candy"],
        answerIndex: 2,
        explanation: "She ate shaved ice (かき氷を食べました)."
      },
      {
        q: "How did the writer feel when people called out during the dance?",
        choices: ["Embarrassed and wanted to quit", "Very happy", "Angry at the noise", "Sleepy"],
        answerIndex: 1,
        explanation: "People called out encouragement, and she was very happy (声をかけてくれて、とてもうれしかったです)."
      },
      {
        q: "What does the writer want to do next year?",
        choices: ["Watch the dance again", "Carry the mikoshi", "Open a food stall", "Invite friends from Tokyo"],
        answerIndex: 1,
        explanation: "Next year she wants to try carrying the mikoshi (来年は、私も神輿をかついでみたいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-56 — A day in the tennis club
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-56",
    title: "テニス部[ぶ]の一[いち]日[にち]",
    titleReading: "てにすぶのいちにち",
    level: "N4",
    summary: "A high school tennis club member describes daily practice, a friendly match, and club traditions.",
    estMinutes: 4,
    tags: ["school", "club", "sports"],
    body: [
      "私[わたし]は高校[こうこう]のテニス部[ぶ]に入[はい]っています。月曜日[げつようび]から金曜日[きんようび]まで、朝[あさ]の七時[しちじ]に集[あつ]まって、一時間[いちじかん]ぐらい練習[れんしゅう]します。朝[あさ]は頭[あたま]がまだ眠[ねむ]いですが、体[からだ]を動[うご]かすと気[き]持ち[もち]がよくなります。放課後[ほうかご]も、三時半[さんじはん]から五時[ごじ]までコートでボールを打[う]ちます。",
      "先週[せんしゅう]の日曜日[にちようび]、隣[となり]の学校[がっこう]と試合[しあい]をしました。私[わたし]はダブルスに出[で]ました。パートナーは三年生[さんねんせい]の田中[たなか]さんです。田中[たなか]さんは「思[おも]いきって打[う]てばいいよ」と言[い]ってくれました。試合[しあい]は負[ま]けてしまいましたが、自分[じぶん]で決[き]めたボールを打[う]つことができて、少[すこ]し成長[せいちょう]した気[き]がします。",
      "試合[しあい]のあと、みんなでファミリーレストランに行[い]きました。先輩[せんぱい]たちは、私[わたし]たちが打[う]ったボールを全部[ぜんぶ]集[あつ]めてくれました。テニス部[ぶ]には「試合[しあい]のあとはみんなでかたづける」というルールもあります。大変[たいへん]なことも多[おお]いですが、仲間[なかま]がいるので続[つづ]けられます。来年[らいねん]は、私[わたし]が新[あたら]しい一年生[いちねんせい]を教[おし]える番[ばん]です。"
    ],
    translation: [
      "I am in my high school's tennis club. From Monday to Friday, we gather at seven in the morning and practice for about an hour. My head is still sleepy in the morning, but when I move my body, I feel good. After school too, I hit balls on the court from three-thirty until five.",
      "Last Sunday, we had a match against the neighboring school. I played in the doubles. My partner was Tanaka, a third-year student. Tanaka told me, “Just hit the ball boldly.” We lost the match, but I was able to hit the shots I decided on myself, so I feel I have grown a little.",
      "After the match, we all went to a family restaurant. The senior members collected all the balls we had hit for us. The tennis club also has a rule that “after a match, everyone cleans up together.” There are many hard things, but I can continue because I have teammates. Next year, it will be my turn to teach the new first-year students."
    ],
    questions: [
      {
        q: "When does morning practice start?",
        choices: ["At six", "At seven", "At three-thirty", "After dinner"],
        answerIndex: 1,
        explanation: "They gather at seven in the morning (朝の七時に集まって)."
      },
      {
        q: "What did Tanaka say before the match?",
        choices: ["“You should quit the club”", "“Don't be late tomorrow”", "“Just hit the ball boldly”", "“Today's match is cancelled”"],
        answerIndex: 2,
        explanation: "Tanaka said to hit boldly (思いきって打てばいいよ)."
      },
      {
        q: "How did the writer feel about the match even though the team lost?",
        choices: ["She wanted to quit the club", "She felt she had grown a little", "She was angry at her partner", "She was too tired to care"],
        answerIndex: 1,
        explanation: "She felt she had grown a little because she hit the shots she chose (少し成長した気がします)."
      },
      {
        q: "Which of the following is a rule of the tennis club?",
        choices: ["Everyone cleans up together after a match", "You must not talk to seniors", "Practice is only on Sundays", "Members must buy their own balls"],
        answerIndex: 0,
        explanation: "The club rule says everyone cleans up together after a match (試合のあとはみんなでかたづける)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-57 — Mother's curry and rice
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-57",
    title: "母[はは]のカレーライス",
    titleReading: "ははのかれーらいす",
    level: "N4",
    summary: "Living alone, the writer tries to recreate his mother's curry and realizes how much she did for him.",
    estMinutes: 4,
    tags: ["cooking", "family", "food"],
    body: [
      "一人暮[ひとりぐ]らしを始[はじ]めて、三[さん]か月[げつ]になりました。初[はじ]めは、毎日[まいにち]コンビニの弁当[べんとう]やパンばかり食[た]べていました。先週[せんしゅう]の日曜日[にちようび]、突然[とつぜん]、母[はは]のカレーライスが食[た]べたくなりました。電話[でんわ]で作[つく]り方[かた]を聞[き]いて、材料[ざいりょう]を買[か]って帰[かえ]りました。",
      "作[つく]り方[かた]は、まず、にんじんとじゃがいもを切[き]ります。それから、肉[にく]を炒[いた]めて、水[みず]とルーを入[い]れます。母[はは]は「二十分以上[にじゅっぷんいじょう]、弱[よわ]い火[ひ]でゆっくり煮[に]るのがポイントよ」と言[い]いました。私[わたし]は言[い]われたとおりにしました。",
      "できあがったカレーライスは、母[はは]の味[あじ]より少[すこ]し薄[うす]かったです。でも、自分[じぶん]で作[つく]ったものを食[た]べると、なぜか体[からだ]があたたかくなりました。母[はは]は毎日[まいにち]、仕事[しごと]のあとにこの料理[りょうり]を作[つく]ってくれていたのです。今度[こんど]の連休[れんきゅう]に家[いえ]に帰[かえ]って、直接[ちょくせつ]お礼[れい]を言[い]うつもりです。"
    ],
    translation: [
      "It has been three months since I started living alone. At first, I ate nothing but convenience-store boxed lunches and bread. Last Sunday, I suddenly wanted to eat my mother's curry and rice. I asked her how to make it by phone, bought the ingredients, and came home.",
      "The way to make it is: first, cut the carrots and potatoes. Then sauté the meat, and add water and the roux. My mother said, “The key is to simmer it slowly over low heat for more than twenty minutes.” I did exactly as I was told.",
      "The finished curry was a little weaker-tasting than my mother's. But when I ate something I had made myself, somehow my body felt warm. Every day after work, my mother had been making this dish for me. I intend to go home during the next holiday and thank her in person."
    ],
    questions: [
      {
        q: "What had the writer been eating before?",
        choices: ["Home-cooked meals", "Convenience-store lunches and bread", "Restaurant curry", "School lunch"],
        answerIndex: 1,
        explanation: "At first he ate only convenience-store lunches and bread (コンビニの弁当やパンばかり食べていました)."
      },
      {
        q: "What was the key point of the recipe?",
        choices: ["Add a lot of water", "Use strong heat", "Simmer slowly over low heat for over twenty minutes", "Finish it in the microwave"],
        answerIndex: 2,
        explanation: "The key is simmering slowly over low heat for more than twenty minutes (弱い火でゆっくり煮るのがポイント)."
      },
      {
        q: "How was the writer's curry compared to his mother's?",
        choices: ["It was a little weaker in taste", "It was exactly the same", "It was too spicy", "It was much better"],
        answerIndex: 0,
        explanation: "His curry was a little weaker than his mother's (母の味より少し薄かったです)."
      },
      {
        q: "What did the writer realize?",
        choices: ["Cooking alone is impossible", "He should buy a better pot", "His mother had cooked for him every day after work", "He wants to become a chef"],
        answerIndex: 2,
        explanation: "He realized his mother made this dish every day after work (母は毎日、仕事のあとにこの料理を作ってくれていたのです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-58 — A rainy day memory
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-58",
    title: "雨[あめ]の日[ひ]の思[おも]い出[で]",
    titleReading: "あめのひのおもいで",
    level: "N4",
    summary: "The writer remembers a rainy day when a classmate shared an umbrella and a friendship began.",
    estMinutes: 3,
    tags: ["memories", "weather", "friends"],
    body: [
      "去年[きょねん]の六月[ろくがつ]、学校[がっこう]から帰[かえ]る途中[とちゅう]で、急[きゅう]に大[おお]きな雨[あめ]が降[ふ]り出[だ]しました。傘[かさ]を持[も]っていなかったので、バス停[てい]の小[ちい]さい屋根[やね]の下[した]で雨[あめ]が止[や]むのを待[ま]っていました。でも、雨[あめ]は止[や]みそうにありません。冷[つめ]たくなって、くしゃみが出[で]てきました。",
      "そのとき、同[おな]じクラスのミナさんが、隣[となり]に来[き]て言[い]いました。「うち、傘[かさ]あるよ。一緒[いっしょ]に帰[かえ]ろう」。ミナさんとは、話[はな]したことがありませんでした。でも、その傘[かさ]の下[した]で、テレビの番組[ばんぐみ]や音楽[おんがく]の話[はなし]をして、あっという間[ま]に家[いえ]に着[つ]きました。",
      "次[つぎ]の日[ひ]から、私[わたし]たちは自然[しぜん]に友達[ともだち]になりました。今[いま]では毎日[まいにち]一緒[いっしょ]にお昼[ひる]を食[た]べています。あの雨[あめ]の日[ひ]、ミナさんが声[こえ]をかけてくれなかったら、私[わたし]は今[いま]ごろ一人[ひとり]で待[ま]っていたでしょう。小[ちい]さなやさしさが、人[ひと]の一[いち]日[にち]を変[か]えることもあると、そのとき思[おも]いました。"
    ],
    translation: [
      "Last June, on my way home from school, it suddenly started to rain heavily. Because I didn't have an umbrella, I waited under the small roof of the bus stop for the rain to stop. But the rain didn't look like it would stop. I got cold, and I started sneezing.",
      "At that moment, Mina, a girl from my class, came up beside me and said, “I have an umbrella. Let's go home together.” I had never talked with Mina before. But under that umbrella, we talked about TV shows and music, and in no time we arrived at my house.",
      "From the next day, we naturally became friends. Now we eat lunch together every day. If Mina hadn't spoken to me that rainy day, I would probably still be waiting there alone. At that time, I thought that a small kindness can change a person's day."
    ],
    questions: [
      {
        q: "Why was the writer waiting at the bus stop?",
        choices: ["Because the bus was late", "Because it started to rain and she had no umbrella", "Because she was waiting for Mina", "Because she missed her train"],
        answerIndex: 1,
        explanation: "It suddenly began to rain heavily and she had no umbrella (傘を持っていなかったので…待っていました)."
      },
      {
        q: "What did Mina say?",
        choices: ["“I'll call a taxi for you”", "“The rain will stop soon”", "“I have an umbrella. Let's go home together”", "“Are you feeling sick?”"],
        answerIndex: 2,
        explanation: "Mina said she had an umbrella and suggested going home together (うち、傘あるよ。一緒に帰ろう)."
      },
      {
        q: "What did the two girls talk about under the umbrella?",
        choices: ["School exams", "Their families", "The weather forecast", "TV shows and music"],
        answerIndex: 3,
        explanation: "They talked about TV shows and music (テレビの番組や音楽の話をして)."
      },
      {
        q: "What did the writer learn from that day?",
        choices: ["Rain is dangerous", "A small kindness can change someone's day", "Umbrellas break easily", "She should buy two umbrellas"],
        answerIndex: 1,
        explanation: "She thought a small kindness can change a person's day (小さなやさしさが、人の一日を変えることもある)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-59 — Life in a new town
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-59",
    title: "新[あたら]しい町[まち]での生活[せいかつ]",
    titleReading: "あたらしいまちでのせいかつ",
    level: "N4",
    summary: "After moving from Tokyo to a small town, the writer discovers the friendly shopping street and slowly feels at home.",
    estMinutes: 4,
    tags: ["moving", "neighborhood", "daily life"],
    body: [
      "四月[しがつ]に、東京[とうきょう]から小[ちい]さい町[まち]に引[ひ]っ越[こ]しました。父[ちち]の仕事[しごと]の関係[かんけい]です。最初[さいしょ]の一[いっ]週間[しゅうかん]は、友達[ともだち]がいないし、お店[みせ]も少[すく]ないし、少[すこ]し寂[さび]しかったです。母[はは]は「一[いっ]か月[げつ]もすれば、好[す]きになるよ」と言[い]いました。",
      "本当[ほんとう]にそのとおりになりました。駅[えき]の前[まえ]には、昔[むかし]ながらの商店街[しょうてんがい]があります。八百屋[やおや]のおじさんは、いつも私[わたし]の名前[なまえ]を覚[おぼ]えていて、「おかずはある?」と聞[き]いてくれます。パン屋[や]のパンは東京[とうきょう]より安[やす]くて、とてもおいしいです。少[すこ]しずつ、この町[まち]が気[き]に入[い]ってきました。",
      "いいこともありますが、困[こま]ったこともあります。夜[よる]は早[はや]くお店[みせ]が閉[し]まるので、九時[くじ]すぎに帰[かえ]ると、買[か]い物[もの]ができません。電車[でんしゃ]も少[すく]ないです。でも、隣[となり]の人[ひと]が野菜[やさい]をくれたり、道[みち]であいさつしたりするので、少[すこ]しずつここが私[わたし]の町[まち]だと感[かん]じるようになりました。今[いま]では東京[とうきょう]よりこちらの生活[せいかつ]のほうが好[す]きかもしれません。"
    ],
    translation: [
      "In April, I moved from Tokyo to a small town. It was because of my father's work. For the first week, I had no friends, and there were few shops, so I felt a little lonely. My mother said, “In a month or so, you'll come to like it.”",
      "It really turned out just as she said. In front of the station, there is an old-fashioned shopping street. The man at the greengrocer's always remembers my name and asks me, “Do you have anything for dinner?” The bread at the bakery is cheaper than in Tokyo and very delicious. Little by little, I have come to like this town.",
      "There are good things, but there were also troublesome things. The shops close early at night, so if I come home after nine, I can't do any shopping. The trains are infrequent too. But the neighbors give me vegetables and greet me on the street, so I have gradually come to feel that this is my town. Now I may like life here more than Tokyo."
    ],
    questions: [
      {
        q: "Why did the writer's family move?",
        choices: ["Because of the father's work", "Because Tokyo was too noisy", "To be near the grandmother", "Because of a new school"],
        answerIndex: 0,
        explanation: "The move was because of the father's work (父の仕事の関係です)."
      },
      {
        q: "How does the man at the greengrocer's treat the writer?",
        choices: ["He ignores her", "He gives her free bread", "He remembers her name and asks about dinner", "He asks her to work part-time"],
        answerIndex: 2,
        explanation: "He remembers her name and asks if she has anything for dinner (名前を覚えていて、「おかずはある?」と聞いてくれます)."
      },
      {
        q: "What is one inconvenient thing about the town?",
        choices: ["The people are unfriendly", "Shops close early at night", "There is no station", "The bread is expensive"],
        answerIndex: 1,
        explanation: "The shops close early at night, so shopping after nine is impossible (夜は早くお店が閉まるので)."
      },
      {
        q: "How does the writer feel about the town now?",
        choices: ["She wants to move back to Tokyo immediately", "She may like it more than Tokyo now", "She still feels lonely every day", "She thinks the town is too big"],
        answerIndex: 1,
        explanation: "She may now like life here more than Tokyo (今では東京よりこちらの生活のほうが好きかもしれません)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-60 — The joy of collecting stamps
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-60",
    title: "切手[きって]を集[あつ]める楽[たの]しみ",
    titleReading: "きってをあつめるたのしみ",
    level: "N4",
    summary: "The writer explains how stamp collecting started with his grandfather's album and what the hobby has given him.",
    estMinutes: 4,
    tags: ["hobby", "collection", "letters"],
    body: [
      "私[わたし]の趣味[しゅみ]は、切手[きって]を集[あつ]めることです。始[はじ]めたきっかけは、祖父[そふ]でした。祖父[そふ]は若[わか]い時[とき]、世界中[せかいじゅう]の人[ひと]と手紙[てがみ]のやりとりをしていました。引[ひ]き出[だ]しの中[なか]には、色[いろ]々な国[くに]の切手[きって]が入[はい]ったアルバムがありました。十歳[じゅっさい]の誕生日[たんじょうび]に、祖父[そふ]はそのアルバムをくれました。",
      "切手[きって]集[あつ]めは、思[おも]ったより奥[おく]が深[ふか]いです。切手[きって]には、その国[くに]の歴史[れきし]や文化[ぶんか]が表[あらわ]れています。例[たと]えば、ある国[くに]の古[ふる]い切手[きって]には、船[ふね]や動物[どうぶつ]の絵[え]が描[か]かれていて、調[しら]べるといろいろなことがわかります。友達[ともだち]から「つまらない趣味[しゅみ]だ」と言[い]われたこともありますが、私[わたし]にとっては宝物[たからもの]です。",
      "今[いま]では、三十[さんじゅう]ぐらいの国[くに]の切手[きって]があります。新[あたら]しい切手[きって]を手[て]に入[い]れたときが一番[いちばん]うれしいです。先月[せんげつ]、フランスから来[き]た手紙[てがみ]の切手[きって]を、そっとアルバムに貼[は]りました。祖父[そふ]はもう九十歳[きゅうじゅうさい]ですが、時々[ときどき]「あの国[くに]の切手[きって]はまだあるか」と聞[き]きます。二人[ふたり]で話[はな]す時間[じかん]も、この趣味[しゅみ]の楽[たの]しみの一[ひと]つです。"
    ],
    translation: [
      "My hobby is collecting stamps. The person who got me started was my grandfather. When he was young, my grandfather exchanged letters with people all over the world. In his drawer, there was an album full of stamps from various countries. On my tenth birthday, my grandfather gave me that album.",
      "Stamp collecting is deeper than I thought. Stamps show the history and culture of their countries. For example, an old stamp from one country has pictures of ships and animals drawn on it, and if you look into it, you can learn all kinds of things. A friend once told me it was a boring hobby, but to me it is a treasure.",
      "Now I have stamps from about thirty countries. The happiest moment is when I get a new stamp. Last month, I gently put a stamp from a letter that came from France into my album. My grandfather is already ninety years old, but sometimes he asks me, “Do you still have that country's stamp?” The time we spend talking is also one of the joys of this hobby."
    ],
    questions: [
      {
        q: "Who introduced the writer to stamp collecting?",
        choices: ["A friend at school", "His grandfather", "His father", "A teacher"],
        answerIndex: 1,
        explanation: "The person who started it was his grandfather (始めたきっかけは、祖父でした)."
      },
      {
        q: "What can you learn from stamps, according to the passage?",
        choices: ["Only their price", "How to write letters", "The history and culture of their countries", "Nothing at all"],
        answerIndex: 2,
        explanation: "Stamps show the history and culture of their countries (切手には、その国の歴史や文化が表れています)."
      },
      {
        q: "What did a friend once say about the hobby?",
        choices: ["It was an expensive hobby", "It was a boring hobby", "It was a creative hobby", "It was a popular hobby"],
        answerIndex: 1,
        explanation: "A friend told him it was a boring hobby (「つまらない趣味だ」と言われたこともあります)."
      },
      {
        q: "What does the writer enjoy besides the stamps themselves?",
        choices: ["Selling them online", "Drawing his own stamps", "Traveling abroad", "Talking with his grandfather"],
        answerIndex: 3,
        explanation: "The time spent talking with his grandfather is also one of the joys (二人で話す時間も、この趣味の楽しみの一つです)."
      }
    ]
  }
];
