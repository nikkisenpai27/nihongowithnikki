import type { ReadingPassage } from "@/lib/types";

// N5 reading passages set H (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN5H: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n5-71 — 歯医者へ行く (Going to the dentist)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-71",
    title: "歯医者[はいしゃ]へ行[い]く",
    titleReading: "はいしゃへいく",
    level: "N5",
    summary: "A tooth hurts after too many sweets: the dentist finds a cavity, fixes it, and teaches careful brushing.",
    estMinutes: 3,
    tags: ["health", "dentist", "daily life"],
    body: [
      "昨日[きのう]、歯[は]が痛[いた]くなりました。甘[あま]い物[もの]を食[た]べる時[とき]です。特[とく]に、チョコレートの時[とき]です。お母[かあ]さんは「歯医者[はいしゃ]へ行[い]きなさい」と言[い]いました。",
      "今日[きょう]の午後[ごご]、歯医者[はいしゃ]へ行[い]きました。待[ま]っている人[ひと]は少[すこ]しでした。先生[せんせい]は口[くち]の中[なか]を見[み]ました。「虫歯[むしば]ですね」と言[い]いました。治療[ちりょう]は少[すこ]し痛[いた]かったですが、すぐ終[お]わりました。",
      "先生[せんせい]は「毎日[まいにち]、よく歯[は]を磨[みが]いてください」と言[い]いました。家[いえ]で、新[あたら]しい歯[は]ブラシを使[つか]います。甘[あま]い物[もの]も、あまり食[た]べません。もう歯[は]は痛[いた]くありません。よかったです。"
    ],
    translation: [
      "Yesterday, my tooth started to hurt. It hurts when I eat sweet things, especially chocolate. My mother said, \"Go to the dentist.\"",
      "This afternoon, I went to the dentist. There were only a few people waiting. The dentist looked inside my mouth. He said, \"You have a cavity.\" The treatment hurt a little, but it finished quickly.",
      "The dentist said, \"Please brush your teeth well every day.\" At home, I use a new toothbrush. I also do not eat sweet things very much. My tooth does not hurt anymore. I am glad."
    ],
    questions: [
      {
        q: "When does the narrator's tooth hurt?",
        choices: ["When drinking water", "When eating sweet things", "When sleeping", "When talking"],
        answerIndex: 1,
        explanation: "It hurts when eating sweet things (甘い物を食べる時です)."
      },
      {
        q: "Who told the narrator to go to the dentist?",
        choices: ["The teacher", "The father", "The mother", "A friend"],
        answerIndex: 2,
        explanation: "The mother said to go to the dentist (お母さんは「歯医者へ行きなさい」と言いました)."
      },
      {
        q: "What did the dentist find?",
        choices: ["A broken tooth", "A cavity", "A healthy tooth", "White teeth"],
        answerIndex: 1,
        explanation: "The dentist found a cavity (「虫歯ですね」と言いました)."
      },
      {
        q: "What does the narrator do now?",
        choices: ["Eats more chocolate", "Brushes teeth well and avoids sweets", "Goes to the dentist every day", "Drinks only cold water"],
        answerIndex: 1,
        explanation: "They brush well and do not eat many sweets (よく歯を磨いてください…甘い物も、あまり食べません)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-72 — 電車に傘を忘れた (I forgot my umbrella on the train)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-72",
    title: "電車[でんしゃ]に傘[かさ]を忘[わす]れた",
    titleReading: "でんしゃにかさをわすれた",
    level: "N5",
    summary: "The narrator leaves a blue umbrella on the train, asks the station staff, and happily gets it back.",
    estMinutes: 3,
    tags: ["lost item", "train", "daily life"],
    body: [
      "昨日[きのう]は雨[あめ]でした。朝[あさ]、傘[かさ]を持[も]って電車[でんしゃ]に乗[の]りました。電車[でんしゃ]の中[なか]で本[ほん]を読[よ]みました。駅[えき]に着[つ]いて、急[いそ]いで降[お]りました。",
      "家[いえ]に帰[かえ]って、荷物[にもつ]を見[み]ました。あっ、傘[かさ]がありません。電車[でんしゃ]の中[なか]に忘[わす]れました。少[すこ]し悲[かな]しかったです。あの傘[かさ]は、誕生日[たんじょうび]にもらいました。青[あお]い傘[かさ]です。",
      "夜[よる]、お父[とう]さんと駅[えき]へ行[い]きました。駅員[えきいん]さんに話[はな]しました。名前[なまえ]と住所[じゅうしょ]を書[か]きました。「明日[あした]、電話[でんわ]します」と駅員[えきいん]さんが言[い]いました。今日[きょう]の朝[あさ]、電話[でんわ]がありました。傘[かさ]がありました！駅[えき]へ行[い]って、青[あお]い傘[かさ]を受[う]け取[と]りました。うれしかったです。"
    ],
    translation: [
      "Yesterday it was raining. In the morning, I took my umbrella and got on the train. On the train, I read a book. When we arrived at the station, I hurried off.",
      "When I got home, I looked at my things. Oh — my umbrella was not there. I left it on the train. I was a little sad. That umbrella was a birthday present. It is a blue umbrella.",
      "In the evening, I went to the station with my father. I talked to the station staff. I wrote my name and address. \"We will call you tomorrow,\" the station staff said. This morning, there was a phone call. The umbrella was there! I went to the station and received the blue umbrella. I was happy."
    ],
    questions: [
      {
        q: "What was the weather like yesterday?",
        choices: ["Sunny", "Rainy", "Snowy", "Cloudy"],
        answerIndex: 1,
        explanation: "It was rainy yesterday (昨日は雨でした)."
      },
      {
        q: "What did the narrator forget on the train?",
        choices: ["A book", "A bag", "An umbrella", "A phone"],
        answerIndex: 2,
        explanation: "The umbrella was left on the train (電車の中に忘れました)."
      },
      {
        q: "What color is the umbrella?",
        choices: ["Red", "Black", "Blue", "Yellow"],
        answerIndex: 2,
        explanation: "The umbrella is blue (青い傘です)."
      },
      {
        q: "How did the narrator get the umbrella back?",
        choices: ["A friend found it", "They bought a new one", "The station called and they picked it up", "The teacher brought it"],
        answerIndex: 2,
        explanation: "The station staff called in the morning and the narrator received it at the station (今日の朝、電話がありました…受け取りました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-73 — 山に登る (Climbing a mountain)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-73",
    title: "山[やま]に登[のぼ]る",
    titleReading: "やまにのぼる",
    level: "N5",
    summary: "An October hike with a friend: autumn leaves, quiet paths, lunch at the top, and a view of the town.",
    estMinutes: 3,
    tags: ["nature", "hiking", "autumn"],
    body: [
      "十月[じゅうがつ]に、友[とも]だちと近[ちか]くの山[やま]へ登[のぼ]りに行[い]きました。朝[あさ]八時[はちじ]に会[あ]いました。天気[てんき]はよくて、涼[すず]しかったです。山[やま]は高[たか]くないです。二[に]時間[じかん]ぐらいで登[のぼ]れます。",
      "道[みち]は緑[みどり]でした。秋[あき]の木[き]の葉[は]は赤[あか]くて、黄色[きいろ]でした。写真[しゃしん]をたくさん撮[と]りました。時々[ときどき]、鳥[とり]の声[こえ]が聞[き]こえました。町[まち]より静[しず]かでした。",
      "山[やま]の上[うえ]で、お弁当[べんとう]を食[た]べました。山[やま]の上[うえ]から、私[わたし]の町[まち]が見[み]えました。家[いえ]が小[ちい]さく見[み]えました。風[かぜ]が気持[きも]ちよかったです。降[お]りる時[とき]は、三十分[さんじゅっぷん]でした。また秋[あき]に登[のぼ]りたいです。"
    ],
    translation: [
      "In October, I went hiking on a nearby mountain with my friend. We met at eight in the morning. The weather was nice and cool. The mountain is not high. You can climb it in about two hours.",
      "The path was green. The autumn leaves were red and yellow. We took many photos. Sometimes we could hear birds singing. It was quieter than the town.",
      "At the top of the mountain, we ate our bento. From the top of the mountain, we could see my town. The houses looked small. The wind felt good. Going down took thirty minutes. I want to climb it again in autumn."
    ],
    questions: [
      {
        q: "When did they climb the mountain?",
        choices: ["In October", "In August", "In December", "In April"],
        answerIndex: 0,
        explanation: "They climbed it in October (十月に…山へ登りに行きました)."
      },
      {
        q: "How long does it take to climb the mountain?",
        choices: ["About thirty minutes", "About one hour", "About two hours", "About four hours"],
        answerIndex: 2,
        explanation: "It takes about two hours to climb (二時間ぐらいで登れます)."
      },
      {
        q: "What colors were the autumn leaves?",
        choices: ["Blue and white", "Red and yellow", "Green and brown", "Pink and purple"],
        answerIndex: 1,
        explanation: "The autumn leaves were red and yellow (秋の木の葉は赤くて、黄色でした)."
      },
      {
        q: "What could they see from the top?",
        choices: ["The sea", "The narrator's town", "A big lake", "Tokyo"],
        answerIndex: 1,
        explanation: "From the top they could see the narrator's town (山の上から、私の町が見えました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-74 — 私のアルバイト (My part-time job)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-74",
    title: "私[わたし]のアルバイト",
    titleReading: "わたしのアルバイト",
    level: "N5",
    summary: "Weekend work at a bakery: early mornings, serving customers, saving yen, and a camera goal.",
    estMinutes: 3,
    tags: ["work", "bakery", "money"],
    body: [
      "私[わたし]は土曜日[どようび]と日曜日[にちようび]、パン屋[や]でアルバイトをしています。朝[あさ]は早[はや]いです。七時[しちじ]に店[みせ]へ行[い]きます。パンのいい匂[にお]いがします。大変[たいへん]ですが、好[す]きです。",
      "仕事[しごと]は、パンを並[なら]べることです。それから、お客[きゃく]さんにパンを渡[わた]します。「いらっしゃいませ」と言[い]います。最初[さいしょ]は緊張[きんちょう]しましたが、今[いま]は大丈夫[だいじょうぶ]です。お客[きゃく]さんが「ありがとう」と言[い]う時[とき]、うれしいです。",
      "時給[じきゅう]は八百円[はっぴゃくえん]です。お金[かね]を貯[た]めています。新[あたら]しいカメラが欲[ほ]しいです。あと二[ふた]か月[げつ]で、買[か]えると思[おも]います。がんばります。"
    ],
    translation: [
      "On Saturdays and Sundays, I work part-time at a bakery. The morning is early. I go to the shop at seven. The bread smells good. It is hard, but I like it.",
      "My job is to arrange the bread. Then I hand bread to the customers. I say, \"Welcome.\" At first I was nervous, but now it is fine. When customers say \"Thank you,\" I am happy.",
      "The pay is 800 yen per hour. I am saving money. I want a new camera. I think I can buy it in two more months. I will do my best."
    ],
    questions: [
      {
        q: "When does the narrator work?",
        choices: ["Saturday and Sunday", "Monday and Wednesday", "Every evening", "Friday only"],
        answerIndex: 0,
        explanation: "They work on Saturdays and Sundays (土曜日と日曜日…アルバイトをしています)."
      },
      {
        q: "What time does the narrator go to the shop?",
        choices: ["At 6:00", "At 7:00", "At 8:00", "At 9:00"],
        answerIndex: 1,
        explanation: "They go at seven (七時に店へ行きます)."
      },
      {
        q: "What is the narrator's job?",
        choices: ["Making bread", "Cleaning the shop", "Arranging bread and serving customers", "Delivering bread"],
        answerIndex: 2,
        explanation: "They arrange bread and hand it to customers (パンを並べることです…お客さんにパンを渡します)."
      },
      {
        q: "Why is the narrator saving money?",
        choices: ["To travel", "To buy a camera", "To buy a bicycle", "To pay for school"],
        answerIndex: 1,
        explanation: "They want a new camera (新しいカメラが欲しいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-75 — テストの勉強 (Studying for tests)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-75",
    title: "テストの勉強[べんきょう]",
    titleReading: "テストのべんきょう",
    level: "N5",
    summary: "Getting ready for next week's three tests: nightly study, no smartphone, library sessions, and a movie promise.",
    estMinutes: 3,
    tags: ["study", "test", "school"],
    body: [
      "来週[らいしゅう]、学校[がっこう]でテストがあります。日本語[にほんご]、数学[すうがく]、理科[りか]の三[みっ]つのテストです。だから、今週[こんしゅう]は毎日[まいにち]勉強[べんきょう]します。",
      "私[わたし]は毎晩[まいばん]、家[いえ]で二時間[にじかん]勉強[べんきょう]します。机[つくえ]の上[うえ]にテレビはありません。スマホも使[つか]いません。静[しず]かな音楽[おんがく]だけ聞[き]きます。友[とも]だちは「大変[たいへん]だね」と言[い]います。",
      "土曜日[どようび]は、図書館[としょかん]で勉強[べんきょう]しました。友[とも]だちといっしょです。質問[しつもん]ができるので、いいです。夜[よる]は早[はや]く寝[ね]ます。テストの後[あと]、みんなで映画[えいが]を見[み]に行[い]く約束[やくそく]です。がんばります。"
    ],
    translation: [
      "Next week, we have tests at school. There are three tests: Japanese, math, and science. So this week I study every day.",
      "Every night, I study for two hours at home. There is no TV on my desk. I do not use my smartphone either. I only listen to quiet music. My friend says, \"That is hard.\"",
      "On Saturday, I studied at the library. Together with my friend. It is good because we can ask questions. At night I go to bed early. After the tests, we promised to go see a movie. I will do my best."
    ],
    questions: [
      {
        q: "How many tests are there next week?",
        choices: ["Two", "Three", "Four", "Five"],
        answerIndex: 1,
        explanation: "There are three tests (三つのテストです)."
      },
      {
        q: "How long does the narrator study at home every night?",
        choices: ["One hour", "Two hours", "Three hours", "Four hours"],
        answerIndex: 1,
        explanation: "They study for two hours every night (毎晩、家で二時間勉強します)."
      },
      {
        q: "What does the narrator listen to while studying?",
        choices: ["Loud music", "The radio", "Quiet music", "Nothing"],
        answerIndex: 2,
        explanation: "They only listen to quiet music (静かな音楽だけ聞きます)."
      },
      {
        q: "What will they do after the tests?",
        choices: ["Sleep all day", "Go to a movie together", "Have a party at home", "Go to the beach"],
        answerIndex: 1,
        explanation: "They promised to go see a movie together (映画を見に行く約束です)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-76 — クリスマス (Christmas)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-76",
    title: "クリスマス",
    titleReading: "クリスマス",
    level: "N5",
    summary: "A family Christmas at home: decorating the tree on the first of December, a chicken dinner, and a blue scarf.",
    estMinutes: 3,
    tags: ["christmas", "family", "holiday"],
    body: [
      "十二月[じゅうにがつ]二十五日[にじゅうごにち]はクリスマスです。日本[にほん]のクリスマスは、家族[かぞく]で過[す]ごします。私[わたし]の家[いえ]では、十二月[じゅうにがつ]二十四日[にじゅうよっか]の夜[よる]にパーティーをします。",
      "十二月[じゅうにがつ]のはじめ、家族[かぞく]でクリスマスツリーを出[だ]しました。ツリーに電気[でんき]の星[ほし]と飾[かざ]りをつけました。私[わたし]の仕事[しごと]は、星[ほし]を上[うえ]につけることです。きれいになりました。",
      "二十四日[にじゅうよっか]の夜[よる]、チキンとサラダを食[た]べました。それから、クリスマスケーキを食[た]べました。ケーキの上[うえ]にはイチゴがあります。私[わたし]はケーキが大好[だいす]きです。次[つぎ]の日[ひ]の朝[あさ]、ツリーの下[した]にプレゼントがありました。マフラーでした。青[あお]いマフラーです。うれしかったです。"
    ],
    translation: [
      "December 25 is Christmas. In Japan, people spend Christmas with their family. In my house, we have a party on the night of December 24.",
      "At the beginning of December, our family put out the Christmas tree. We put electric stars and decorations on the tree. My job was to put the star on top. It became beautiful.",
      "On the night of the 24th, we ate chicken and salad. Then we ate Christmas cake. There are strawberries on top of the cake. I love cake. The next morning, there was a present under the tree. It was a scarf. It is a blue scarf. I was happy."
    ],
    questions: [
      {
        q: "When is the party in the narrator's house?",
        choices: ["December 24 night", "December 25 night", "December 1", "December 31"],
        answerIndex: 0,
        explanation: "The party is on the night of December 24 (十二月二十四日の夜にパーティーをします)."
      },
      {
        q: "What was the narrator's job for the tree?",
        choices: ["Making the cake", "Putting the star on top", "Buying the chicken", "Wrapping presents"],
        answerIndex: 1,
        explanation: "Their job was to put the star on top (星を上につけることです)."
      },
      {
        q: "What did they eat for the party?",
        choices: ["Sushi and soba", "Chicken, salad, and Christmas cake", "Curry and rice", "Ramen and gyoza"],
        answerIndex: 1,
        explanation: "They ate chicken, salad, and Christmas cake (チキンとサラダ…クリスマスケーキを食べました)."
      },
      {
        q: "What was the present?",
        choices: ["A book", "A red hat", "A blue scarf", "A game"],
        answerIndex: 2,
        explanation: "The present was a blue scarf (マフラーでした。青いマフラーです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-77 — 野球の試合 (A baseball game)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-77",
    title: "野球[やきゅう]の試合[しあい]",
    titleReading: "やきゅうのしあい",
    level: "N5",
    summary: "A Sunday baseball game with father: team hats, loud cheering, a fifth-inning home run, and a win.",
    estMinutes: 3,
    tags: ["sports", "baseball", "family"],
    body: [
      "先週[せんしゅう]の日曜日[にちようび]、お父[とう]さんと野球[やきゅう]の試合[しあい]を見[み]に行[い]きました。大[おお]きいスタジアムです。人[ひと]がたくさんいました。私[わたし]たちは好[す]きなチームの帽子[ぼうし]をかぶりました。",
      "試合[しあい]は午後[ごご]一[いち]時[じ]に始[はじ]まりました。みんな立[た]って、応援[おうえん]しました。私[わたし]も大[おお]きい声[こえ]で「がんばれ！」と言[い]いました。声[こえ]が少[すこ]し痛[いた]くなりました。",
      "五[ご]回[かい]に、ホームランが出[で]ました。みんなが立[た]ち上[あ]がって、歌[うた]いました。ホットドッグとジュースを食[た]べて、飲[の]みました。最後[さいご]に、私[わたし]たちのチームが勝[か]ちました！お父[とう]さんも私[わたし]も、とても楽[たの]しかったです。また行[い]きたいです。"
    ],
    translation: [
      "Last Sunday, I went to see a baseball game with my father. It is a big stadium. There were many people. We wore hats of our favorite team.",
      "The game started at one in the afternoon. Everyone stood up and cheered. I also said \"Go!\" with a big voice. My voice hurt a little.",
      "In the fifth inning, there was a home run. Everyone stood up and sang. We ate hot dogs and drank juice. In the end, our team won! My father and I both had a very good time. I want to go again."
    ],
    questions: [
      {
        q: "Who did the narrator go with?",
        choices: ["Friends", "The mother", "The father", "Alone"],
        answerIndex: 2,
        explanation: "They went with their father (お父さんと野球の試合を見に行きました)."
      },
      {
        q: "What time did the game start?",
        choices: ["At 12:00", "At 1:00 PM", "At 2:00 PM", "At 3:00 PM"],
        answerIndex: 1,
        explanation: "The game started at one in the afternoon (試合は午後一時に始まりました)."
      },
      {
        q: "What happened in the fifth inning?",
        choices: ["It started raining", "A home run", "A player got hurt", "The game ended"],
        answerIndex: 1,
        explanation: "There was a home run in the fifth inning (五回に、ホームランが出ました)."
      },
      {
        q: "Which team won at the end?",
        choices: ["The other team", "The narrator's favorite team", "It was a tie", "Nobody won"],
        answerIndex: 1,
        explanation: "The narrator's team won (私たちのチームが勝ちました！)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-78 — 花を育てる (Growing flowers)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-78",
    title: "花[はな]を育[そだ]てる",
    titleReading: "はなをそだてる",
    level: "N5",
    summary: "Growing sunflowers on the balcony with grandma's advice: tall stems, a big yellow flower, and a happy photo.",
    estMinutes: 3,
    tags: ["plants", "hobby", "nature"],
    body: [
      "私[わたし]はベランダで花[はな]を育[そだ]てています。四月[しがつ]に、種[たね]を植[う]えました。ひまわりの種[たね]です。おばあさんがくれました。「水[みず]をたくさんあげてね」と言[い]いました。",
      "毎朝[まいあさ]、水[みず]をあげます。おばあさんは、花[はな]がとても上手[じょうず]です。電話[でんわ]でいろいろ教[おし]えてくれます。五[ご]月[がつ]、茎[くき]が高[たか]くなりました。私[わたし]より高[たか]いです。",
      "八[はち]月[がつ]、大[おお]きい黄色[きいろ]の花[はな]が咲[さ]きました。ひまわりです。太陽[たいよう]の方[ほう]を見[み]ています。とても元気[げんき]な色[いろ]です。妹[いもうと]と写真[しゃしん]を撮[と]りました。おばあさんにも、写真[しゃしん]を送[おく]りました。おばあさんはとても喜[よろこ]びました。来年[らいねん]は、赤[あか]い花[はな]を育[そだ]てたいです。"
    ],
    translation: [
      "I grow flowers on the balcony. In April, I planted seeds. They are sunflower seeds. My grandmother gave them to me. She said, \"Give them a lot of water.\"",
      "Every morning, I give them water. My grandmother is very good with flowers. She teaches me many things on the phone. In May, the stems became tall. They are taller than me.",
      "In August, a big yellow flower bloomed. It is a sunflower. It is looking toward the sun. It is a very energetic color. My little sister and I took photos. I also sent a photo to my grandmother. She was very pleased. Next year, I want to grow red flowers."
    ],
    questions: [
      {
        q: "Where does the narrator grow flowers?",
        choices: ["In the garden", "On the balcony", "At school", "In the park"],
        answerIndex: 1,
        explanation: "They grow flowers on the balcony (ベランダで花を育てています)."
      },
      {
        q: "Who gave the narrator the seeds?",
        choices: ["The mother", "The father", "The grandmother", "A friend"],
        answerIndex: 2,
        explanation: "The grandmother gave the seeds (おばあさんがくれました)."
      },
      {
        q: "What flower grew?",
        choices: ["A red rose", "A sunflower", "A tulip", "A cherry blossom"],
        answerIndex: 1,
        explanation: "A sunflower bloomed (ひまわりの種です…ひまわりです)."
      },
      {
        q: "How did the grandmother feel about the photo?",
        choices: ["She was very pleased", "She was angry", "She was worried", "She was sad"],
        answerIndex: 0,
        explanation: "The grandmother was very pleased (とても喜びました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-79 — 温泉へ行く (Going to a hot spring)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-79",
    title: "温泉[おんせん]へ行[い]く",
    titleReading: "おんせんへいく",
    level: "N5",
    summary: "A January family trip to a snowy mountain hot spring town: warm baths, an inn stay, and a light body.",
    estMinutes: 3,
    tags: ["travel", "hot spring", "family"],
    body: [
      "一[いち]月[がつ]に、家族[かぞく]で温泉[おんせん]へ行[い]きました。山[やま]の中[なか]の町[まち]です。バスで二[に]時間[じかん]かかりました。その日[ひ]は雪[ゆき]が少[すこ]し降[ふ]っていました。外[そと]は寒[さむ]かったです。",
      "温泉[おんせん]のお湯[ゆ]はあたたかいです。空[そら]を見[み]ながら入[はい]ります。山[やま]が見[み]えます。雪[ゆき]の山[やま]は白[しろ]くて、きれいでした。お父[とう]さんは「気持[きも]ちいいね」と言[い]いました。私[わたし]も少[すこ]し眠[ねむ]くなりました。",
      "夜[よる]は旅館[りょかん]に泊[と]まりました。晩[ばん]ご飯[はん]は魚[さかな]とスープとご飯[はん]でした。とても美味[おい]しかったです。次[つぎ]の日[ひ]、また温泉[おんせん]に入[はい]って、家[いえ]へ帰[かえ]りました。体[からだ]が軽[かる]くなったみたいです。"
    ],
    translation: [
      "In January, my family went to a hot spring. It is a town in the mountains. It took two hours by bus. It was snowing a little that day. Outside was cold.",
      "The hot spring water is warm. You go in while looking at the sky. You can see the mountains. The snowy mountains were white and beautiful. My father said, \"It feels good.\" I also became a little sleepy.",
      "At night, we stayed at a Japanese inn. Dinner was fish, soup, and rice. It was very delicious. The next day, we went into the hot spring again and went home. My body feels lighter."
    ],
    questions: [
      {
        q: "When did the family go to the hot spring?",
        choices: ["In January", "In April", "In August", "In December"],
        answerIndex: 0,
        explanation: "They went in January (一月に…温泉へ行きました)."
      },
      {
        q: "What was the weather like?",
        choices: ["Sunny and hot", "Snowing a little", "Rainy", "Windy"],
        answerIndex: 1,
        explanation: "It was snowing a little (雪が少し降っていました)."
      },
      {
        q: "What did the father say in the bath?",
        choices: ["\"It's too hot\"", "\"It feels good\"", "\"Let's go home\"", "\"I'm hungry\""],
        answerIndex: 1,
        explanation: "The father said \"It feels good\" (「気持ちいいね」と言いました)."
      },
      {
        q: "Where did they stay at night?",
        choices: ["At a friend's house", "In the car", "At a Japanese inn", "On the train"],
        answerIndex: 2,
        explanation: "They stayed at a Japanese inn (旅館に泊まりました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-80 — 東京へ行く (Going to Tokyo)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-80",
    title: "東京[とうきょう]へ行[い]く",
    titleReading: "とうきょうへいく",
    level: "N5",
    summary: "A spring holiday trip to Tokyo with a friend: the tower view, shopping, ramen, and a fun but tiring day.",
    estMinutes: 3,
    tags: ["travel", "tokyo", "sightseeing"],
    body: [
      "春[はる]の休[やす]みに、友[とも]だちと東京[とうきょう]へ行[い]きました。私[わたし]の町[まち]からは遠[とお]いです。新幹線[しんかんせん]で二[に]時間[じかん]でした。東京[とうきょう]は人[ひと]がとても多[おお]いです。びっくりしました。",
      "最初[さいしょ]に、タワーへ行[い]きました。高[たか]いタワーです。上[うえ]から町[まち]を見[み]ました。家[いえ]がたくさんあって、どこまでも続[つづ]いていました。きれいでした。写真[しゃしん]をたくさん撮[と]りました。",
      "次[つぎ]の日[ひ]、お店[みせ]で買[か]い物[もの]をしました。友[とも]だちはTシャツを買[か]いました。私[わたし]はお菓子[かし]を買[か]いました。お昼[ひる]はラーメンを食[た]べました。駅[えき]は人[ひと]でいっぱいでした。帰[かえ]る時[とき]は少[すこ]し疲[つか]れましたが、楽[たの]しい旅[たび]でした。"
    ],
    translation: [
      "During the spring holiday, I went to Tokyo with my friend. It is far from my town. It was two hours by bullet train. Tokyo has so many people. I was surprised.",
      "First, we went to the tower. It is a tall tower. We looked at the town from the top. There were many houses, continuing as far as we could see. It was beautiful. We took many photos.",
      "The next day, we shopped at the stores. My friend bought a T-shirt. I bought sweets. For lunch, we ate ramen. The station was full of people. Going home, I was a little tired, but it was a fun trip."
    ],
    questions: [
      {
        q: "How long did it take to get to Tokyo?",
        choices: ["One hour by bus", "Two hours by bullet train", "Three hours by car", "Five hours by train"],
        answerIndex: 1,
        explanation: "It was two hours by bullet train (新幹線で二時間でした)."
      },
      {
        q: "What did they do first?",
        choices: ["Went to the tower", "Went shopping", "Ate ramen", "Went to a museum"],
        answerIndex: 0,
        explanation: "First they went to the tower (最初に、タワーへ行きました)."
      },
      {
        q: "What did the narrator buy?",
        choices: ["A T-shirt", "A hat", "Sweets", "A book"],
        answerIndex: 2,
        explanation: "The narrator bought sweets (私はお菓子を買いました)."
      },
      {
        q: "How did the narrator feel going home?",
        choices: ["Very angry", "A little tired but happy", "Sad", "Sick"],
        answerIndex: 1,
        explanation: "They were a little tired but it was a fun trip (少し疲れましたが、楽しい旅でした)."
      }
    ]
  }
];
