import type { ReadingPassage } from "@/lib/types";

// N3 reading passages set J (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.
// 10 original N3-level reading passages with comprehension questions.
// Topics: museums, cycling culture, the rainy season, dental health,
// manga in libraries, hotel etiquette, urban wildlife, secondhand shops,
// fireworks festivals, letters in a digital world.

export const readingN3J: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n3-91 — Museums
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-91",
    title: "博物館[はくぶつかん]を楽[たの]しむ",
    titleReading: "はくぶつかんをたのしむ",
    level: "N3",
    summary: "How to enjoy visiting museums: why they are popular leisure spots, tips for viewing exhibits, and the etiquette visitors should follow.",
    estMinutes: 4,
    tags: ["museum", "culture", "leisure"],
    body: [
      "最近[さいきん]は、週末[しゅうまつ]に博物館[はくぶつかん]や美術館[びじゅつかん]に出[で]かける人[ひと]が増[ふ]えている。入場料[にゅうじょうりょう]が無料[むりょう]の施設[しせつ]も多[おお]く、天気[てんき]に左右[さゆう]されないことから、夏[なつ]や冬[ふゆ]のレジャーとして選[えら]ばれることも多い。展示[てんじ]を見[み]るだけではなく、学[まな]びながら楽[たの]しむ場[ば]として、広[ひろ]い世代[せだい]に人気[にんき]がある。",
      "博物館[はくぶつかん]を満喫[まんきつ]するには、少[すこ]し工夫[くふう]が要[い]る。まず、全部[ぜんぶ]を見[み]ようとすると疲[つか]れるので、自分[じぶん]の興味[きょうみ]のある部屋[へや]だけをじっくり回[まわ]るほうがいい。次[つぎ]に、多[おお]くの博物館[はくぶつかん]には解説[かいせつ]ボードや音声[おんせい]ガイドが用意[ようい]されているので、それを利用[りよう]すると、作品[さくひん]の背景[はいけい]がよく分[わ]かる。また、展示替[てんじが]えが定期的[ていきてき]に行[おこな]われるため、同[おな]じ博物館[はくぶつかん]でも訪[おとず]れる時期[じき]によって新[あたら]しい発見[はっけん]がある。",
      "一方[いっぽう]で、マナーを守[まも]ることも大切[たいせつ]だ。フラッシュを焚[た]いて写真[しゃしん]を撮[と]るのは禁止[きんし]されている施設[しせつ]が多[おお]いし、大声[おおごえ]で話[はな]すと周囲[しゅうい]の迷惑[めいわく]になる。子[こ]ども連[づ]れの場合[ばあい]は、走[はし]り回[まわ]らないように親[おや]が注意[ちゅうい]する必要[ひつよう]がある。こうしたルールを守[まも]れば、誰[だれ]でも快適[かいてき]に過[す]ごせるはずだ。休[やす]みの日[ひ]に、一度[いちど]じっくり博物館[はくぶつかん]を訪[おとず]れてみてはどうだろうか。"
    ],
    translation: [
      "Recently, more people go out to museums or art museums on weekends. Many facilities have free admission, and because a visit is not affected by the weather, they are often chosen as summer or winter leisure. Not just for looking at exhibits, they are popular across a wide range of generations as a place to enjoy while learning.",
      "To fully enjoy a museum, a little ingenuity is needed. First, trying to see everything is tiring, so it is better to take your time in only the rooms that interest you. Next, many museums provide explanation boards and audio guides, so if you use them, you can understand the background of the works well. Also, exhibits are changed regularly, so even at the same museum there are new discoveries depending on when you visit.",
      "On the other hand, keeping manners is also important. Many facilities prohibit taking photos with the flash on, and talking loudly bothers people around you. If you bring children, parents need to warn them not to run around. If you follow these rules, anyone should be able to spend time comfortably. How about visiting a museum slowly on a day off?"
    ],
    questions: [
      {
        q: "According to the passage, why are museums often chosen as leisure?",
        choices: ["Because tickets are sold only online", "Because admission is often free and visits are not affected by the weather", "Because they are open late at night", "Because visitors can run around freely"],
        answerIndex: 1,
        explanation: "Admission is often free and the weather does not affect a visit, so museums are chosen for leisure (入場料が無料の施設も多く、天気に左右されないことから)."
      },
      {
        q: "What does the writer suggest for fully enjoying a museum?",
        choices: ["See every room as quickly as possible", "Take your time in the rooms that match your interests", "Avoid using audio guides", "Visit only once a year"],
        answerIndex: 1,
        explanation: "It is better to slowly go around only the rooms you are interested in instead of seeing everything (興味のある部屋だけをじっくり回るほうがいい)."
      },
      {
        q: "Why are there new discoveries even at the same museum?",
        choices: ["Because exhibits are changed regularly", "Because visitors change every year", "Because the buildings are rebuilt often", "Because the guides tell different stories"],
        answerIndex: 0,
        explanation: "Exhibit changes are done regularly, so each visit can bring new discoveries (展示替えが定期的に行われるため、新しい発見がある)."
      },
      {
        q: "What should parents do when bringing children to a museum?",
        choices: ["Let children run around to explore", "Take photos with the flash for children", "Warn children not to run around", "Talk loudly about the exhibits"],
        answerIndex: 2,
        explanation: "Parents need to warn children so they do not run around (走り回らないように親が注意する必要がある)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-92 — Cycling culture
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-92",
    title: "自転車[じてんしゃ]と日本人[にほんじん]の生活[せいかつ]",
    titleReading: "じてんしゃとにほんじんのせいかつ",
    level: "N3",
    summary: "Bicycles in Japanese daily life: their convenience, the dangers and parking problems they cause, and the shared-cycle services now spreading.",
    estMinutes: 4,
    tags: ["cycling", "transport", "rules"],
    body: [
      "日本[にほん]の街[まち]では、駅[えき]前[まえ]やスーパーの前[まえ]に、多[おお]くの自転車[じてんしゃ]が駐輪場[ちゅうりんじょう]に並[なら]んでいるのを見[み]かける。自転車[じてんしゃ]は通学[つうがく]や買[か]い物[もの]など、短[みじか]い距離[きょり]の移動[いどう]に便利[べんり]で、ガソリンも要[い]らないし、環境[かんきょう]にもやさしい。このように手軽[てがる]な乗[の]り物[もの]として、長[なが]い間[あいだ]、日本人[にほんじん]の生活[せいかつ]を支[ささ]えてきた。",
      "しかし、自転車[じてんしゃ]には危険[きけん]も伴[ともな]う。交通[こうつう]ルールを守[まも]らず、歩道[ほどう]をスピードを出[だ]して走[はし]る人[ひと]もいるし、ながらスマホで事故[じこ]を起[お]こすケースも後[あと]を絶[た]たない。それを受[う]けて、政府[せいふ]は危険[きけん]な運転[うんてん]に対[たい]する罰則[ばっそく]を厳[きび]しくした。自転車[じてんしゃ]も車両[しゃりょう]の一[ひと]つである以上[いじょう]、歩行者[ほこうしゃ]に気[き]を付[つ]けて、安全[あんぜん]な走[はし]り方[かた]を心[こころ]がけるべきだ。",
      "また、駐輪[ちゅうりん]マナーも問題[もんだい]になっている。決[き]められた場所[ばしょ]以外[いがい]に自転車[じてんしゃ]を置[お]くと、通行[つうこう]の邪魔[じゃま]になるし、放置[ほうち]自転車[じてんしゃ]は撤去[てっきょ]されることもある。最近[さいきん]は、好[す]きな時間[じかん]に借[か]りられるシェアサイクルのサービスも広[ひろ]がり、観光地[かんこうち]で利用[りよう]する人[ひと]も増[ふ]えている。自転車[じてんしゃ]の利便性[りべんせい]を保[たも]つためには、利用者[りようしゃ]一人[ひとり]一人[ひとり]の意識[いしき]が重要[じゅうよう]だと言[い]えるだろう。"
    ],
    translation: [
      "In Japanese towns, you often see many bicycles lined up in parking areas in front of stations or supermarkets. Bicycles are convenient for short-distance movement such as going to school or shopping; they need no gasoline and are kind to the environment. In this way, as an easy-to-use vehicle, they have supported Japanese daily life for a long time.",
      "However, bicycles come with dangers. Some people ignore traffic rules and ride fast on sidewalks, and cases of accidents caused by using a smartphone while riding never cease. In response, the government has made penalties for dangerous riding stricter. Since a bicycle is also a vehicle, riders should watch out for pedestrians and keep safe riding in mind.",
      "Parking manners are also an issue. If you leave a bicycle outside designated areas, it gets in the way of passersby, and abandoned bicycles may be removed. Recently, shared-cycle services that you can rent whenever you like have spread, and more people use them in tourist spots. To keep the convenience of bicycles, the awareness of each user is important, it can be said."
    ],
    questions: [
      {
        q: "Why are bicycles useful in Japanese daily life?",
        choices: ["Because they run as fast as cars", "Because they suit short trips, need no gasoline, and are eco-friendly", "Because they can be parked anywhere for free", "Because they never cause accidents"],
        answerIndex: 1,
        explanation: "Bicycles are convenient for short distances, need no gasoline, and are friendly to the environment (短い距離の移動に便利で、ガソリンも要らないし、環境にもやさしい)."
      },
      {
        q: "What change did the government make in response to bicycle accidents?",
        choices: ["It banned bicycles on all roads", "It made penalties for dangerous riding stricter", "It removed all parking areas", "It made helmets free of charge"],
        answerIndex: 1,
        explanation: "The government made penalties for dangerous riding stricter (危険な運転に対する罰則を厳しくした)."
      },
      {
        q: "What may happen to a bicycle left outside designated areas?",
        choices: ["It may be removed", "It is sold cheaply", "It is washed weekly", "It is given to schools"],
        answerIndex: 0,
        explanation: "Abandoned bicycles may be removed (放置自転車は撤去されることもある)."
      },
      {
        q: "According to the writer, what is important for keeping the convenience of bicycles?",
        choices: ["Building wider roads", "Reducing the number of tourists", "Making bicycles cheaper", "The awareness of each user"],
        answerIndex: 3,
        explanation: "To keep bicycle convenience, the awareness of each individual user is important (利用者一人一人の意識が重要だ)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-93 — Rainy season
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-93",
    title: "梅雨[つゆ]を快適[かいてき]に過[す]ごす",
    titleReading: "つゆをかいてきにすごす",
    level: "N3",
    summary: "Living well through the rainy season: its importance for water supply, how to fight dampness and mold, and how to keep a good mood until summer.",
    estMinutes: 5,
    tags: ["rainy season", "home", "health"],
    body: [
      "六月[ろくがつ]ごろになると、日本[にほん]では雨[あめ]の日[ひ]が続[つづ]く梅雨[つゆ]に入[はい]る。湿度[しつど]が高[たか]くなり、洗濯物[せんたくもの]が乾[かわ]かない、部屋[へや]がじめじめするといった悩[なや]みが増[ふ]える。梅雨[つゆ]は嫌[きら]いだという人[ひと]も多[おお]いが、田[た]んぼや山[やま]に水[みず]を供給[きょうきゅう]する大切[たいせつ]な季節[きせつ]でもあるので、ただの迷惑[めいわく]な存在[そんざい]ではない。上手[じょうず]に付[つ]き合[あ]えば、意外[いがい]と快適[かいてき]に過[す]ごせるものだ。",
      "まず効果的[こうかてき]なのが除湿[じょしつ]である。家[いえ]の中[なか]で湿気[しっけ]がたまると、カビが生[は]えたりダニが増[ふ]えたりする。これらはアレルギーの原因[げんいん]にもなるので、こまめに換気[かんき]をし、エアコンの除湿[じょしつ]機能[きのう]を利用[りよう]して湿度[しつど]を下[さ]げるとよい。押[お]し入[い]れなど、風[かぜ]が通[とお]りにくい場所[ばしょ]には乾燥剤[かんそうざい]を置[お]く家庭[かてい]も多[おお]い。また、雨[あめ]の日[ひ]は部屋干[へやび]しになりがちだが、浴室乾燥機[よくしつかんそうき]やサーキュレーターを使[つか]えば早[はや]く乾[かわ]く。",
      "心[こころ]の面[めん]も忘[わす]れてはいけない。日照時間[にっしょうじかん]が短[みじか]くなると、気分[きぶん]が沈[しず]みがちになる人[ひと]がいる。雨[あめ]の日[ひ]の音楽[おんがく]を聴[き]いたり、好[す]きな本[ほん]を読[よ]んだりして、室内[しつない]での時間[じかん]を楽[たの]しむ工夫[くふう]をするとよい。梅雨明[つゆあ]けの報道[ほうどう]を聞[き]くと、一気[いっき]に夏[なつ]が来[き]たと感[かん]じる。じめじめした季節[きせつ]だからこそ、晴[は]れた日[ひ]のありがたさが分[わ]かるのだろう。"
    ],
    translation: [
      "Around June, Japan enters the rainy season, when rainy days continue. Humidity rises, and worries such as laundry not drying and damp rooms increase. Many people say they dislike the rainy season, but it is also an important season that supplies water to rice fields and mountains, so it is not merely a nuisance. If you deal with it skillfully, you can spend it surprisingly comfortably.",
      "First, the most effective thing is dehumidifying. When moisture builds up indoors, mold grows and dust mites increase. Since these can also cause allergies, it is good to ventilate frequently and lower the humidity using an air conditioner's dehumidifying function. Many households place desiccants in places where air hardly flows, like closets. Also, on rainy days laundry tends to be dried indoors, but it dries quickly if you use a bathroom dryer or a circulator.",
      "The mental side must not be forgotten either. When the daylight hours become short, some people tend to feel down. It is good to make plans to enjoy your time indoors, such as listening to rainy-day music or reading favorite books. When you hear the news that the rainy season has ended, you feel summer has arrived all at once. Precisely because it is a damp season, we can appreciate the value of sunny days."
    ],
    questions: [
      {
        q: "According to the passage, why is the rainy season not just a nuisance?",
        choices: ["It is a season people simply dislike", "It supplies water to rice fields and mountains", "It makes laundry dry faster", "It lowers indoor humidity"],
        answerIndex: 1,
        explanation: "The rainy season supplies water to rice fields and mountains, so it is not merely a nuisance (田んぼや山に水を供給する大切な季節でもある)."
      },
      {
        q: "Why should indoor humidity be lowered?",
        choices: ["Because mold and mites that appear can cause allergies", "Because furniture becomes heavy", "Because windows fog up easily", "Because it wastes electricity"],
        answerIndex: 0,
        explanation: "Mold and mites grow in damp rooms and can cause allergies (カビが生えたりダニが増えたりする。これらはアレルギーの原因にもなる)."
      },
      {
        q: "What helps laundry dry quickly on rainy days?",
        choices: ["Hanging it outside in the sun", "Using more detergent", "A bathroom dryer or circulator", "Opening the windows wide"],
        answerIndex: 2,
        explanation: "Laundry dries quickly with a bathroom dryer or circulator (浴室乾燥機やサーキュレーターを使えば早く乾く)."
      },
      {
        q: "What does the writer suggest about mood during the rainy season?",
        choices: ["The season should be made shorter", "Rainy days help people appreciate sunny days", "Music makes people feel worse", "Indoor time is always boring"],
        answerIndex: 1,
        explanation: "Precisely because the season is damp, people can appreciate sunny days (じめじめした季節だからこそ、晴れた日のありがたさが分かる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-94 — Dental health
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-94",
    title: "歯[は]の健康[けんこう]を守[まも]る",
    titleReading: "はのけんこうをまもる",
    level: "N3",
    summary: "Protecting dental health: the dangers of periodontal disease, correct daily brushing, and why regular dental checkups save time and money.",
    estMinutes: 5,
    tags: ["health", "dental", "habits"],
    body: [
      "「歯[は]は命[いのち]の架[か]け橋[ばし]」という言葉[ことば]があるように、歯[は]の健康[けんこう]は全身[ぜんしん]の健康[けんこう]に深[ふか]く関係[かんけい]している。歯[は]を磨[みが]く習慣[しゅうかん]は子[こ]どもの頃[ころ]から教[おし]えられるが、大人[おとな]になっても虫歯[むしば]や歯周病[ししゅうびょう]に悩[なや]む人[ひと]は少[すく]なくない。特[とく]に歯周病[ししゅうびょう]は、放[ほう]っておくと歯[は]を支[ささ]える骨[ほね]が減[へ]り、最悪[さいあく]の場合[ばあい]、歯[は]が抜[ぬ]けてしまう恐[おそ]ろしい病気[びょうき]だ。近年[きんねん]の研究[けんきゅう]によると、歯周病[ししゅうびょう]は心臓[しんぞう]の病気[びょうき]や糖尿病[とうにょうびょう]とも関係[かんけい]があるとされている。",
      "予防[よぼう]の基本[きほん]は、毎日[まいにち]のブラッシングだ。しかし、ただ磨[みが]くだけでは十分[じゅうぶん]ではない。磨[み]き残[の]こしが多[おお]い場所[ばしょ]は、歯[は]と歯[は]のあいだや奥[おく]の歯[は]である。糸[いと]ようじや歯間[しかん]ブラシを使[つか]えば、歯[は]ブラシだけでは取[と]れない汚[よご]れを落[お]とすことができる。また、磨[みが]く時間[じかん]より、磨[みが]く質[しつ]が大事[だいじ]だという歯科医[しかい]も増[ふ]えている。",
      "さらに、定期[ていき]的に歯科検診[しかけんしん]を受[う]けることも大切[たいせつ]である。多[おお]くの日本人[にほんじん]は痛[いた]みが出[で]てから歯医者[はいしゃ]に行[い]くが、痛[いた]みが出[で]た時点[じてん]では治療[ちりょう]が長引[ながび]くことが多[おお]い。半年[はんとし]に一回[いっかい]ほど検診[けんしん]を受[う]け、早[はや]い段階[だんかい]で小[ちい]さな問題[もんだい]を見付[みつ]ければ、治療[ちりょう]は短[みじか]くて済[す]むし、費用[ひよう]も安[やす]く抑[おさ]えられる。健康[けんこう]な歯[は]を保[たも]つことは、年[とし]を取[と]ってからの生活[せいかつ]の質[しつ]にも大[おお]きく影響[えいきょう]するのだ。"
    ],
    translation: [
      "As the saying \"teeth are a bridge of life\" shows, dental health is deeply related to the health of the whole body. The habit of brushing teeth is taught from childhood, but even adults are not few who suffer from cavities or periodontal disease. Periodontal disease in particular is a frightening illness: if you leave it alone, the bone that supports the teeth decreases, and in the worst case the teeth fall out. According to recent research, periodontal disease is also said to be related to heart disease and diabetes.",
      "The basis of prevention is daily brushing. However, just brushing is not enough. The places with the most remaining dirt are between the teeth and the back teeth. If you use dental floss or interdental brushes, you can remove the dirt that a toothbrush alone cannot. Also, more dentists say that the quality of brushing matters more than the time spent brushing.",
      "Furthermore, receiving regular dental checkups is also important. Many Japanese go to the dentist only after pain appears, but treatment often drags on once the pain has appeared. If you get a checkup about once every six months and find small problems at an early stage, treatment is short and costs are kept low. Keeping healthy teeth also greatly affects the quality of life when you get older."
    ],
    questions: [
      {
        q: "What is said about periodontal disease?",
        choices: ["It only affects the mouth and nothing else", "It can lead to tooth loss and is linked to heart disease and diabetes", "It always heals by itself", "It is caused only by old age"],
        answerIndex: 1,
        explanation: "If left alone, teeth can fall out, and research links periodontal disease to heart disease and diabetes (歯が抜けてしまう…心臓の病気や糖尿病とも関係がある)."
      },
      {
        q: "Where does the most brushing leftover tend to remain?",
        choices: ["The front surfaces of the teeth", "The tongue and cheeks", "Between teeth and the back teeth", "Only the top surfaces of teeth"],
        answerIndex: 2,
        explanation: "The places with most leftover dirt are between teeth and the back teeth (磨き残しが多い場所は、歯と歯のあいだや奥の歯である)."
      },
      {
        q: "Why is it better to see a dentist before pain appears?",
        choices: ["Treatment becomes shorter and cheaper", "The pain disappears at once", "No brushing is needed afterwards", "Dentists give free medicine"],
        answerIndex: 0,
        explanation: "Once pain appears, treatment drags on; early checkups mean short treatment and low cost (治療は短くて済むし、費用も安く抑えられる)."
      },
      {
        q: "What do more dentists emphasize about brushing?",
        choices: ["Brushing longer and faster", "The quality of brushing over the time spent", "Buying expensive toothbrushes", "Avoiding all sweets completely"],
        answerIndex: 1,
        explanation: "More dentists say quality of brushing matters more than time (磨く時間より、磨く質が大事だという歯科医も増えている)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-95 — Manga in libraries
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-95",
    title: "図書館[としょかん]で漫画[まんが]を借[か]りる",
    titleReading: "としょかんでまんがをかりる",
    level: "N3",
    summary: "Why public libraries now offer manga corners, the value and limits of manga as reading, and how to borrow popular titles politely.",
    estMinutes: 4,
    tags: ["manga", "library", "reading"],
    body: [
      "「図書館[としょかん]で漫画[まんが]を借[か]りるのは、ちゃんとした読書[どくしょ]ではない」と思[おも]っている人[ひと]はいないだろうか。実[じつ]は、最近[さいきん]の公立[こうりつ]図書館[としょかん]には、漫画[まんが]のコーナーが設[もう]けられることが増[ふ]えている。漫画[まんが]は子[こ]どもから大人[おとな]まで幅広[はばひろ]い世代[せだい]に読[よ]まれており、学習[がくしゅう]漫画[まんが]や医療[いりょう]を題材[だいざい]にした作品[さくひん]など、内容[ないよう]が充実[じゅうじつ]したものも多[おお]い。図書館側[としょかんがわ]の考[かんが]えによると、漫画[まんが]は読書[どくしょ]への入[い]り口[ぐち]として効果的[こうかてき]だという。",
      "もちろん、漫画[まんが]ばかり読[よ]んでいると、漢字[かんじ]の多[おお]い文章[ぶんしょう]に慣[な]れる機会[きかい]が減[へ]るという指摘[してき]もある。だからといって、漫画[まんが]が悪[わる]いというわけではない。絵[え]と文字[もじ]が組[く]み合[あ]わさることで、想像力[そうぞうりょく]が育[はぐく]まれるし、難[むずか]しいテーマでも分[わ]かりやすく理解[りかい]できる。実際[じっさい]、歴史[れきし]の本[ほん]をそのまま読[よ]むより、歴史[れきし]漫画[まんが]のほうが記憶[きおく]に残[のこ]ったという体験[たいけん]を持[も]つ人[ひと]もいるのではないだろうか。",
      "利用[りよう]の仕方[しかた]には注意[ちゅうい]も必要[ひつよう]だ。人気[にんき]のある漫画[まんが]は直[ただ]ちに貸[か]し出[だ]し中[ちゅう]になってしまうので、予約[よやく]制度[せいど]を使[つか]うとよい。また、貸[か]し出[だ]し期間[きかん]を守[まも]り、ページを折[お]ったり汚[よご]したりしないように大切[たいせつ]に扱[あつ]かいたい。図書館[としょかん]は誰[だれ]でも利用[りよう]できる貴重[きちょう]な場所[ばしょ]だ。自分[じぶん]の好[この]みに合[あ]う漫画[まんが]を見付[みつ]けて、読書[どくしょ]の世界[せかい]を広[ひろ]げてみてはどうだろう。"
    ],
    translation: [
      "Is there no one who thinks that borrowing manga at a library is not \"proper reading\"? In fact, recently, manga corners are increasingly set up in public libraries. Manga is read by a wide range of generations from children to adults, and many works have rich content, such as study manga or works themed on medicine. According to the libraries' thinking, manga is effective as an entrance to reading.",
      "Of course, there is also the criticism that if you read only manga, the chances to get used to sentences with many kanji decrease. But that does not mean manga is bad. Because pictures and letters are combined, imagination is cultivated, and even difficult themes can be understood easily. In fact, isn't there someone whose experience is that a historical manga stayed in memory more than reading a history book as it is?",
      "Care is also needed in how to use the library. Popular manga immediately become on loan, so it is good to use the reservation system. Also, keep the loan period and treat the books carefully so as not to fold or dirty the pages. The library is a precious place anyone can use. How about finding manga that suits your taste and widening your world of reading?"
    ],
    questions: [
      {
        q: "Why are manga corners increasing in public libraries?",
        choices: ["Because manga is cheaper than other books", "Because manga attracts all ages and can be an entrance to reading", "Because libraries must fill empty shelves", "Because publishers pay libraries"],
        answerIndex: 1,
        explanation: "Manga is read by wide generations and is effective as an entrance to reading (読書への入り口として効果的だという)."
      },
      {
        q: "What criticism of manga is mentioned in the passage?",
        choices: ["It damages children's eyes", "It makes libraries too noisy", "Reading only manga reduces chances to get used to kanji-heavy sentences", "It costs libraries too much money"],
        answerIndex: 2,
        explanation: "There is criticism that reading only manga reduces chances to get used to sentences with many kanji (漢字の多い文章に慣れる機会が減るという指摘もある)."
      },
      {
        q: "What does the writer say manga can do?",
        choices: ["It has no value as reading", "Pictures and text together cultivate imagination", "Only adults should read manga", "Manga should replace all books"],
        answerIndex: 1,
        explanation: "Combining pictures and letters cultivates imagination and helps understand difficult themes (想像力が育まれるし、難しいテーマでも分かりやすく理解できる)."
      },
      {
        q: "What should users do when a popular manga is already on loan?",
        choices: ["Fold the pages to mark their place", "Borrow many copies at once", "Keep it past the due date", "Use the reservation system"],
        answerIndex: 3,
        explanation: "Popular manga are soon on loan, so use the reservation system (予約制度を使うとよい)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-96 — Hotel etiquette
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-96",
    title: "宿泊[しゅくはく]施設[しせつ]でのマナー",
    titleReading: "しゅくはくしせつでのマナー",
    level: "N3",
    summary: "Manners at hotels and inns: keeping quiet, bath rules, not taking fixtures home, and small gestures that lighten the staff's burden.",
    estMinutes: 5,
    tags: ["travel", "etiquette", "hotels"],
    body: [
      "旅行[りょこう]が好[す]きな人[ひと]にとって、ホテルや旅館[りょかん]での一夜[いちや]は楽[たの]しみの一[ひと]つだ。しかし、宿泊[しゅくはく]施設[しせつ]は自宅[じたく]ではないので、守[まも]るべきマナーがある。まず、部屋[へや]の中[なか]で大声[おおごえ]で話[はな]したり、夜遅[よるおそ]くまで騒[さわ]いだりするのは避[さ]けたい。壁[かべ]が薄[うす]い施設[しせつ]も多[おお]く、隣[となり]の部屋[へや]の客[きゃく]の迷惑[めいわく]になる。また、備[び]え付[つ]けの物[もの]を持[も]ち帰[かえ]るのは、たとえ小[ちい]さなものであっても盗[ぬす]みになってしまう。",
      "温泉[おんせん]や大浴場[だいよくじょう]がある施設[しせつ]では、さらに注意[ちゅうい]が必要[ひつよう]だ。入[はい]る前[まえ]に必[かなら]ず体[からだ]を洗[あら]うこと、タオルをお湯[ゆ]に入[い]れないことは、多[おお]くの人[ひと]が知[し]っている基本[きほん]だが、意外[いがい]と守[まも]られていない。長時間[ちょうじかん]お湯[ゆ]に浸[ひた]かりすぎると、体調[たいちょう]を崩[くず]す人[ひと]もいるので、適度[てきど]な時間[じかん]で出[で]たほうがよい。飲酒[いんしゅ]した後[あと]に入浴[にゅうよく]するのは、危険[きけん]なのでやめるべきだ。",
      "清掃[せいそう]スタッフへの配慮[はいりょ]も忘[わす]れたくない。ゴミをまとめて捨[す]てる、布[ふ]団[とん]を台[だい]の上[うえ]に置[お]くといった小[ちい]さな心遣[こころぐ]いが、働[はたら]く人[ひと]の負担[ふたん]を減[へ]らす。お世話[せわ]になった感謝[かんしゃ]を込[こ]めて、部屋[へや]を出[で]るとき「お世話[せわ]になりました」と一[ひと]言[こと]言[い]うだけでも、気持[きも]ちがよいものだ。マナーを守[まも]ることで、お互[たが]いが気持[きも]ちよく過[す]ごせる。それは旅[たび]の思[おも]い出[で]をより良[よ]いものにしてくれるはずだ。"
    ],
    translation: [
      "For people who like traveling, a night at a hotel or inn is one of the pleasures. However, lodging facilities are not your home, so there are manners to follow. First, you should avoid talking loudly in the room or making noise until late at night. Many facilities have thin walls, and you would bother the guests in the next room. Also, taking the fixtures back home, even small ones, counts as theft.",
      "At facilities with hot springs or large public baths, more care is needed. Washing your body before entering and not putting towels into the hot water are basics that many people know, but surprisingly they are not always followed. Since some people feel sick from soaking too long, it is better to leave within a moderate time. You should not bathe after drinking alcohol, because it is dangerous.",
      "We should also not forget consideration for the cleaning staff. Small gestures such as gathering the trash together and putting the futon on the platform reduce the burden on the workers. Even just saying \"Thank you for everything\" when leaving the room, with gratitude, feels pleasant. By keeping manners, both sides can spend their time comfortably. That should make your travel memories even better."
    ],
    questions: [
      {
        q: "Why should guests avoid making noise late at night?",
        choices: ["Because the walls are thin and it bothers guests in the next room", "Because rooms are too small", "Because the staff cannot sleep", "Because it damages the furniture"],
        answerIndex: 0,
        explanation: "Many facilities have thin walls, and noise troubles the guests in the next room (壁が薄い施設も多く、隣の部屋の客の迷惑になる)."
      },
      {
        q: "What happens if you take the fixtures home?",
        choices: ["Nothing special happens", "You must pay a fine at checkout", "It counts as theft even for small items", "It is allowed once per stay"],
        answerIndex: 2,
        explanation: "Taking fixtures home, even small ones, becomes theft (たとえ小さなものであっても盗みになってしまう)."
      },
      {
        q: "What is basic bath etiquette at such facilities?",
        choices: ["Bathe quickly with a towel in the water", "Wash your body before entering and keep towels out of the water", "Soak for as long as possible", "Enter right after drinking alcohol"],
        answerIndex: 1,
        explanation: "Washing before entering and keeping towels out of the water are the basics (入る前に必ず体を洗うこと、タオルをお湯に入れないことは基本だ)."
      },
      {
        q: "Which small gesture lightens the staff's burden?",
        choices: ["Leaving trash scattered around", "Hiding used towels in the closet", "Making the bed higher", "Gathering trash together and putting the futon on the platform"],
        answerIndex: 3,
        explanation: "Gathering trash and placing the futon on the platform reduce the workers' burden (ゴミをまとめて捨てる、布団を台の上に置くといった小さな心遣い)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-97 — Urban wildlife
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-97",
    title: "都会[とかい]に現[あらわ]れる野生動物[やせいどうぶつ]",
    titleReading: "とかいにあらわれるやせいどうぶつ",
    level: "N3",
    summary: "Why wild animals now appear in cities, the damage and accidents they cause, and how residents can gather information and avoid trouble.",
    estMinutes: 5,
    tags: ["nature", "cities", "safety"],
    body: [
      "ニュースを見[み]ると、「市街地[しがいち]でクマが見[み]られた」「イノシシが店[みせ]に突[つ]っ込[こ]んだ」といった報道[ほうどう]が増[ふ]えているように感[かん]じる。野生動物[やせいどうぶつ]が人[ひと]の生活圏[せいかつけん]に現[あらわ]れる理由[りゆう]は、山[やま]の中[なか]の食[た]べ物[もの]が減[へ]ったことや、人間[にんげん]が山[やま]に近[ちか]い場所[ばしょ]まで住[す]む範囲[はんい]を広[ひろ]げたことだと言[い]われている。ゴミや畑[はたけ]の作物[さくもつ]は、動物[どうぶつ]たちにとって魅力的[みりょくてき]なエサである。",
      "彼[かれ]らが街[まち]に来[く]ると、事故[じこ]や農作物[のうさくもつ]への被害[ひがい]が出[で]る。クマに遭遇[そうぐう]してけがをした人[ひと]もいれば、ペットが襲[おそ]われた例[れい]もある。だからといって、動物[どうぶつ]を害[がい]するだけの解決策[かいけつさく]は好[この]ましくない。専門家[せんもんか]によると、動物[どうぶつ]を追[お]い払[はら]うだけでなく、エサにならないようにゴミを管理[かんり]することや、街[まち]と山[やま]の境目[さかいめ]を整備[せいび]することが大切[たいせつ]だという。",
      "私[わたし]たちにできることは、まず情報[じょうほう]を集[あつ]めることだ。役所[やくしょ]の出[だ]す注意[ちゅうい]を確認[かくにん]し、出没[しゅつぼつ]情報[じょうほう]を聞[き]いたら、その時間帯[じかんたい]や場所[ばしょ]を避[さ]ける。朝[あさ]や夕方[ゆうがた]は動物[どうぶつ]が動[うご]きやすい時間[じかん]なので、鈴[すず]を付[つ]けて音[おと]を出[だ]しながら歩[ある]くことも効果的[こうかてき]だ。野生動物[やせいどうぶつ]は、人間[にんげん]を避[さ]ける傾向[けいこう]がある。音[おと]を出[だ]して存在[そんざい]を知[し]らせれば、多[おお]くの場合[ばあい]、相[あい]手[て]は逃[に]げてくれるはずだ。"
    ],
    translation: [
      "Watching the news, it feels that reports such as \"a bear was seen in the city area\" or \"a boar charged into a shop\" are increasing. It is said that the reasons wild animals appear in human living areas are that food in the mountains has decreased and humans have widened the range where they live to places near the mountains. Garbage and field crops are attractive food for the animals.",
      "When they come to town, accidents and damage to crops occur. There are people who were injured after encountering bears, and there are also examples of pets being attacked. But solutions that merely harm the animals are not desirable. According to experts, it is important not only to drive the animals away but also to manage garbage so it does not become food, and to maintain the border between town and mountain.",
      "What we can do is, first, gather information. Check the notices issued by local offices, and if you hear information about appearances, avoid that time of day and place. Morning and evening are times when animals move easily, so it is also effective to walk while making sound with a bell. Wild animals tend to avoid humans. If you announce your presence with sound, in most cases the animal will run away."
    ],
    questions: [
      {
        q: "According to the passage, why do wild animals appear near human living areas?",
        choices: ["They have escaped from zoos", "Mountain food has decreased and human living areas have expanded", "They like city lights", "Hunters have disappeared"],
        answerIndex: 1,
        explanation: "Food in the mountains decreased and humans expanded where they live, so animals appear (山の中の食べ物が減ったことや、人間が…住む範囲を広げたこと)."
      },
      {
        q: "What do experts say is important besides driving animals away?",
        choices: ["Feeding them so they stay calm", "Only building taller fences", "Managing garbage so it does not become food and maintaining the town-mountain border", "Removing all trees from cities"],
        answerIndex: 2,
        explanation: "Experts stress garbage management and maintaining the town-mountain border (ゴミを管理することや、街と山の境目を整備することが大切)."
      },
      {
        q: "What should you do when appearance information is announced?",
        choices: ["Go and watch the animal", "Post about it online", "Call the police at once", "Avoid that time of day and place"],
        answerIndex: 3,
        explanation: "If you hear appearance information, avoid that time and place (出没情報を聞いたら、その時間帯や場所を避ける)."
      },
      {
        q: "Why is walking with a bell effective?",
        choices: ["Animals are drawn to loud sounds", "Sound announces your presence and wild animals tend to avoid humans", "Bells scare away pets", "Sound attracts other tourists"],
        answerIndex: 1,
        explanation: "Wild animals tend to avoid humans, so announcing your presence with sound makes them flee (野生動物は人間を避ける傾向がある。音を出して存在を知らせれば…逃げてくれる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-98 — Secondhand shops
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-98",
    title: "中古[ちゅうこ]品[ひん]を買[か]う時代[じだい]",
    titleReading: "ちゅうこひんをかうじだい",
    level: "N3",
    summary: "Why secondhand goods have become popular: saving money, environmental benefits, the joy of tidying up, and care needed in online trades.",
    estMinutes: 4,
    tags: ["shopping", "environment", "economy"],
    body: [
      "以前[いぜん]は、中古[ちゅうこ]品[ひん]を買[か]うことには抵抗[ていこう]を感[かん]じる人[ひと]が多[おお]かった。しかし最近[さいきん]は、リサイクルショップやネットのフリーマーケットを利用[りよう]する人[ひと]が大幅[おおはば]に増[ふ]えた。新品[しんぴん]より安[やす]く手[て]に入[はい]るうえ、状態[じょうたい]のよい品[しな]も多[おお]い。若[わか]い世代[せだい]を中心[ちゅうしん]に、「物[もの]を大切[たいせつ]に長[なが]く使[つか]う」という考[かんが]え方[かた]を見直[みなお]す動[うご]きが広[ひろ]がっている。",
      "中古[ちゅうこ]品[ひん]が選[えら]ばれる理由[りゆう]は、節約[せつやく]だけではない。環境[かんきょう]への意識[いしき]も大[おお]きい。新品[しんぴん]を作[つく]れば資源[しげん]を使[つか]い、輸送[ゆそう]の過程[かてい]で二酸化炭素[にさんかたんそ]も出[で]る。中古[ちゅうこ]の品[しな]を買[か]えば、その分[ぶん]、環境[かんきょう]への負担[ふたん]を減[へ]らすことができる。また、「もう使[つか]わなくなった物[もの]を売[う]る」という体験[たいけん]は、片付[かたづ]けのきっかけにもなり、家[いえ]の中[なか]がすっきりするという利点[りてん]もある。",
      "ただし、注意[ちゅうい]すべき点[てん]もある。ネットでの個人[こじん]間[かん]の取引[とりひき]は、商品[しょうひん]の状態[じょうたい]について売[う]り手[て]と買[か]い手[て]の認識[にんしき]が違[ちが]うと、トラブルになりやすい。動[うご]かない電化製品[でんかせいひん]などを買[か]ってしまわないように、説明[せつめい]文[ぶん]をよく読[よ]み、質問[しつもん]があれば聞[き]いてから買[か]うべきだ。店[みせ]で買[か]う場合[ばあい]は、動作[どうさ]の確認[かくにん]をさせてくれることも多[おお]い。上手[じょうず]に利用[りよう]すれば、中古[ちゅうこ]品[ひん]はお得[とく]で賢[かしこ]い選択[せんたく]だと言[い]えるだろう。"
    ],
    translation: [
      "In the past, many people felt resistance to buying secondhand goods. However, recently, the number of people using recycle shops or internet flea markets has greatly increased. Goods are cheaper to get than new ones, and many are in good condition. Centering on the younger generation, a movement to reconsider the idea of \"using things carefully for a long time\" is spreading.",
      "The reasons secondhand goods are chosen are not only saving money. Awareness of the environment is also a big factor. Making new goods uses resources and produces carbon dioxide in the transport process. If you buy used goods, you can reduce the burden on the environment by that much. Also, the experience of \"selling things you no longer use\" becomes a trigger for tidying up, with the advantage that the home becomes neat and tidy.",
      "However, there are points to be careful about. In individual trades on the internet, if the seller and the buyer recognize the condition of the goods differently, trouble easily occurs. To avoid buying electric appliances that do not work, you should read the description carefully and ask questions before buying. When buying at a shop, they often let you check the operation. Used skillfully, secondhand goods can be called an advantageous and wise choice."
    ],
    questions: [
      {
        q: "How have attitudes toward secondhand goods changed?",
        choices: ["They used to be resisted, but now many more people use recycle shops and internet flea markets", "They have never been popular", "Only collectors buy used goods", "New goods have become unpopular"],
        answerIndex: 0,
        explanation: "Resistance was common before, but the number of recycle-shop and flea-market users has greatly increased (以前は…抵抗を感じる人が多かった。しかし…大幅に増えた)."
      },
      {
        q: "Besides saving money, why are secondhand goods chosen?",
        choices: ["They save space at home", "They are always newer", "They reduce the burden on the environment", "They make shopping faster"],
        answerIndex: 2,
        explanation: "Buying used goods reduces the environmental burden compared with making new ones (その分、環境への負担を減らすことができる)."
      },
      {
        q: "What advantage does selling unused items bring?",
        choices: ["It creates more trash", "It raises taxes", "It makes moving harder", "It becomes a trigger for tidying up and makes the home neat"],
        answerIndex: 3,
        explanation: "Selling unused things triggers tidying up and makes the home tidy (片付けのきっかけにもなり、家の中がすっきりする)."
      },
      {
        q: "What should buyers do in online individual trades?",
        choices: ["Trust every description", "Pay without checking anything", "Buy only from strangers at night", "Read the description carefully and ask questions before buying"],
        answerIndex: 3,
        explanation: "Read the description carefully and ask before buying to avoid trouble (説明文をよく読み、質問があれば聞いてから買うべきだ)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-99 — Fireworks festivals
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-99",
    title: "花火[はなび]大会[たいかい]の夜[よる]",
    titleReading: "はなびたいかいのよる",
    level: "N3",
    summary: "Summer fireworks festivals: their long history, the safety measures and rules at crowded venues, and efforts to keep the tradition alive.",
    estMinutes: 5,
    tags: ["festivals", "summer", "culture"],
    body: [
      "夏[なつ]の風物詩[ふうぶつし]といえば、夜空[よぞら]に咲[さ]く大輪[たいりん]の花火[はなび]だ。日本[にほん]の花火[はなび]の歴史[れきし]は古[ふる]く、江戸時代[えどじだい]にはすでに川[かわ]のほとりで花火[はなび]を楽[たの]しむ習慣[しゅうかん]があったとされている。現在[げんざい]でも、夏[なつ]になると各地[かくち]で花火大会[はなびたいかい]が開[ひら]かれ、何万人[なんまんにん]という見物客[けんぶつきゃく]が集[あつ]まる。浴衣[ゆかた]を着[き]て、屋台[やたい]の食[た]べ物[もの]を楽[たの]しみながら、空[そら]を見上[みあ]げる時間[じかん]は、多[おお]くの人[ひと]にとって夏[なつ]の思[おも]い出[で]となっている。",
      "花火大会[はなびたいかい]の運営[うんえい]には、多[おお]くの工夫[くふう]と安全[あんぜん]対策[たいさく]が要[い]る。会場[かいじょう]の周[まわ]りは人[ひと]で混雑[こんざつ]するので、警備員[けいびいん]が配置[はいち]され、交通[こうつう]整理[せいり]が行[おこな]われる。花火[はなび]の打[う]ち上[あ]げには、火[ひ]を扱[あつか]う以上[いじょう]、危険[きけん]が伴[ともな]う。だから、打[う]ち上[あ]げ場所[ばしょ]から一定[いってい]の距離[きょり]を取[と]り、指定[してい]されたエリア内[ない]で見学[けんがく]するよう、案内[あんない]が出[だ]される。近年[きんねん]は、騒音[そうおん]や動物[どうぶつ]への影響[えいきょう]を心配[しんぱい]する声[こえ]もあり、開始[かいし]時間[じかん]を早[はや]める大会[たいかい]も出[で]てきた。",
      "また、少子化[しょうしか]や人手不足[ひとでぶそく]の影響[えいきょう]で、花火大会[はなびたいかい]を中止[ちゅうし]したり規模[きぼ]を縮小[しゅくしょう]したりする自治体[じちたい]も増[ふ]えている。そこで、企業[きぎょう]の協賛金[きょうさんきん]やクラウドファンディングで資金[しきん]を集[あつ]める試[こころ]みも行[おこな]われている。花火[はなび]は一瞬[いっしゅん]で消[き]えてしまうからこそ美[うつく]しい、と言[い]われる。その一瞬[いっしゅん]を守[まも]るためには、見[み]る側[がわ]の私[わたし]たちが、会場[かいじょう]のルールを守[まも]り、運営[うんえい]に協力[きょうりょく]する姿勢[しせい]を持[も]つことも大切[たいせつ]だろう。"
    ],
    translation: [
      "Speaking of the symbols of summer, it is the great fireworks blooming in the night sky. The history of Japanese fireworks is old; it is said that already in the Edo period there was a custom of enjoying fireworks by the rivers. Even now, when summer comes, fireworks festivals are held in various places, and tens of thousands of spectators gather. The time of looking up at the sky while wearing a yukata and enjoying food from the stalls has become a summer memory for many people.",
      "Running a fireworks festival requires much ingenuity and safety measures. Around the venue is crowded with people, so guards are placed and traffic control is carried out. Launching fireworks involves danger, since fire is handled. Therefore, notices are issued telling spectators to keep a certain distance from the launch site and to watch within the designated areas. In recent years there are also voices worried about noise and the effects on animals, and some festivals have moved their start time earlier.",
      "Also, influenced by the declining birthrate and labor shortage, the number of municipalities that cancel fireworks festivals or reduce their scale is growing. Therefore, attempts to raise funds through corporate sponsorship or crowdfunding are also being made. It is said that fireworks are beautiful precisely because they vanish in an instant. To protect that instant, it is probably also important for us, the viewers, to keep the venue rules and hold an attitude of cooperating with the operation."
    ],
    questions: [
      {
        q: "What custom is said to have existed in the Edo period?",
        choices: ["Watching fireworks from boats", "Enjoying fireworks by the rivers", "Banning fireworks in cities", "Holding fireworks only at castles"],
        answerIndex: 1,
        explanation: "In the Edo period there was already a custom of enjoying fireworks by rivers (江戸時代にはすでに川のほとりで花火を楽しむ習慣があった)."
      },
      {
        q: "What kind of notice is issued to spectators for safety?",
        choices: ["Stand near the launch site", "Bring your own fireworks", "Keep a distance from the launch site and watch within designated areas", "Swim during the show"],
        answerIndex: 2,
        explanation: "Notices tell people to keep distance from the launch site and watch in designated areas (打ち上げ場所から一定の距離を取り、指定されたエリア内で見学するよう)."
      },
      {
        q: "Why have some festivals moved their start time earlier?",
        choices: ["To let the staff finish earlier", "Because of worries about noise and effects on animals", "Because fireworks are cheaper in daytime", "Because of the summer heat"],
        answerIndex: 1,
        explanation: "Some festivals start earlier due to worries about noise and effects on animals (騒音や動物への影響を心配する声もあり、開始時間を早める大会も出てきた)."
      },
      {
        q: "How are some municipalities trying to keep their festivals alive?",
        choices: ["Canceling them forever", "Moving the festivals abroad", "Charging admission to children", "Raising funds through corporate sponsorship or crowdfunding"],
        answerIndex: 3,
        explanation: "Funds are raised via sponsorship money and crowdfunding (企業の協賛金やクラウドファンディングで資金を集める試みも行われている)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-100 — Letters in a digital world
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-100",
    title: "デジタル時代[じだい]の手紙[てがみ]",
    titleReading: "デジタルじだいのてがみ",
    level: "N3",
    summary: "In the age of instant messages, handwritten letters are being reappraised: their calm, lasting charm, and how to use both wisely.",
    estMinutes: 5,
    tags: ["communication", "culture", "digital"],
    body: [
      "今[いま]では、連絡[れんらく]はほとんどスマートフォンで済[す]む。メッセージなら一瞬[いっしゅん]で届[とど]くし、写真[しゃしん]や動画[どうが]も簡単[かんたん]に送[おく]れる。そんな時代[じだい]だからこそ、手紙[てがみ]を書[か]く楽[たの]しさが見直[みなお]されている。若[わか]い人[ひと]たちの間[あいだ]では、年賀状[ねんがじょう]や暑中見舞[しょちゅうみま]いだけではなく、日常[にちじょう]の出[で]来[き]事[ごと]をつづった手紙[てがみ]を友[とも]達[だち]に送[おく]る人[ひと]も出[で]てきた。文字[もじ]を丁寧[ていねい]に書[か]くことには、機械[きかい]にはない温[あたた]かさがある。",
      "手紙[てがみ]のよいところは、時間[じかん]をかけて気持[きも]ちを整理[せいり]できる点[てん]だ。スマホのメッセージは、すぐに返信[へんしん]しなければという焦[あせ]りを生[う]みやすい。その点[てん]、手紙[てがみ]なら、自分[じぶん]の言葉[ことば]をじっくり選[えら]び、相[あい]手[て]のことを考[かんが]えながら書[か]ける。また、書[か]いた手紙[てがみ]は形[かたち]として残[のこ]る。何年[なんねん]もたってから読[よ]み返[かえ]すと、当時[とうじ]の自分[じぶん]や相[あい]手[て]のことを思[おも]い出[だ]し、不思議[ふしぎ]な感動[かんどう]を与[あた]えてくれる。",
      "ただ、手紙[てがみ]には手間[てま]がかかるという事実[じじつ]もある。切手[きって]を買[か]って、ポストまで行[い]って、返事[へんじ]を待[ま]つ。忙[いそが]しい現代人[げんだいじん]には負担[ふたん]に感[かん]じるかもしれない。だから、手紙[てがみ]もデジタルも、どちらが優[すぐ]れているという話[はなし]ではない。用件[ようけん]はメールで、感謝[かんしゃ]やお祝[いわ]いの気持[きも]ちは手紙[てがみ]で、と使[つか]い分[わ]ける人[ひと]が増[ふ]えている。伝[つた]え方[かた]を選[えら]ぶ自由[じゆう]を持[も]っているのは、便利[べんり]な時代[じだい]に生[い]きる私[わたし]たちの特権[とっけん]だと言[い]えるのではないだろうか。"
    ],
    translation: [
      "Nowadays, most contact is handled with a smartphone. Messages arrive in an instant, and photos and videos can be sent easily. Precisely because of such an age, the joy of writing letters is being reappraised. Among young people, not only New Year's cards or midsummer greetings—there have also appeared people who send friends letters describing everyday events. Writing characters carefully has a warmth that machines do not have.",
      "The good point of letters is that you can take time to organize your feelings. Smartphone messages easily create the impatience of having to reply at once. In that respect, with letters you can calmly choose your own words and write while thinking of the other person. Also, a written letter remains as a form. If you read it again years later, you remember yourself and the other person of that time, and it gives you a mysterious emotion.",
      "However, there is also the fact that letters take trouble. You buy a stamp, go to the postbox, and wait for a reply. For busy modern people this may feel like a burden. Therefore, it is not a matter of which is superior, letters or digital. The number of people who use them separately—business matters by e-mail, feelings of gratitude or celebration by letter—is increasing. Having the freedom to choose how to convey things is perhaps the privilege of us who live in a convenient era."
    ],
    questions: [
      {
        q: "Why is the joy of writing letters being reappraised now?",
        choices: ["Because letters are cheaper", "Because precisely in an instant-message age, the slower joy of letters is being valued again", "Because post offices are new", "Because smartphones are banned in Japan"],
        answerIndex: 1,
        explanation: "Precisely because contact is instant now, the joy of writing letters is being seen afresh (そんな時代だからこそ、手紙を書く楽しさが見直されている)."
      },
      {
        q: "What advantage do letters have over smartphone messages?",
        choices: ["They arrive faster than e-mail", "They need no address", "They let you organize feelings calmly and remain as a keepsake", "They are always shorter"],
        answerIndex: 2,
        explanation: "Letters let you organize feelings over time and remain as a physical form (時間をかけて気持ちを整理できる点だ…書いた手紙は形として残る)."
      },
      {
        q: "What happens when you read an old letter again years later?",
        choices: ["It proves the postage cost", "It reminds you of the past and gives a mysterious emotion", "It can be sold for money", "It replaces a diary"],
        answerIndex: 1,
        explanation: "Reading an old letter again brings back memories and a mysterious emotion (当時の自分や相手のことを思い出し、不思議な感動を与えてくれる)."
      },
      {
        q: "How are more people dividing the use of letters and digital tools?",
        choices: ["Letters for everything", "Letters only for bills", "Only digital messages now", "Business matters by e-mail, gratitude and congratulations by letter"],
        answerIndex: 3,
        explanation: "People use them separately: business by e-mail, thanks and celebrations by letter (用件はメールで、感謝やお祝いの気持ちは手紙で、と使い分ける)."
      }
    ]
  }
];
