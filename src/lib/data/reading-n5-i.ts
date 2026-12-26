import type { ReadingPassage } from "@/lib/types";

// N5 reading passages set I (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN5I: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n5-81 — 道に迷った日 (The day I got lost)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-81",
    title: "道[みち]に迷[まよ]った日[ひ]",
    titleReading: "みちにまよったひ",
    level: "N5",
    summary: "The narrator gets lost on the way to a friend's new house, asks a kind old man, and laughs about it over curry.",
    estMinutes: 3,
    tags: ["daily life", "directions", "kindness"],
    body: [
      "先週[せんしゅう]の日曜日[にちようび]、友[とも]だちの新[あたら]しい家[いえ]へ行[い]きました。友[とも]だちは「駅[えき]から五分[ごふん]です」と言[い]いました。でも、道[みち]が分[わ]かりませんでした。十五分[じゅうごふん]ぐらい歩[ある]きました。家[いえ]がたくさんあって、どこがどこか分[わ]かりません。",
      "道[みち]で、おじいさんに聞[き]きました。「すみません、山田[やまだ]さんの家[いえ]はどこですか。」おじいさんは「この道[みち]をまっすぐ行[い]って、二[ふた]つ目[め]の角[かど]を右[みぎ]です」と教[おし]えてくれました。とてもやさしくて、分[わ]かりやすい人[ひと]でした。",
      "十分[じゅっぷん]ぐらいで、友[とも]だちの家[いえ]が見[み]つかりました。友[とも]だちは「遅[おく]いよ！」と笑[わら]いました。私[わたし]は「道[みち]に迷[まよ]ったんだ」と言[い]いました。二人[ふたり]で笑[わら]いました。それから、友[とも]だちのお母[かあ]さんのカレーを食[た]べました。迷[まよ]ったけど、楽[たの]しい日曜日[にちようび]でした。"
    ],
    translation: [
      "Last Sunday, I went to my friend's new house. My friend said, \"It is five minutes from the station.\" But I did not know the way. I walked for about fifteen minutes. There were many houses, and I could not tell which was which.",
      "On the road, I asked an old man. \"Excuse me, where is Mr. Yamada's house?\" The old man taught me: \"Go straight on this road, and turn right at the second corner.\" He was very kind and easy to understand.",
      "In about ten minutes, I found my friend's house. My friend laughed and said, \"You are late!\" I said, \"I got lost.\" We both laughed. Then we ate my friend's mother's curry. Even though I got lost, it was a fun Sunday."
    ],
    questions: [
      {
        q: "Where was the narrator going?",
        choices: ["To school", "To a friend's new house", "To the station", "To a shop"],
        answerIndex: 1,
        explanation: "They were going to the friend's new house (友だちの新しい家へ行きました)."
      },
      {
        q: "Who did the narrator ask for directions?",
        choices: ["A police officer", "A shop worker", "An old man", "A child"],
        answerIndex: 2,
        explanation: "They asked an old man (道で、おじいさんに聞きました)."
      },
      {
        q: "What did the old man say to do?",
        choices: ["Take a bus", "Go straight and turn right at the second corner", "Go back to the station", "Turn left at the first corner"],
        answerIndex: 1,
        explanation: "Go straight and turn right at the second corner (この道をまっすぐ行って、二つ目の角を右です)."
      },
      {
        q: "What did they eat at the friend's house?",
        choices: ["Ramen", "Sushi", "Curry", "Onigiri"],
        answerIndex: 2,
        explanation: "They ate the friend's mother's curry (友だちのお母さんのカレーを食べました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-82 — おじいさんの畑 (Grandfather's vegetable field)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-82",
    title: "おじいさんの畑[はたけ]",
    titleReading: "おじいさんのはたけ",
    level: "N5",
    summary: "A summer visit to grandpa's countryside field: picking tomatoes under the hot sun and tasting fresh vegetables.",
    estMinutes: 3,
    tags: ["family", "farm", "vegetables"],
    body: [
      "夏[なつ]休[やす]みに、おじいさんの家[いえ]へ行[い]きました。おじいさんの家[いえ]は田舎[いなか]にあります。家[いえ]の近[ちか]くに畑[はたけ]があります。おじいさんは毎日[まいにち]、畑[はたけ]で仕事[しごと]をします。野菜[やさい]がとても上手[じょうず]です。",
      "その日[ひ]、おじいさんと畑[はたけ]へ行[い]きました。トマトときゅうりととうもろこしがありました。私[わたし]はトマトを取[と]りました。赤[あか]くて、大[おお]きいトマトです。日[ひ]が強[つよ]くて、暑[あつ]かったです。少[すこ]し疲[つか]れました。",
      "おじいさんは「新[あたら]しい野菜[やさい]は一番[いちばん]美味[おい]しいよ」と言[い]いました。帰[かえ]って、取[と]った野菜[やさい]を食[た]べました。トマトは甘[あま]くて、ジュースみたいでした。スーパーの野菜[やさい]より美味[おい]しかったです。また秋[あき]に行[い]きたいです。"
    ],
    translation: [
      "During summer vacation, I went to my grandfather's house. My grandfather's house is in the countryside. There is a vegetable field near the house. Grandfather works in the field every day. He is very good at growing vegetables.",
      "That day, I went to the field with my grandfather. There were tomatoes, cucumbers, and corn. I picked tomatoes. They were red and big. The sun was strong and it was hot. I got a little tired.",
      "Grandfather said, \"Fresh vegetables are the most delicious.\" Back at the house, we ate the vegetables we picked. The tomatoes were sweet, like juice. They were more delicious than supermarket vegetables. I want to go again in autumn."
    ],
    questions: [
      {
        q: "Where is the grandfather's house?",
        choices: ["In a big city", "In the countryside", "Near the station", "In Tokyo"],
        answerIndex: 1,
        explanation: "The house is in the countryside (おじいさんの家は田舎にあります)."
      },
      {
        q: "What did the narrator pick?",
        choices: ["Cucumbers", "Corn", "Tomatoes", "Apples"],
        answerIndex: 2,
        explanation: "The narrator picked tomatoes (私はトマトを取りました)."
      },
      {
        q: "How was the weather in the field?",
        choices: ["Rainy", "Cold", "Sunny and hot", "Cloudy"],
        answerIndex: 2,
        explanation: "The sun was strong and it was hot (日が強くて、暑かったです)."
      },
      {
        q: "How did the tomatoes taste?",
        choices: ["Sour", "Sweet like juice", "Spicy", "Salty"],
        answerIndex: 1,
        explanation: "The tomatoes were sweet, like juice (トマトは甘くて、ジュースみたいでした)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-83 — 弁当を作る (Making a bento)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-83",
    title: "弁当[べんとう]を作[つく]る",
    titleReading: "べんとうをつくる",
    level: "N5",
    summary: "The night before a school excursion, the narrator and mother make bento together: onigiri, egg, and a full box.",
    estMinutes: 3,
    tags: ["cooking", "bento", "family"],
    body: [
      "明日[あした]、遠足[えんそく]があります。学校[がっこう]のみんなで山[やま]へ行[い]きます。だから、今晩[こんばん]、お母[かあ]さんと弁当[べんとう]を作[つく]りました。台所[だいどころ]で、二人[ふたり]で作[つく]りました。",
      "私[わたし]の仕事[しごと]は、ご飯[はん]でおにぎりを作[つく]ることです。三角[さんかく]のおにぎりを五[いつ]つ作[つく]りました。中[なか]には、鮭[さけ]と梅[うめ]です。お母[かあ]さんは卵[たまご]焼[や]きを焼[や]きました。甘[あま]くて、美味[おい]しいです。",
      "弁当[べんとう]の箱[はこ]に、全部[ぜんぶ]入[い]れました。おにぎりと卵[たまご]焼[や]きと、少[すこ]し野菜[やさい]です。きれいに並[なら]べました。最後[さいご]に、ふたを閉[し]めました。明日[あした]が楽[たの]しみです。みんなで山[やま]の上[うえ]で食[た]べます。"
    ],
    translation: [
      "Tomorrow, we have a school excursion. Everyone at school is going to the mountains. So tonight, I made bento with my mother. In the kitchen, the two of us made it together.",
      "My job was making rice balls with the rice. I made five triangle rice balls. Inside there is salmon and pickled plum. My mother grilled rolled egg. It is sweet and delicious.",
      "We put everything into the bento box: rice balls, rolled egg, and some vegetables. We arranged it neatly. Finally, we closed the lid. I am looking forward to tomorrow. We will eat together on top of the mountain."
    ],
    questions: [
      {
        q: "Why did they make bento tonight?",
        choices: ["For a birthday party", "For a school excursion tomorrow", "For a picnic with father", "For dinner"],
        answerIndex: 1,
        explanation: "There is a school excursion tomorrow (明日、遠足があります)."
      },
      {
        q: "How many rice balls did the narrator make?",
        choices: ["Three", "Four", "Five", "Six"],
        answerIndex: 2,
        explanation: "They made five triangle rice balls (三角のおにぎりを五つ作りました)."
      },
      {
        q: "What is inside the rice balls?",
        choices: ["Tuna and cucumber", "Salmon and pickled plum", "Egg and meat", "Cheese"],
        answerIndex: 1,
        explanation: "Inside there is salmon and pickled plum (中には、鮭と梅です)."
      },
      {
        q: "Where will they eat tomorrow?",
        choices: ["At school", "In the classroom", "On top of the mountain", "At home"],
        answerIndex: 2,
        explanation: "They will eat on top of the mountain (みんなで山の上で食べます)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-84 — ひらがなの勉強 (Studying hiragana)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-84",
    title: "ひらがなの勉強[べんきょう]",
    titleReading: "ひらがなのべんきょう",
    level: "N5",
    summary: "Three months into Japanese: hiragana cards every morning, katakana mastered, and kanji coming little by little.",
    estMinutes: 3,
    tags: ["language", "study", "beginner"],
    body: [
      "私[わたし]は今[いま]、日本語[にほんご]を勉強[べんきょう]しています。まだ始[はじ]めて三[さん]か月[げつ]です。最初[さいしょ]はひらがなを勉強[べんきょう]しました。四十六[よんじゅうろく]文字[もじ]あります。多[おお]いですが、毎日[まいにち]書[か]きました。",
      "絵[え]のカードを使[つか]いました。絵[え]の下[した]に字[じ]があります。「あ」のカードには犬[いぬ]の絵[え]があります。毎朝[まいあさ]、カードを見[み]て、声[こえ]を出[だ]して読[よ]みました。",
      "今[いま]は、ひらがなとカタカナが読[よ]めます。だから、店[みせ]のメニューも、少[すこ]し読[よ]めます。漢字[かんじ]はまだ難[むずか]しいです。でも、少[すこ]しずつ勉強[べんきょう]します。いつか、日本[にほん]の本[ほん]を読[よ]みたいです。"
    ],
    translation: [
      "I am studying Japanese now. I started only three months ago. First, I studied hiragana. There are forty-six characters. It is a lot, but I wrote them every day.",
      "I used picture cards. There are characters under the pictures. The 'a' card has a picture of a dog. Every morning, I looked at the cards and read them out loud.",
      "Now I can read hiragana and katakana. So I can read shop menus a little. Kanji is still difficult. But I will study kanji little by little too. Someday, I want to read Japanese books."
    ],
    questions: [
      {
        q: "How long has the narrator been studying Japanese?",
        choices: ["One month", "Three months", "One year", "Three years"],
        answerIndex: 1,
        explanation: "It has been three months (まだ始めて三か月です)."
      },
      {
        q: "What did the narrator study first?",
        choices: ["Kanji", "Katakana", "Hiragana", "Grammar"],
        answerIndex: 2,
        explanation: "First they studied hiragana (最初はひらがなを勉強しました)."
      },
      {
        q: "What is on the 'a' card?",
        choices: ["A cat", "A dog", "An apple", "A fish"],
        answerIndex: 1,
        explanation: "The 'a' card has a picture of a dog (「あ」のカードには犬の絵があります)."
      },
      {
        q: "What does the narrator want to do someday?",
        choices: ["Go to Japan", "Read Japanese books", "Teach Japanese", "Watch Japanese movies"],
        answerIndex: 1,
        explanation: "They want to read Japanese books someday (いつか、日本の本を読みたいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-85 — 美術館へ行く (Going to the art museum)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-85",
    title: "美術館[びじゅつかん]へ行[い]く",
    titleReading: "びじゅつかんへいく",
    level: "N5",
    summary: "A quiet class visit to an art museum: paintings, no photos, a favorite blue sea painting, and a postcard.",
    estMinutes: 3,
    tags: ["art", "museum", "school"],
    body: [
      "先週[せんしゅう]の水曜日[すいようび]、クラスで美術館[びじゅつかん]へ行[い]きました。バスで三十分[さんじゅっぷん]です。美術館[びじゅつかん]は白[しろ]くて、大[おお]きい建物[たてもの]です。中[なか]はとても静[しず]かです。",
      "中[なか]で、絵[え]をたくさん見[み]ました。大[おお]きい絵[え]や小[ちい]さい絵[え]があります。写真[しゃしん]はダメです。先生[せんせい]は有名[ゆうめい]な絵[え]の話[はなし]をしてくれました。私[わたし]は青[あお]い海[うみ]の絵[え]が一番[いちばん]好[す]きでした。",
      "美術館[びじゅつかん]では、大[おお]きい声[こえ]で話[はな]してはいけません。静[しず]かに歩[ある]きます。出[で]る前[まえ]に、売店[ばいてん]でポストカードを買[か]いました。海[うみ]の絵[え]のカードです。今[いま]、机[つくえ]の上[うえ]に置[お]いてあります。いい一日[いちにち]でした。"
    ],
    translation: [
      "Last Wednesday, our class went to an art museum. It is thirty minutes by bus. The museum is a white, big building. Inside is very quiet.",
      "Inside, we saw many paintings. There are big paintings and small paintings. Photos are not allowed. The teacher told us about famous paintings. I liked the painting of the blue sea the best.",
      "In the museum, you must not talk with a loud voice. We walk quietly. Before leaving, I bought a postcard at the shop. It is a card of the sea painting. Now it is on my desk. It was a good day."
    ],
    questions: [
      {
        q: "How did the class go to the museum?",
        choices: ["By train", "By bus", "On foot", "By bike"],
        answerIndex: 1,
        explanation: "They went by bus (バスで三十分です)."
      },
      {
        q: "What is not allowed in the museum?",
        choices: ["Walking", "Taking photos", "Looking at paintings", "Buying postcards"],
        answerIndex: 1,
        explanation: "Photos are not allowed (写真はダメです)."
      },
      {
        q: "Which painting did the narrator like best?",
        choices: ["A red flower painting", "A painting of the blue sea", "A mountain painting", "A painting of people"],
        answerIndex: 1,
        explanation: "They liked the painting of the blue sea best (青い海の絵が一番好きでした)."
      },
      {
        q: "Where is the postcard now?",
        choices: ["In a drawer", "On the wall", "On the narrator's desk", "In a book"],
        answerIndex: 2,
        explanation: "The card is on the desk now (今、机の上に置いてあります)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-86 — 星を見る (Watching stars)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-86",
    title: "星[ほし]を見[み]る",
    titleReading: "ほしをみる",
    level: "N5",
    summary: "A dark countryside night full of stars: constellations from dad, a fast shooting star, and a family wish.",
    estMinutes: 3,
    tags: ["night", "stars", "family"],
    body: [
      "私[わたし]の町[まち]では、夜[よる]の空[そら]に星[ほし]が少[すこ]ししか見[み]えません。先週[せんしゅう]、家族[かぞく]で田舎[いなか]へ行[い]きました。田舎[いなか]の夜[よる]はとても暗[くら]いです。だから、星[ほし]がたくさん見[み]えました。",
      "夜[よる]九時[くじ]、外[そと]に出[で]ました。座[すわ]って、上[うえ]を見[み]ました。星[ほし]がたくさんあって、びっくりしました。お父[とう]さんは星座[せいざ]を教[おし]えてくれました。大[おお]きい星座[せいざ]や小[ちい]さい星座[せいざ]があります。流[なが]れ星[ぼし]も見[み]ました。速[はや]かったです！",
      "「お願[ねが]いごとをすると、夢[ゆめ]がかなうよ」とお母[かあ]さんが言[い]いました。私[わたし]は家族[かぞく]みんなのことを願[ねが]いました。十時[じゅうじ]に部屋[へや]へ帰[かえ]りました。星[ほし]の写真[しゃしん]は撮[と]れませんでしたが、目[め]にちゃんと残[のこ]っています。"
    ],
    translation: [
      "In my town, you can see only a few stars in the night sky. Last week, my family went to the countryside. The nights in the countryside are very dark. So we could see many stars.",
      "At nine at night, we went outside. We sat down and looked up. There were so many stars, I was surprised. My father taught me constellations. There are big constellations and small constellations. We also saw a shooting star. It was fast!",
      "My mother said, \"If you make a wish, it will come true.\" I wished for all my family to be well. At ten, I went back to my room. I could not take photos of the stars, but they remain clearly in my eyes."
    ],
    questions: [
      {
        q: "Why can you see many stars in the countryside?",
        choices: ["Because there are no buildings", "Because the nights are very dark", "Because it is higher", "Because it is colder"],
        answerIndex: 1,
        explanation: "The nights are very dark there (田舎の夜はとても暗いです)."
      },
      {
        q: "What time did they go outside?",
        choices: ["At 8:00", "At 9:00", "At 10:00", "At 11:00"],
        answerIndex: 1,
        explanation: "They went outside at nine at night (夜九時、外に出ました)."
      },
      {
        q: "Who taught the narrator constellations?",
        choices: ["The mother", "The father", "The grandfather", "A friend"],
        answerIndex: 1,
        explanation: "The father taught constellations (お父さんは星座を教えてくれました)."
      },
      {
        q: "What was the narrator's wish about?",
        choices: ["A new bike", "Test results", "The family being well", "Going to Tokyo"],
        answerIndex: 2,
        explanation: "They wished for all the family (家族みんなのことを願いました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-87 — お小遣い (Pocket money)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-87",
    title: "お小遣[こづか]い",
    titleReading: "おこづかい",
    level: "N5",
    summary: "Monthly pocket money, mom's save-half rule, a comic and gum this month, and a cat piggy bank for a gift.",
    estMinutes: 3,
    tags: ["money", "saving", "daily life"],
    body: [
      "私[わたし]は毎月[まいつき]、お母[かあ]さんからお小遣[こづか]いをもらいます。千円[せんえん]です。お母[かあ]さんは「半分[はんぶん]は貯[た]めてね」と言[い]います。だから、五百円[ごひゃくえん]は貯[た]金[きん]します。五百円[ごひゃくえん]は使[つか]えます。",
      "今[こん]月[げつ]は本[ほん]を買[か]いました。漫画[まんが]の本[ほん]です。四百[よんひゃく]円[えん]でした。それから、残[のこ]りの百円[ひゃくえん]で、ガムを買[か]いました。友[とも]だちと半分[はんぶん]ずつ食[た]べました。",
      "貯[た]金[きん]は、家[いえ]の貯金箱[ちょきんばこ]に入[い]れます。猫[ねこ]の形[かたち]の貯金箱[ちょきんばこ]です。今[いま]、三千円[さんぜんえん]入[はい]っています。来月[らいげつ]は妹[いもうと]の誕生日[たんじょうび]です。プレゼントを買[か]いたいです。楽[たの]しみです。"
    ],
    translation: [
      "I get pocket money from my mother every month. It is 1,000 yen. My mother says, \"Save half of it.\" So I save 500 yen and can use 500 yen.",
      "This month I bought a book. It is a comic book. It was 400 yen. Then, with the remaining 100 yen, I bought gum. My friend and I ate half each.",
      "I put my savings into a piggy bank at home. It is a cat-shaped piggy bank. Now there are 3,000 yen in it. Next month is my little sister's birthday. I want to buy a present. I am looking forward to it."
    ],
    questions: [
      {
        q: "How much pocket money does the narrator get every month?",
        choices: ["500 yen", "1,000 yen", "2,000 yen", "3,000 yen"],
        answerIndex: 1,
        explanation: "They get 1,000 yen every month (毎月…千円です)."
      },
      {
        q: "What did the mother say about the money?",
        choices: ["\"Use it all\"", "\"Save half of it\"", "\"Give it to your sister\"", "\"Buy books\""],
        answerIndex: 1,
        explanation: "The mother said to save half (「半分は貯めてね」と言います)."
      },
      {
        q: "What did the narrator buy this month?",
        choices: ["A comic book and gum", "A new pen", "Ice cream", "A game"],
        answerIndex: 0,
        explanation: "They bought a comic book and gum (本を買いました…ガムを買いました)."
      },
      {
        q: "What will the narrator buy next month?",
        choices: ["A new bike", "A birthday present for the sister", "School books", "A camera"],
        answerIndex: 1,
        explanation: "They want to buy a present for the sister's birthday (プレゼントを買いたいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-88 — 帰り道 (The way home from school)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-88",
    title: "帰[かえ]り道[みち]",
    titleReading: "かえりみち",
    level: "N5",
    summary: "The fifteen-minute walk home with three friends: a small candy shop, a smiling old lady, and 'I'm home.'",
    estMinutes: 3,
    tags: ["school", "friends", "daily life"],
    body: [
      "学校[がっこう]から家[いえ]まで、歩[ある]いて十五分[じゅうごふん]です。その道[みち]を「帰[かえ]り道[みち]」と言[い]います。いつも、友[とも]だち三人[さんにん]と歩[ある]きます。みんなで話[はな]しながら歩[ある]くので、楽[たの]しいです。",
      "道[みち]の中[なか]ごろに、小[ちい]さいお店[みせ]があります。お菓子[かし]とジュースを売[う]っています。今日[きょう]は、私[わたし]はミルクキャンディーを買[か]いました。八十円[はちじゅうえん]です。友[とも]だちはチョコを買[か]いました。お店[みせ]のおばあさんは、いつも笑顔[えがお]です。",
      "空[そら]が暗[くら]くなる前[まえ]に、家[いえ]に着[つ]きます。お母[かあ]さんは「おかえり」と言[い]います。私[わたし]は「ただいま」と答[こた]えます。友[とも]だちと話[はな]しながら帰[かえ]る道[みち]は、大好[だいす]きです。"
    ],
    translation: [
      "It is a fifteen-minute walk from school to my house. That road is called \"the way home.\" I always walk it with three friends. It is fun because we walk while talking.",
      "About halfway down the road, there is a small shop. It sells snacks and juice. Today, I bought milk candy. It was 80 yen. My friend bought chocolate. The old lady at the shop always has a smiling face.",
      "I arrive home before the sky gets dark. My mother says, \"Welcome back.\" I answer, \"I'm home.\" I love the way home, walking while talking with my friends."
    ],
    questions: [
      {
        q: "How long does it take to walk home?",
        choices: ["Five minutes", "Ten minutes", "Fifteen minutes", "Twenty minutes"],
        answerIndex: 2,
        explanation: "It takes fifteen minutes on foot (歩いて十五分です)."
      },
      {
        q: "What did the narrator buy at the small shop?",
        choices: ["Chocolate", "Milk candy", "Juice", "Bread"],
        answerIndex: 1,
        explanation: "They bought milk candy (ミルクキャンディーを買いました)."
      },
      {
        q: "Who works at the small shop?",
        choices: ["A young man", "A smiling old lady", "The narrator's aunt", "A high school student"],
        answerIndex: 1,
        explanation: "A smiling old lady works there (お店のおばあさんは、いつも笑顔です)."
      },
      {
        q: "What does the mother say when the narrator comes home?",
        choices: ["\"Good morning\"", "\"Welcome back\"", "\"Good night\"", "\"See you\""],
        answerIndex: 1,
        explanation: "The mother says \"Welcome back\" (お母さんは「おかえり」と言います)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-89 — 洗濯の日 (Laundry day)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-89",
    title: "洗濯[せんたく]の日[ひ]",
    titleReading: "せんたくのひ",
    level: "N5",
    summary: "Sunday laundry: the washing machine, clothes swaying on the balcony, folding with mother, and fresh sheets.",
    estMinutes: 3,
    tags: ["housework", "laundry", "family"],
    body: [
      "日曜日[にちようび]は、家[いえ]の洗濯[せんたく]の日[ひ]です。朝[あさ]、洗濯機[せんたくき]に服[ふく]を入[い]れます。今日[きょう]は天気[てんき]がよかったです。だから、たくさん洗[あら]いました。シーツも洗[あら]いました。",
      "洗[あら]った服[ふく]を、ベランダに干[ほ]します。ロープにハンガーをかけて、服[ふく]を並[なら]べます。風[かぜ]が強[つよ]い日[ひ]は、クリップでとめます。今日[きょう]の風[かぜ]は気持[きも]ちよかったです。服[ふく]が揺[ゆ]れていました。",
      "午後[ごご]、服[ふく]が乾[かわ]きました。お母[かあ]さんと、服[ふく]をたたみました。私[わたし]は靴下[くつした]をそろえます。夜[よる]、シーツのベッドで寝[ね]ます。いい匂[にお]いがします。"
    ],
    translation: [
      "Sunday is laundry day at our house. In the morning, I put the clothes into the washing machine. Today the weather was good. So we washed a lot. We also washed the sheets.",
      "We hang the washed clothes on the balcony. We put hangers on the rope and arrange the clothes. On windy days, we pin them with clips. Today's wind felt good. The clothes were swaying.",
      "In the afternoon, the clothes dried. My mother and I folded the clothes. I match up the socks. At night, I sleep in a bed with fresh sheets. It smells nice."
    ],
    questions: [
      {
        q: "When is laundry day?",
        choices: ["Saturday", "Sunday", "Monday", "Friday"],
        answerIndex: 1,
        explanation: "Sunday is laundry day (日曜日は…洗濯の日です)."
      },
      {
        q: "Where do they hang the clothes?",
        choices: ["On the balcony", "Inside the room", "In the garden", "In the bathroom"],
        answerIndex: 0,
        explanation: "They hang the clothes on the balcony (ベランダに干します)."
      },
      {
        q: "What did they wash besides clothes?",
        choices: ["Towels only", "Shoes", "The sheets", "A bag"],
        answerIndex: 2,
        explanation: "They also washed the sheets (シーツも洗いました)."
      },
      {
        q: "What does the narrator do at the end?",
        choices: ["Irons the clothes", "Matches up the socks", "Washes again", "Buys new clothes"],
        answerIndex: 1,
        explanation: "The narrator matches up the socks (靴下をそろえます)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-90 — 初めてのおつかい (My first errand)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-90",
    title: "初[はじ]めてのおつかい",
    titleReading: "はじめてのおつかい",
    level: "N5",
    summary: "The narrator's first solo errand: eggs and milk, checking the pocket, holding back at the shop, and mom's praise.",
    estMinutes: 3,
    tags: ["errand", "first time", "family"],
    body: [
      "今日[きょう]、初[はじ]めて一人[ひとり]でのおつかいをしました。お母[かあ]さんが「卵[たまご]と牛乳[ぎゅうにゅう]を買[か]ってきて」と言[い]いました。スーパーは、家[いえ]から歩[ある]いて五分[ごふん]です。少[すこ]しドキドキしました。",
      "道[みち]で、何度[なんど]もポケットの中[なか]を見[み]ました。お金[かね]があります。スーパーで、卵[たまご]と牛乳[ぎゅうにゅう]を見[み]つけました。他[ほか]にも買[か]いたい物[もの]がたくさんありました。でも、がまんしました。",
      "お店[みせ]の人[ひと]が「三百[さんびゃく]五十[ごじゅう]円[えん]です」と言[い]いました。お金[かね]を渡[わた]して、お釣[つり]りをもらいました。帰[かえ]る道[みち]で、卵[たまご]の袋[ふくろ]を、両手[りょうて]で持[も]ちました。家[いえ]に着[つ]くと、お母[かあ]さんは「よくできました」と言[い]いました。うれしかったです。今度[こんど]は、パンも買[か]いたいです。"
    ],
    translation: [
      "Today, I did my first errand alone. My mother said, \"Buy eggs and milk.\" The supermarket is a five-minute walk from our house. I was a little nervous.",
      "On the way, I looked into my pocket many times. The money was there. At the supermarket, I found the eggs and milk. There were many other things I wanted to buy. But I held back.",
      "The shop worker said, \"That's 350 yen.\" I handed over the money and got the change. On the way home, I carried the bag of eggs with both hands. When I got home, my mother said, \"Well done.\" I was happy. Next time, I want to buy bread too."
    ],
    questions: [
      {
        q: "What did the mother ask the narrator to buy?",
        choices: ["Eggs and milk", "Bread and juice", "Rice and fish", "Vegetables"],
        answerIndex: 0,
        explanation: "The mother asked for eggs and milk (卵と牛乳を買ってきて)."
      },
      {
        q: "How far is the supermarket?",
        choices: ["Two minutes by bike", "Five minutes on foot", "Ten minutes by bus", "Fifteen minutes on foot"],
        answerIndex: 1,
        explanation: "It is a five-minute walk (歩いて五分です)."
      },
      {
        q: "What did the narrator do even though they wanted other things?",
        choices: ["Bought everything", "Asked the mother", "Forgot them", "Held back"],
        answerIndex: 3,
        explanation: "They held back (でも、がまんしました)."
      },
      {
        q: "How did the narrator carry the eggs?",
        choices: ["In a backpack", "With both hands", "On the head", "In one hand"],
        answerIndex: 1,
        explanation: "They carried the bag of eggs with both hands (卵の袋を、両手で持ちました)."
      }
    ]
  }
];
