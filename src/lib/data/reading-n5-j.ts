import type { ReadingPassage } from "@/lib/types";

// N5 reading passages set J (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN5J: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n5-91 — 私の猫 (My cat)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-91",
    title: "私[わたし]の猫[ねこ]",
    titleReading: "わたしのねこ",
    level: "N5",
    summary: "Life with Tama, a white cat with green eyes: long naps, ball games, and company while studying.",
    estMinutes: 3,
    tags: ["pet", "cat", "daily life"],
    body: [
      "私[わたし]の家[いえ]には、猫[ねこ]がいます。名前[なまえ]はタマです。去年[きょねん]、友[とも]だちの家[いえ]の猫[ねこ]が、三[みっ]つの子[こ]どもを生[う]みました。その子[こ]の一人[ひとり]がタマです。タマは白[しろ]い猫[ねこ]です。目[め]は緑[みどり]です。",
      "タマは一日[いちにち]に、たくさん寝[ね]ます。私[わたし]のベッドの上[うえ]や、窓[まど]の近[ちか]くで寝[ね]ます。ボールで遊[あそ]ぶのが好[す]きです。ボールを投[な]げると、速[はや]く走[はし]って取[と]ります。",
      "タマは、私[わたし]が勉強[べんきょう]している時[とき]、机[つくえ]の上[うえ]に来[き]ます。本[ほん]の上[うえ]で寝[ね]ることもあります。困[こま]りますが、可愛[かわ]いので、怒[おこ]りません。夜[よる]、私[わたし]の足[あし]の近[ちか]くで寝[ね]ます。タマは私[わたし]のかわいい家族[かぞく]です。"
    ],
    translation: [
      "There is a cat at my house. Her name is Tama. Last year, my friend's cat had three kittens. One of them is Tama. Tama is a white cat. Her eyes are green.",
      "Tama sleeps a lot during the day. She sleeps on my bed or near the window. She likes playing with a ball. When I throw the ball, she runs fast and gets it.",
      "When I am studying, Tama comes onto my desk. Sometimes she sleeps on my book. It is troublesome, but she is cute, so I do not get angry. At night, she sleeps near my feet. Tama is my cute family member."
    ],
    questions: [
      {
        q: "What kind of pet does the narrator have?",
        choices: ["A dog", "A bird", "A cat", "A rabbit"],
        answerIndex: 2,
        explanation: "The narrator has a cat (家には、猫がいます)."
      },
      {
        q: "Where did Tama come from?",
        choices: ["A pet shop", "A friend's cat's kittens", "The street", "A park"],
        answerIndex: 1,
        explanation: "Tama is one of the friend's cat's three kittens (友だちの家の猫が…生みました。その子の一人がタマです)."
      },
      {
        q: "What color are Tama's eyes?",
        choices: ["Blue", "Brown", "Green", "Black"],
        answerIndex: 2,
        explanation: "Tama's eyes are green (目は緑です)."
      },
      {
        q: "What does Tama do when the narrator studies?",
        choices: ["Sleeps near the feet", "Plays with a ball", "Comes onto the desk", "Goes outside"],
        answerIndex: 2,
        explanation: "Tama comes onto the desk while the narrator studies (勉強している時、机の上に来ます)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-92 — ピアノのレッスン (Piano lessons)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-92",
    title: "ピアノのレッスン",
    titleReading: "ピアノのレッスン",
    level: "N5",
    summary: "Wednesday piano lessons with a strict but kind teacher, daily thirty-minute practice, and a first recital.",
    estMinutes: 3,
    tags: ["music", "piano", "hobby"],
    body: [
      "私[わたし]は水曜日[すいようび]の午後[ごご]、ピアノのレッスンに行[い]きます。先生[せんせい]は佐藤[さとう]先生[せんせい]です。先生[せんせい]は厳[きび]しいです。でも、やさしいところもあります。間違[まちが]えても、怒[おこ]りません。「もう一度[いちど]やってみましょう」と言[い]います。",
      "家[いえ]では、毎日[まいにち]三十分[さんじゅっぷん]練習[れんしゅう]します。私[わたし]の家[いえ]にはピアノがあります。リビングにピアノがあります。最初[さいしょ]は、指[ゆび]が痛[いた]くなりました。今[いま]は大丈夫[だいじょうぶ]です。好[す]きな曲[きょく]は、静[しず]かな曲[きょく]です。",
      "来月[らいげつ]、初[はじ]めて発表会[はっぴょうかい]があります。先生[せんせい]が選[えら]んでくれた曲[きょく]を弾[ひ]きます。少[すこ]し緊張[きんちょう]します。毎日[まいにち]、がんばって練習[れんしゅう]します。家族[かぞく]が聞[き]きに来[き]てくれます。いい演奏[えんそう]がしたいです。"
    ],
    translation: [
      "On Wednesday afternoons, I go to piano lessons. The teacher is Ms. Sato. She is strict. But she also has a kind side. Even when I make mistakes, she does not get angry. She says, \"Let's try it one more time.\"",
      "At home, I practice thirty minutes every day. There is a piano in my house. It is in the living room. At first, my fingers hurt. Now it is fine. My favorite piece is a quiet piece.",
      "Next month, I will have my first recital. I will play the piece my teacher chose for me. I am a little nervous. I practice hard every day. My family will come to listen. I want to give a good performance."
    ],
    questions: [
      {
        q: "When does the narrator go to piano lessons?",
        choices: ["Monday afternoon", "Wednesday afternoon", "Friday afternoon", "Sunday morning"],
        answerIndex: 1,
        explanation: "Lessons are on Wednesday afternoons (水曜日の午後…レッスンに行きます)."
      },
      {
        q: "What does the teacher say when the narrator makes a mistake?",
        choices: ["She gets angry", "\"Stop playing\"", "\"Let's try it one more time\"", "\"Go home\""],
        answerIndex: 2,
        explanation: "She says \"Let's try it one more time\" (「もう一度やってみましょう」と言います)."
      },
      {
        q: "How long does the narrator practice at home every day?",
        choices: ["Ten minutes", "Twenty minutes", "Thirty minutes", "One hour"],
        answerIndex: 2,
        explanation: "They practice thirty minutes every day (毎日三十分練習します)."
      },
      {
        q: "What will happen next month?",
        choices: ["A test", "The first recital", "A holiday", "A new piano"],
        answerIndex: 1,
        explanation: "The first recital is next month (来月、初めて発表会があります)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-93 — 家族でピクニック (A family picnic)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-93",
    title: "家族[かぞく]でピクニック",
    titleReading: "かぞくでピクニック",
    level: "N5",
    summary: "A November picnic on a nearby hill: sandwiches, frisbee with dad, a nap on the grass, and a family photo.",
    estMinutes: 3,
    tags: ["picnic", "family", "autumn"],
    body: [
      "十一月[じゅういちがつ]の日曜日[にちようび]、家族[かぞく]でピクニックに行[い]きました。行[い]き先[さき]は、近[ちか]くの丘[おか]です。お父[とう]さんが車[くるま]を運転[うんてん]しました。三十分[さんじゅっぷん]ぐらいでした。空[そら]は青[あお]くて、気持[きも]ちがよかったです。",
      "お母[かあ]さんがサンドイッチを作[つく]りました。卵[たまご]とハムのサンドイッチです。私[わたし]はジュースを運[はこ]びました。妹[いもうと]はシートを広[ひろ]げました。",
      "食[た]べた後[あと]、みんなでフリスビーで遊[あそ]びました。お父[とう]さんはフリスビーが上手[じょうず]です。その後[あと]、私[わたし]は芝生[しばふ]の上[うえ]で昼寝[ひるね]しました。風[かぜ]が気持[きも]ちよかったです。帰[かえ]る前[まえ]に、家族[かぞく]全員[ぜんいん]で写真[しゃしん]を撮[と]りました。秋[あき]の色[いろ]が、写真[しゃしん]にきれいに写[うつ]りました。"
    ],
    translation: [
      "On a Sunday in November, my family went on a picnic. We went to a nearby hill. My father drove the car. It took about thirty minutes. The sky was blue and the feeling was great.",
      "My mother made sandwiches. Egg and ham sandwiches. I carried the juice. My little sister spread out the sheet.",
      "After eating, we all played frisbee. My father is good at frisbee. After that, I took a nap on the grass. The wind felt good. Before going home, we took a photo of the whole family. The autumn colors came out beautifully in the photo."
    ],
    questions: [
      {
        q: "Where did the family go for the picnic?",
        choices: ["To the beach", "To a nearby hill", "To a park in town", "To grandma's house"],
        answerIndex: 1,
        explanation: "They went to a nearby hill (行き先は、近くの丘です)."
      },
      {
        q: "How long was the drive?",
        choices: ["About fifteen minutes", "About thirty minutes", "About one hour", "About two hours"],
        answerIndex: 1,
        explanation: "It took about thirty minutes (三十分ぐらいでした)."
      },
      {
        q: "What did the mother make?",
        choices: ["Onigiri", "Curry", "Sandwiches", "Salad"],
        answerIndex: 2,
        explanation: "The mother made sandwiches (お母さんがサンドイッチを作りました)."
      },
      {
        q: "What did the narrator do after eating?",
        choices: ["Swam", "Took a nap on the grass", "Read a book", "Washed dishes"],
        answerIndex: 1,
        explanation: "The narrator took a nap on the grass (芝生の上で昼寝しました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-94 — 書道の教室 (Calligraphy class)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-94",
    title: "書道[しょどう]の教室[きょうしつ]",
    titleReading: "しょどうのきょうしつ",
    level: "N5",
    summary: "Saturday calligraphy class: brush, ink, slow strokes, the character 'dream', and an upcoming exhibition.",
    estMinutes: 3,
    tags: ["calligraphy", "hobby", "culture"],
    body: [
      "土曜日[どようび]の朝[あさ]、私[わたし]は書道[しょどう]の教室[きょうしつ]へ行[い]きます。教室[きょうしつ]は、駅[えき]の近[ちか]くにあります。机[つくえ]の上[うえ]に、筆[ふで]と墨[すみ]と紙[かみ]があります。まず、手[て]を洗[あら]います。",
      "先生[せんせい]は、ゆっくり書[か]くと言[い]います。書[か]く前[まえ]に、深[ふか]く息[いき]をします。ゆっくり、一画[いっかく]ずつ書[か]きます。手[て]が少[すこ]し動[うご]いて、失敗[しっぱい]することもあります。でも、集中[しゅうちゅう]すると、気持[きも]ちがいいです。",
      "先月[せんげつ]、私[わたし]は「夢[ゆめ]」という字[じ]を書[か]きました。先生[せんせい]は「とても上手[じょうず]です」と言[い]ってくれました。来月[らいげつ]、教室[きょうしつ]の展示会[てんじかい]があります。私[わたし]の字[じ]も出[だ]します。お母[かあ]さんも見[み]に来[き]ます。うれしいです。"
    ],
    translation: [
      "On Saturday mornings, I go to calligraphy class. The classroom is near the station. On the desk, there are a brush, ink, and paper. First, I wash my hands.",
      "The teacher says to write slowly. Before writing, I take a deep breath. I write slowly, stroke by stroke. Sometimes my hand moves a little and I fail. But when I concentrate, it feels good.",
      "Last month, I wrote the character 'dream'. The teacher said to me, \"Very good.\" Next month, there is a class exhibition. My writing will be shown too. My mother will come to see it. I am happy."
    ],
    questions: [
      {
        q: "When does the narrator go to calligraphy class?",
        choices: ["Saturday morning", "Sunday morning", "Wednesday evening", "Friday evening"],
        answerIndex: 0,
        explanation: "It is on Saturday mornings (土曜日の朝…教室へ行きます)."
      },
      {
        q: "What is on the desk in the classroom?",
        choices: ["A brush, ink, and paper", "A pencil and notebook", "A computer", "Books"],
        answerIndex: 0,
        explanation: "There are a brush, ink, and paper (机の上に、筆と墨と紙があります)."
      },
      {
        q: "What does the teacher say about writing?",
        choices: ["Write fast", "Write slowly", "Write big", "Write many times"],
        answerIndex: 1,
        explanation: "The teacher says to write slowly (先生は、ゆっくり書くと言います)."
      },
      {
        q: "What character did the narrator write last month?",
        choices: ["'Spring'", "'Dream'", "'Mountain'", "'Friend'"],
        answerIndex: 1,
        explanation: "They wrote the character 'dream' (「夢」という字を書きました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-95 — 水族館へ行く (Going to the aquarium)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-95",
    title: "水族館[すいぞくかん]へ行[い]く",
    titleReading: "すいぞくかんへいく",
    level: "N5",
    summary: "A rainy Sunday at the aquarium: big tanks, glowing jellyfish, a dolphin show, and a souvenir key holder.",
    estMinutes: 3,
    tags: ["aquarium", "animals", "friends"],
    body: [
      "先週[せんしゅう]の日曜日[にちようび]、雨[あめ]でした。だから、友[とも]だちと水族館[すいぞくかん]へ行[い]きました。水族館[すいぞくかん]は海[うみ]の近[ちか]くにあります。中[なか]は暗[くら]くて、涼[すず]しいです。",
      "大[おお]きい水槽[すいそう]があります。中[なか]に、大[おお]きい魚[さかな]がたくさんいます。サメもいます。私[わたし]はクラゲが一番[いちばん]好[す]きです。クラゲはゆっくり泳[およ]いでいます。青[あお]い光[ひかり]の中[なか]で、とてもきれいです。",
      "午後[ごご]二[に]時[じ]に、イルカのショーがありました。イルカは高[たか]くジャンプしました。みんな「わあ！」と言[い]いました。ペンギンも見[み]ました。ペンギンは、よちよち歩[ある]きます。可愛[かわ]かったです。お土産[おみやげ]に、クラゲのキーホルダーを買[か]いました。"
    ],
    translation: [
      "Last Sunday, it was raining. So my friend and I went to the aquarium. The aquarium is near the sea. Inside is dark and cool.",
      "There is a big tank. There are many big fish in it. There are sharks too. I like the jellyfish the best. The jellyfish swim slowly. In the blue light, they are very beautiful.",
      "At two in the afternoon, there was a dolphin show. The dolphins jumped high. Everyone said, \"Wow!\" We also saw penguins. The penguins waddle when they walk. They were cute. As a souvenir, I bought a jellyfish key holder."
    ],
    questions: [
      {
        q: "Why did they go to the aquarium?",
        choices: ["It was a holiday", "It was raining", "It was hot", "A friend invited them"],
        answerIndex: 1,
        explanation: "It was raining, so they went (雨でした。だから…行きました)."
      },
      {
        q: "What sea creature does the narrator like best?",
        choices: ["Sharks", "Dolphins", "Jellyfish", "Penguins"],
        answerIndex: 2,
        explanation: "The narrator likes jellyfish the best (私はクラゲが一番好きです)."
      },
      {
        q: "What did the dolphins do in the show?",
        choices: ["Sang songs", "Jumped high", "Swam away", "Slept"],
        answerIndex: 1,
        explanation: "The dolphins jumped high (イルカは高くジャンプしました)."
      },
      {
        q: "What did the narrator buy as a souvenir?",
        choices: ["A penguin toy", "A fish key holder", "A jellyfish key holder", "A book"],
        answerIndex: 2,
        explanation: "They bought a jellyfish key holder (クラゲのキーホルダーを買いました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-96 — 学校の給食 (School lunch)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-96",
    title: "学校[がっこう]の給食[きゅうしょく]",
    titleReading: "がっこうのきゅうしょく",
    level: "N5",
    summary: "School lunch life: serving duty in white clothes, Tuesday's curry, milk, fruit, and eating foods you disliked.",
    estMinutes: 3,
    tags: ["school", "food", "daily life"],
    body: [
      "私[わたし]の学校[がっこう]には給食[きゅうしょく]があります。給食[きゅうしょく]は、学校[がっこう]でみんなが食[た]べる昼[ひる]ご飯[はん]です。メニューは毎日[まいにち]違[ちが]います。先生[せんせい]は「よくかんで食[た]べましょう」と言[い]います。",
      "給食[きゅうしょく]当番[とうばん]は、楽[たの]しい仕事[しごと]です。当番[とうばん]の日[ひ]、白[しろ]い服[ふく]を着[き]ます。みんなに、ご飯[はん]やおかずを配[くば]ります。「多[おお]めにください」と言[い]う友[とも]だちもいます。みんなで運[はこ]んで、机[つくえ]の上[うえ]に置[お]きます。",
      "私[わたし]の好[す]きな給食[きゅうしょく]は、火曜日[かようび]のカレーです。カレーの日[ひ]は、みんな楽[たの]しみです。牛乳[ぎゅうにゅう]と一[いっ]緒[しょ]に食[た]べます。デザートはフルーツです。給食[きゅうしょく]のおかげで、嫌[きら]いな物[もの]も食[た]べられます。"
    ],
    translation: [
      "My school has school lunch. School lunch is the lunch that everyone eats at school. The menu is different every day. The teacher says, \"Chew well and eat.\"",
      "Lunch duty is a fun job. On duty days, I wear white clothes. I serve rice and side dishes to everyone. Some friends say, \"A big portion, please.\" We carry it together and put it on the desks.",
      "My favorite school lunch is Tuesday's curry. On curry day, everyone looks forward to it. I eat it together with milk. Dessert is fruit. Thanks to school lunch, I can now eat things I used to dislike."
    ],
    questions: [
      {
        q: "What is school lunch?",
        choices: ["A lunch everyone eats at school", "A lunch from home", "A restaurant lunch", "A breakfast"],
        answerIndex: 0,
        explanation: "School lunch is the lunch everyone eats at school (学校でみんなが食べる昼ご飯です)."
      },
      {
        q: "What does the narrator wear on duty days?",
        choices: ["White clothes", "A blue hat", "An apron only", "A jacket"],
        answerIndex: 0,
        explanation: "They wear white clothes on duty days (白い服を着ます)."
      },
      {
        q: "Which day's lunch does the narrator like best?",
        choices: ["Monday's fish", "Tuesday's curry", "Wednesday's rice", "Friday's bread"],
        answerIndex: 1,
        explanation: "Their favorite is Tuesday's curry (好きな給食は、火曜日のカレーです)."
      },
      {
        q: "What change happened thanks to school lunch?",
        choices: ["The narrator got taller", "The narrator can eat disliked foods", "The narrator became a good cook", "The narrator wakes up early"],
        answerIndex: 1,
        explanation: "Thanks to school lunch, they can eat disliked foods now (嫌いな物も食べられます)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-97 — 冬休みの計画 (Winter vacation plans)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-97",
    title: "冬休[ふゆやす]みの計画[けいかく]",
    titleReading: "ふゆやすみのけいかく",
    level: "N5",
    summary: "Two winter weeks planned in a notebook: homework first, family gathering at grandma's, and a January ski trip.",
    estMinutes: 3,
    tags: ["winter", "plans", "holiday"],
    body: [
      "来週[らいしゅう]から、冬[ふゆ]休[やす]みです。二週間[にしゅうかん]あります。楽[たの]しみです。計画[けいかく]をノートに書[か]きました。最初[さいしょ]に、宿題[しゅくだい]をします。宿題[しゅくだい]が終[お]わってから、遊[あそ]びます。お母[かあ]さんとの約束[やくそく]です。",
      "十二月[じゅうにがつ]三十日[さんじゅうにち]に、おばあさんの家[いえ]へ行[い]きます。大[おお]きい家[いえ]に、みんな集[あつ]まります。いとこも来[き]ます。いっしょに、お餅[もち]を食[た]べます。おばあさんは、料[りょう]理[り]がとても上手[じょうず]です。",
      "一月[いちがつ]に、家族[かぞく]でスキーに行[い]く計画[けいかく]です。私[わたし]はスキーができます。妹[いもうと]はまだできません。だから、教[おし]えてあげます。雪[ゆき]の山[やま]はきれいです。寒[さむ]いですが、楽[たの]しいです。帰[かえ]ったら、友[とも]だちに話[はな]したいです。"
    ],
    translation: [
      "Winter vacation starts next week. It is two weeks long. I am looking forward to it. I wrote my plan in a notebook. First, I will do my homework. After finishing my homework, I will play. That is the promise with my mother.",
      "On December 30, we will go to my grandmother's house. Everyone will gather at the big house. My cousins will come too. We will eat rice cakes together. My grandmother is very good at cooking.",
      "In January, my family plans to go skiing. I can ski. My little sister cannot yet. So I will teach her. Snowy mountains are beautiful. It is cold, but fun. When I come back, I want to tell my friends about it."
    ],
    questions: [
      {
        q: "What does the narrator do first in winter vacation?",
        choices: ["Goes skiing", "Does homework", "Visits grandma", "Sleeps late"],
        answerIndex: 1,
        explanation: "First they do their homework (最初に、宿題をします)."
      },
      {
        q: "When will they go to grandma's house?",
        choices: ["December 25", "January 1", "December 30", "January 5"],
        answerIndex: 2,
        explanation: "They go on December 30 (十二月三十日に…行きます)."
      },
      {
        q: "Who will come to grandma's house?",
        choices: ["Only the family", "Cousins too", "Classmates", "Neighbors"],
        answerIndex: 1,
        explanation: "Cousins will come too (いとこも来ます)."
      },
      {
        q: "What will the narrator teach the little sister?",
        choices: ["Skiing", "Reading", "Cooking", "Piano"],
        answerIndex: 0,
        explanation: "They will teach her skiing (妹はまだできません。だから、教えてあげます)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-98 — 新学期のはじまり (The start of the new term)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-98",
    title: "新[しん]学期[がっき]のはじまり",
    titleReading: "しんがっきのはじまり",
    level: "N5",
    summary: "April, a new classroom on the second floor, a friendly new neighbor, and three goals for the year.",
    estMinutes: 3,
    tags: ["school", "spring", "new term"],
    body: [
      "四月[しがつ]になりました。日本[にほん]では、四月[しがつ]が新[しん]学期[がっき]のはじまりです。学校[がっこう]に桜[さくら]の花[はな]が咲[さ]いています。教室[きょうしつ]が変[か]わりました。三[さん]年生[ねんせい]の教室[きょうしつ]は二[に]階[かい]です。階段[かいだん]で上[あ]がります。",
      "クラスも変[か]わりました。新[あたら]しいクラスには、知[し]っている友[とも]だちが四人[よにん]います。でも、初[はじ]めて会[あ]う人[ひと]もたくさんいます。最初[さいしょ]は少[すこ]し不安[ふあん]でした。でも、隣[となり]の席[せき]の健太[けんた]くんが「よろしく」と言[い]ってくれました。すぐ友[とも]だちになりました。",
      "新[しん]学期[がっき]の目標[もくひょう]は三[みっ]つです。朝[あさ]早[はや]く起[お]きること。宿題[しゅくだい]を忘[わす]れないこと。新[あたら]しい友[とも]だちをたくさん作[つく]ることです。先生[せんせい]も、新[あたら]しい山口[やまぐち]先生[せんせい]です。楽[たの]しい一年[いちねん]にしたいです。"
    ],
    translation: [
      "It became April. In Japan, April is the start of the new school term. Cherry blossoms are blooming at school. My classroom changed. The third-year classroom is on the second floor. I go up by the stairs.",
      "My class also changed. In my new class, there are four friends I know. But there are also many people I meet for the first time. At first, I was a little anxious. But Kenta, who sits next to me, said, \"Nice to meet you.\" We became friends right away.",
      "My goals for the new term are three: to wake up early in the morning, not to forget my homework, and to make many new friends. My teacher is also new — Mr. Yamaguchi. I want to make it a fun year."
    ],
    questions: [
      {
        q: "When does the new school term start in Japan?",
        choices: ["In January", "In April", "In September", "In June"],
        answerIndex: 1,
        explanation: "April is the start of the new term in Japan (日本では、四月が新学期のはじまりです)."
      },
      {
        q: "Where is the narrator's new classroom?",
        choices: ["On the first floor", "On the second floor", "On the third floor", "Outside"],
        answerIndex: 1,
        explanation: "The third-year classroom is on the second floor (三年生の教室は二階です)."
      },
      {
        q: "How many friends does the narrator know in the new class?",
        choices: ["Two", "Three", "Four", "Five"],
        answerIndex: 2,
        explanation: "There are four friends they know (知っている友だちが四人います)."
      },
      {
        q: "What is one of the narrator's goals?",
        choices: ["To skip homework", "To make many new friends", "To change schools", "To stop waking early"],
        answerIndex: 1,
        explanation: "One goal is to make many new friends (新しい友だちをたくさん作ることです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-99 — 日曜日の釣り (Sunday fishing)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-99",
    title: "日曜日[にちようび]の釣[つ]り",
    titleReading: "にちようびのつり",
    level: "N5",
    summary: "A quiet Sunday fishing trip with dad: a cold clean river, waiting, a small catch, and grilled fish for lunch.",
    estMinutes: 3,
    tags: ["fishing", "family", "nature"],
    body: [
      "日曜日[にちようび]、お父[とう]さんと釣[つ]りに行[い]きました。家[いえ]から遠[とお]くない川[かわ]です。朝[あさ]の六時[ろくじ]に出[で]かけました。釣[つ]り竿[ざお]と、バケツを持[も]ちました。川[かわ]の水[みず]は冷[つめ]たくて、きれいでした。",
      "釣[つ]りは、静[しず]かに待[ま]つスポーツです。魚[さかな]が来[き]るまで、あまり動[うご]けません。十分[じゅっぷん]、二十分[にじゅっぷん]、長[なが]いです。でも、私[わたし]の竿[ざお]が動[うご]きました。「来[き]た！」小[ちい]さい魚[さかな]でした。お父[とう]さんは、大[おお]きい魚[さかな]を二[に]匹[ひき]釣[つ]りました。",
      "お昼[ひる]、釣[つ]った魚[さかな]を焼[や]いて食[た]べました。塩[しお]をつけて焼[や]きます。小[ちい]さい魚[さかな]は、骨[ほね]が多[おお]いです。でも、味[あじ]はとても良[よ]かったです。午後[ごご]は、川[かわ]の石[いし]の上[うえ]で、少[すこ]し休[やす]みました。水[みず]の音[おと]が、気持[きも]ちよかったです。また来月[らいげつ]、来[き]たいです。"
    ],
    translation: [
      "On Sunday, I went fishing with my father. We went to a river not far from our house. We left at six in the morning. We took fishing rods and a bucket. The river water was cold and clean.",
      "Fishing is a sport of waiting quietly. You cannot move much until the fish come. Ten minutes, twenty minutes — it is long. But my rod moved. \"One came!\" It was a small fish. My father caught two big fish.",
      "At noon, we grilled and ate the fish we caught. We put salt on them and grilled them. The small fish had many bones. But the taste was very good. In the afternoon, we rested a little on the rocks by the river. The sound of the water felt good. I want to come again next month."
    ],
    questions: [
      {
        q: "What time did they leave in the morning?",
        choices: ["At 5:00", "At 6:00", "At 7:00", "At 8:00"],
        answerIndex: 1,
        explanation: "They left at six in the morning (朝の六時に出かけました)."
      },
      {
        q: "What did they bring?",
        choices: ["Fishing rods and a bucket", "A tent and food", "A boat", "Only a camera"],
        answerIndex: 0,
        explanation: "They took fishing rods and a bucket (釣り竿と、バケツを持ちました)."
      },
      {
        q: "How many fish did the father catch?",
        choices: ["One big fish", "Two big fish", "Three small fish", "None"],
        answerIndex: 1,
        explanation: "The father caught two big fish (大きい魚を二匹釣りました)."
      },
      {
        q: "How was the taste of the fish?",
        choices: ["Salty only", "Not good", "Very good", "Spicy"],
        answerIndex: 2,
        explanation: "The taste was very good (味はとても良かったです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-100 — 修学旅行 (School trip)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-100",
    title: "修学旅行[しゅうがくりょこう]",
    titleReading: "しゅうがくりょこう",
    level: "N5",
    summary: "A one-night class trip to Kyoto: an old wooden temple, group photos, a ryokan stay, and talking until midnight.",
    estMinutes: 3,
    tags: ["school trip", "kyoto", "friends"],
    body: [
      "今週[こんしゅう]、学校[がっこう]の修学旅行[しゅうがくりょこう]がありました。京都[きょうと]へ行[い]きました。一泊[いっぱく]の旅行[りょこう]です。新幹線[しんかんせん]に乗[の]りました。クラスのみんなと行[い]きました。とても楽[たの]しみでした。",
      "最初[さいしょ]の日[ひ]、大[おお]きいお寺[てら]へ行[い]きました。木[き]で作[つく]った建物[たてもの]です。とても古[ふる]くて、大[おお]きいです。中[なか]には、金色[こんじき]の物[もの]もあります。写真[しゃしん]をたくさん撮[と]りました。グループで、記念[きねん]写真[しゃしん]も撮[と]りました。",
      "夜[よる]は、旅館[りょかん]に泊[と]まりました。部屋[へや]は、四人[よにん]の部屋[へや]です。晩[ばん]ご飯[はん]の後[あと]、みんなで話[はな]しました。先生[せんせい]は「十一時[じゅういちじ]に寝[ね]てください」と言[い]いました。でも、みんな十二時[じゅうにじ]まで話[はな]していました。次[つぎ]の日[ひ]は、少[すこ]し眠[ねむ]かったです。でも、いい思[おも]い出[で]になりました。"
    ],
    translation: [
      "This week, we had our school trip. We went to Kyoto. It is a one-night trip. We rode the bullet train. I went with everyone in my class. I was really looking forward to it.",
      "On the first day, we went to a big temple. It is a building made of wood. It is very old and big. Inside, there are golden things too. We took many photos. In our groups, we also took memorial photos.",
      "At night, we stayed at a Japanese inn. The room was a four-person room. After dinner, we all talked. The teacher said, \"Please go to sleep at eleven.\" But everyone talked until twelve. The next day, we were a little sleepy. But it became a good memory."
    ],
    questions: [
      {
        q: "Where did the school trip go?",
        choices: ["Tokyo", "Osaka", "Kyoto", "Nagoya"],
        answerIndex: 2,
        explanation: "The trip went to Kyoto (京都へ行きました)."
      },
      {
        q: "What kind of temple did they see?",
        choices: ["A small new temple", "A big old wooden temple", "A golden temple only", "A temple on a mountain"],
        answerIndex: 1,
        explanation: "It was a very old, big building made of wood (木で作った建物です。とても古くて、大きいです)."
      },
      {
        q: "How many people were in one room?",
        choices: ["Two", "Three", "Four", "Five"],
        answerIndex: 2,
        explanation: "The room was for four people (部屋は、四人の部屋です)."
      },
      {
        q: "What did the students do after dinner?",
        choices: ["Slept at eleven", "Talked until twelve", "Played outside", "Studied"],
        answerIndex: 1,
        explanation: "Everyone talked until twelve (みんな十二時まで話していました)."
      }
    ]
  }
];
