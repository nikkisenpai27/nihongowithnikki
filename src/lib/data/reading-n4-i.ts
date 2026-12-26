import type { ReadingPassage } from "@/lib/types";

// N4 reading passages set I (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN4I: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n4-81 — Park cleanup volunteering
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-81",
    title: "公園[こうえん]のゴミ拾[ひ]ろい",
    titleReading: "こうえんのごみひろい",
    level: "N4",
    summary: "A university student joins a monthly park cleanup, learns about trash separation from an elderly volunteer, and finds the mornings rewarding.",
    estMinutes: 3,
    tags: ["volunteering", "community"],
    body: [
      "毎月[まいつき]の第二[だいに]土曜日[どようび]の朝[あさ]、近[ちか]くの公園[こうえん]でゴミを拾[ひ]ろっています。始[はじ]めたきっかけは、大学[だいがく]の先輩[せんぱい]の「一度[いちど]だけ来[き]てみれば？」という言葉[ことば]でした。最初[さいしょ]は、休[やす]みの朝[あさ]に早[はや]く起[お]きるのがつらかったですが、今[いま]はもう慣[な]れました。",
      "参加者[さんかしゃ]は、学生[がくせい]からお年寄[としより]りまでいろいろです。お年寄[としより]りの田[た]中[なか]さんは、いつもいちばん早[はや]く来[き]て、燃[も]えるゴミと燃[も]えないゴミの分[わ]け方[かた]を教[おし]えてくれます。「公園[こうえん]がきれいになると、子[こ]どもたちが気持[きも]ちよく走[はし]れるんだよ」という話[はなし]が、心[こころ]に残[のこ]っています。",
      "二[に]時間[じかん]ぐらい拾[ひ]ろった後[あと]、みんなでお茶[ちゃ]を飲[の]みます。エコバッグをもらえる日[ひ]もあって、妹[いもうと]はそれが目当[めあ]てで、最近[さいきん]ついてくるようになりました。ゴミを拾[ひ]ろうだけの簡単[かんたん]な活動[かつどう]ですが、公園[こうえん]を使[つか]う人[ひと]に「ありがとう」と言[い]われると、一[いっ]週間[しゅうかん]がいい気持[きも]ちで始[はじ]まります。体[からだ]を動[うご]かすいい機会[きかい]にもなっているので、これからも続[つづ]けようと思[おも]います。"
    ],
    translation: [
      "On the morning of the second Saturday of every month, I pick up trash in a nearby park. The reason I started was a senior at my university saying, \"Why don't you come just once?\" At first, getting up early on a holiday morning was hard, but now I am used to it.",
      "The participants are all kinds of people, from students to the elderly. Mr. Tanaka, who is elderly, always comes the earliest and teaches us how to separate burnable and non-burnable trash. The words, \"When the park is clean, children can run around comfortably,\" have stayed in my heart.",
      "After picking up trash for about two hours, we all drink tea together. Some days we get an eco bag, so my little sister has started coming along, aiming for that. It is a simple activity of just picking up trash, but when people using the park say \"thank you,\" the week starts with a good feeling. It is also a good chance to move my body, so I intend to keep doing it."
    ],
    questions: [
      {
        q: "Why did the author start volunteering?",
        choices: ["A university senior invited her", "Her school required it", "She wanted an eco bag", "Her sister asked her"],
        answerIndex: 0,
        explanation: "A senior said, \"Why don't you come just once?\" and that was the start (先輩の「一度だけ来てみれば？」という言葉)."
      },
      {
        q: "What does Mr. Tanaka teach?",
        choices: ["How to pick up heavy trash", "How to separate burnable and non-burnable trash", "How to plant flowers", "How to ride a bike"],
        answerIndex: 1,
        explanation: "He teaches how to separate burnable and non-burnable trash (燃えるゴミと燃えないゴミの分け方)."
      },
      {
        q: "Why does the author's sister come now?",
        choices: ["She loves cleaning", "She wants the eco bag", "Her school sends her", "She is bored at home"],
        answerIndex: 1,
        explanation: "The sister comes aiming for the eco bag (エコバッグをもらえる日もあって…目当てで)."
      },
      {
        q: "How does the author feel after the activity?",
        choices: ["Tired and angry", "She wants to quit soon", "She feels embarrassed", "The week starts with a good feeling"],
        answerIndex: 3,
        explanation: "When people say thank you, the week starts with a good feeling (一週間がいい気持ちで始まります)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-82 — Sports day
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-82",
    title: "運動会[うんどうかい]",
    titleReading: "うんどうかい",
    level: "N4",
    summary: "After three months of relay practice, a student runs at sports day, her brother cheers loudly, and the whole class grows closer.",
    estMinutes: 3,
    tags: ["school", "sports"],
    body: [
      "先[せん]週[しゅう]の土曜日[どようび]は、学校[がっこう]の運動会[うんどうかい]でした。わたしはクラスのリレーに出[で]ました。三[さん]か月[かげつ]前[まえ]から、放課後[ほうかご]にみんなで練習[れんしゅう]を続[つづ]けてきました。バトンを落[お]とさないように、何[なん]度[ど]も練習[れんしゅう]したので、本番[ほんばん]ではうまく渡[わた]すことができました。",
      "応援[おうえん]に来[き]てくれたのは、お母[かあ]さんと弟[おとうと]でした。弟[おとうと]は小[ちい]さい旗[はた]を振[ふ]って、名前[なまえ]を大[おお]きな声[こえ]で呼[よ]んでくれました。リレーの結果[けっか]は二[に]位[い]でした。優勝[ゆうしょう]はできませんでしたが、全員[ぜんいん]が一生懸命[いっしょうけんめい]走[はし]ったので、悔[くや]しくありませんでした。",
      "昼[ひる]ごろ、玉[たま]入[い]れや借[か]り物[もの]競走[きょうそう]もありました。保護者[ほごしゃ]のリレーもあって、お母[かあ]さんも走[はし]りました。お母[かあ]さんは「十年[じゅうねん]ぶりに走[はし]った」と笑[わら]っていました。閉会式[へいかいしき]の後[あと]、クラスみんなで後片[あとかた]づけをしました。運動会[うんどうかい]の日[ひ]はとても疲[つか]れますが、クラスがいちばんまとまる日[ひ]だとも思[おも]います。"
    ],
    translation: [
      "Last Saturday was our school sports day. I ran in my class's relay. Since three months ago, we had continued practicing after school. Because we practiced many times so as not to drop the baton, I was able to pass it well in the real race.",
      "The ones who came to cheer for me were my mother and my little brother. My brother waved a small flag and called my name in a loud voice. Our result in the relay was second place. We couldn't win, but since everyone ran as hard as they could, I didn't feel frustrated.",
      "Around noon, there were also the ball-tossing game and the treasure hunt race. There was even a parents' relay, and my mother ran too. She laughed, saying, \"I ran for the first time in ten years.\" After the closing ceremony, our whole class cleaned up together. Sports day is very tiring, but I think it is also the day when our class comes together the most."
    ],
    questions: [
      {
        q: "How long did the class practice for the relay?",
        choices: ["One year", "One week", "One month", "Three months"],
        answerIndex: 3,
        explanation: "They had practiced since three months before (三か月前から…続けてきました)."
      },
      {
        q: "Who came to cheer for the author?",
        choices: ["Her father and sister", "Her mother and little brother", "Her friends only", "Nobody"],
        answerIndex: 1,
        explanation: "Her mother and little brother came to cheer (お母さんと弟でした)."
      },
      {
        q: "What place did the class get in the relay?",
        choices: ["First", "Third", "Second", "Last"],
        answerIndex: 2,
        explanation: "The result was second place (結果は二位でした)."
      },
      {
        q: "What did the mother say after her race?",
        choices: ["She won first place", "She ran for the first time in ten years", "She hated running", "She wants to quit"],
        answerIndex: 1,
        explanation: "She laughed saying she ran for the first time in ten years (十年ぶりに走ったと笑っていました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-83 — Our cat Mugi
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-83",
    title: "我[わ]が家[や]の猫[ねこ]",
    titleReading: "わがやのねこ",
    level: "N4",
    summary: "A cat picked up on a rainy day wakes the family every morning, and caring for it starts to feel like having one more family member.",
    estMinutes: 4,
    tags: ["pets", "family"],
    body: [
      "三[さん]年[ねん]前[まえ]、雨[あめ]の日[ひ]に、家[いえ]の玄関[げんかん]の前[まえ]で鳴[な]いていた子[こ]ねこを拾[ひ]いました。最初[さいしょ]、お母[かあ]さんは「ペットを飼[か]うのは無理[むり]だよ」と言[い]っていましたが、一[いっ]週間[しゅうかん]もたたないうちに、すっかり気[き]に入[い]ってしまいました。名前[なまえ]は「ムギ」です。茶色[ちゃいろ]と白[しろ]のまだらの猫[ねこ]です。",
      "ムギは朝[あさ]六[ろく]時[じ]になると、必[かなら]ずわたしの部屋[へや]のドアの前[まえ]で鳴[な]きます。寝[ね]ていたい時[とき]に無視[むし]しても、ドアの下[した]から手[て]を入[い]れてきます。寝坊[ねぼう]できないのは少[すこ]し大変[たいへん]ですが、あの声[こえ]を聞[き]くと起[お]きる気[き]が出[で]ます。ご飯[はん]の後[あと]は、窓[まど]の近[ちか]くで、日[ひ]の光[ひかり]の中[なか]で寝[ね]ています。その姿[すがた]を見[み]るのが、毎朝[まいあさ]の楽[たの]しみになりました。",
      "動物[どうぶつ]病院[びょういん]の先生[せんせい]は、「猫[ねこ]は一人[ひとり]で遊[あそ]ぶ時間[じかん]も必要[ひつよう]だ」と言[い]いました。それで、部屋[へや]の中[なか]に、高[たか]いところに登[のぼ]れる台[だい]を置[お]きました。ムギは来[き]た時[とき]よりずっと大[おお]きくなって、甘[あま]え方[かた]も上[じょう]手[ず]になりました。ペットの世話[せわ]は大変[たいへん]ですが、家族[かぞく]が一[ひと]り増[ふ]えたような気[き]がして、うれしいです。"
    ],
    translation: [
      "Three years ago, on a rainy day, I picked up a kitten that was crying in front of our front door. At first my mother said, \"Keeping a pet is impossible,\" but within a week she had completely fallen for it. Its name is Mugi. It is a cat with brown and white patches.",
      "When six o'clock comes in the morning, Mugi always cries in front of my door. Even if I ignore it when I want to keep sleeping, it pushes its paw in from under the door. Not being able to oversleep is a little hard, but when I hear that voice, I find the will to get up. After breakfast, it sleeps near the window in the sunlight. Watching that figure has become my morning pleasure.",
      "The vet said, \"Cats also need time to play alone.\" So I put a tall climbing stand in the room. Mugi has grown much bigger than when it came, and it has gotten better at being affectionate too. Taking care of a pet is hard work, but it feels like one more member in the family, and it makes me happy."
    ],
    questions: [
      {
        q: "Where was the kitten found?",
        choices: ["At the animal hospital", "In front of the front door", "In a park", "On the roof"],
        answerIndex: 1,
        explanation: "The kitten was crying in front of the front door (玄関の前で鳴いていた子ねこ)."
      },
      {
        q: "What does Mugi do at six in the morning?",
        choices: ["Plays with toys", "Cries in front of the author's door", "Sleeps in the sun", "Runs outside"],
        answerIndex: 1,
        explanation: "At six it always cries in front of the author's door (必ず…ドアの前で鳴きます)."
      },
      {
        q: "Why did they put a tall climbing stand in the room?",
        choices: ["The vet said cats need time to play alone", "Mugi was too fat", "The room was too small", "The mother wanted it"],
        answerIndex: 0,
        explanation: "The vet said cats need time to play alone, so they put up a climbing stand (猫は一人で遊ぶ時間も必要だ)."
      },
      {
        q: "How does the author feel about having a pet?",
        choices: ["It is only trouble", "She wants to give it away", "It feels like one more family member", "It is boring"],
        answerIndex: 2,
        explanation: "It feels like one more member in the family and makes her happy (家族が一人増えたような気がして、うれしいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-84 — New Year
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-84",
    title: "お正月[しょうがつ]",
    titleReading: "おしょうがつ",
    level: "N4",
    summary: "A family spends New Year at home with fresh mochi, shrine visits, relatives, and osechi, and the author learns to value ordinary time.",
    estMinutes: 3,
    tags: ["new year", "family"],
    body: [
      "今年[ことし]のお正月[しょうがつ]は、初[はじ]めて、大[おお]きな親戚[しんせき]の家[いえ]ではなく、自[じ]分[ぶん]の家[いえ]で過[す]ごしました。十二月[じゅうにがつ]の終[お]わりに、家族[かぞく]で大掃除[おおそうじ]をして、お餅[もち]もつきました。父[ちち]は「つきたてのお餅[もち]がいちばんおいしい」と言[い]って、三[みっ]つも食[た]べていました。",
      "お正月[しょうがつ]の朝[あさ]、家族[かぞく]で近[ちか]くの神社[じんじゃ]へ初詣[はつもうで]に行[い]きました。去年[きょねん]より寒[さむ]かったので、行列[ぎょうれつ]の中[なか]で少[すこ]し震[ふる]えていました。おみくじは「中吉[ちゅうきち]」でした。お母[かあ]さんは「悪[わる]くないね」と言[い]ってくれましたが、わたしは「大吉[だいきち]」のほうがよかったです。",
      "二日[ふつか]と三日[みっか]は、親戚[しんせき]がわたしの家[いえ]に来[き]ました。いとことお年玉[としだま]をもらったり、カードゲームをしたりしました。おばあさんの作[つく]ったお節[せち]料理[りょうり]もおいしかったです。毎年[まいとし]、同[おな]じようなお正月[しょうがつ]ですが、年[とし]を取[と]るごとに、あたりまえの時間[じかん]が大切[たいせつ]に感[かん]じるようになりました。"
    ],
    translation: [
      "This New Year, for the first time, I spent the holidays not at my big relatives' house but at my own home. At the end of December, our family did the big year-end cleaning, and we also pounded mochi. My father said, \"Freshly pounded mochi is the best,\" and ate three pieces.",
      "On New Year's morning, our family went to the nearby shrine for hatsumode. It was colder than last year, so I shivered a little in the line. My fortune slip was \"medium luck.\" My mother said, \"Not bad,\" but I wanted \"great luck.\"",
      "On the second and third, my relatives came to our house. I received New Year's money with my cousins and played card games. Grandma's osechi dishes were delicious too. Every year it is a similar New Year, but as I get older, I have come to feel that this ordinary time is precious."
    ],
    questions: [
      {
        q: "Where did the family spend this New Year?",
        choices: ["At their own home", "At the relatives' big house", "At a hotel", "At the shrine"],
        answerIndex: 0,
        explanation: "For the first time they spent it at their own home, not the relatives' house (自分の家で過ごしました)."
      },
      {
        q: "How many mochi did the father eat?",
        choices: ["One", "Two", "Three", "Five"],
        answerIndex: 2,
        explanation: "He ate as many as three pieces (三つも食べていました)."
      },
      {
        q: "What was the author's fortune slip?",
        choices: ["Great luck", "Bad luck", "Small luck", "Medium luck"],
        answerIndex: 3,
        explanation: "The fortune slip was \"medium luck\" (おみくじは「中吉」でした)."
      },
      {
        q: "What did the author do with the cousins?",
        choices: ["Slept all day", "Played card games", "Went skiing", "Cooked dinner"],
        answerIndex: 1,
        explanation: "They got New Year's money and played card games (カードゲームをしたりしました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-85 — A week without a smartphone
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-85",
    title: "スマホのない一[いっ]週間[しゅうかん]",
    titleReading: "すまほのないいっしゅうかん",
    level: "N4",
    summary: "A student leaves her phone at home for a week, finds life surprisingly easier from day three, and sets a new phone rule for herself.",
    estMinutes: 4,
    tags: ["smartphone", "habit"],
    body: [
      "わたしは、スマホを見[み]る時間[じかん]が長[なが]すぎると、前[まえ]から思[おも]っていました。寝[ね]る前[まえ]もベッドの中[なか]で見[み]ていたので、朝[あさ]がいつも苦[くる]しかったです。そこで、試[ため]しに一[いっ]週間[しゅうかん]、スマホを家[いえ]に置[お]いて学校[がっこう]へ行[い]ってみることにしました。最初[さいしょ]の二日間[ふつかかん]は、手[て]がポケットを探[さが]して、落ち着[おちつ]きませんでした。",
      "でも、三日目[みっかめ]からは、不思議[ふしぎ]と楽[らく]になりました。電車[でんしゃ]の中[なか]では本[ほん]を読[よ]み、寝[ね]る前[まえ]は日記[にっき]を書[か]きました。友達[ともだち]との連絡[れんらく]は、前[まえ]の日[ひ]にメッセージを送[おく]っておけば大丈夫[だいじょうぶ]だとわかりました。一[いち]度[ど]、約束[やくそく]の場所[ばしょ]が変[か]わって少[すこ]し困[こま]りましたが、それ以外[いがい]は問題[もんだい]ありませんでした。",
      "一[いっ]週間[しゅうかん]の後[あと]、スマホを手[て]に取[と]った時[とき]は、正直[しょうじき]に言[い]うと、ほっとしました。でも、データを見[み]ると、平均[へいきん]で一日[いちにち]二[に]時間[じかん]使[つか]っていたことがわかって、びっくりしました。今[いま]は、「寝[ね]る一[いっ]時間[じかん]前[まえ]からはスマホを見[み]ない」というルールを自[じ]分[ぶん]で作[つく]っています。完璧[かんぺき]ではありませんが、またたまに試[ため]してみたいと思[おも]います。"
    ],
    translation: [
      "I had thought for a while that I spent too much time looking at my phone. I even looked at it in bed before sleeping, so mornings were always hard. So I decided to try going to school for one week leaving my phone at home. For the first two days, my hand kept searching for my pocket and I couldn't settle down.",
      "But from the third day, strangely, it became easier. On the train I read books, and before bed I wrote a diary. I learned that for contact with friends, sending a message the day before was enough. Once, the meeting place changed and I was a little troubled, but other than that there were no problems.",
      "After the week, when I held my phone again, honestly speaking, I felt relieved. But looking at the data, I was surprised to learn that I had been using it two hours a day on average. Now I have made my own rule: \"No phone for one hour before sleeping.\" It isn't perfect, but I want to try this again once in a while."
    ],
    questions: [
      {
        q: "Why did the author decide to leave her phone at home?",
        choices: ["Her mother took it away", "The battery died", "She used it too much, especially before bed", "It was broken"],
        answerIndex: 2,
        explanation: "She looked at it too long, even in bed before sleeping (スマホを見る時間が長すぎる)."
      },
      {
        q: "What did she do on the train during the week?",
        choices: ["Slept", "Played games", "Talked to strangers", "Read books"],
        answerIndex: 3,
        explanation: "On the train she read books (電車の中では本を読み)."
      },
      {
        q: "What problem happened during the week?",
        choices: ["She lost her wallet", "The meeting place changed", "Her friend got angry", "The train stopped"],
        answerIndex: 1,
        explanation: "Once the meeting place changed and she was a little troubled (約束の場所が変わって少し困りました)."
      },
      {
        q: "What rule does she follow now?",
        choices: ["No phone in the morning", "No phone for one hour before sleeping", "No phone at school", "No phone on weekends"],
        answerIndex: 1,
        explanation: "Her own rule is no phone for one hour before sleeping (寝る一時間前からはスマホを見ない)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-86 — The book found at the library
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-86",
    title: "図書館[としょかん]で見[み]つけた本[ほん]",
    titleReading: "としょかんでみつけたほん",
    level: "N4",
    summary: "A former book-hater shelters from rain in a library, gets hooked on a sea adventure novel, and slowly becomes a real reader.",
    estMinutes: 4,
    tags: ["books", "library"],
    body: [
      "わたしは昔[むかし]から読書[どくしょ]が好[す]きではありませんでした。字[じ]が多[おお]いものを見[み]るだけで、眠[ねむ]くなってしまうからです。それが変[か]わったのは、去年[きょねん]の雨[あめ]の日[ひ]です。待[ま]ち合[あ]わせまで一[いっ]時間[じかん]あって、雨[あめ]を避[よ]けるために、入[はい]ったことがなかった図書館[としょかん]に入[はい]ってみました。",
      "適当[てきとう]に選[えら]んだ本[ほん]は、海[うみ]の上[うえ]を旅[たび]する少年[しょうねん]の話[はなし]でした。読[よ]み始[はじ]めると、時間[じかん]がたつのも忘[わす]れてしまいました。気[き]がつくと、もう約束[やくそく]の時間[じかん]でした。その日[ひ]から、本[ほん]を借[か]りるために週[しゅう]に一[いち]度[ど]図書館[としょかん]へ行[い]くのが習慣[しゅうかん]になりました。貸出[かしだし]の期間[きかん]が短[みじか]いので、読[よ]む速[はや]さも少[すこ]しずつ上達[じょうたつ]したように思[おも]います。",
      "今[いま]では、好[す]きな作家[さっか]の新刊[しんかん]が出[で]る日[ひ]を、カレンダーに書[か]いて楽[たの]しみにしています。本[ほん]を読[よ]むと、自[じ]分[ぶん]が行[い]けない場所[ばしょ]へ行[い]けたような気[き]がします。読書[どくしょ]がきっかけで、感想[かんそう]を話[はな]し合[あ]う友達[ともだち]もできました。夜[よる]読[よ]むと目[め]が覚[さ]めてしまうこともあるので、寝[ね]る前[まえ]は気[き]をつけています。"
    ],
    translation: [
      "I had never liked reading books. Just looking at something with lots of text made me sleepy. That changed on a rainy day last year. I had one hour before our meeting time, and to avoid the rain, I went into a library I had never entered.",
      "The book I chose without thinking much was the story of a boy traveling on the sea. Once I started reading, I forgot that time was passing. When I noticed, it was already time for my appointment. From that day, going to the library once a week to borrow books became a habit. Since the borrowing period is short, I think my reading speed has gradually improved too.",
      "Now I write the release days of my favorite author's new books on my calendar and look forward to them. When I read, I feel as if I have traveled to places I cannot go. Reading has also given me friends to talk about our impressions with. Sometimes reading at night wakes me up, so I am careful before bed."
    ],
    questions: [
      {
        q: "Why didn't the author like reading before?",
        choices: ["Books were expensive", "She got sleepy seeing lots of text", "She had no time", "The library was far"],
        answerIndex: 1,
        explanation: "Just seeing something with lots of text made her sleepy (字が多いものを見るだけで、眠くなってしまう)."
      },
      {
        q: "Why did she enter the library that day?",
        choices: ["To meet a friend", "To avoid the rain", "For a school project", "To use the toilet"],
        answerIndex: 1,
        explanation: "She entered to avoid the rain (雨を避けるために…入ってみました)."
      },
      {
        q: "What was the book about?",
        choices: ["A boy traveling on the sea", "A cat in Tokyo", "The history of Japan", "Cooking"],
        answerIndex: 0,
        explanation: "It was the story of a boy traveling over the sea (海の上を旅する少年の話)."
      },
      {
        q: "What has reading given the author besides enjoyment?",
        choices: ["A part-time job", "New shoes", "Friends to talk about impressions with", "A trip abroad"],
        answerIndex: 2,
        explanation: "Reading led to friends to share impressions with (感想を話し合う友達もできました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-87 — A trip on the local line
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-87",
    title: "ローカル線[せん]の旅[たび]",
    titleReading: "ろーかるせんのたび",
    level: "N4",
    summary: "An uncle takes his nephew on a slow local line to the sea, where a small station, udon, and a sudden view of the ocean become the best memory.",
    estMinutes: 4,
    tags: ["train travel", "travel"],
    body: [
      "先[せん]月[げつ]、電車[でんしゃ]の旅[たび]が好[す]きな伯父[おじ]に誘[さそ]われて、ローカル線[せん]で海[うみ]の方[ほう]へ行[い]きました。新幹線[しんかんせん]と違[ちが]って、その電車[でんしゃ]はすべての駅[えき]で止[と]まります。窓[まど]からは、田[た]んぼや小[ちい]さな家[いえ]が流[なが]れていきます。「速[はや]い電車[でんしゃ]では見[み]えないものがあるよ」と、伯父[おじ]は言[い]いました。",
      "小[ちい]さな駅[えき]で下[お]りて、駅[えき]の前[まえ]のうどんの店[みせ]で昼[ひる]ご飯[はん]を食[た]べました。店[みせ]のおばあさんは、観光[かんこう]のお客[きゃく]さんに「次[つぎ]の電車[でんしゃ]は一[いっ]時間[じかん]後[あと]だよ」と教[おし]えて、笑[わら]っていました。駅[えき]の裏[うら]の坂[さか]を上[のぼ]ると、海[うみ]が一[いっ]面[めん]に見[み]えました。静[しず]かな波[なみ]の音[おと]と、塩[しお]のにおい。旅[たび]の中[なか]で、あの場所[ばしょ]がいちばん記憶[きおく]に残[のこ]っています。",
      "帰[かえ]りの電車[でんしゃ]の中[なか]で、伯父[おじ]は昔[むかし]、この線[せん]で通学[つうがく]していた話[はなし]をしてくれました。電車[でんしゃ]が遅[おく]れても、あわてずに景色[けしき]を見[み]ていたそうです。速[はや]さより、ゆっくり見[み]ることのほうが大切[たいせつ]な時[とき]もあるのかもしれません。次[つぎ]は、伯父[おじ]のお勧[すす]めの山[やま]の方[ほう]の線[せん]に乗[の]る約束[やくそく]をしました。"
    ],
    translation: [
      "Last month, invited by my uncle who loves train trips, I went toward the sea on a local line. Unlike the shinkansen, that train stops at every station. From the window, rice fields and small houses flow past. \"There are things you can't see on a fast train,\" my uncle said.",
      "We got off at a small station and ate lunch at a udon shop in front of the station. The old woman at the shop laughed as she told the tourists, \"The next train is in an hour.\" When we climbed the slope behind the station, we could see the sea all around. The quiet sound of the waves and the smell of salt — of the whole trip, that place remains the most in my memory.",
      "On the way back, my uncle told me stories about when he commuted to school on this line. He said that even when the train was late, he watched the scenery without hurrying. Maybe there are times when looking slowly is more important than speed. Next time, we promised to ride the line toward the mountains that my uncle recommends."
    ],
    questions: [
      {
        q: "What is different about the local line train?",
        choices: ["It is faster", "It stops at every station", "It is newer", "It has no windows"],
        answerIndex: 1,
        explanation: "Unlike the shinkansen, it stops at every station (すべての駅で止まります)."
      },
      {
        q: "What did the old woman at the udon shop do?",
        choices: ["Sold train tickets", "Gave free food", "Laughed and said the next train was in an hour", "Was angry"],
        answerIndex: 2,
        explanation: "She laughed telling them the next train was in an hour (「次の電車は一時間後だよ」と教えて、笑っていました)."
      },
      {
        q: "What does the author remember most?",
        choices: ["The udon shop", "The fireworks", "The shinkansen", "The slope with the view of the sea"],
        answerIndex: 3,
        explanation: "The slope where they saw the sea remains the most in his memory (あの場所がいちばん記憶に残っています)."
      },
      {
        q: "What did the uncle do when trains were late?",
        choices: ["Got angry", "Watched the scenery without hurrying", "Went home early", "Complained to the station"],
        answerIndex: 1,
        explanation: "He watched the scenery calmly even when trains were late (あわてずに景色を見ていた)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-88 — Online shopping and real shops
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-88",
    title: "ネットショッピングとお店[みせ]",
    titleReading: "ねっとしょっぴんぐとおみせ",
    level: "N4",
    summary: "After a pair of painful shoes bought online, a student learns each way of shopping has its strengths and decides to use both wisely.",
    estMinutes: 3,
    tags: ["shopping", "life"],
    body: [
      "わたしは服[ふく]や日用品[にちようひん]を買[か]う時[とき]、ネットショッピングをよく使[つか]います。家[いえ]にいながら値段[ねだん]を比[くら]べられるし、レビューを読[よ]むとサイズのこともわかります。混[こ]んだ店[みせ]で試着[しちゃく]を待[ま]たなくていいのも楽[らく]です。店[みせ]で買[か]うより安[やす]いことも多[おお]いので、たいていの物[もの]はネットで頼[たの]みます。",
      "でも、先[せん]週[しゅう]、実物[じつぶつ]を見[み]たくなることもあるとわかりました。靴[くつ]をネットで買[か]ったら、思[おも]ったよりかたくて、歩[ある]くと少[すこ]し痛[いた]かったです。返品[へんぴん]はできましたが、郵便局[ゆうびんきょく]まで持[も]って行[い]くのは手間[てま]でした。近[ちか]くの店[みせ]なら、その場[ば]で履[は]いて確[かく]認[にん]できます。靴[くつ]はやっぱり店[みせ]で買[か]うほうがいいと学[まな]びました。",
      "店[みせ]には、ネットにはないよさもあります。店員[てんいん]さんの「それ、よく合[あ]っていますよ」というひと言[ひとこと]で、気分[きぶん]がよくなります。顔[かお]を覚[おぼ]えてもらえる関係[かんけい]も、店[みせ]でしかできません。これからは、便利[べんり]なネットと、店[みせ]のよさを、両方[りょうほう]うまく使[つか]っていこうと思[おも]います。"
    ],
    translation: [
      "When I buy clothes and daily goods, I often use online shopping. I can compare prices while staying at home, and reviews tell me about the sizes, too. It is also easy not having to wait for a fitting room in a crowded shop. It is often cheaper than buying at a shop, so I order most things online.",
      "But last week I learned that sometimes I want to see the real thing. When I bought shoes online, they were harder than I expected, and my feet hurt a little when I walked. I could return them, but taking them to the post office was a chore. At a nearby shop, I could try them on right there. I learned that shoes really are better bought at a shop.",
      "Shops also have good points that the internet doesn't have. The shop assistant's one phrase, \"Those suit you well,\" makes me feel good. A relationship where they remember your face is something you can only have at a shop. From now on, I want to use convenient online shopping and the good points of shops well, both together."
    ],
    questions: [
      {
        q: "Why does the author like online shopping?",
        choices: ["It is faster to walk", "She can compare prices at home and it's often cheaper", "She likes waiting in lines", "The clothes are always better"],
        answerIndex: 1,
        explanation: "She can compare prices at home, and it is often cheaper (値段を比べられる…安いことも多い)."
      },
      {
        q: "What was wrong with the shoes she bought online?",
        choices: ["They were too big", "They were broken", "They were harder than expected and hurt her feet", "They were the wrong color"],
        answerIndex: 2,
        explanation: "The shoes were harder than expected and hurt when walking (思ったよりかたくて…少し痛かった)."
      },
      {
        q: "What was a chore about returning them?",
        choices: ["Calling the shop", "Taking them to the post office", "Filling out online forms", "Waiting a month"],
        answerIndex: 1,
        explanation: "Taking them to the post office was a chore (郵便局まで持って行くのは手間でした)."
      },
      {
        q: "What does the author want to do in the future?",
        choices: ["Stop shopping online", "Buy everything used", "Use both online shopping and shops well", "Only shop at malls"],
        answerIndex: 2,
        explanation: "She wants to use the convenience of the net and the good points of shops together (両方うまく使っていこう)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-89 — In mother's place
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-89",
    title: "お母[かあ]さんの代[か]わりに",
    titleReading: "かあさんのかわりに",
    level: "N4",
    summary: "When her mother catches a cold, a girl runs the house for three days, discovers how hard housework is, and starts helping by her own will.",
    estMinutes: 4,
    tags: ["helping family", "chores"],
    body: [
      "先[せん]月[げつ]、お母[かあ]さんが風邪[かぜ]で三日[みっか]寝込[ねこ]んでしまいました。お父[とう]さんは出張[しゅっちょう]で家[いえ]にいないし、弟[おとうと]はまだ小[ちい]さいので、家[いえ]のことをわたしがやることになりました。初[はじ]めて知[し]ったのですが、掃除[そうじ]や洗濯[せんたく]だけでも、思[おも]ったよりずっと時間[じかん]がかかります。",
      "いちばん大変[たいへん]だったのは、夕飯[ゆうはん]でした。レシピを見[み]ながら、お母[かあ]さんのいつもの肉[にく]じゃがを作[つく]ってみました。味[あじ]見[み]をした弟[おとうと]は「おかしい」と言[い]いました。悔[くや]しかったので、次[つぎ]の日[ひ]はカレーライスにしました。これは失敗[しっぱい]しないので、安心[あんしん]のメニューです。",
      "三日後[みっかご]、お母[かあ]さんが元気[げんき]になって、「ありがとう。大変[たいへん]だったでしょう」と言[い]ってくれました。その言葉[ことば]を聞[き]いて、急[きゅう]にうれしくなって、少[すこ]し泣[な]きそうになりました。お母[かあ]さんは、これを毎日[まいにち]やっているのです。今[いま]では、夕飯[ゆうはん]の支度[したく]を自[じ]分[ぶん]から手伝[てつだ]うようにしています。家族[かぞく]を手伝[てつだ]うことは、結局[けっきょく]、自[じ]分[ぶん]のためにもなると学[まな]びました。"
    ],
    translation: [
      "Last month, my mother was in bed with a cold for three days. My father was away on a business trip and my little brother is still small, so I ended up doing the housework. I learned for the first time that even just cleaning and laundry take much more time than I expected.",
      "The hardest was dinner. Looking at the recipe, I tried to make my mother's usual meat-and-potato dish. My brother, who tasted it, said, \"Something's off.\" I was frustrated, so the next day I made curry and rice. That never fails, so it is my reliable menu.",
      "Three days later, my mother got better and said, \"Thank you. It must have been hard.\" When I heard those words, I suddenly became happy and almost cried. My mother does this every day. Now I try to help with dinner preparations before being asked. I learned that helping your family ends up being for yourself, too."
    ],
    questions: [
      {
        q: "Why did the author have to do the housework?",
        choices: ["Her mother was sick and her father was away", "She lost a bet", "Her mother was working late", "The housekeeper quit"],
        answerIndex: 0,
        explanation: "Her mother was in bed with a cold and her father was on a business trip (風邪で三日寝込んで…出張でいないし)."
      },
      {
        q: "What did the brother say about the meat-and-potato dish?",
        choices: ["It was the best", "It was too salty", "Something was off", "He wanted more"],
        answerIndex: 2,
        explanation: "The brother who tasted it said, \"Something's off\" (弟は「おかしい」と言いました)."
      },
      {
        q: "What did she make the next day?",
        choices: ["Sushi", "Curry and rice", "Fried eggs", "Soup"],
        answerIndex: 1,
        explanation: "The next day she made curry and rice (次の日はカレーライスにしました)."
      },
      {
        q: "What did the author learn?",
        choices: ["Cooking is easy", "Her mother is lazy", "Dinner is not important", "Helping family is also for herself"],
        answerIndex: 3,
        explanation: "She learned helping family ends up being for herself too (結局、自分のためにもなると学びました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-90 — A faraway best friend
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-90",
    title: "引[ひ]っ越[こ]した親友[しんゆう]",
    titleReading: "ひっこしたしんゆう",
    level: "N4",
    summary: "A childhood friend moves far away, contact fades until a handwritten letter arrives, and the two promise to meet by shinkansen in summer.",
    estMinutes: 4,
    tags: ["friendship", "letter"],
    body: [
      "小学校[しょうがくせい]の頃[ころ]からずっと一緒[いっしょ]だった健[けん]太[た]くんが、去年[きょねん]、遠[とお]い県[けん]に引[ひ]っ越[こ]しました。最初[さいしょ]は「よく連絡[れんらく]するから大丈夫[だいじょうぶ]だよ」と、お互[たが]いに言[い]っていましたが、生活[せいかつ]が変[か]わると、連絡[れんらく]はだんだん少[すく]なくなりました。会[あ]えない友達[ともだち]のことを思[おも]うと、少[すこ]し寂[さび]しくなります。",
      "でも、今[こん]月[げつ]、健[けん]太[た]くんから手紙[てがみ]が届[とど]きました。便箋[びんせん]に、新[あたら]しい学校[がっこう]の話[はなし]や、近[ちか]くの山[やま]で見[み]た動物[どうぶつ]の話[はなし]が、ぎっしり書[か]いてありました。最後[さいご]に「元気[げんき]にしているか？返事[へんじ]が来[く]るのが楽[たの]しみだ」とありました。メールより手間[てま]のかかる手紙[てがみ]は、言葉[ことば]以上[いじょう]に気持[きも]ちが伝[つた]わると感[かん]じました。",
      "わたしは週末[しゅうまつ]に、写真[しゃしん]を入[い]れた返事[へんじ]を書[か]きました。遠[とお]くにいても、本当[ほんとう]の友達[ともだち]は変[か]わらないと、健[けん]太[た]くんのことが大好[だい]きなままでいます。夏休[なつやす]みには、新幹線[しんかんせん]で会[あ]いに行[い]く約束[やくそく]をしました。友達[ともだち]とは、離[はな]れていても、また会[あ]った時[とき]に前[まえ]と同[おな]じように話[はな]せる人[ひと]のことだと思[おも]います。"
    ],
    translation: [
      "Kenta, who had been with me since elementary school, moved to a far prefecture last year. At first we told each other, \"We'll contact each other often, so it's fine,\" but once our lives changed, our contact gradually became less. When I think of a friend I can't see, I feel a little lonely.",
      "But this month, a letter arrived from Kenta. On lined paper, stories about his new school and the animals he saw on a nearby mountain were written, filling the page. At the end it said, \"Are you doing well? I look forward to your reply.\" I felt that a letter, which takes more trouble than email, carries feelings beyond the words.",
      "On the weekend, I wrote back with a photo enclosed. Even far away, a true friend doesn't change, and I still like Kenta very much. We promised that during summer vacation I will go see him by shinkansen. I think a friend is someone you can talk with just like before, even after being apart."
    ],
    questions: [
      {
        q: "What happened to Kenta last year?",
        choices: ["He got sick", "He moved to a far prefecture", "He changed schools in the same town", "He stopped studying"],
        answerIndex: 1,
        explanation: "Kenta moved to a far prefecture (遠い県に引っ越しました)."
      },
      {
        q: "What was in the letter?",
        choices: ["Money", "Stories filling the page about his new life", "Only a short greeting", "Photos only"],
        answerIndex: 1,
        explanation: "Stories about his new school and animals filled the lined paper (ぎっしり書いてありました)."
      },
      {
        q: "What did the author put in her reply?",
        choices: ["A photo", "A map", "Tickets", "Stamps only"],
        answerIndex: 0,
        explanation: "She wrote back with a photo enclosed (写真を入れた返事を書きました)."
      },
      {
        q: "What is the author's definition of a friend?",
        choices: ["Someone who texts every day", "Someone you can talk with like before, even after being apart", "Someone who lives nearby", "Someone who gives presents"],
        answerIndex: 1,
        explanation: "A friend is someone you can talk with the same as before even after being apart (離れていても…同じように話せる人)."
      }
    ]
  }
];
