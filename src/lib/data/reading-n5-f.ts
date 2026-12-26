import type { ReadingPassage } from "@/lib/types";

// N5 reading passages set F (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN5F: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n5-51 — 病院へ行く (Going to the doctor)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-51",
    title: "病院[びょういん]へ行[い]く",
    titleReading: "びょういんへいく",
    level: "N5",
    summary: "The narrator catches a cold, visits the doctor with mother, gets medicine, and rests at home.",
    estMinutes: 3,
    tags: ["health", "hospital", "daily life"],
    body: [
      "昨日[きのう]の夜[よる]から、頭[あたま]が痛[いた]かったです。今朝[けさ]、お母[かあ]さんが熱[ねつ]を測[はか]りました。三十八度[さんじゅうはちど]でした。今日[きょう]は学校[がっこう]を休[やす]みました。",
      "お母[かあ]さんと一[いっ]緒[しょ]に病院[びょういん]へ行[い]きました。病院[びょういん]には人[ひと]がたくさんいました。三十分[さんじゅっぷん]待[ま]ちました。先生[せんせい]は「風邪[かぜ]ですね」と言[い]いました。",
      "薬[くすり]をもらいました。家[いえ]で静[しず]かに休[やす]みました。お母[かあ]さんは温[あたた]かいスープを作[つく]りました。とても美味[おい]しかったです。早[はや]く元気[げんき]になりたいです。"
    ],
    translation: [
      "Since last night, my head hurt. This morning, my mother took my temperature. It was thirty-eight degrees. I stayed home from school today.",
      "I went to the hospital together with my mother. There were many people at the hospital. We waited thirty minutes. The doctor said, \"It's a cold.\"",
      "I got medicine. I rested quietly at home. My mother made warm soup. It was very delicious. I want to get well soon."
    ],
    questions: [
      {
        q: "Why did the narrator stay home from school?",
        choices: ["They had a test", "They had a fever", "It was raining", "The school was closed"],
        answerIndex: 1,
        explanation: "The narrator had a fever of thirty-eight degrees (熱を測りました。三十八度でした)."
      },
      {
        q: "Who went to the hospital with the narrator?",
        choices: ["Their father", "Their friend", "Their mother", "Nobody"],
        answerIndex: 2,
        explanation: "The narrator went together with their mother (お母さんと一緒に病院へ行きました)."
      },
      {
        q: "What did the doctor say?",
        choices: ["\"It's the flu\"", "\"It's a cold\"", "\"You are fine\"", "\"Come back next month\""],
        answerIndex: 1,
        explanation: "The doctor said it was a cold (先生は「風邪ですね」と言いました)."
      },
      {
        q: "How does the narrator feel at the end?",
        choices: ["They want to get well soon", "They want to go to school now", "They want more medicine", "They are angry"],
        answerIndex: 0,
        explanation: "The narrator wants to get well soon (早く元気になりたいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-52 — 私の好きな食べ物 (My favorite food)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-52",
    title: "私[わたし]の好[す]きな食[た]べ物[もの]",
    titleReading: "わたしのすきなたべもの",
    level: "N5",
    summary: "The narrator's favorite food is ramen: a weekly trip with friends, family tastes, and spicy ramen at home.",
    estMinutes: 3,
    tags: ["food", "ramen", "favorites"],
    body: [
      "私[わたし]の好[す]きな食[た]べ物[もの]はラーメンです。ラーメンはとても美味[おい]しいです。週[しゅう]に一[いっ]回[かい]、友[とも]だちとラーメン屋[や]へ行[い]きます。",
      "駅[えき]の近[ちか]くに有名[ゆうめい]なラーメン屋[や]があります。いつも人[ひと]がたくさんいます。私[わたし]は味噌[みそ]ラーメンが好[す]きです。友[とも]だちは塩[しお]ラーメンが好[す]きです。一[いっ]緒[しょ]に食[た]べて、話[はな]します。",
      "お母[かあ]さんはラーメンがあまり好[す]きじゃないです。お父[とう]さんは大好[だいす]きです。日曜日[にちようび]に家[いえ]でもラーメンを作[つく]ります。私[わたし]はいつも辛[から]いラーメンを食[た]べたいです。"
    ],
    translation: [
      "My favorite food is ramen. Ramen is very delicious. Once a week, I go to a ramen shop with my friends.",
      "There is a famous ramen shop near the station. There are always many people. I like miso ramen. My friend likes salt ramen. We eat together and talk.",
      "My mother does not like ramen very much. My father loves it. On Sundays we make ramen at home too. I always want to eat spicy ramen."
    ],
    questions: [
      {
        q: "How often does the narrator go to a ramen shop?",
        choices: ["Every day", "Twice a week", "Once a week", "Once a month"],
        answerIndex: 2,
        explanation: "They go once a week (週に一回、ラーメン屋へ行きます)."
      },
      {
        q: "Where is the famous ramen shop?",
        choices: ["Near the school", "Near the station", "In the park", "Next to their house"],
        answerIndex: 1,
        explanation: "The shop is near the station (駅の近くに有名なラーメン屋があります)."
      },
      {
        q: "What kind of ramen does the friend like?",
        choices: ["Miso ramen", "Spicy ramen", "Salt ramen", "Cheese ramen"],
        answerIndex: 2,
        explanation: "The friend likes salt ramen (友だちは塩ラーメンが好きです)."
      },
      {
        q: "Who loves ramen at home?",
        choices: ["The mother", "The father", "The sister", "The grandmother"],
        answerIndex: 1,
        explanation: "The father loves ramen (お父さんは大好きです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-53 — 友だちへの手紙 (A letter to a friend)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-53",
    title: "友[とも]だちへの手紙[てがみ]",
    titleReading: "ともだちへのてがみ",
    level: "N5",
    summary: "The narrator writes a letter to Yuki, who moved to Osaka, with town news, a flower photo, and an invitation.",
    estMinutes: 3,
    tags: ["letter", "friends", "communication"],
    body: [
      "昨日[きのう]、友[とも]だちへの手紙[てがみ]を書[か]きました。ゆきさんは先月[せんげつ]、大阪[おおさか]へ引[ひ]っ越[こ]しました。今[いま]、私[わたし]の町[まち]にいません。少[すこ]し寂[さび]しいです。",
      "手紙[てがみ]に、町[まち]のニュースを書[か]きました。学校[がっこう]のことや、新[あたら]しいパン屋[や]のことです。花[はな]の写真[しゃしん]も入[い]れました。ゆきさんは花[はな]が大好[だいす]きです。",
      "「大阪[おおさか]はどうですか。夏[なつ]休[やす]みに、ぜひうちへ遊[あそ]びに来[き]てください」と書[か]きました。手紙[てがみ]を郵便局[ゆうびんきょく]へ持[も]って行[い]きました。返事[へんじ]が楽[たの]しみです。"
    ],
    translation: [
      "Yesterday, I wrote a letter to my friend. Yuki moved to Osaka last month. Now she is not in my town. I feel a little lonely.",
      "In the letter, I wrote news about the town: about school and about a new bakery. I also put in a photo of flowers. Yuki loves flowers.",
      "I wrote, \"How is Osaka? Please come visit us during summer vacation.\" I took the letter to the post office. I look forward to a reply."
    ],
    questions: [
      {
        q: "Who is the letter for?",
        choices: ["The narrator's sister", "A friend named Yuki", "The teacher", "The grandmother"],
        answerIndex: 1,
        explanation: "The letter is for Yuki, a friend who moved to Osaka (ゆきさんは先月、大阪へ引っ越しました)."
      },
      {
        q: "When did Yuki move to Osaka?",
        choices: ["Last year", "Last week", "Last month", "Yesterday"],
        answerIndex: 2,
        explanation: "Yuki moved last month (先月、大阪へ引っ越しました)."
      },
      {
        q: "What photo did the narrator put in the letter?",
        choices: ["A photo of school", "A photo of a bakery", "A photo of flowers", "A photo of the station"],
        answerIndex: 2,
        explanation: "They put in a photo of flowers (花の写真も入れました)."
      },
      {
        q: "What did the narrator invite Yuki to do?",
        choices: ["Write a letter", "Visit during summer vacation", "Go to Osaka together", "Call her mother"],
        answerIndex: 1,
        explanation: "They invited her to visit during summer vacation (夏休みに、ぜひうちへ遊びに来てください)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-54 — 友だちの誕生日会 (A friend's birthday party)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-54",
    title: "友[とも]だちの誕生日[たんじょうび]会[かい]",
    titleReading: "ともだちのたんじょうびかい",
    level: "N5",
    summary: "A surprise birthday party for Ken at the narrator's house, with a chocolate cake, a blue hat, and dancing.",
    estMinutes: 3,
    tags: ["birthday", "party", "friends"],
    body: [
      "土曜日[どようび]に、健[けん]くんの誕生日[たんじょうび]会[かい]がありました。健[けん]くんは十八歳[じゅうはっさい]になりました。私[わたし]たちはサプライズを計画[けいかく]しました。健[けん]くんはまだ何[なに]も知[し]りませんでした。",
      "会[かい]は私[わたし]の家[いえ]でありました。みんなでケーキを作[つく]りました。私[わたし]はいちごのケーキが好[す]きですが、健[けん]くんはチョコレートのケーキが好[す]きです。だから、チョコレートのケーキを作[つく]りました。",
      "健[けん]くんが来[き]て、ドアを開[あ]けました。みんなで「お誕生日[たんじょうび]おめでとう！」と言[い]いました。健[けん]くんはとてもびっくりして、うれしそうでした。プレゼントは青[あお]い帽子[ぼうし]です。みんなで歌[うた]って、踊[おど]って、楽[たの]しかったです。"
    ],
    translation: [
      "On Saturday, there was a birthday party for Ken. Ken turned eighteen. We planned a surprise. Ken still did not know anything.",
      "The party was at my house. We made a cake together. I like strawberry cake, but Ken likes chocolate cake. So we made a chocolate cake.",
      "Ken came and opened the door. We all said, \"Happy birthday!\" Ken was very surprised and looked happy. The present is a blue hat. We all sang and danced, and it was fun."
    ],
    questions: [
      {
        q: "Whose birthday party was it?",
        choices: ["The narrator's", "Ken's", "Yuki's", "The mother's"],
        answerIndex: 1,
        explanation: "It was Ken's birthday party (健くんの誕生日会がありました)."
      },
      {
        q: "What kind of cake did they make?",
        choices: ["Strawberry cake", "Cheese cake", "Chocolate cake", "Ice cream cake"],
        answerIndex: 2,
        explanation: "They made a chocolate cake because Ken likes it (健くんはチョコレートのケーキが好きです。だから、チョコレートのケーキを作りました)."
      },
      {
        q: "What was the present?",
        choices: ["A red shirt", "A blue hat", "A book", "A watch"],
        answerIndex: 1,
        explanation: "The present was a blue hat (プレゼントは青い帽子です)."
      },
      {
        q: "How did Ken feel when he came in?",
        choices: ["Angry", "Sad", "Tired", "Surprised and happy"],
        answerIndex: 3,
        explanation: "Ken was very surprised and looked happy (とてもびっくりして、うれしそうでした)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-55 — 掃除の日 (Cleaning day)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-55",
    title: "掃除[そうじ]の日[ひ]",
    titleReading: "そうじのひ",
    level: "N5",
    summary: "The family's monthly cleaning day: everyone has a job, the house becomes clean, and they celebrate with curry.",
    estMinutes: 3,
    tags: ["housework", "family", "cleaning"],
    body: [
      "土曜日[どようび]に、家[いえ]の掃除[そうじ]をしました。私[わたし]の家[いえ]では、月[つき]に一[いっ]回[かい]、みんなで掃除[そうじ]をします。お父[とう]さんは「きれいな家[いえ]は気持[きも]ちいいですね」と言[い]います。",
      "私[わたし]の仕事[しごと]は、自分[じぶん]の部屋[へや]を掃除[そうじ]することです。机[つくえ]の上[うえ]を片[かた]づけて、本[ほん]を棚[たな]に入[い]れました。それから、床[ゆか]をふきました。",
      "お母[かあ]さんは台所[だいどころ]を、お父[とう]さんは窓[まど]を洗[あら]いました。妹[いもうと]はトイレを掃除[そうじ]しました。三[さん]時間[じかん]くらいかかりました。でも、家[いえ]がとてもきれいになって、気持[きも]ちがいいです。その夜[よる]、みんなで美味[おい]しいカレーを食[た]べました。"
    ],
    translation: [
      "On Saturday, we cleaned the house. In my house, everyone cleans together once a month. My father says, \"A clean house feels good.\"",
      "My job is cleaning my own room. I tidied my desk and put my books on the shelf. Then I wiped the floor.",
      "My mother cleaned the kitchen, and my father washed the windows. My little sister cleaned the toilet. It took about three hours. But the house became very clean, and it feels good. That night, we all ate delicious curry."
    ],
    questions: [
      {
        q: "How often does the family clean together?",
        choices: ["Every week", "Once a month", "Every day", "Twice a year"],
        answerIndex: 1,
        explanation: "They clean together once a month (月に一回、みんなで掃除をします)."
      },
      {
        q: "What was the narrator's job?",
        choices: ["Cleaning the kitchen", "Washing the windows", "Cleaning their own room", "Cleaning the toilet"],
        answerIndex: 2,
        explanation: "The narrator's job was cleaning their own room (自分の部屋を掃除することです)."
      },
      {
        q: "Who cleaned the toilet?",
        choices: ["The father", "The mother", "The little sister", "The narrator"],
        answerIndex: 2,
        explanation: "The little sister cleaned the toilet (妹はトイレを掃除しました)."
      },
      {
        q: "What did the family eat that night?",
        choices: ["Sushi", "Curry", "Ramen", "Pizza"],
        answerIndex: 1,
        explanation: "They ate delicious curry that night (その夜、みんなで美味しいカレーを食べました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-56 — 写真を撮ること (Taking photos)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-56",
    title: "写真[しゃしん]を撮[と]ること",
    titleReading: "しゃしんをとること",
    level: "N5",
    summary: "Photography is the narrator's hobby: weekend photo walks, favorite subjects, and a school contest entry.",
    estMinutes: 3,
    tags: ["hobby", "photography", "camera"],
    body: [
      "私[わたし]の趣味[しゅみ]は、写真[しゃしん]を撮[と]ることです。カメラは父[ちち]のプレゼントです。毎週[まいしゅう]、週末[しゅうまつ]に撮[と]りに行[い]きます。写真[しゃしん]を撮[と]る時[とき]、とても楽[たの]しいです。",
      "好[す]きな物[もの]をたくさん撮[と]ります。町[まち]の花[はな]や、空[そら]の鳥[とり]や、公園[こうえん]の子[こ]どもたちです。春[はる]の桜[さくら]の写真[しゃしん]が特[とく]に好[す]きです。きれいな写真[しゃしん]が撮[と]れると、うれしいです。",
      "来週[らいしゅう]、学校[がっこう]で写真[しゃしん]のコンテストがあります。私[わたし]は川[かわ]の夕方[ゆうがた]の写真[しゃしん]を出[だ]します。夕方[ゆうがた]の空[そら]はオレンジ色[いろ]で、とてもきれいです。いい賞[しょう]がもらえるといいですね。"
    ],
    translation: [
      "My hobby is taking photos. The camera was a present from my father. Every weekend I go out to take photos. When I take photos, I am very happy.",
      "I take photos of many things I like: the town's flowers, birds in the sky, and children in the park. I especially like photos of spring cherry blossoms. When I can take a beautiful photo, I am glad.",
      "Next week, there is a photo contest at school. I will submit a photo of the river in the evening. The evening sky is orange and very beautiful. I hope I can get a good prize."
    ],
    questions: [
      {
        q: "What is the narrator's hobby?",
        choices: ["Drawing", "Taking photos", "Cooking", "Reading"],
        answerIndex: 1,
        explanation: "The hobby is taking photos (趣味は、写真を撮ることです)."
      },
      {
        q: "Who gave the narrator the camera?",
        choices: ["Their mother", "Their friend", "Their father", "Their teacher"],
        answerIndex: 2,
        explanation: "The camera was a present from the father (カメラは父のプレゼントです)."
      },
      {
        q: "Which photos does the narrator like best?",
        choices: ["Winter snow photos", "Night city photos", "Spring cherry blossom photos", "Sea photos"],
        answerIndex: 2,
        explanation: "They especially like photos of spring cherry blossoms (春の桜の写真が特に好きです)."
      },
      {
        q: "What photo will the narrator submit to the contest?",
        choices: ["A photo of the river in the evening", "A photo of the park's children", "A photo of birds", "A photo of flowers"],
        answerIndex: 0,
        explanation: "They will submit a photo of the river in the evening (川の夕方の写真を出します)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-57 — バスで学校へ (To school by bus)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-57",
    title: "バスで学校[がっこう]へ",
    titleReading: "バスでがっこうへ",
    level: "N5",
    summary: "The narrator's morning bus ride to school: crowds, a kind driver, and studying vocabulary with a friend.",
    estMinutes: 3,
    tags: ["school", "bus", "routine"],
    body: [
      "私[わたし]は毎日[まいにち]、バスで学校[がっこう]へ行[い]きます。家[いえ]から学校[がっこう]まで遠[とお]いです。バスで四十分[よんじゅっぷん]くらいかかります。朝[あさ]七時[しちじ]半[はん]のバスに乗[の]ります。",
      "朝[あさ]のバスは、時々[ときどき]込[こ]んでいます。昨日[きのう]は座[すわ]れませんでした。でも、運転手[うんてんしゅ]さんはとてもやさしいです。いつも「気[き]をつけて」と言[い]います。",
      "バスの中[なか]で、友[とも]だちに会[あ]います。田中[たなか]さんは私[わたし]と同[おな]じバスです。いっしょに単語[たんご]の勉強[べんきょう]をします。テストの前[まえ]は、みんな静[しず]かになります。学校[がっこう]に着[つ]いて、みんなで「また午後[ごご]ね」と言[い]います。"
    ],
    translation: [
      "I go to school by bus every day. It is far from my house to school. It takes about forty minutes by bus. I take the 7:30 bus in the morning.",
      "The morning bus is sometimes crowded. Yesterday, I could not get a seat. But the driver is very kind. He always says, \"Take care.\"",
      "On the bus, I meet my friends. Tanaka rides the same bus as me. We study vocabulary together. Before tests, everyone becomes quiet. When we arrive at school, we all say, \"See you this afternoon.\""
    ],
    questions: [
      {
        q: "How does the narrator go to school?",
        choices: ["By train", "By bus", "By bike", "On foot"],
        answerIndex: 1,
        explanation: "The narrator goes to school by bus (バスで学校へ行きます)."
      },
      {
        q: "How long does it take?",
        choices: ["About twenty minutes", "About thirty minutes", "About forty minutes", "About fifty minutes"],
        answerIndex: 2,
        explanation: "It takes about forty minutes by bus (バスで四十分くらいかかります)."
      },
      {
        q: "What time is the morning bus?",
        choices: ["At 7:00", "At 7:30", "At 8:00", "At 8:30"],
        answerIndex: 1,
        explanation: "The narrator takes the 7:30 bus (朝七時半のバスに乗ります)."
      },
      {
        q: "What do the narrator and Tanaka do on the bus?",
        choices: ["Listen to music", "Sleep", "Study vocabulary", "Read newspapers"],
        answerIndex: 2,
        explanation: "They study vocabulary together (いっしょに単語の勉強をします)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-58 — 公園の花見 (Cherry blossom viewing at the park)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-58",
    title: "公園[こうえん]の花見[はなみ]",
    titleReading: "こうえんのはなみ",
    level: "N5",
    summary: "A spring hanami picnic with family under the cherry blossoms: bento, ball games, and falling petals.",
    estMinutes: 3,
    tags: ["spring", "hanami", "family"],
    body: [
      "先週[せんしゅう]の日曜日[にちようび]、家族[かぞく]と公園[こうえん]へ花見[はなみ]に行[い]きました。天気[てんき]はよくて、暖[あたた]かかったです。公園[こうえん]には桜[さくら]の木[き]がたくさんあります。花[はな]がぜんぶ咲[さ]いていました。",
      "私[わたし]たちは木[き]の下[した]でお弁当[べんとう]を食[た]べました。お母[かあ]さんのおにぎりはいつも美味[おい]しいです。お父[とう]さんはお茶[ちゃ]を入[い]れてくれました。風[かぜ]が気持[きも]ちよかったです。",
      "妹[いもうと]とボールで遊[あそ]びました。写真[しゃしん]もたくさん撮[と]りました。桜[さくら]の花[はな]びらが風[かぜ]で舞[ま]って、とてもきれいでした。花びらは白[しろ]くて、小[ちい]さいです。来年[らいねん]も、みんなで花見[はなみ]をしたいです。"
    ],
    translation: [
      "Last Sunday, I went to the park with my family for cherry blossom viewing. The weather was nice and warm. There are many cherry trees in the park. The flowers were all blooming.",
      "We ate bento under the trees. My mother's rice balls are always delicious. My father made tea for us. The wind felt pleasant.",
      "I played ball with my little sister. We also took many photos. Cherry blossom petals danced in the wind, and it was very beautiful. The petals were white and small. Next year, I want to do flower viewing with everyone again."
    ],
    questions: [
      {
        q: "When did the family go flower viewing?",
        choices: ["Last Saturday", "Last Sunday", "This morning", "Next week"],
        answerIndex: 1,
        explanation: "They went last Sunday (先週の日曜日、家族と公園へ花見に行きました)."
      },
      {
        q: "How was the weather?",
        choices: ["Rainy", "Cold", "Nice and warm", "Hot and windy"],
        answerIndex: 2,
        explanation: "The weather was nice and warm (天気はよくて、暖かかったです)."
      },
      {
        q: "Who made the tea?",
        choices: ["The mother", "The father", "The sister", "The narrator"],
        answerIndex: 1,
        explanation: "The father made tea (お父さんはお茶を入れてくれました)."
      },
      {
        q: "What did the narrator do with the little sister?",
        choices: ["Ate onigiri", "Took photos", "Played ball", "Made tea"],
        answerIndex: 2,
        explanation: "They played ball with the little sister (妹とボールで遊びました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-59 — 映画を見に行く (Going to see a movie)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-59",
    title: "映画[えいが]を見[み]に行[い]く",
    titleReading: "えいがをみにいく",
    level: "N5",
    summary: "A Friday night movie with a friend: popcorn, a touching dog story, tears, and a wish to see it again.",
    estMinutes: 3,
    tags: ["movie", "weekend", "friends"],
    body: [
      "金曜日[きんようび]の夜[よる]、友[とも]だちと映画[えいが]を見[み]に行[い]きました。駅[えき]の近[ちか]くに映画館[えいがかん]があります。私[わたし]は日本[にほん]の映画[えいが]が好[す]きです。切符[きっぷ]は千[せん]五百[ごひゃく]円[えん]でした。",
      "映画[えいが]は二[ふ]時間[じかん]でした。ポップコーンとジュースを買[か]いました。席[せき]は後[うし]ろの方[ほう]でした。でも、よく見[み]えました。映画[えいが]は犬[いぬ]の話[はなし]でした。",
      "話[はなし]は少[すこ]し悲[かな]しくて、私[わたし]は泣[な]きました。友[とも]だちも泣[な]きました。家[いえ]に帰[かえ]って、お母[かあ]さんに話[はな]しました。また見[み]たい映画[えいが]でした。"
    ],
    translation: [
      "On Friday night, I went to see a movie with my friend. There is a movie theater near the station. I like Japanese movies. The ticket was 1,500 yen.",
      "The movie was two hours long. We bought popcorn and juice. Our seats were in the back. But we could see well. The movie was a story about a dog.",
      "The story was a little sad, and I cried. My friend also cried. When I went home, I told my mother about it. It was a movie I want to see again."
    ],
    questions: [
      {
        q: "When did they go to the movies?",
        choices: ["Friday night", "Saturday night", "Sunday morning", "Monday night"],
        answerIndex: 0,
        explanation: "They went on Friday night (金曜日の夜、映画を見に行きました)."
      },
      {
        q: "How much was the ticket?",
        choices: ["1,000 yen", "1,200 yen", "1,500 yen", "2,000 yen"],
        answerIndex: 2,
        explanation: "The ticket was 1,500 yen (切符は千五百円でした)."
      },
      {
        q: "What was the movie about?",
        choices: ["A cat", "A dog", "A train", "A school"],
        answerIndex: 1,
        explanation: "The movie was a story about a dog (映画は犬の話でした)."
      },
      {
        q: "Why did the narrator cry?",
        choices: ["The story was a little sad", "The popcorn was spicy", "They lost their ticket", "The movie was boring"],
        answerIndex: 0,
        explanation: "The story was a little sad (話は少し悲しくて、泣きました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n5-60 — カフェで勉強 (Studying at a cafe)
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n5-60",
    title: "カフェで勉強[べんきょう]",
    titleReading: "カフェでべんきょう",
    level: "N5",
    summary: "Studying for next week's test at a quiet cafe: coffee, strawberry cake, and grammar and kanji with a friend.",
    estMinutes: 3,
    tags: ["study", "cafe", "friends"],
    body: [
      "来週[らいしゅう]、日本語[にほんご]のテストがあります。だから、日曜日[にちようび]に友[とも]だちとカフェで勉強[べんきょう]しました。カフェは駅[えき]の前[まえ]にあります。静[しず]かで、勉強[べんきょう]しやすいです。",
      "私[わたし]はコーヒーを頼[たの]みました。友[とも]だちは紅茶[こうちゃ]を頼[たの]みました。コーヒーは三百円[さんびゃくえん]でした。ケーキも食[た]べました。イチゴのケーキは甘[あま]くて、美味[おい]しかったです。",
      "一[いっ]緒[しょ]に文法[ぶんぽう]と漢字[かんじ]を勉強[べんきょう]しました。分[わ]からない時[とき]、友[とも]だちに聞[き]きました。よく勉強[べんきょう]できました。テストは大丈夫[だいじょうぶ]だと思[おも]います。"
    ],
    translation: [
      "Next week, there is a Japanese test. So on Sunday, I studied at a cafe with my friend. The cafe is in front of the station. It is quiet and easy to study in.",
      "I ordered coffee, and my friend ordered black tea. The coffee was 300 yen. We also ate cake. The strawberry cake was sweet and delicious.",
      "Together we studied grammar and kanji. When I did not understand, I asked my friend. I studied well. I think the test will be all right."
    ],
    questions: [
      {
        q: "Why did the narrator study at the cafe?",
        choices: ["It was raining", "There is a test next week", "The house was noisy", "It was a friend's birthday"],
        answerIndex: 1,
        explanation: "There is a Japanese test next week (来週、日本語のテストがあります)."
      },
      {
        q: "What did the friend order?",
        choices: ["Juice", "Coffee", "Black tea", "Water"],
        answerIndex: 2,
        explanation: "The friend ordered black tea (友だちは紅茶を頼みました)."
      },
      {
        q: "How much was the coffee?",
        choices: ["100 yen", "200 yen", "300 yen", "500 yen"],
        answerIndex: 2,
        explanation: "The coffee was 300 yen (コーヒーは三百円でした)."
      },
      {
        q: "What did they study?",
        choices: ["Grammar and kanji", "Math and science", "English words", "History"],
        answerIndex: 0,
        explanation: "They studied grammar and kanji (文法と漢字を勉強しました)."
      }
    ]
  }
];
