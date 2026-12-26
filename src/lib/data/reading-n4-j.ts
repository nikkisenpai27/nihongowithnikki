import type { ReadingPassage } from "@/lib/types";

// N4 reading passages set J (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN4J: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n4-91 — Cherry blossom viewing
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-91",
    title: "春[はる]の花見[はなみ]",
    titleReading: "はるのはなみ",
    level: "N4",
    summary: "University friends gather under the cherry trees for a picnic, petals fall into the food, and the author decides to bring a handmade bento next year.",
    estMinutes: 3,
    tags: ["spring", "hanami"],
    body: [
      "四月[しがつ]のはじめ、大学[だいがく]の友達[ともだち]と公園[こうえん]へ花見[はなみ]に行[い]きました。桜[さくら]の季節[きせつ]は短[みじか]いので、天気[てんき]のいい日[ひ]を探[さが]して、一[いっ]週間[しゅうかん]前[まえ]から楽[たの]しみにしていました。いい場所[ばしょ]を取[と]るために、わたしはほかの人[ひと]より一[いっ]時間[じかん]早[はや]く行[い]って、シートを広[ひろ]げて待[ま]っていました。",
      "昼[ひる]ごろ、みんなが集[あつ]まって、おにぎりや唐揚[からあ]げを食[た]べました。誰[だれ]かが持[も]ってきたお菓子[かし]が意外[いがい]においしくて、名前[なまえ]を聞[き]きました。風[かぜ]が吹[ふ]くたびに、花[はな]びらがおにぎりの上[うえ]にも落[お]ちて、「これも春[はる]の味[あじ]だね」とみんなで笑[わら]いました。近[ちか]くの子[こ]どもたちがゲームをしていて、見[み]ているだけでも楽[たの]しかったです。",
      "夕方[ゆうがた]になると、桜[さくら]が街灯[がいとう]に照[て]らされて、昼[ひる]とは違[ちが]うきれいさがありました。帰[かえ]り道[みち]、電車[でんしゃ]の中[なか]でも、誰[だれ]かの髪[かみ]に花[はな]びらが一[いっ]枚[まい]付[つ]いたままの人[ひと]がいました。日本[にほん]の春[はる]はあっという間[ま]に過[す]ぎてしまうからこそ、特別[とくべつ]なのかもしれません。来年[らいねん]は、お弁当[べんとう]を手作[てづく]りして行[い]こうと思[おも]いました。"
    ],
    translation: [
      "At the beginning of April, I went to a park to view cherry blossoms with my university friends. The cherry blossom season is short, so I had been looking forward to it for a week, searching for a sunny day. To get a good spot, I arrived an hour earlier than the others and waited with the sheet spread out.",
      "Around noon, everyone gathered and we ate rice balls and fried chicken. A sweet someone brought was unexpectedly delicious, so I asked its name. Every time the wind blew, petals fell even onto our rice balls, and we all laughed, \"This is the taste of spring, too.\" Children nearby were playing games, and just watching them was fun.",
      "When evening came, the cherry trees were lit by the street lamps and had a beauty different from daytime. On the way home, even on the train there was a person with a single petal still stuck in their hair. Perhaps Japan's spring is special precisely because it passes in the blink of an eye. Next year, I want to go with a handmade lunch box."
    ],
    questions: [
      {
        q: "Why did the author arrive early?",
        choices: ["The park opens early", "To get a good spot", "To buy food", "To meet her family"],
        answerIndex: 1,
        explanation: "She went an hour early to take a good place (いい場所を取るために…早く行きました)."
      },
      {
        q: "What did they eat?",
        choices: ["Instant noodles", "Rice balls and fried chicken", "Sushi and cake", "Only drinks"],
        answerIndex: 1,
        explanation: "They ate rice balls and fried chicken (おにぎりや唐揚げを食べました)."
      },
      {
        q: "What happened when the wind blew?",
        choices: ["It got cold", "The sheet flew away", "Petals fell onto the rice balls", "It started raining"],
        answerIndex: 2,
        explanation: "Petals fell onto the rice balls each time the wind blew (風が吹くたびに、花びらがおにぎりの上にも落ちて)."
      },
      {
        q: "What does the author plan for next year?",
        choices: ["To bring a handmade lunch box", "To come at night only", "To invite more people", "To go to another city"],
        answerIndex: 0,
        explanation: "Next year she wants to go with a handmade bento (お弁当を手作りして行こうと思いました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-92 — The speech contest
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-92",
    title: "スピーチ大会[たいかい]",
    titleReading: "すぴーちたいかい",
    level: "N4",
    summary: "A shy international student overcomes her fear, practices a speech about her country's food, and finds joy in doing what she couldn't do before.",
    estMinutes: 4,
    tags: ["speech", "study"],
    body: [
      "わたしは日本語[にほんご]を勉強[べんきょう]している留学生[りゅうがくせい]です。先週[せんしゅう]、大学[だいがく]のスピーチ大会[たいかい]に出[で]ました。テーマは「私[わたし]の国[くに]の食[た]べ物[もの]」でした。人前[ひとまえ]で話[はな]すのは苦手[にがて]だったので、最初[さいしょ]は出[だ]すかどうか、ずっと迷[まよ]っていました。先生[せんせい]に「がんばる姿[すがた]を見[み]せることも勉強[べんきょう]だ」と言[い]われて、応募[おうぼ]しました。",
      "練習[れんしゅう]は大変[たいへん]でした。原稿[げんこう]を書[か]いて、先生[せんせい]に直[なお]してもらい、それを毎日[まいにち]音読[おんどく]しました。鏡[かがみ]の前[まえ]で練習[れんしゅう]すると、手[て]の動[うご]きが変[へん]なことに気[き]がつきました。友達[ともだち]の前[まえ]で三[さん]回[かい]ぐらい練習[れんしゅう]してからは、緊張[きんちょう]しても言葉[ことば]が出[で]てくるようになりました。",
      "本番[ほんばん]の日[ひ]、ステージに立[た]った時[とき]は、足[あし]が少[すこ]し震[ふる]えていました。でも、準備[じゅんび]した通[とお]りに話[はな]していくと、だんだんみんなの顔[かお]を見[み]られるようになりました。賞[しょう]は取[と]れませんでしたが、司会[しかい]の人[ひと]が「わかりやすいスピーチだった」と言[い]ってくれました。今[いま]は、次[つぎ]の大会[たいかい]のテーマを考[かんが]えています。できなかったことができるようになるのは、やっぱりうれしいです。"
    ],
    translation: [
      "I am an international student studying Japanese. Last week, I took part in my university's speech contest. My theme was \"The food of my country.\" Since speaking in front of people was not my strong point, at first I kept hesitating about whether to enter. My teacher told me, \"Showing yourself trying hard is also study,\" so I applied.",
      "Practice was hard. I wrote a script, had my teacher correct it, and read it aloud every day. When I practiced in front of a mirror, I noticed my hand movements were strange. After practicing about three times in front of friends, the words started coming out even when I was nervous.",
      "On the day of the contest, when I stood on the stage, my legs were shaking a little. But as I spoke as I had prepared, I gradually became able to look at people's faces. I didn't win a prize, but the host said, \"It was an easy-to-understand speech.\" Now I am thinking about the theme for the next contest. Being able to do what I couldn't do before is, after all, a happy thing."
    ],
    questions: [
      {
        q: "What was the theme of the speech?",
        choices: ["Famous people", "Japanese food", "The food of the author's country", "University life"],
        answerIndex: 2,
        explanation: "The theme was the food of her own country (テーマは「私の国の食べ物」でした)."
      },
      {
        q: "Why did the author hesitate to enter?",
        choices: ["The fee was high", "Speaking in front of people was not her strong point", "She was sick", "Her friends did not enter"],
        answerIndex: 1,
        explanation: "Speaking in front of people was her weak point (人前で話すのは苦手だったので)."
      },
      {
        q: "What did she notice when practicing in front of the mirror?",
        choices: ["Her script was wrong", "She spoke too quietly", "Her voice was too loud", "Her hand movements were strange"],
        answerIndex: 3,
        explanation: "She noticed her hand movements were strange (手の動きが変なことに気がつきました)."
      },
      {
        q: "What did the host say?",
        choices: ["She spoke too fast", "The speech was too long", "The speech was easy to understand", "She will win next year"],
        answerIndex: 2,
        explanation: "The host said it was an easy-to-understand speech (「わかりやすいスピーチだった」と言ってくれました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-93 — A day at the aquarium
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-93",
    title: "水族館[すいぞくかん]の日[ひ]",
    titleReading: "すいぞくかんのひ",
    level: "N4",
    summary: "An aunt takes her three-year-old nephew to the aquarium, where the big tank, dolphin show, and a penguin toy make a happy Children's Day.",
    estMinutes: 3,
    tags: ["aquarium", "family outing"],
    body: [
      "子[こ]どもの日[ひ]に、姉[あね]の息子[むすこ]、つまり甥[おい]を連[つ]れて、水族館[すいぞくかん]へ行[い]きました。甥[おい]は三[さん]歳[さい]で、魚[さかな]が大好[だい]きです。入[はい]り口[ぐち]の大[おお]きな水槽[すいそう]の前[まえ]に着[つ]くと、もう動[うご]かなくなってしまいました。「クラゲだ！」「カメだ！」と、一[いっ]匹[ぴき]ずつ指[ゆび]を差[さ]しながら教[おし]えてくれました。",
      "案内[あんない]の人[ひと]の話[はなし]によると、あの水槽[すいそう]の魚[さかな]の中[なか]には、近[ちか]くの海[うみ]で保護[ほご]されたものもあるそうです。海[うみ]のゴミの話[はなし]もありました。甥[おい]には早[はや]すぎたかもしれませんが、わたしは深[ふか]く考[かんが]えてしまいました。イルカのショーの時間[じかん]には、イルカが高[たか]く跳[と]んで、水[みず]が飛[と]んできました。前列[ぜんれつ]の人[ひと]たちが大[おお]きな声[こえ]で笑[わら]っていて、甥[おい]もずっと手[て]をたたいていました。",
      "帰[かえ]る前[まえ]、お土産[みやげ]の売[う]り場[ば]で、甥[おい]はペンギンのぬいぐるみを選[えら]びました。家[いえ]に着[つ]くまで抱[かか]えたまま、離[はな]しませんでした。姉[あね]は「また連[つ]れてきてね」と言[い]いました。子[こ]どもと一緒[いっしょ]に見[み]ると、大[おお]人[にん]のわたしでも新[あたら]しい発見[はっけん]があるものです。次[つぎ]は、天気[てんき]のいい日[ひ]に、近[ちか]くの動物園[どうぶつえん]へ行[い]く約束[やくそく]をしました。"
    ],
    translation: [
      "On Children's Day, I took my sister's son — my nephew — to the aquarium. He is three years old and loves fish. When we got to the big tank at the entrance, he stopped moving altogether. \"A jellyfish!\" \"A turtle!\" he said, pointing at them one by one.",
      "According to the guide, some of the fish in that tank were rescued from the sea nearby. There was also a talk about trash in the ocean. It may have been too early for my nephew, but I found myself thinking about it deeply. At the dolphin show, a dolphin jumped high and water flew over. The people in the front rows laughed loudly, and my nephew clapped his hands the whole time.",
      "Before leaving, at the gift shop, my nephew chose a penguin stuffed animal. He held it all the way home and wouldn't let go. My sister said, \"Bring him again.\" When you look at things with a child, even an adult like me finds new discoveries. Next time, we promised to go to the nearby zoo on a sunny day."
    ],
    questions: [
      {
        q: "How old is the nephew?",
        choices: ["Three", "Two", "Five", "Seven"],
        answerIndex: 0,
        explanation: "The nephew is three years old (三歳です)."
      },
      {
        q: "What were some of the tank fish?",
        choices: ["Fish bought from a market", "Fish rescued from the nearby sea", "Fish from a river", "Plastic fish"],
        answerIndex: 1,
        explanation: "Some fish in the tank were rescued from the nearby sea (近くの海で保護されたものもある)."
      },
      {
        q: "What happened at the dolphin show?",
        choices: ["The show was canceled", "Water flew over the audience", "The dolphin refused to jump", "It started raining"],
        answerIndex: 1,
        explanation: "The dolphin jumped high and water flew over (水が飛んできました)."
      },
      {
        q: "What did the nephew choose at the gift shop?",
        choices: ["Candy", "A book about fish", "A toy dolphin", "A penguin stuffed animal"],
        answerIndex: 3,
        explanation: "He chose a penguin stuffed animal (ペンギンのぬいぐるみを選びました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-94 — First mountain climb
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-94",
    title: "初[はじ]めての山登[やまのぼ]り",
    titleReading: "はじめてのやまのぼり",
    level: "N4",
    summary: "A student who is bad at sports joins a hiking club climb, struggles up the mountain, and is rewarded with a view that looks like a thin line.",
    estMinutes: 4,
    tags: ["hiking", "nature"],
    body: [
      "先[せん]週[しゅう]の日曜日[にちようび]、大学[だいがく]のハイキングサークルで、近[ちか]くの山[やま]に登[のぼ]りました。運動[うんどう]が苦手[にがて]なので心配[しんぱい]でしたが、友達[ともだち]の智[とも]子[こ]さんが「わたしのペースで行[い]こう」と言[い]ってくれました。山[やま]のふもとの森[もり]は、木[き]の間[あいだ]から光[ひかり]がさしていて、町[まち]の空気[くうき]とは全[ぜん]然[ぜん]違[ちが]いました。",
      "二[に]時間[じかん]ぐらい登[のぼ]ったところで、足[あし]が痛[いた]くなって、座[すわ]って休[やす]みました。リーダーが持[も]ってきたお茶[ちゃ]と、みんなで分[わ]けたお菓子[かし]は、いつもよりずっとおいしく感[かん]じました。道[みち]に迷[まよ]いそうになった時[とき]は、看板[かんばん]をよく見[み]るのが大切[たいせつ]だと、「登[のぼ]る前[まえ]に地図[ちず]をよく見[み]ること」とリーダーも言[い]っていました。",
      "山[やま]の頂上[ちょうじょう]に着[つ]いた時[とき]は、もう昼[ひる]を過[す]ぎていました。下[した]を見[み]下[お]ろすと、歩[ある]いてきた道[みち]が細[ほそ]い線[せん]のように見[み]えました。風[かぜ]が強[つよ]くて寒[さむ]かったのですが、そこにいた全員[ぜんいん]が笑[わら]っていました。下[お]りる時[とき]は、膝[ひざ]が少[すこ]し震[ふる]えましたが、無事[ぶじ]に帰[かえ]りました。次[つぎ]は、もっと高[たか]い山[やま]にも挑戦[ちょうせん]してみたいと思[おも]います。"
    ],
    translation: [
      "Last Sunday, I climbed a nearby mountain with my university's hiking club. Since I am not good at exercise, I was worried, but my friend Tomoko said, \"Let's go at my pace.\" In the forest at the foot of the mountain, light came through between the trees, and the air was completely different from the town's.",
      "After climbing for about two hours, my legs started to hurt, so we sat down and rested. The tea the leader brought and the sweets we shared tasted much better than usual. When we almost lost our way, looking at the signboards carefully was important; the leader also said, \"Look at the map well before you climb.\"",
      "When we reached the top of the mountain, it was already past noon. Looking down, the path we had walked looked like a thin line. The wind was strong and cold, but everyone there was smiling. On the way down, my knees shook a little, but we got home safely. Next time, I want to try climbing a higher mountain too."
    ],
    questions: [
      {
        q: "Why was the author worried before the hike?",
        choices: ["She had no shoes", "The mountain was closed", "She is not good at exercise", "The weather was bad"],
        answerIndex: 2,
        explanation: "She was worried because she is not good at exercise (運動が苦手なので心配でした)."
      },
      {
        q: "What did Tomoko say?",
        choices: ["Let's run to the top", "Let's go at my pace", "Let's take a bus", "Let's go back home"],
        answerIndex: 1,
        explanation: "Tomoko said, \"Let's go at my pace\" (「わたしのペースで行こう」と言ってくれました)."
      },
      {
        q: "What did the leader say to do before climbing?",
        choices: ["Bring more food", "Look at the map well", "Sleep early", "Wear new shoes"],
        answerIndex: 1,
        explanation: "The leader said to look at the map well before climbing (登る前に地図をよく見ること)."
      },
      {
        q: "How did the path look from the top?",
        choices: ["Wide and long", "Invisible", "Full of people", "Like a thin line"],
        answerIndex: 3,
        explanation: "The path they walked looked like a thin line (細い線のように見えました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-95 — Until I buy the bicycle
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-95",
    title: "自転車[じてんしゃ]を買[か]うまで",
    titleReading: "じてんしゃをかうまで",
    level: "N4",
    summary: "A student saves for a bicycle with a coloring calendar and small daily efforts, and after three months the bike becomes her treasure.",
    estMinutes: 4,
    tags: ["saving money", "goal"],
    body: [
      "通学[つうがく]の電車[でんしゃ]が遠[とお]くなってから、自転車[じてんしゃ]がほしくなりました。行[い]きたい店[みせ]の自転車[じてんしゃ]は、三[さん]万[まん]円[えん]ぐらいします。お小遣[こづか]いだけでは買[か]えないので、アルバイトを一[ひと]つ増[ふ]やすことにしました。週[しゅう]に二[に]回[かい]、スーパーで袋詰[ふくろづ]めを手伝[てつだ]います。",
      "最初[さいしょ]は、目標[もくひょう]の金額[きんがく]が大[おお]きすぎて、あきらめそうになりました。そこで、貯金[ちょきん]の記録[きろく]を机[つくえ]の前[まえ]のカレンダーに書[か]くことにしました。千円[せんえん]貯[た]まるごとに色[いろ]を塗[ぬ]っていくと、少[すこ]しずつ進[すす]んでいるのが見[み]えて、やる気[き]が出[で]ます。飲[の]み物[もの]を自[じ]分[ぶん]で持[も]って行[い]くとか、コンビニで買[か]うのをやめるとか、小[ちい]さな努力[どりょく]も続[つづ]けています。",
      "先週[せんしゅう]、やっと目標[もくひょう]の金額[きんがく]に届[とど]きました。店[みせ]のおじさんは、「お金[かね]を貯[た]めて買[か]ったんなら、大切[たいせつ]にしてね」と言[い]いました。初[はじ]めての休[やす]みの日[ひ]、早朝[そうちょう]に近[ちか]くの公園[こうえん]まで走[はし]ってみました。風[かぜ]の音[おと]と車輪[しゃりん]の音[おと]。三[さん]か月[かげつ]かけて買[か]った自転車[じてんしゃ]は、たぶんわたしの宝物[たからもの]になるでしょう。"
    ],
    translation: [
      "Since the train for school became far, I wanted a bicycle. The bicycle at the shop I like costs about thirty thousand yen. I couldn't buy it with just my allowance, so I decided to add one more part-time job. Twice a week, I help bag groceries at a supermarket.",
      "At first, the target amount was so big that I almost gave up. So I decided to write my savings record on the calendar in front of my desk. When I color in each thousand yen saved, I can see my progress little by little, and it motivates me. I am also continuing small efforts, like bringing my own drinks and stopping buying things at the convenience store.",
      "Last week, I finally reached my target amount. The man at the shop said, \"If you saved up and bought it, take good care of it.\" On my first day off, I tried riding to a nearby park early in the morning. The sound of the wind and the sound of the wheels. The bicycle I bought over three months will probably become my treasure."
    ],
    questions: [
      {
        q: "Why did the author want a bicycle?",
        choices: ["She started a new job far away", "Her friends have one", "The train for school became far", "Her old one broke"],
        answerIndex: 2,
        explanation: "She wanted one because the train for school became far (通学の電車が遠くなってから)."
      },
      {
        q: "What extra job did she start?",
        choices: ["Washing dishes", "Delivering newspapers", "Teaching children", "Bagging groceries at a supermarket"],
        answerIndex: 3,
        explanation: "Twice a week she helps bag groceries at a supermarket (スーパーで袋詰めを手伝います)."
      },
      {
        q: "How does the calendar system work?",
        choices: ["She writes her feelings", "She colors in each thousand yen saved", "She marks school days", "She counts days"],
        answerIndex: 1,
        explanation: "She colors in each thousand yen saved to see her progress (千円貯まるごとに色を塗っていく)."
      },
      {
        q: "What did the shopkeeper say?",
        choices: ["Come again soon", "The bike is cheap", "It will break soon", "Take good care of it"],
        answerIndex: 3,
        explanation: "He said to take good care of it since she saved up for it (大切にしてね)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-96 — The early riser's habit
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-96",
    title: "早起[はやお]きの習慣[しゅうかん]",
    titleReading: "はやおきのしゅうかん",
    level: "N4",
    summary: "A night owl trains herself to wake at six with an alarm across the room and morning light, and her days suddenly feel longer.",
    estMinutes: 3,
    tags: ["habit", "morning"],
    body: [
      "わたしは夜更[よふ]かしがちで、朝[あさ]に弱[よわ]い人[ひと]でした。授業[じゅぎょう]に遅刻[ちこく]しそうになったことも、何[なん]度[ど]もあります。四月[しがつ]から朝[あさ]の講義[こうぎ]が多[おお]くなるので、「六[ろく]時[じ]起[お]き」を決[き]めて、少[すこ]しずつ起[お]きる時間[じかん]を変[か]えていくことにしました。",
      "いちばん効[こう]いたのは、目覚[めざ]まし時計[どけい]を部屋[へや]の反対[はんたい]側[がわ]に置[お]くことでした。止[と]めるためには、必[かなら]ず立[た]ち上[あ]がらなければなりません。それから、前[まえ]の晩[ばん]にカーテンを少[すこ]し開[あ]けて寝[ね]ると、朝[あさ]の光[ひかり]で自然[しぜん]に目[め]が覚[さ]めます。最初[さいしょ]の三日[みっか]はつらかったですが、一[いっ]週間[しゅうかん]で体[からだ]が慣[な]れてきました。",
      "朝[あさ]早[はや]く起[お]きるようになると、一[いち]日[にち]が長[なが]く感[かん]じます。今[いま]は、授業[じゅぎょう]の前[まえ]に、図書館[としょかん]で一[いっ]時間[じかん]ぐらい予習[よしゅう]できるようになりました。朝ご飯[はん]も、急[いそ]いで食[た]べるのでなく、ゆっくり食[た]べられます。友人[ゆうじん]にこの話[はなし]をしたら、「わたしもやってみる」と言[い]っていました。完璧[かんぺき]ではない日[ひ]もありますが、続[つづ]けていこうと思[おも]います。"
    ],
    translation: [
      "I was a night owl and bad at mornings. There were many times I almost came late to class. From April, morning lectures became more frequent, so I decided on \"getting up at six\" and to change my wake-up time little by little.",
      "What worked best was putting my alarm clock on the other side of the room. To stop it, I have to stand up for sure. Also, if I sleep with the curtains open a little the night before, the morning light wakes me naturally. The first three days were tough, but within a week my body got used to it.",
      "Once I started getting up early, the day feels longer. Now I can study for about an hour at the library before class. I can also eat breakfast slowly, instead of rushing. When I told a friend about this, she said, \"I'll try it too.\" There are still days when it isn't perfect, but I will keep going."
    ],
    questions: [
      {
        q: "Why did the author decide to get up at six?",
        choices: ["She had a morning job", "She wanted to exercise", "Her mother told her to", "Morning lectures increased from April"],
        answerIndex: 3,
        explanation: "Morning lectures became more frequent from April (四月から朝の講義が多くなるので)."
      },
      {
        q: "What worked best for waking up?",
        choices: ["Drinking coffee", "Putting the alarm clock on the other side of the room", "Sleeping earlier", "Asking a friend to call"],
        answerIndex: 1,
        explanation: "Putting the alarm clock across the room worked best (いちばん効いたのは…反対側に置くこと)."
      },
      {
        q: "What can she do before class now?",
        choices: ["Watch TV", "Jog in the park", "Study about an hour at the library", "Work part-time"],
        answerIndex: 2,
        explanation: "She can study about an hour at the library before class (授業の前に…予習できるようになりました)."
      },
      {
        q: "What did her friend say?",
        choices: ["I wake up at five already", "It's impossible", "That sounds boring", "I'll try it too"],
        answerIndex: 3,
        explanation: "The friend said, \"I'll try it too\" (「わたしもやってみる」と言っていました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-97 — Summer in the countryside
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-97",
    title: "田舎[いなか]の夏[なつ]",
    titleReading: "いなかのなつ",
    level: "N4",
    summary: "A city kid spends a week with grandparents in the countryside — chickens, fields, starry skies — and keeps remembering that slow summer time.",
    estMinutes: 4,
    tags: ["grandparents", "summer"],
    body: [
      "夏休[なつやす]みの最初[さいしょ]の一[いっ]週間[しゅうかん]、わたしは田舎[いなか]のおじいさんとおばあさんの家[いえ]に行[い]きました。新幹線[しんかんせん]を降[お]りてからバスに乗[の]り換[か]えて、それから自転車[じてんしゃ]で五[ご]分[ふん]です。駅[えき]を出[で]ると、二人[ふたり]はもう迎[むか]えに来[き]ていました。",
      "朝[あさ]は鶏[にわとり]の声[こえ]で目[め]が覚[さ]めます。都会[とかい]のわたしには、新鮮[しんせん]な経験[けいけん]でした。おばあさんは、畑[はた]で取[と]れた野菜[やさい]を使[つか]って、毎日[まいにち]ちがう料理[りょうり]を作[つく]ってくれました。わたしは、おじいさんと一緒[いっしょ]に畑[はた]の草[くさ]を取[と]ったり、川[かわ]へ魚[さかな]を取[と]りに行[い]ったりしました。手[て]が泥[どろ]で真[まっ]黒[くろ]になっても、二人[ふたり]は「元気[げんき]な顔[かお]だね」と笑[わら]っていました。",
      "夜[よる]は、虫[むし]の声[こえ]を聞[き]きながら、おじいさんの昔話[むかしばなし]を聞[き]きました。星[ほし]がとても多[おお]くて、天の川[あまのがわ]も見[み]えました。帰[かえ]りのバスの中[なか]から手[て]を振[ふ]ると、二人[ふたり]はずっと手[て]を振[ふ]り返[かえ]してくれました。「秋[あき]に実[み]のなる季節[きせつ]にもおいで」というおばあさんの言葉[ことば]を覚[おぼ]えています。忙[いそが]しい毎日[まいにち]の中[なか]で、あのゆっくりした時間[じかん]を、たまに思[おも]い出[だ]しています。"
    ],
    translation: [
      "For the first week of summer vacation, I went to my grandparents' house in the countryside. After getting off the shinkansen, I changed to a bus, and then it was five minutes by bike. When I came out of the station, the two of them were already there to meet me.",
      "In the morning, I woke up to the voices of chickens. For me from the city, it was a fresh experience. My grandmother cooked a different dish every day using vegetables picked from the field. I picked weeds in the field with my grandfather and went to catch fish in the river. Even when my hands turned black with mud, they laughed, \"You look so healthy.\"",
      "At night, listening to the insects, I heard my grandfather's old stories. There were so many stars that we could even see the Milky Way. When I waved from the bus home, they kept waving back. I remember my grandmother's words, \"Come again in autumn when the fruit ripens.\" In my busy days, I sometimes remember that slow time."
    ],
    questions: [
      {
        q: "How long did the author stay in the countryside?",
        choices: ["One week", "One month", "Three days", "The whole summer"],
        answerIndex: 0,
        explanation: "She stayed for the first week of summer vacation (夏休みの最初の一週間)."
      },
      {
        q: "What did the grandmother cook with?",
        choices: ["Rice from a shop", "Vegetables picked from the field", "Frozen food", "Fish only"],
        answerIndex: 1,
        explanation: "She cooked with vegetables picked from the field (畑で取れた野菜を使って)."
      },
      {
        q: "What could they see in the sky at night?",
        choices: ["Airplanes only", "The Milky Way and many stars", "City lights", "Fireworks"],
        answerIndex: 1,
        explanation: "There were so many stars they could see the Milky Way (星がとても多くて、天の川も見えました)."
      },
      {
        q: "When did the grandmother ask the author to come again?",
        choices: ["Winter", "Spring", "Summer again", "Autumn, when the fruit ripens"],
        answerIndex: 3,
        explanation: "She asked her to come in autumn when the fruit ripens (秋に実のなる季節にもおいで)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-98 — Me and my guitar
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-98",
    title: "ギターと私[わたし]",
    titleReading: "ぎたーとわたし",
    level: "N4",
    summary: "A TV concert starts a guitar journey through hurting fingertips to school festival dreams of giving energy through music.",
    estMinutes: 4,
    tags: ["music", "hobby"],
    body: [
      "わたしがギターを始[はじ]めたのは、中学校[ちゅうがっこう]の二年[にねん]の時[とき]です。きっかけは、テレビで見[み]たコンサートでした。ギタリストが、指[ゆび]だけで音楽[おんがく]を作[つく]っているように見[み]えて、吸[す]い込[こ]まれました。次[つぎ]の日[ひ]、兄[あに]に「教[おし]えて」とお願[ねが]いして、兄[あに]の古[ふる]いギターを借[か]りることができました。",
      "最初[さいしょ]の数[すう]か月[かげつ]は、コードを押[お]さえるだけで、指[ゆび]の先[さき]が痛[いた]くなって、やめようと思[おも]ったこともありました。でも、三[みっ]つ目[め]のコードが鳴[な]った日[ひ]、少[すこ]しの音[おと]でも、心[こころ]の中[なか]がワーッとなりました。毎日[まいにち]三十分[さんじゅっぷん]だけ練習[れんしゅう]する決[き]まりを作[つく]って、少[すこ]しずつ続[つづ]けました。嫌[いや]なことがあった日[ひ]は、歌[うた]を歌[うた]うと、気分[きぶん]が少[すこ]し軽[かる]くなります。",
      "今[いま]では、学校[がっこう]の音楽[おんがく]の授業[じゅぎょう]や家族[かぞく]の誕生日[たんじょうび]に、ちょっと弾[ひ]いています。上手[じょうず]になりたいなら、もっと練習[れんしゅう]が必要[ひつよう]ですが、楽[たの]しいので、苦[つら]く感[かん]じません。今度[こんど]の文化祭[ぶんかさい]では、友達[ともだち]と二人[ふたり]で出[で]る予定[よてい]です。まだ人前[ひとまえ]は緊張[きんちょう]しますが、「暗[くら]い気[き]持[も]ちの人[ひと]に元気[げんき]を渡[わた]せる音楽[おんがく]を作[つく]りたい」とずっと思[おも]っています。"
    ],
    translation: [
      "I started the guitar when I was in my second year of junior high. The trigger was a concert I saw on TV. The guitarist looked like he was making music with just his fingers, and I was drawn in. The next day, I asked my older brother, \"Teach me,\" and I was able to borrow his old guitar.",
      "For the first few months, just pressing the chords made my fingertips hurt, and there were times I thought of quitting. But the day the third chord sounded, even though it was only a few notes, my heart burst open inside. I made a rule to practice just thirty minutes every day and continued little by little. On days when something bad happens, if I sing a song, my mood lightens a little.",
      "Now I play a little in music class at school and on my family's birthdays. If I want to get better, I need more practice, but since it's fun, it doesn't feel painful. At the coming school festival, I plan to perform with a friend. I still get nervous in front of people, but I have always thought, \"I want to make music that can hand energy to people with heavy hearts.\""
    ],
    questions: [
      {
        q: "What made the author want to play guitar?",
        choices: ["Her friend played it", "A concert she saw on TV", "Her school class", "A game"],
        answerIndex: 1,
        explanation: "The trigger was a concert seen on TV (テレビで見たコンサートでした)."
      },
      {
        q: "Why did she almost quit at first?",
        choices: ["The guitar was old", "Her fingertips hurt from pressing chords", "Her brother was strict", "There was no time"],
        answerIndex: 1,
        explanation: "Just pressing chords hurt her fingertips (指の先が痛くなって、やめようと思ったことも)."
      },
      {
        q: "What rule did she make?",
        choices: ["Practice thirty minutes every day", "Practice only on weekends", "Practice in the morning", "Practice with friends"],
        answerIndex: 0,
        explanation: "She made a rule to practice thirty minutes every day (毎日三十分だけ練習する決まり)."
      },
      {
        q: "What does she want her music to do?",
        choices: ["Make money", "Win contests", "Hand energy to people with heavy hearts", "Become famous"],
        answerIndex: 2,
        explanation: "She wants to make music that hands energy to people with heavy hearts (暗い気持ちの人に元気を渡せる音楽)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-99 — The lost wallet
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-99",
    title: "落[お]とした財布[さいふ]",
    titleReading: "おとしたさいふ",
    level: "N4",
    summary: "After losing her wallet at the station, a trembling student is helped twice — by a kind cyclist and honest station staff — and vows to pass it on.",
    estMinutes: 4,
    tags: ["memory", "kindness"],
    body: [
      "先[せん]月[げつ]、駅[えき]で、入[い]れたばかりのお財布[さいふ]を落[お]としてしまいました。気[き]がついた時[とき]は、もうバスの中[なか]でした。中[なか]には、現金[げんきん]だけでなく、学生[がくせい]証[しょう]や家族[かぞく]の写真[しゃしん]も入[はい]っていました。どうしたらいいかわからなくて、手[て]が冷[つめ]たくなりました。",
      "すぐバスを降[お]りて、来[き]た道[みち]を引[ひ]き返[かえ]しましたが、どこにもありません。体[からだ]が震[ふる]えて、近[ちか]くの交番[こうばん]へ行[い]く勇気[ゆうき]もありませんでした。その時[とき]、自転車[じてんしゃ]のおばさんが、「どうしたの？」と声[こえ]をかけてくれました。事情[じじょう]を話[はな]すと、「警察[けいさつ]に届[とど]けておきなさい。たいてい見[み]つかるから」と言[い]って、場所[ばしょ]まで案内[あんない]してくれました。",
      "翌日[よくじつ]、警察[けいさつ]から電話[でんわ]が来[き]ました。なんと、駅[えき]の係[かかり]の人[ひと]が見[み]つけてくれていたのです。中身[なかみ]は一円[いちえん]も消[け]えていませんでした。お礼[れい]に行[い]った時[とき]、係[かかり]の人[ひと]は「誰[だれ]でもする仕事[しごと]ですよ」と笑[わら]いました。あのおばさんには、お礼[れい]の果物[くだもの]を送[おく]りました。困[こま]っている人[ひと]を見[み]たら、今度[こんど]はわたしが声[こえ]をかける番[ばん]だと思[おも]います。"
    ],
    translation: [
      "Last month, I dropped my wallet, which I had just put away, at the station. By the time I noticed, I was already on the bus. Inside were not only cash but also my student ID and a photo of my family. I didn't know what to do, and my hands went cold.",
      "I got off the bus right away and went back the way I came, but it was nowhere. I was trembling, and I didn't even have the courage to go to the nearby police box. Then a woman on a bicycle asked me, \"What's wrong?\" When I told her the situation, she said, \"Report it to the police. They usually find them,\" and guided me to the place.",
      "The next day, I got a call from the police. Amazingly, the station staff had found it. Not even one yen was missing. When I went to thank them, the staff member laughed and said, \"It's a job anyone would do.\" I sent the woman some fruit as a thank-you. If I see someone in trouble, I think it will be my turn to speak up next."
    ],
    questions: [
      {
        q: "What was inside the wallet?",
        choices: ["Only money", "Cash, a student ID, and a family photo", "Credit cards only", "Nothing important"],
        answerIndex: 1,
        explanation: "Inside were cash, her student ID, and a family photo (現金だけでなく、学生証や家族の写真も)."
      },
      {
        q: "Why couldn't the author go to the police box at first?",
        choices: ["It was closed", "She had no courage because she was trembling", "It was too far", "She had no time"],
        answerIndex: 1,
        explanation: "She was trembling and had no courage to go (体が震えて…勇気もありませんでした)."
      },
      {
        q: "What did the woman on the bicycle do?",
        choices: ["Gave her money", "Found the wallet herself", "Reported it for her", "Told her to report it to the police and guided her"],
        answerIndex: 3,
        explanation: "She told her to report it to the police and guided her there (警察に届けておきなさい…場所まで案内してくれました)."
      },
      {
        q: "How much money was missing when the wallet was found?",
        choices: ["All of it", "Half of it", "About a thousand yen", "Not even one yen"],
        answerIndex: 3,
        explanation: "Not even one yen was missing (一円も消えていませんでした)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-100 — Studying kanji
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-100",
    title: "漢字[かんじ]の勉強[べんきょう]法[ほう]",
    titleReading: "かんじのべんきょうほう",
    level: "N4",
    summary: "After two years of Japanese, a learner shares what finally worked for kanji: memorizing whole words, labels on everything, and not fearing mistakes.",
    estMinutes: 4,
    tags: ["study", "kanji"],
    body: [
      "日本語[にほんご]の勉強[べんきょう]を始[はじ]めて、二[に]年[ねん]が過[す]ぎました。いちばん難[むずか]しいのは漢字[かんじ]です。同[おな]じ漢字[かんじ]でも、読[よ]み方[かた]がいくつもあるからです。例[たと]えば、「日」という字[じ]は、「にち」「じつ」「ひ」など、三[みっ]つ以上[いじょう]の読[よ]み方[かた]があります。最初[さいしょ]は、ただ一[いち]度[ど]書[か]いて覚[おぼ]えようとしていましたが、すぐ忘[わす]れてしまいました。",
      "そこで、勉強[べんきょう]の方法[ほうほう]を変[か]えました。いちばん効果[こうか]があったのは、漢字[かんじ]一[いち]字[じ]でなく、単語[たんご]ごと覚[おぼ]えることです。「日曜日[にちようび]」「毎日[まいにち]」「日本[にほん]」のように、実際[じっさい]に使[つか]う形[かたち]で覚[おぼ]えます。それから、部屋[へや]の物[もの]に、付箋[ふせん]で日本語[にほんご]の名前[なまえ]を貼[は]りました。毎日[まいにち]見[み]るうちに、自然[しぜん]に覚[おぼ]えました。",
      "もう一[ひと]つ大[だい]事[じ]なのは、間違[まちが]えることを恐[おそ]れないことです。以前[いぜん]は、漢字[かんじ]を間違[まちが]えるのがはずかしくて、手紙[てがみ]やメッセージを書[か]くのを避[さ]けていました。でも、先生[せんせい]が「間違[まちが]いは、上手[じょうず]になるための近道[ちかみち]だ」と言[い]ってくれました。今[いま]では、わからない字[じ]は辞書[じしょ]で調[しら]べて、すぐ使[つか]ってみるようにしています。漢字[かんじ]はまだ多[おお]いですが、少[すこ]しずつ友達[ともだち]になれた気[き]がします。"
    ],
    translation: [
      "It has been two years since I started studying Japanese. The hardest thing is kanji. Even the same kanji has several readings. For example, the character \"day\" has more than three readings, like \"nichi,\" \"jitsu,\" and \"hi.\" At first, I tried to memorize by just writing each one once, but I forgot them right away.",
      "So I changed my study method. What worked best was memorizing by whole words, not by single characters. I memorize them in the forms actually used, like \"nichiyobi\" (Sunday), \"mainichi\" (every day), and \"Nihon\" (Japan). Also, I stuck Japanese name labels on things in my room. As I saw them every day, I learned them naturally.",
      "One more important thing is not being afraid of making mistakes. Before, I was embarrassed about kanji mistakes, so I avoided writing letters and messages. But my teacher told me, \"Mistakes are the shortcut to getting better.\" Now, when I don't know a character, I look it up in the dictionary and try using it right away. There are still many kanji, but I feel I am making friends with them little by little."
    ],
    questions: [
      {
        q: "What does the author find hardest in Japanese?",
        choices: ["Listening", "Kanji", "Speaking", "Grammar"],
        answerIndex: 1,
        explanation: "The hardest thing is kanji (いちばん難しいのは漢字です)."
      },
      {
        q: "What study method worked best?",
        choices: ["Writing each kanji once", "Watching TV", "Copying a dictionary", "Memorizing whole words in real forms"],
        answerIndex: 3,
        explanation: "Memorizing by whole words in used forms worked best (単語ごと覚えること…実際に使う形で覚えます)."
      },
      {
        q: "What did the author put on things in her room?",
        choices: ["Photos", "Japanese name labels", "Calendars", "Money"],
        answerIndex: 1,
        explanation: "She stuck Japanese name labels on things with sticky notes (付箋で日本語の名前を貼りました)."
      },
      {
        q: "What did the teacher say about mistakes?",
        choices: ["Mistakes mean you should stop", "Avoid writing until perfect", "They are the shortcut to getting better", "Only beginners make mistakes"],
        answerIndex: 2,
        explanation: "The teacher said mistakes are the shortcut to getting better (間違いは、上手になるための近道だ)."
      }
    ]
  }
];
