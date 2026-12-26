import type { ReadingPassage } from "@/lib/types";

// N5 reading passages set G (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN5G: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n5-61 — 私の妹 (My little sister)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-61",
    title: "私[わたし]の妹[いもうと]",
    titleReading: "わたしのいもうと",
    level: "N5",
    summary: "An introduction to Mika, the narrator's fifteen-year-old sister who loves singing and is very kind.",
    estMinutes: 3,
    tags: ["family", "sister", "people"],
    body: [
      "私[わたし]には妹[いもうと]がいます。名前[なまえ]は美香[みか]です。十五歳[じゅうごさい]で、私[わたし]より二歳[にさい]下[した]です。同[おな]じ学校[がっこう]の二年生[にねんせい]です。元気[げんき]で、いつも笑[わら]っています。",
      "美香[みか]の趣味[しゅみ]は歌[うた]を歌[うた]うことです。毎日[まいにち]、部屋[へや]で音楽[おんがく]を聞[き]いて、歌[うた]います。テレビの歌[うた]の番組[ばんぐみ]が好[す]きです。「将来[しょうらい]、歌手[かしゅ]になりたいです」と言[い]っています。",
      "美香[みか]はやさしい妹[いもうと]です。先週[せんしゅう]、私[わたし]はかぜをひきました。美香[みか]は私[わたし]の部屋[へや]を掃除[そうじ]して、水[みず]を持[も]って来[き]てくれました。私[わたし]はとてもうれしかったです。でも、歌[うた]の声[こえ]は大[おお]きいです。夜[よる]、勉強[べんきょう]の時[とき]は少[すこ]し困[こま]ります。"
    ],
    translation: [
      "I have a little sister. Her name is Mika. She is fifteen, two years younger than me. She is a second-year student at the same school. She is energetic and always laughing.",
      "Mika's hobby is singing. Every day she listens to music in her room and sings. She likes the singing programs on TV. She says, \"I want to become a singer in the future.\"",
      "Mika is a kind sister. Last week, I caught a cold. Mika cleaned my room and brought me water. I was very happy. But her singing voice is loud. At night, when I study, it is a little troublesome."
    ],
    questions: [
      {
        q: "How old is Mika?",
        choices: ["Thirteen", "Fourteen", "Fifteen", "Sixteen"],
        answerIndex: 2,
        explanation: "Mika is fifteen (十五歳で、私より二歳下です)."
      },
      {
        q: "What is Mika's hobby?",
        choices: ["Dancing", "Singing", "Drawing", "Cooking"],
        answerIndex: 1,
        explanation: "Mika's hobby is singing (趣味は歌を歌うことです)."
      },
      {
        q: "What did Mika do when the narrator had a cold?",
        choices: ["She sang a song", "She cleaned the room and brought water", "She went to school for them", "She cooked curry"],
        answerIndex: 1,
        explanation: "She cleaned the room and brought water (部屋を掃除して、水を持って来てくれました)."
      },
      {
        q: "What bothers the narrator at night?",
        choices: ["Mika's loud singing", "The TV", "The rain", "Their homework"],
        answerIndex: 0,
        explanation: "Mika's singing voice is loud, so studying at night is troublesome (歌の声は大きいです。夜、勉強の時は少し困ります)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-62 — 私の好きな先生 (My favorite teacher)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-62",
    title: "私[わたし]の好[す]きな先生[せんせい]",
    titleReading: "わたしのすきなせんせい",
    level: "N5",
    summary: "About Mr. Yamada, a kind math teacher whose classes are fun and who never lets students give up.",
    estMinutes: 3,
    tags: ["school", "teacher", "people"],
    body: [
      "私[わたし]は山田[やまだ]先生[せんせい]が好[す]きです。山田[やまだ]先生[せんせい]は数学[すうがく]の先生[せんせい]です。五十歳[ごじっさい]くらいです。いつも笑顔[えがお]で、やさしいです。",
      "先生[せんせい]の授業[じゅぎょう]はとても分[わ]かりやすいです。難[むずか]しい問題[もんだい]も、ゆっくり教[おし]えてくれます。教室[きょうしつ]でジョークを言[い]います。だから、みんな数学[すうがく]の授業[じゅぎょう]が好[す]きです。",
      "授業[じゅぎょう]の後[あと]で、質問[しつもん]に行[い]く学生[がくせい]もいます。先生[せんせい]は、いつも最後[さいご]まで教[おし]えます。「あきらめないで」と言[い]います。私[わたし]は、この先生[せんせい]のようになりたいです。"
    ],
    translation: [
      "I like Mr. Yamada. Mr. Yamada is the math teacher. He is about fifty years old. He always smiles and is kind.",
      "His classes are very easy to understand. He slowly teaches us even difficult problems. He tells jokes in the classroom. That is why everyone likes math class.",
      "After class, some students go to ask questions. The teacher always teaches them until the end. He says, \"Don't give up.\" I want to become like this teacher."
    ],
    questions: [
      {
        q: "What subject does Mr. Yamada teach?",
        choices: ["English", "Math", "Science", "History"],
        answerIndex: 1,
        explanation: "He is the math teacher (山田先生は数学の先生です)."
      },
      {
        q: "Why does everyone like his class?",
        choices: ["It is easy to understand and fun", "There is no homework", "It is very short", "They watch movies"],
        answerIndex: 0,
        explanation: "The classes are easy to understand and he tells jokes (授業はとても分かりやすいです…ジョークを言います)."
      },
      {
        q: "What does the teacher say to students?",
        choices: ["\"Study harder\"", "\"Don't give up\"", "\"Sit down\"", "\"Goodbye\""],
        answerIndex: 1,
        explanation: "He says \"Don't give up\" (「あきらめないで」と言います)."
      },
      {
        q: "What does the narrator want to do?",
        choices: ["Become a math teacher like him", "Quit math", "Change schools", "Ask fewer questions"],
        answerIndex: 0,
        explanation: "The narrator wants to become like this teacher (この先生のようになりたいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-63 — テニスを始める (Starting tennis)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-63",
    title: "テニスを始[はじ]める",
    titleReading: "テニスをはじめる",
    level: "N5",
    summary: "The narrator joins the school tennis club this month: hard practice, a weekend match, and a new goal.",
    estMinutes: 3,
    tags: ["sports", "tennis", "school"],
    body: [
      "今[こん]月[げつ]から、テニスを始[はじ]めました。学校[がっこう]のテニス部[ぶ]に入[はい]りました。友[とも]だちが「いっしょにやろう」と言[い]いました。だから、入[はい]りました。",
      "毎日[まいにち]の午後[ごご]、コートで練習[れんしゅう]します。ボールを打[う]つのは難[むずか]しいです。まだよく打[う]てません。でも、走[はし]るのは好[す]きです。体[からだ]も元気[げんき]になります。",
      "土曜日[どようび]に、他[ほか]の学校[がっこう]と試合[しあい]をしました。私[わたし]は出[で]ませんでしたが、見[み]に行[い]きました。先輩[せんぱい]はとても上手[じょうず]でした。試合[しあい]は負[ま]けましたが、みんな楽[たの]しかったです。私[わたし]も早[はや]く試合[しあい]に出[で]たいです。"
    ],
    translation: [
      "I started tennis this month. I joined the school tennis club. My friend said, \"Let's do it together.\" So I joined.",
      "Every afternoon, we practice on the court. Hitting the ball is difficult. I still cannot hit it well. But I like running. My body also becomes energetic.",
      "On Saturday, we had a match with another school. I did not play, but I went to watch. The older students were very good. We lost the match, but everyone had fun. I want to play in a match soon too."
    ],
    questions: [
      {
        q: "Why did the narrator join the tennis club?",
        choices: ["A friend invited them", "Their father plays tennis", "They like watching TV", "It was easy"],
        answerIndex: 0,
        explanation: "A friend said \"Let's do it together\" (友だちが「いっしょにやろう」と言いました)."
      },
      {
        q: "What is difficult for the narrator?",
        choices: ["Running", "Hitting the ball", "Waking up early", "Making friends"],
        answerIndex: 1,
        explanation: "Hitting the ball is difficult (ボールを打つのは難しいです)."
      },
      {
        q: "What happened on Saturday?",
        choices: ["They won a match", "They had a match with another school", "They practiced alone", "They quit the club"],
        answerIndex: 1,
        explanation: "They had a match with another school (他の学校と試合をしました)."
      },
      {
        q: "What does the narrator want to do soon?",
        choices: ["Quit the club", "Play in a match", "Buy a new racket", "Teach friends"],
        answerIndex: 1,
        explanation: "They want to play in a match soon (早く試合に出たいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-64 — 夏の海 (The sea in summer)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-64",
    title: "夏[なつ]の海[うみ]",
    titleReading: "なつのうみ",
    level: "N5",
    summary: "A hot August day at the beach with family: swimming, a sand castle, sweet watermelon, and a sunset.",
    estMinutes: 3,
    tags: ["summer", "sea", "family"],
    body: [
      "八月[はちがつ]に、家族[かぞく]で海[うみ]へ行[い]きました。電車[でんしゃ]で一[いっ]時間[じかん]ぐらいかかりました。その日[ひ]はとても暑[あつ]かったです。空[そら]は青[あお]くて、きれいでした。",
      "海[うみ]には人[ひと]がたくさんいました。私[わたし]と兄[あに]は泳[およ]ぎました。水[みず]は冷[つめ]たくて、気持[きも]ちよかったです。妹[いもうと]は砂[すな]でお城[しろ]を作[つく]りました。お城[しろ]は大[おお]きかったです。",
      "お昼[ひる]に、お母[かあ]さんからすいかをもらいました。すいかは甘[あま]くて、とても美味[おい]しかったです。夕方[ゆうがた]、海[うみ]の夕日[ゆうひ]を見[み]ました。オレンジ色[いろ]の海[うみ]はとてもきれいでした。また来年[らいねん]、行[い]きたいです。"
    ],
    translation: [
      "In August, my family went to the sea. It took about an hour by train. That day was very hot. The sky was blue and beautiful.",
      "There were many people at the beach. My older brother and I swam. The water was cold and felt good. My little sister made a castle with sand. The castle was big.",
      "At lunchtime, my mother gave us watermelon. The watermelon was sweet and very delicious. In the evening, we watched the sunset over the sea. The orange sea was very beautiful. I want to go again next year."
    ],
    questions: [
      {
        q: "How did the family go to the sea?",
        choices: ["By car", "By bus", "By train", "By bike"],
        answerIndex: 2,
        explanation: "They went by train (電車で一時間ぐらいかかりました)."
      },
      {
        q: "What did the little sister do?",
        choices: ["Swam in the sea", "Made a sand castle", "Ate watermelon", "Took photos"],
        answerIndex: 1,
        explanation: "The little sister made a castle with sand (妹は砂でお城を作りました)."
      },
      {
        q: "What did they eat at lunchtime?",
        choices: ["Onigiri", "Ramen", "Watermelon", "Ice cream"],
        answerIndex: 2,
        explanation: "They ate watermelon at lunchtime (お昼に…すいかをもらいました)."
      },
      {
        q: "What did they watch in the evening?",
        choices: ["Fireworks", "The sunset", "A movie", "The stars"],
        answerIndex: 1,
        explanation: "In the evening they watched the sunset over the sea (夕方、海の夕日を見ました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-65 — スーパーで買い物 (Shopping at the supermarket)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-65",
    title: "スーパーで買[か]い物[もの]",
    titleReading: "スーパーでかいもの",
    level: "N5",
    summary: "Evening grocery shopping with mother: cheap eggs, a full basket, and curry rice at home.",
    estMinutes: 3,
    tags: ["shopping", "supermarket", "food"],
    body: [
      "昨日[きのう]の夜[よる]、お母[かあ]さんとスーパーへ行[い]きました。スーパーは家[いえ]から歩[ある]いて五分[ごふん]です。夕方[ゆうがた]は人[ひと]がたくさんいます。野菜[やさい]や肉[にく]や魚[さかな]がたくさんあります。",
      "お母[かあ]さんは値段[ねだん]を見[み]ます。安[やす]い物[もの]を買[か]います。今日[きょう]は卵[たまご]が特[とく]に安[やす]かったです。いつも二百円[にひゃくえん]ですが、百[ひゃく]五十[ごじゅう]円[えん]でした。だから、二[ふた]つ買[か]いました。",
      "私[わたし]はカゴを持[も]ちました。牛乳[ぎゅうにゅう]とジュースとアイスを入[い]れました。アイスは私[わたし]の好[す]きな物[もの]です。お会計[かいけい]は三千円[さんぜんえん]でした。家[いえ]に帰[かえ]って、カレーライスを作[つく]りました。とても美味[おい]しかったです。"
    ],
    translation: [
      "Yesterday evening, I went to the supermarket with my mother. The supermarket is a five-minute walk from our house. In the evening, there are many people. There are many vegetables, meat, and fish.",
      "My mother looks at the prices. She buys cheap things. Today, eggs were especially cheap. They are usually 200 yen, but they were 150 yen. So we bought two.",
      "I carried the basket. I put in milk, juice, and ice cream. Ice cream is my favorite thing. The total was 3,000 yen. We went home and made curry rice. It was very delicious."
    ],
    questions: [
      {
        q: "When did they go to the supermarket?",
        choices: ["In the morning", "Yesterday evening", "Last night at ten", "This morning"],
        answerIndex: 1,
        explanation: "They went yesterday evening (昨日の夜、お母さんとスーパーへ行きました)."
      },
      {
        q: "What was especially cheap today?",
        choices: ["Milk", "Juice", "Eggs", "Meat"],
        answerIndex: 2,
        explanation: "Eggs were especially cheap (卵が特に安かったです)."
      },
      {
        q: "What did the narrator put in the basket?",
        choices: ["Eggs and fish", "Milk, juice, and ice cream", "Vegetables and meat", "Bread and cheese"],
        answerIndex: 1,
        explanation: "They put milk, juice, and ice cream in the basket (牛乳とジュースとアイスを入れました)."
      },
      {
        q: "What did they make at home?",
        choices: ["Sushi", "Curry rice", "Soup", "Pancakes"],
        answerIndex: 1,
        explanation: "They made curry rice at home (カレーライスを作りました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-66 — 私の夢 (My dream)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-66",
    title: "私[わたし]の夢[ゆめ]",
    titleReading: "わたしのゆめ",
    level: "N5",
    summary: "The narrator's dream of becoming a nurse like their mother, and studying hard every day for it.",
    estMinutes: 3,
    tags: ["dream", "future", "study"],
    body: [
      "私[わたし]の夢[ゆめ]は看護師[かんごし]になることです。看護師[かんごし]は病院[びょういん]で働[はたら]きます。私[わたし]の母[はは]も看護師[かんごし]です。母[はは]は病気[びょうき]の人[ひと]を手伝[てつだ]います。とてもいい仕事[しごと]だと思[おも]います。",
      "母[はは]は夜[よる]も働[はたら]く時[とき]があります。大変[たいへん]ですが、いつも笑[わら]っています。人[ひと]を助[たす]けるのは、すごいことです。母[はは]は忙[いそが]しいですが、いつも元気[げんき]です。",
      "夢[ゆめ]のために、毎日[まいにち]勉強[べんきょう]します。特[とく]に、理科[りか]と国語[こくご]を勉強[べんきょう]します。テストもがんばります。いつか、母[はは]と同[おな]じ病院[びょういん]で働[はたら]きたいです。がんばります。"
    ],
    translation: [
      "My dream is to become a nurse. Nurses work at hospitals. My mother is also a nurse. She helps sick people. I think it is a very good job.",
      "My mother sometimes works at night. It is hard, but she is always smiling. Helping people is amazing. She is busy but always cheerful.",
      "For my dream, I study every day. Especially, I study science and Japanese. I will do my best on tests too. Someday, I want to work at the same hospital as my mother. I will do my best."
    ],
    questions: [
      {
        q: "What is the narrator's dream?",
        choices: ["To become a teacher", "To become a nurse", "To become a driver", "To become a singer"],
        answerIndex: 1,
        explanation: "The dream is to become a nurse (夢は看護師になることです)."
      },
      {
        q: "Who is a nurse in the narrator's family?",
        choices: ["The father", "The mother", "The sister", "The grandmother"],
        answerIndex: 1,
        explanation: "The mother is also a nurse (私の母も看護師です)."
      },
      {
        q: "What does the mother do?",
        choices: ["She helps sick people", "She teaches math", "She cooks at school", "She drives a bus"],
        answerIndex: 0,
        explanation: "The mother helps sick people (母は病気の人を手伝います)."
      },
      {
        q: "What does the narrator do for the dream?",
        choices: ["Plays tennis every day", "Studies every day", "Watches TV", "Reads many comic books"],
        answerIndex: 1,
        explanation: "They study every day for the dream (夢のために、毎日勉強します)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-67 — 動物園へ行く (Going to the zoo)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-67",
    title: "動物[どうぶつ]園[えん]へ行[い]く",
    titleReading: "どうぶつえんへいく",
    level: "N5",
    summary: "A class trip to the zoo: big elephants, jumping monkeys, cute pandas, and lunch at the zoo restaurant.",
    estMinutes: 3,
    tags: ["zoo", "animals", "school trip"],
    body: [
      "先週[せんしゅう]の金曜日[きんようび]、学校[がっこう]で動物園[どうぶつえん]へ行[い]きました。クラスみんなでバスで行[い]きました。天気[てんき]はよかったです。動物園[どうぶつえん]はとても大[おお]きかったです。",
      "最初[さいしょ]に、ゾウを見[み]ました。ゾウはとても大[おお]きいです。鼻[はな]が長[なが]いです。それから、猿[さる]を見[み]ました。猿[さる]は木[き]の上[うえ]で、ジャンプしていました。面白[おもしろ]かったです。",
      "私[わたし]の好[す]きな動物[どうぶつ]はパンダです。白[しろ]くて、黒[くろ]いです。パンダはゆっくり竹[たけ]を食[た]べていました。とても可愛[かわ]かったです。お昼[ひる]に、みんなで動物園[どうぶつえん]のレストランで食[た]べました。また行[い]きたいです。"
    ],
    translation: [
      "Last Friday, our school went to the zoo. Our whole class went by bus. The weather was good. The zoo was very big.",
      "First, we saw elephants. Elephants are very big. Their noses are long. Then we saw monkeys. The monkeys were jumping in the trees. It was funny.",
      "My favorite animal is the panda. It is white and black. The panda was slowly eating bamboo. It was very cute. At lunch, we all ate at the zoo's restaurant. I want to go again."
    ],
    questions: [
      {
        q: "How did the class go to the zoo?",
        choices: ["By train", "By bus", "On foot", "By bike"],
        answerIndex: 1,
        explanation: "The class went by bus (クラスみんなでバスで行きました)."
      },
      {
        q: "What animal did they see first?",
        choices: ["Monkeys", "Pandas", "Elephants", "Birds"],
        answerIndex: 2,
        explanation: "They saw elephants first (最初に、ゾウを見ました)."
      },
      {
        q: "What were the monkeys doing?",
        choices: ["Sleeping", "Eating bamboo", "Jumping in the trees", "Swimming"],
        answerIndex: 2,
        explanation: "The monkeys were jumping in the trees (猿は木の上で、ジャンプしていました)."
      },
      {
        q: "What is the narrator's favorite animal?",
        choices: ["The elephant", "The monkey", "The panda", "The tiger"],
        answerIndex: 2,
        explanation: "The favorite animal is the panda (好きな動物はパンダです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-68 — 音楽が好き (I like music)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-68",
    title: "音楽[おんがく]が好[す]き",
    titleReading: "おんがくがすき",
    level: "N5",
    summary: "The narrator loves music, prefers quiet songs at night, and is learning guitar with a Saturday lesson.",
    estMinutes: 3,
    tags: ["music", "hobby", "guitar"],
    body: [
      "私[わたし]は音楽[おんがく]が大好[だいす]きです。毎日[まいにち]、電車[でんしゃ]の中[なか]で音楽[おんがく]を聞[き]きます。日本[にほん]の歌[うた]も、外国[がいこく]の歌[うた]も聞[き]きます。外国[がいこく]の歌[うた]はまだ分[わ]かりませんが、好[す]きです。",
      "好[す]きな歌[うた]は、静[しず]かな歌[うた]です。夜[よる]、寝[ね]る前[まえ]に聞[き]きます。気持[きも]ちが静[しず]かになります。妹[いもうと]は元気[げんき]な歌[うた]が好[す]きです。二人[ふたり]でよく話[はな]します。",
      "先月[せんげつ]から、ギターを習[なら]っています。毎週[まいしゅう]土曜日[どようび]にレッスンがあります。まだ少[すこ]ししかできません。でも、毎日[まいにち]十分[じゅっぷん]練習[れんしゅう]します。いつか、歌[うた]いながらギターを弾[ひ]きたいです。"
    ],
    translation: [
      "I love music. Every day I listen to music on the train. I listen to both Japanese and foreign songs. I cannot understand foreign songs yet, but I like them.",
      "The songs I like are quiet songs. I listen to them at night before sleeping. My feelings become calm. My little sister likes energetic songs. We often talk about it.",
      "Since last month, I have been learning guitar. I have a lesson every Saturday. I can still play only a little. But I practice ten minutes every day. Someday, I want to play guitar while singing."
    ],
    questions: [
      {
        q: "Where does the narrator listen to music every day?",
        choices: ["At school", "On the train", "In the park", "At the cafe"],
        answerIndex: 1,
        explanation: "They listen on the train every day (毎日、電車の中で音楽を聞きます)."
      },
      {
        q: "What kind of songs does the narrator like?",
        choices: ["Loud songs", "Quiet songs", "Old songs", "Funny songs"],
        answerIndex: 1,
        explanation: "They like quiet songs (好きな歌は、静かな歌です)."
      },
      {
        q: "When did the narrator start learning guitar?",
        choices: ["Last year", "Last month", "Last week", "Two years ago"],
        answerIndex: 1,
        explanation: "They started last month (先月から、ギターを習っています)."
      },
      {
        q: "How long does the narrator practice every day?",
        choices: ["Ten minutes", "Thirty minutes", "One hour", "Two hours"],
        answerIndex: 0,
        explanation: "They practice ten minutes every day (毎日十分練習します)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-69 — 引っ越し (Moving)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-69",
    title: "引[ひ]っ越[こ]し",
    titleReading: "ひっこし",
    level: "N5",
    summary: "The family moves to a new, bigger apartment: heavy boxes, a kind neighbor, and getting used to a new home.",
    estMinutes: 3,
    tags: ["moving", "home", "family"],
    body: [
      "先週[せんしゅう]、家族[かぞく]で引[ひ]っ越[こ]しをしました。新[あたら]しい家[いえ]は、駅[えき]から十分[じゅっぷん]の所[ところ]です。前[まえ]の家[いえ]より近[ちか]いです。部屋[へや]も大[おお]きくなりました。",
      "土曜日[どようび]、たくさんの箱[はこ]を運[はこ]びました。本[ほん]は重[おも]かったです。お父[とう]さんとお母[かあ]さんは大変[たいへん]でした。私[わたし]は、自分[じぶん]の机[つくえ]を運[はこ]びました。軽[かる]い机[つくえ]です。",
      "新[あたら]しい町[まち]は静[しず]かです。近[ちか]くに公園[こうえん]とスーパーがあります。隣[となり]の人[ひと]は「こんにちは」と言[い]ってくれました。夜[よる]、新[あたら]しい部屋[へや]で寝[ね]ました。まだ慣[な]れませんが、いい家[いえ]です。"
    ],
    translation: [
      "Last week, our family moved. The new house is about ten minutes from the station. It is closer than our old house. The rooms also became bigger.",
      "On Saturday, we carried many boxes. The books were heavy. My father and mother had a hard time. I carried my own desk. It is a light desk.",
      "The new town is quiet. There is a park and a supermarket nearby. The neighbor said \"Hello\" to us. At night, I slept in my new room. I am not used to it yet, but it is a good house."
    ],
    questions: [
      {
        q: "When did the family move?",
        choices: ["Last month", "Last week", "Yesterday", "Two weeks ago"],
        answerIndex: 1,
        explanation: "They moved last week (先週、家族で引っ越しをしました)."
      },
      {
        q: "How is the new house different from the old one?",
        choices: ["It is smaller", "It is farther from the station", "It is closer to the station and bigger", "It is in the countryside"],
        answerIndex: 2,
        explanation: "It is closer to the station and the rooms are bigger (駅から十分…前の家より近いです。部屋も大きくなりました)."
      },
      {
        q: "What was heavy to carry?",
        choices: ["The desk", "The clothes", "The books", "The toys"],
        answerIndex: 2,
        explanation: "The books were heavy (本は重かったです)."
      },
      {
        q: "What is near the new house?",
        choices: ["A hospital and a school", "A park and a supermarket", "A cinema and a cafe", "A river"],
        answerIndex: 1,
        explanation: "There is a park and a supermarket nearby (近くに公園とスーパーがあります)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-70 — 初めての飛行機 (My first airplane ride)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-70",
    title: "初[はじ]めての飛行機[ひこうき]",
    titleReading: "はじめてのひこうき",
    level: "N5",
    summary: "The narrator's first flight to Okinawa to visit grandparents: nerves, a window seat, and a beautiful view.",
    estMinutes: 3,
    tags: ["travel", "airplane", "first time"],
    body: [
      "先月[せんげつ]、初[はじ]めて飛行機[ひこうき]に乗[の]りました。家族[かぞく]で沖縄[おきなわ]へ行[い]きました。おじいさんとおばあさんの家[いえ]へ行[い]くためです。空港[くうこう]はとても大[おお]きかったです。少[すこ]し緊張[きんちょう]しました。",
      "飛行機[ひこうき]の中[なか]は、思[おも]ったより狭[せま]かったです。でも、窓[まど]の席[せき]でした。飛行機[ひこうき]が飛[と]び始[はじ]めました。窓[まど]の下[した]に、家[いえ]や道[みち]がとても小[ちい]さく見[み]えました。海[うみ]は青[あお]くて、きれいでした。雲[くも]の上[うえ]は白[しろ]い世界[せかい]でした。",
      "二[に]時間[じかん]ぐらいで、沖縄[おきなわ]に着[つ]きました。おじいさんとおばあさんが待[ま]っていました。飛行機[ひこうき]はあまり怖[こわ]くなかったです。今度[こんど]は、もっと遠[とお]い所[ところ]へ行[い]きたいです。"
    ],
    translation: [
      "Last month, I rode an airplane for the first time. My family went to Okinawa. We went to visit my grandparents' house. The airport was very big. I was a little nervous.",
      "The inside of the airplane was smaller than I thought. But I had a window seat. The airplane started to fly. Under the window, houses and roads looked very small. The sea was blue and beautiful. Above the clouds was a white world.",
      "In about two hours, we arrived in Okinawa. My grandparents were waiting. The airplane was not very scary. Next time, I want to go somewhere even farther."
    ],
    questions: [
      {
        q: "Where did the narrator fly to?",
        choices: ["Tokyo", "Osaka", "Okinawa", "Hokkaido"],
        answerIndex: 2,
        explanation: "They flew to Okinawa (家族で沖縄へ行きました)."
      },
      {
        q: "Why did they go?",
        choices: ["For a school trip", "To visit grandparents", "For a holiday with friends", "For father's work"],
        answerIndex: 1,
        explanation: "They went to the grandparents' house (おじいさんとおばあさんの家へ行くためです)."
      },
      {
        q: "What could the narrator see from the window?",
        choices: ["Only clouds", "Small houses, roads, and the blue sea", "Mountains and rivers", "Birds"],
        answerIndex: 1,
        explanation: "Houses and roads looked very small, and the sea was blue (家や道がとても小さく見えました…海は青くて、きれいでした)."
      },
      {
        q: "How long was the flight?",
        choices: ["About one hour", "About two hours", "About three hours", "About five hours"],
        answerIndex: 1,
        explanation: "It took about two hours (二時間ぐらいで、沖縄に着きました)."
      }
    ]
  }
];
