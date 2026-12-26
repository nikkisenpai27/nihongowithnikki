import type { ReadingPassage } from "@/lib/types";

// N4 reading passages set H (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN4H: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n4-71 — The first snow
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-71",
    title: "初[はつ]雪[ゆき]の日[ひ]",
    titleReading: "はつゆきのひ",
    level: "N4",
    summary: "Kenji wakes up to the first snow of the year, plays in the garden with his sister, and thinks about getting to school safely tomorrow.",
    estMinutes: 3,
    tags: ["seasons", "weather"],
    body: [
      "今朝[けさ]、起[お]きた時[とき]、外[そと]が白[しろ]いと気[き]がつきました。今年[ことし]初[はじ]めての雪[ゆき]です。窓[まど]を開[あ]けると、冷[つめ]たい風[かぜ]が入[はい]ってきました。少[すこ]しずつ、町[まち]が白[しろ]くなっていきます。もう、子[こ]どもたちが外[そと]で遊[あそ]んでいるのが見[み]えました。",
      "学校[がっこう]へ行[い]く前[まえ]、妹[いもうと]と庭[にわ]で写真[しゃしん]を撮[と]りました。雪[ゆき]だるまも作[つく]りましたが、雪[ゆき]が少[すこ]なかったので、小[ちい]さくなってしまいました。妹[いもうと]は「もっと大[おお]きくしたい」と言[い]っています。手[て]が冷[つめ]たくなったので、家[いえ]に戻[もど]って、お湯[ゆ]で手[て]を洗[あら]いました。",
      "ニュースによると、明日[あした]も雪[ゆき]が降[ふ]るそうです。電車[でんしゃ]が遅[おく]れるかもしれないので、早[はや]く家[いえ]を出[で]るつもりです。雪[ゆき]の道[みち]は滑[すべ]りやすいので、気[き]をつけて歩[ある]かなければなりません。寒[さむ]い冬[ふゆ]は好[す]きではありませんが、雪[ゆき]を見[み]ると、心[こころ]が明[あか]るくなります。"
    ],
    translation: [
      "This morning, when I woke up, I noticed that it was white outside. It is the first snow of this year. When I opened the window, cold wind came in. Little by little, the town is turning white. I could already see children playing outside.",
      "Before going to school, I took photos in the garden with my younger sister. We made a snowman too, but there wasn't much snow, so it ended up small. My sister says, \"I want to make it bigger.\" My hands got cold, so I went back inside and washed my hands with hot water.",
      "According to the news, it will snow again tomorrow. The trains might be late, so I plan to leave home early. Snowy roads are slippery, so I have to walk carefully. I don't like the cold winter, but when I see snow, my heart becomes bright."
    ],
    questions: [
      {
        q: "What did the author notice when he woke up?",
        choices: ["It was raining heavily", "It was white outside", "His sister was sick", "The window was broken"],
        answerIndex: 1,
        explanation: "He noticed it was white outside and that it was the year's first snow (今年初めての雪です)."
      },
      {
        q: "Why was the snowman small?",
        choices: ["They forgot to use a hat", "The snow was not much", "It melted quickly", "His mother helped them"],
        answerIndex: 1,
        explanation: "The snowman became small because there wasn't much snow (雪が少なかったので、小さくなってしまいました)."
      },
      {
        q: "What will the author do tomorrow morning?",
        choices: ["Stay home all day", "Make a bigger snowman", "Leave home early", "Go shopping"],
        answerIndex: 2,
        explanation: "He plans to leave home early because the trains might be late (早く家を出るつもりです)."
      },
      {
        q: "How does the author feel when he sees snow?",
        choices: ["He hates it because it is cold", "It makes his heart bright", "It makes him sleepy", "It makes him worry about school"],
        answerIndex: 1,
        explanation: "He doesn't like winter, but seeing snow makes his heart bright (雪を見ると、心が明るくなります)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-72 — A trip to Kyoto
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-72",
    title: "京都[きょうと]旅行[りょこう]",
    titleReading: "きょうとりょこう",
    level: "N4",
    summary: "A student travels to Kyoto with a friend during spring break, visits a famous temple, and decides to come back for a slower trip.",
    estMinutes: 3,
    tags: ["travel", "Kyoto"],
    body: [
      "春[はる]の休[やす]みに、友達[ともだち]と京都[きょうと]へ行[い]きました。新幹線[しんかんせん]に乗[の]るのは初[はじ]めてでしたが、切符[きっぷ]はインターネットで買[か]えたので、簡単[かんたん]でした。京都[きょうと]に着[つ]いて、最初[さいしょ]に有名[ゆうめい]なお寺[てら]を見[み]に行[い]きました。観光客[かんこうきゃく]がとても多[おお]くて、びっくりしました。",
      "お昼[ひる]は、お菓子[かし]の有名[ゆうめい]な店[みせ]でお弁当[べんとう]を買[か]って、公園[こうえん]で食[た]べました。天気[てんき]がよくて、桜[さくら]の花[はな]もきれいでした。写真[しゃしん]を撮[と]りすぎて、スマホのメモリーがいっぱいになってしまいました。友達[ともだち]は「また来[き]たい」と何度[なんど]も言[い]っていました。",
      "夜[よる]は安[やす]いホテルに泊[と]まりました。部屋[へや]は小[ちい]さかったですが、駅[えき]から近[ちか]くて便利[べんり]でした。次[つぎ]の日[ひ]は、足[あし]が疲[つか]れたので、バスでいろいろな場所[ばしょ]を回[まわ]りました。帰[かえ]る時[とき]、抹茶[まっちゃ]のお菓子[かし]を家族[かぞく]の分[ぶん]も買[か]いました。京都[きょうと]は歴史[れきし]のある町[まち]なので、こんどはもっと静[しず]かに来[き]たいと思[おも]います。"
    ],
    translation: [
      "During the spring holidays, I went to Kyoto with a friend. It was my first time riding the shinkansen, but I could buy the ticket on the internet, so it was easy. After arriving in Kyoto, we first went to see a famous temple. There were so many tourists that I was surprised.",
      "For lunch, we bought lunch boxes at a famous sweets shop and ate them in a park. The weather was good, and the cherry blossoms were beautiful too. I took too many photos, so my phone's memory became full. My friend said many times, \"I want to come again.\"",
      "At night, we stayed at a cheap hotel. The room was small, but it was convenient because it was close to the station. The next day, our legs were tired, so we went around various places by bus. When leaving, I bought matcha sweets for my family too. Kyoto is a town with history, so next time I want to come more slowly."
    ],
    questions: [
      {
        q: "How did they buy the shinkansen tickets?",
        choices: ["At the station counter", "On the internet", "From a friend", "At a convenience store"],
        answerIndex: 1,
        explanation: "The ticket could be bought on the internet, so it was easy (切符はインターネットで買えた)."
      },
      {
        q: "Where did they eat lunch?",
        choices: ["In the hotel", "At a restaurant", "In a park", "On the train"],
        answerIndex: 2,
        explanation: "They bought lunch boxes and ate them in a park (公園で食べました)."
      },
      {
        q: "Why did they use the bus on the second day?",
        choices: ["It was raining", "Their legs were tired", "The train stopped running", "It was cheaper"],
        answerIndex: 1,
        explanation: "Their legs were tired, so they went around by bus (足が疲れたので、バスで回りました)."
      },
      {
        q: "What did the author buy for the family?",
        choices: ["Tea cups", "A guidebook", "Postcards", "Matcha sweets"],
        answerIndex: 3,
        explanation: "He bought matcha sweets for the family too (抹茶のお菓子を家族の分も買いました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-73 — Part-time job at a bakery
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-73",
    title: "パン屋[や]のアルバイト",
    titleReading: "ぱんやのあるばいと",
    level: "N4",
    summary: "A university student works part-time at a bakery, learns the bread names with her manager's help, and enjoys small kindnesses with customers.",
    estMinutes: 4,
    tags: ["part-time job", "work"],
    body: [
      "大学[だいがく]の近[ちか]くのパン屋[や]で、三[さん]か月[げつ]前[まえ]からアルバイトをしています。仕事[しごと]は、朝[あさ]早[はや]く店[みせ]に行[い]って、パンを並[なら]べたり、レジを打[う]ったりすることです。最初[さいしょ]は、パンの名前[なまえ]がなかなか覚[おぼ]えられなくて大変[たいへん]でした。店長[てんちょう]がメモを作[つく]ってくれたので、少[すこ]しずつ覚[おぼ]えました。",
      "この店[みせ]のパンは手作[てづく]りで、朝[あさ]の七[しち]時[じ]ごろには、焼[や]きたてのいいにおいが店[みせ]の中[なか]に広[ひろ]がります。いちばん人気[にんき]があるのはチョコレートのパンで、昼[ひる]には売[う]り切[き]れてしまうことも多[おお]いです。毎日[まいにち]同[おな]じパンを買[か]ってくれるお客[きゃく]さんもいます。名前[なまえ]を覚[おぼ]えて「いつもありがとう」と言[い]うと、とても嬉[うれ]しそうな顔[かお]をしてくれます。",
      "時給[じきゅう]は安[やす]いですが、パンが少[すこ]し余[あま]った時[とき]は持[も]って帰[かえ]ってもいいので、家族[かぞく]も喜[よろこ]んでいます。このアルバイトのおかげで、人[ひと]の名前[なまえ]を覚[おぼ]えるのが上[じょう]手[ず]になりました。卒業[そつぎょう]するまで、できるだけ続[つづ]けたいと思[おも]っています。"
    ],
    translation: [
      "I have been working part-time at a bakery near my university for three months. The job is going to the shop early in the morning, lining up the bread, and working the register. At first, I couldn't remember the names of the breads, which was hard. The shop manager made a memo for me, so I gradually learned them.",
      "The bread at this shop is handmade, and around seven in the morning the nice smell of freshly baked bread spreads through the shop. The most popular one is the chocolate bread, and it is often sold out by noon. There are also customers who buy the same bread every day. When I remember their names and say \"thank you as always,\" they give me a very happy look.",
      "The hourly wage is low, but when a little bread is left over, I can take it home, so my family is happy too. Thanks to this part-time job, I have become good at remembering people's names. I want to keep working here as long as I can, until I graduate."
    ],
    questions: [
      {
        q: "What is NOT part of the author's job?",
        choices: ["Lining up bread", "Working the register", "Baking new bread", "Going early in the morning"],
        answerIndex: 2,
        explanation: "Her job is lining up bread and working the register; baking is not mentioned (パンを並べたり、レジを打ったり)."
      },
      {
        q: "What did the shop manager do for the author?",
        choices: ["Gave her extra pay", "Made a memo of the bread names", "Let her go home early", "Taught her to bake"],
        answerIndex: 1,
        explanation: "The manager made a memo so she could learn the bread names (店長がメモを作ってくれた)."
      },
      {
        q: "What often happens to the chocolate bread by noon?",
        choices: ["It gets sold out", "It becomes cheaper", "It gets burnt", "It is given away"],
        answerIndex: 0,
        explanation: "It is often sold out by noon (昼には売り切れてしまうことも多い)."
      },
      {
        q: "Why does the author want to continue the job?",
        choices: ["The pay is high", "She can take bread home and has improved herself", "It is very easy", "Her friends work there"],
        answerIndex: 1,
        explanation: "Her family is happy with leftover bread and she has become good at remembering names (家族も喜んで、名前を覚えるのが上手になりました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-74 — A letter to a faraway friend
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-74",
    title: "遠[とお]くの友達[ともだち]へ",
    titleReading: "とおくのともだちへ",
    level: "N4",
    summary: "A student writes a letter to Maria, an old friend who went home, about autumn in Japan and a birthday present that brings back memories.",
    estMinutes: 3,
    tags: ["letter", "autumn"],
    body: [
      "元気[げんき]ですか。日本[にほん]の秋[あき]はとても気持[きも]ちがいいので、マリアさんにも伝[つた]えたいと思[おも]って、手紙[てがみ]を書[か]いています。大学[だいがく]の試験[しけん]が先週[せんしゅう]終[お]わって、やっと少[すこ]し楽[らく]になりました。今[こん]月[げつ]は、紅葉[もみじ]を見[み]に、近[ちか]くの山[やま]へも行[い]きました。山[やま]の道[みち]は、赤[あか]や黄[き]色[いろ]の葉[は]っぱでいっぱいでした。",
      "そういえば、マリアさんが帰[かえ]る前[まえ]に、二人[ふたり]で作[つく]った写真[しゃしん]のアルバムは、まだ持[も]っていますか。実[じつ]は、先[せん]週[しゅう]の誕生日[たんじょうび]に、母[はは]が写真[しゃしん]を入[い]れるフレームをプレゼントしてくれました。それは、マリアさんと初[はじ]めて会[あ]った時[とき]の写真[しゃしん]です。見[み]た瞬間[しゅんかん]、一[いち]年[ねん]前[まえ]のことが全部[ぜんぶ]思[おも]い出[だ]されました。",
      "日本語[にほんご]の勉強[べんきょう]は、今[いま]どうですか。手紙[てがみ]はメールより時間[じかん]がかかりますが、心[こころ]がこもると思[おも]います。返事[へんじ]を待[ま]っています。寒[さむ]くなるので、体[からだ]に気[き]をつけてください。"
    ],
    translation: [
      "How are you? Autumn in Japan feels very nice, so I wanted to share it with you, Maria, and I am writing this letter. My university exams finished last week, and I finally feel a little relaxed. This month I also went to a nearby mountain to see the autumn leaves. The mountain path was full of red and yellow leaves.",
      "By the way, do you still have the photo album we made together before you went home? Actually, for my birthday last week, my mother gave me a frame for a photo. It is the photo from when I first met you, Maria. The moment I saw it, everything from a year ago came back to me.",
      "How is your Japanese study now? A letter takes more time than email, but I think it carries more feeling. I am waiting for your reply. It is getting cold, so please take care of yourself."
    ],
    questions: [
      {
        q: "Why is the author writing this letter?",
        choices: ["To invite Maria to Japan", "To share how nice autumn in Japan is", "To ask for help", "To say goodbye"],
        answerIndex: 1,
        explanation: "She wants to tell Maria how nice Japanese autumn is (日本の秋はとても気持ちがいいので、伝えたいと思って)."
      },
      {
        q: "What present did her mother give her?",
        choices: ["A photo album", "A frame for a photo", "A red scarf", "A Japanese book"],
        answerIndex: 1,
        explanation: "Her mother gave her a frame for a photo (母が写真を入れるフレームをプレゼントしてくれました)."
      },
      {
        q: "What does the author think about letters compared to email?",
        choices: ["They are faster", "They are cheaper", "They carry more feeling", "They are easier to write"],
        answerIndex: 2,
        explanation: "Letters take more time than email but carry more heart (心がこもると思います)."
      },
      {
        q: "When did the exams finish?",
        choices: ["Two months ago", "Next week", "Last week", "This week"],
        answerIndex: 2,
        explanation: "The exams finished last week (試験が先週終わって)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-75 — Night of the summer festival
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-75",
    title: "夏祭[なつまつ]りの夜[よる]",
    titleReading: "なつまつりのよる",
    level: "N4",
    summary: "A family visits a summer festival at a shrine, the little sister tries goldfish scooping, and everyone watches fireworks over the river.",
    estMinutes: 4,
    tags: ["festival", "summer"],
    body: [
      "八月[はちがつ]の最後[さいご]の土曜日[どようび]、家族[かぞく]と近[ちか]くの神社[じんじゃ]の夏祭[なつまつ]りに行[い]きました。妹[いもうと]は初[はじ]めて浴衣[ゆかた]を着[き]ました。お母[かあ]さんが一[いっ]時間[じかん]ぐらいかけて、妹[いもうと]に浴衣[ゆかた]を着[き]せてくれました。神社[じんじゃ]の前[まえ]は、提灯[ちょうちん]の明[あか]りでとてもきれいでした。",
      "売[う]り店[てん]がたくさん並[なら]んでいて、わたしたちは焼[や]きそばとかき氷[ごおり]を買[か]いました。かき氷[ごおり]は冷[つめ]たくて、食[た]べた時[とき]、頭[あたま]がキーンとしました。妹[いもうと]は金魚[きんぎょ]すくいに三[さん]回[かい]挑戦[ちょうせん]しましたが、一[いっ]匹[ぴき]もすくえませんでした。お店[みせ]の人[ひと]が優[やさ]しくて、最後[さいご]に一[いっ]匹[ぴき]サービスしてくれました。",
      "夜[よる]九[く]時[じ]ごろ、川[かわ]の上[うえ]で花火[はなび]大会[たいかい]が始[はじ]まりました。空[そら]に大[おお]きな花[はな]が咲[さ]くように見[み]えて、思[おも]わず声[こえ]を出[だ]してしまいました。帰[かえ]りは混[こ]んでいて、電車[でんしゃ]に乗[の]るまで三十分[さんじゅっぷん]ぐらい待[ま]ちました。それでも、家族[かぞく]みんなで楽[たの]しんだいい一[いち]日[にち]でした。"
    ],
    translation: [
      "On the last Saturday of August, I went to the summer festival at a nearby shrine with my family. My younger sister wore a yukata for the first time. My mother spent about an hour dressing her in the yukata. In front of the shrine, it was very beautiful with the light of the lanterns.",
      "There were many food stalls lined up, and we bought yakisoba and shaved ice. The shaved ice was so cold that when I ate it, my head hurt for a moment. My sister tried goldfish scooping three times, but she couldn't scoop even one. The stall owner was kind and gave her one fish for free at the end.",
      "Around nine at night, the fireworks show started over the river. Big flowers seemed to bloom in the sky, and I couldn't help calling out. The way home was crowded, and we waited about thirty minutes to get on the train. Even so, it was a good day that the whole family enjoyed."
    ],
    questions: [
      {
        q: "Who dressed the sister in the yukata?",
        choices: ["The author", "Her friend", "Their mother", "A shop worker"],
        answerIndex: 2,
        explanation: "The mother spent about an hour dressing her (お母さんが…着せてくれました)."
      },
      {
        q: "What happened at the goldfish scooping?",
        choices: ["She scooped five fish", "She gave up before trying", "She couldn't scoop any, so the owner gave her one", "She won a prize"],
        answerIndex: 2,
        explanation: "She couldn't scoop even one, but the kind stall owner gave her one fish (一匹もすくえませんでした…一匹サービスしてくれました)."
      },
      {
        q: "When did the fireworks start?",
        choices: ["At seven", "Around nine at night", "At noon", "In the early morning"],
        answerIndex: 1,
        explanation: "The fireworks started around nine at night (夜九時ごろ…始まりました)."
      },
      {
        q: "How was the way home?",
        choices: ["It was quiet", "They took a taxi", "They waited about thirty minutes for the train", "They walked all the way"],
        answerIndex: 2,
        explanation: "It was crowded and they waited about thirty minutes for the train (三十分ぐらい待ちました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-76 — The art club
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-76",
    title: "美術部[びじゅつぶ]の絵[え]",
    titleReading: "びじゅつぶのえ",
    level: "N4",
    summary: "A second-year art club member paints after school, learns to observe the world carefully, and hopes to leave her best painting before graduating.",
    estMinutes: 4,
    tags: ["school", "club"],
    body: [
      "わたしは学校[がっこう]の美術部[びじゅつぶ]に入[はい]って、今年[ことし]で二[に]年[ねん]になります。毎週[まいしゅう]、火曜日[かようび]と木曜日[もくようび]の放課後[ほうかご]、美術室[びじゅつしつ]で絵[え]を描[か]いています。部員[ぶいん]は八人[はちにん]だけで、みんな年上[としうえ]ですが、優[やさ]しいので安心[あんしん]しています。先輩[せんぱい]たちは、色[いろ]の使[つか]い方[かた]をいろいろ教[おし]えてくれます。",
      "先生[せんせい]は、「絵[え]は上手[じょうず]に描[か]くことより、よく見[み]ることのほうが大切[たいせつ]だ」と言[い]います。だから、最近[さいきん]は、通[とお]りを歩[ある]きながら、季節[きせつ]で変[か]わる木[き]の色[いろ]や夕方[ゆうがた]の空[そら]を見[み]るのが楽[たの]しみになりました。絵[え]を描[か]く前[まえ]に、よく見[み]る時間[じかん]を少[すこ]し作[つく]るようにしています。",
      "秋[あき]には文化祭[ぶんかさい]があって、部員[ぶいん]全員[ぜんいん]の絵[え]が体育館[たいいくかん]に飾[か]ざられます。去年[きょねん]は初[はじ]めて出[だ]したので、とても緊張[きんちょう]しましたが、見[み]に来[き]てくれた友達[ともだち]が「きれいだね」と言[い]ってくれて、うれしかったです。今年[ことし]はもっと大[おお]きな絵[え]を描[か]くつもりです。卒業[そつぎょう]までに、自[じ]分[ぶん]のいちばんいい絵[え]を一[いっ]枚[まい]残[のこ]したいです。"
    ],
    translation: [
      "This year marks my second year in my school's art club. Every Tuesday and Thursday after school, I paint in the art room. There are only eight members, and they are all older than me, but they are kind, so I feel at ease. The older members teach me many things about how to use colors.",
      "Our teacher says that looking carefully is more important than painting well. So recently, it has become a pleasure to look at the colors of the trees, which change with the seasons, and the evening sky while walking down the street. Before I paint, I try to make a little time to just look.",
      "In autumn there is a school festival, and all the club members' paintings are displayed in the gym. Last year I showed a painting for the first time, so I was very nervous, but my friend who came to see it said, \"It's beautiful,\" and I was happy. This year I plan to paint something bigger. Before I graduate, I want to leave behind my single best painting."
    ],
    questions: [
      {
        q: "How often does the art club meet?",
        choices: ["Twice a week", "Every day", "Once a month", "Only in autumn"],
        answerIndex: 0,
        explanation: "They meet on Tuesdays and Thursdays after school (火曜日と木曜日の放課後)."
      },
      {
        q: "What does the teacher say is more important than painting well?",
        choices: ["Using expensive paints", "Winning contests", "Looking carefully", "Painting quickly"],
        answerIndex: 2,
        explanation: "The teacher says looking carefully is more important (よく見ることのほうが大切)."
      },
      {
        q: "How did the author feel when she showed her painting last year?",
        choices: ["Angry", "Bored", "Not interested", "Nervous but happy when a friend praised it"],
        answerIndex: 3,
        explanation: "She was very nervous, but was happy when her friend said it was beautiful (とても緊張しましたが…うれしかったです)."
      },
      {
        q: "What does the author want to do before graduating?",
        choices: ["Become club leader", "Leave her best painting behind", "Buy new paints", "Change clubs"],
        answerIndex: 1,
        explanation: "She wants to leave her single best painting before graduating (いちばんいい絵を一枚残したいです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-77 — Grandmother's curry
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-77",
    title: "祖母[そぼ]のカレー",
    titleReading: "そぼのかれー",
    level: "N4",
    summary: "A family eats grandmother's Sunday curry, the author learns the recipe and its secret of patience, and dreams of passing the taste on.",
    estMinutes: 4,
    tags: ["family recipe", "food"],
    body: [
      "わたしの家[いえ]では、日曜日[にちようび]の夜[よる]によくカレーを作[つく]ります。作[つく]るのはお母[かあ]さんではなく、父[ちち]の母[はは]、つまり祖母[そぼ]です。祖母[そぼ]のカレーは、町[まち]のレストランのものよりずっとおいしいと、家族[かぞく]みんなが言[い]っています。ひみつは、りんごのジャムを入[い]れることだと、祖母[そぼ]は教[おし]えてくれました。",
      "作[つく]り方[かた]は、実[じつ]は簡単[かんたん]です。まず、野菜[やさい]を大[おお]きめに切[き]って、肉[にく]と一緒[いっしょ]に少[すこ]し炒[いた]めます。それから水[みず]を入[い]れて、弱[よわ]い火[ひ]で一[いっ]時間[じかん]ぐらい待[ま]ちます。「急[いそ]がないことが、いちばんのスパイスだよ」と、祖母[そぼ]はいつも笑[わら]って言[い]います。作[つく]った次[つぎ]の日[ひ]のほうがもっとおいしくなるのも、この待[ま]つ時間[じかん]のおかげだそうです。",
      "この前[まえ]、初[はじ]めて一人[ひとり]でそのカレーを作[つく]ってみました。りんごのジャムの量[りょう]を聞[き]き忘[わす]れて、少[すこ]ししょっぱくなってしまいました。祖母[そぼ]は「失敗[しっぱい]の数[かず]だけ、うまくなるよ」と言[い]って、笑[わら]いながら食[た]べてくれました。来月[らいげつ]は、祖母[そぼ]と一緒[いっしょ]に作[つく]る予定[よてい]です。いつか、この味[あじ]を自[じ]分[ぶん]の子[こ]どもにも食[た]べさせたいと思[おも]っています。"
    ],
    translation: [
      "In my family, we often make curry on Sunday nights. The person who makes it is not my mother, but my father's mother — in other words, my grandmother. Everyone in my family says her curry is much better than the curry at restaurants in town. She taught me that the secret is adding apple jam.",
      "The recipe is actually simple. First, you cut the vegetables fairly large and fry them a little with the meat. Then you add water and wait for about an hour over low heat. \"Not rushing is the best spice,\" my grandmother always says with a smile. She says that the reason it tastes even better the next day is also thanks to that waiting time.",
      "The other day, I tried making that curry by myself for the first time. I forgot to ask how much apple jam to use, and it became a little salty. My grandmother said, \"You get better by the number of your mistakes,\" and ate it with a smile. Next month, I plan to make it together with her. Someday, I want to feed this taste to my own children too."
    ],
    questions: [
      {
        q: "Who usually makes the Sunday curry?",
        choices: ["The mother", "The father", "The grandmother", "The author"],
        answerIndex: 2,
        explanation: "The father's mother — the grandmother — makes it (祖母です)."
      },
      {
        q: "What is the secret of the grandmother's curry?",
        choices: ["Cooking it very fast", "Using a special pot", "Buying expensive meat", "Adding apple jam"],
        answerIndex: 3,
        explanation: "The secret is adding apple jam (ひみつは、りんごのジャムを入れること)."
      },
      {
        q: "Why did the author's curry become salty?",
        choices: ["She used too much water", "She forgot how much apple jam to add", "She cooked it too long", "She added no meat"],
        answerIndex: 1,
        explanation: "She forgot to ask the amount of apple jam (ジャムの量を聞き忘れて)."
      },
      {
        q: "What does the author want to do someday?",
        choices: ["Open a restaurant", "Feed this taste to her own children", "Stop eating curry", "Move to another town"],
        answerIndex: 1,
        explanation: "She wants to feed this taste to her own children someday (この味を自分の子どもにも食べさせたい)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-78 — Memory of a rainy day
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-78",
    title: "雨[あめ]の日[ひ]の思い出[おもいで]",
    titleReading: "あめのひのおもいで",
    level: "N4",
    summary: "A childhood memory of being caught in the rain without an umbrella, when a classmate silently shared hers, changed how the author sees rainy days.",
    estMinutes: 3,
    tags: ["memory", "rain"],
    body: [
      "小[しょう]学生[がくせい]の頃[ころ]、雨[あめ]の日[ひ]は好[す]きではありませんでした。外[そと]で遊[あそ]べないからです。でも、ある日[ひ]、帰[かえ]りのバスを降[お]りた後[あと]、忘[わす]れ物[もの]に気[き]がつきました。雨[あめ]の中[なか]、傘[かさ]もなくて困[こま]っていると、同[おな]じクラスの美[み]咲[さき]さんが、黙[だま]って自[じ]分[ぶん]の傘[かさ]をわたしの上[うえ]に持[も]ってきてくれました。",
      "家[いえ]までの道[みち]は十五分[じゅうごふん]ぐらいでしたが、傘[かさ]は一[ひと]つしかなくて、二人[ふたり]の肩[かた]は少[すこ]しずつ濡[ぬ]れてしまいました。変[へん]な話[はなし]ですが、その時[とき]は、雨[あめ]の音[おと]も暗[くら]い空[そら]も、悪[わる]くないと感[かん]じました。別[わか]れ道[みち]で「また明日[あした]」と言[い]った美[み]咲[さき]さんの声[こえ]は、今[いま]でも覚[おぼ]えています。",
      "美[み]咲[さき]さんとは、高校[こうこう]が違[ちが]ってから会[あ]っていませんが、昔[むかし]からの友達[ともだち]だと思[おも]っています。家[いえ]に帰[かえ]ってこの話[はなし]をすると、お母[かあ]さんは「いい友達[ともだち]がいるね」と言[い]いました。次[つぎ]の日[ひ]、お菓子[かし]を持[も]ってお礼[れい]に行[い]きました。あれから、雨[あめ]の日[ひ]は少[すこ]し嫌[いや]じゃなくなりました。"
    ],
    translation: [
      "When I was in elementary school, I didn't like rainy days because I couldn't play outside. But one day, after getting off the bus on the way home, I noticed I had left something behind. While I was standing in the rain with no umbrella, my classmate Misaki silently held her own umbrella over me.",
      "The road home took about fifteen minutes, but there was only one umbrella, so both our shoulders got wet little by little. It's a strange thing to say, but at that time, I felt that both the sound of the rain and the dark sky weren't so bad. I still remember Misaki's voice saying \"see you tomorrow\" where our paths split.",
      "Misaki and I haven't met since we went to different high schools, but I think of her as a friend from long ago. When I got home and told this story, my mother said, \"You have a good friend.\" The next day, I brought some sweets to thank her. Since then, rainy days have stopped bothering me so much."
    ],
    questions: [
      {
        q: "Why didn't the author like rainy days as a child?",
        choices: ["She got sick often", "She couldn't play outside", "Her shoes got wet", "School was longer"],
        answerIndex: 1,
        explanation: "She couldn't play outside, so she didn't like rainy days (外で遊べないからです)."
      },
      {
        q: "What did Misaki do when the author had no umbrella?",
        choices: ["Called her mother", "Ran away quickly", "Held her umbrella over the author", "Gave her money"],
        answerIndex: 2,
        explanation: "Misaki silently held her own umbrella over the author (黙って自分の傘をわたしの上に持ってきてくれました)."
      },
      {
        q: "How long is the road home?",
        choices: ["About one hour", "About fifteen minutes", "About thirty minutes", "About five minutes"],
        answerIndex: 1,
        explanation: "The road home took about fifteen minutes (十五分ぐらいでした)."
      },
      {
        q: "What did the author do the next day?",
        choices: ["Stayed home", "Bought a new umbrella", "Brought sweets to thank Misaki", "Wrote a letter"],
        answerIndex: 2,
        explanation: "She brought sweets and went to thank her (お菓子を持ってお礼に行きました)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-79 — To a new town by the sea
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-79",
    title: "海[うみ]の近[ちか]くの町[まち]",
    titleReading: "うみのちかくのまち",
    level: "N4",
    summary: "After moving because of her father's job, a lonely girl is welcomed by the neighbor's daughter and comes to feel the seaside town is home.",
    estMinutes: 4,
    tags: ["moving", "life"],
    body: [
      "父[ちち]の仕事[しごと]の都合[つごう]で、この春[はる]、家族[かぞく]は海[うみ]の近[ちか]くの町[まち]に引[ひ]っ越[こ]しました。前[まえ]の町[まち]は山[やま]の中[なか]にあって、電車[でんしゃ]は一[いち]時間[じかん]に二[に]本[ほん]しか来[き]ませんでした。今[いま]の町[まち]は、店[みせ]も多[おお]いし、バスもよく動[うご]いているので、生活[せいかつ]がずっと楽[らく]になりました。",
      "でも、最初[さいしょ]の一[いっ]か月[かげつ]は、友達[ともだち]がまだいなくて、少[すこ]し寂[さび]しかったです。新[あたら]しい学校[がっこう]では、名前[なまえ]を聞[き]かれるたびに緊張[きんちょう]していました。そんな時[とき]、隣[となり]の家[いえ]の女[おんな]の子[こ]が「海[うみ]へ行[い]かない？」と声[こえ]をかけてくれました。一緒[いっしょ]に貝[かい]を探[さが]したり、自転車[じてんしゃ]で走[はし]ったりするうちに、ここがだんだん家[いえ]のように感[かん]じられるようになりました。",
      "前[まえ]の町[まち]の友達[ともだち]とは、今[いま]でもメッセージを送[おく]り合[あ]っています。夏休[なつやす]みに、山[やま]の町[まち]の友達[ともだち]が海[うみ]を見[み]に来[き]る約束[やくそく]もしました。海[うみ]を初[はじ]めて見[み]る友達[ともだち]が、どんな顔[かお]をするか、今[いま]から楽[たの]しみです。引[ひ]っ越[こ]しは大変[たいへん]ですが、新[あたら]しい出会[であ]いがあるので、悪[わる]いことばかりではないと思[おも]います。"
    ],
    translation: [
      "Because of my father's job, this spring our family moved to a town near the sea. The old town was in the mountains, and only two trains came per hour. In the new town there are many shops and buses run often, so life has become much easier.",
      "But for the first month, I had no friends yet and felt a little lonely. At the new school, I was nervous every time someone asked my name. Then the girl next door asked me, \"Want to go to the sea?\" While we looked for shells together and rode our bikes around, this place gradually started to feel like home.",
      "I still exchange messages with my friends from the old town. We also made a promise that my friends from the mountain town will come to see the sea this summer. I am already looking forward to seeing the faces of my friends who have never seen the sea. Moving is hard, but because there are new encounters, I don't think it is a bad thing at all."
    ],
    questions: [
      {
        q: "Why did the family move?",
        choices: ["Because of the father's job", "Because the old town was too cold", "Because of the author's school", "Because they wanted to live near grandparents"],
        answerIndex: 0,
        explanation: "They moved because of the father's work (父の仕事の都合で)."
      },
      {
        q: "How often did trains come in the old town?",
        choices: ["Every ten minutes", "Twice an hour", "All day long", "They never came"],
        answerIndex: 1,
        explanation: "Only two trains came per hour (一時間に二本しか来ませんでした)."
      },
      {
        q: "Who invited the author to the sea?",
        choices: ["A teacher", "Her old friends", "The girl next door", "Her brother"],
        answerIndex: 2,
        explanation: "The girl next door said, \"Want to go to the sea?\" (隣の家の女の子が…声をかけてくれました)."
      },
      {
        q: "What is the author looking forward to this summer?",
        choices: ["Going back to the mountains", "Her friends visiting to see the sea", "A new job", "Buying a car"],
        answerIndex: 1,
        explanation: "She looks forward to seeing her friends' faces when they come to see the sea (どんな顔をするか、今から楽しみです)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n4-80 — Sunday fishing
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n4-80",
    title: "日曜日[にちようび]の釣[つ]り",
    titleReading: "にちようびのつり",
    level: "N4",
    summary: "A father's influence turns the author into a fishing fan, and early mornings by the river become a calm family tradition.",
    estMinutes: 4,
    tags: ["hobby", "family"],
    body: [
      "父[ちち]の影響[えいきょう]で、わたしは釣[つ]りが好[す]きになりました。天気[てんき]のいい日曜日[にちようび]、二人[ふたり]は朝[あさ]の四[よ]時[じ]に起[お]きて、川[かわ]へ行[い]きます。起[お]きるのは大変[たいへん]ですが、朝[あさ]の川[かわ]の空気[くうき]はとても気持[きも]ちがいいです。魚[さかな]が釣[つ]れなくても、水[みず]をぼんやり見[み]ているだけで、心[こころ]が静[しず]かになります。",
      "釣[つ]りは、待[ま]つゲームだと思[おも]います。餌[えさ]をつけて、糸[いと]を投[な]げたら、あとは静[しず]かに待[ま]つだけです。父[ちち]は「急[いそ]ぐ人[ひと]に魚[さかな]は釣[つ]れない」と言[い]います。実[じっ]際[さい]、父[ちち]が釣[つ]る魚[さかな]の数[かず]は、わたしの三[さん]倍[ばい]ぐらいです。先[せん]週[しゅう]、やっと三十[さんじゅっ]センチの魚[さかな]が釣[つ]れて、写真[しゃしん]を撮[と]って家[いえ]のみんなに見[み]せました。",
      "釣[つ]れた魚[さかな]は、お母[かあ]さんが塩[しお]焼[や]きにしてくれます。自[じ]分[ぶん]で釣[つ]った魚[さかな]の味[あじ]は、店[みせ]で買[か]ったものと全[ぜん]然[ぜん]違[ちが]います。最近[さいきん]は、弟[おとうと]もついてくるようになりました。魚[さかな]より先[さき]に、弟[おとうと]が水[みず]に落[お]ちないか心配[しんぱい]ですが、家族[かぞく]で出[で]かける日[ひ]ができて、うれしいです。"
    ],
    translation: [
      "Because of my father's influence, I came to like fishing. On sunny Sundays, the two of us wake up at four in the morning and go to the river. Getting up is hard, but the morning air by the river feels wonderful. Even when we catch nothing, just looking at the water quietly calms my heart.",
      "I think fishing is a game of waiting. You put on the bait, throw the line, and then all you do is wait quietly. My father says, \"Fish don't come to people who rush.\" In fact, he catches about three times as many fish as I do. Last week, I finally caught a fish of thirty centimeters, took a photo, and showed everyone at home.",
      "My mother grills the fish we catch with salt. The taste of a fish you caught yourself is completely different from one bought at a shop. Recently, my little brother started coming with us. I worry that he might fall into the water before we catch any fish, but I'm happy that we now have days when the whole family goes out."
    ],
    questions: [
      {
        q: "What time do they get up on fishing Sundays?",
        choices: ["Six", "Four in the morning", "Eight", "Noon"],
        answerIndex: 1,
        explanation: "They get up at four in the morning (朝の四時に起きて)."
      },
      {
        q: "What does the father say about catching fish?",
        choices: ["Use expensive bait", "Fish only come in winter", "Bigger lines are better", "Fish don't come to people who rush"],
        answerIndex: 3,
        explanation: "The father says fish don't come to people who hurry (急ぐ人に魚は釣れない)."
      },
      {
        q: "How many fish does the father catch compared to the author?",
        choices: ["Half as many", "About the same", "About three times as many", "Twice as many"],
        answerIndex: 2,
        explanation: "The father catches about three times as many (三倍ぐらいです)."
      },
      {
        q: "Why is the author happy at the end?",
        choices: ["She caught the biggest fish", "Her brother now comes along, so the family goes out together", "She sold a fish", "The river is clean"],
        answerIndex: 1,
        explanation: "She is happy because her brother joined and there are family outing days (家族で出かける日ができて、うれしいです)."
      }
    ]
  }
];
