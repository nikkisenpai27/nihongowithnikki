import type { ReadingPassage } from "@/lib/types";

// N3 reading passages set G (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN3G: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n3-61 — Studying abroad
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-61",
    title: "留学[りゅうがく]がもたらすもの",
    titleReading: "りゅうがくがもたらすもの",
    level: "N3",
    summary: "The language and friendship benefits of studying abroad, the trap of playing instead of studying, and the importance of goals and financial planning.",
    estMinutes: 4,
    tags: ["studying abroad", "language learning"],
    body: [
      "外国[がいこく]の大学[だいがく]や語学[ごがく]学校[がっこう]で勉強[べんきょう]する留学[りゅうがく]は、若[わか]い人[ひと]だけでなく、社会[しゃかい]人[じん]にも人気[にんき]が高[たか]い。留学[りゅうがく]の最大[さいだい]のメリットは、なんといってもその土地[とち]で生活[せいかつ]しながら言語[げんご]を学[まな]べることだ。教科書[きょうかしょ]だけでは学[まな]べない生[なま]の表現[ひょうげん]や発音[はつおん]を、日々[ひび]の会話[かいわ]の中[なか]で吸収[きゅうしゅう]することができる。さらに、留学生[りゅうがくせい]という立場[たちば]を利用[りよう]すれば、世界中[せかいじゅう]から来[き]た同[おな]じ年代[ねんだい]の人[ひと]たちと知[し]り合[あ]う機会[きかい]も多[おお]い。",
      "しかし、留学[りゅうがく]は旅[たび]ではなく、あくまでも学[まな]びの場[ば]である。遊[あそ]びに逃[に]げてしまうと、帰国[きこく]した時[とき]に何[なに]も残[のこ]らない。実際[じっさい]、現地[げんち]で日本人[にほんじん]同士[どうし]ばかりで集[あつ]まってしまい、現地[げんち]の言語[げんご]が上達[じょうたつ]しないまま帰[かえ]ってしまう人[ひと]もいるという。それを避[さ]けるためには、最初[さいしょ]から目標[もくひょう]を決[き]めておき、それに向[む]かって計画[けいかく]的[てき]に学[まな]ぶ姿勢[しせい]が大切[たいせつ]だ。",
      "もう一[ひと]つ、忘[わす]れてはならないのは費用[ひよう]だ。海外[かいがい]での生活[せいかつ]には多[おお]くのお金[かね]がかかる。奨学金[しょうがくきん]や現地[げんち]でのアルバイトで補[おぎな]うことはできるが、安心[あんしん]できる財政[ざいせい]計画[けいかく]が必要[ひつよう]だ。留学[りゅうがく]は人[ひと]を成長[せいちょう]させる絶好[ぜっこう]の機会[きかい]だが、それは準備[じゅんび]があってこそ実現[じつげん]するものだ。機会[きかい]を最大限[さいだいげん]に活[いか]すかどうかは、結局[けっきょく]、本人[ほんにん]の意識[いしき]次第[しだい]なのである。"
    ],
    translation: [
      "Studying abroad at foreign universities or language schools is popular not only among young people but also among working adults. The greatest merit of studying abroad is, above all, being able to learn the language while living in that place. Natural expressions and pronunciation that cannot be learned from textbooks alone can be absorbed in everyday conversation. Furthermore, by using the position of an international student, there are many chances to get to know people of the same generation who have come from around the world.",
      "However, studying abroad is not a trip; it is, after all, a place of learning. If you escape into play, nothing will remain when you return home. In fact, it is said that some people gather only with other Japanese people in the host country and return without their local language improving. To avoid this, an attitude of setting goals from the start and studying systematically toward them is important.",
      "One more thing that must not be forgotten is the cost. Living overseas takes a lot of money. It is possible to supplement it with scholarships or part-time jobs in the host country, but a financial plan you can rely on is necessary. Studying abroad is a superb opportunity for personal growth, but it only materializes with preparation. Whether the opportunity is used to the fullest is, in the end, up to the person's own awareness."
    ],
    questions: [
      {
        q: "What is described as the greatest merit of studying abroad?",
        choices: ["Lower tuition than at home", "Learning the language while living in the place and absorbing natural expressions", "Having more free time for travel", "Getting a job automatically"],
        answerIndex: 1,
        explanation: "Living in the place lets you absorb real expressions and pronunciation not found in textbooks (その土地で生活しながら言語を学べる…教科書だけでは学べない生の表現や発音)."
      },
      {
        q: "Why do some students return home without their language improving?",
        choices: ["The classes are too advanced", "They gather only with other Japanese people", "They study too much", "The local people are unfriendly"],
        answerIndex: 0,
        explanation: "Some cluster with fellow Japanese and return without progress (現地で日本人同士ばかりで集まってしまい、現地の言語が上達しないまま帰ってしまう)."
      },
      {
        q: "What does the author recommend to avoid that trap?",
        choices: ["Choosing the cheapest country", "Staying only one month", "Setting goals from the start and studying systematically", "Avoiding all Japanese people strictly forever"],
        answerIndex: 2,
        explanation: "Setting goals at the beginning and studying in a planned way is important (最初から目標を決めておき、それに向かって計画的に学ぶ姿勢が大切だ)."
      },
      {
        q: "What is said about the financial side of studying abroad?",
        choices: ["Scholarships cover everything", "It is always cheap", "Money is unnecessary", "Scholarships and part-time jobs can help, but a solid financial plan is needed"],
        answerIndex: 3,
        explanation: "Costs are high; scholarships or part-time work can supplement them, but a trustworthy financial plan is required (奨学金や現地でのアルバイトで補うことはできるが、安心できる財政計画が必要だ)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-62 — Apartment pets
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-62",
    title: "ペットと一緒[いっしょ]に住[す]むということ",
    titleReading: "ぺっとといっしょにすむということ",
    level: "N3",
    summary: "Pets becoming family-like companions in pet-friendly housing, the rules, noise and cost issues involved, and the lifelong responsibility of ownership.",
    estMinutes: 5,
    tags: ["apartment pets", "housing"],
    body: [
      "最近[さいきん]、「ペット可[か]」の物件[ぶっけん]が増[ふ]え、アパートやマンションでもペットと暮[く]らせるようになった。独[どく]身[しん]の高齢者[こうれいしゃ]や、子[こ]どもがいない世帯[せたい]にとって、ペットは家族[かぞく]のような存在[そんざい]になりつつある。動物[どうぶつ]と接[せっ]することでストレスが減[へ]ったと感[かん]じる人[ひと]も多[おお]く、健康[けんこう]面[めん]での効果[こうか]も研究[けんきゅう]されている。ただし、住[す]まいでペットを飼[か]うには、考[かんが]えるべきことがいくつもある。",
      "まず、賃貸[ちんたい]物件[ぶっけん]では、飼[か]ってよい動物[どうぶつ]の種類[しゅるい]や数[かず]が細[ほそ]かく決[き]められている場合[ばあい]がある。鳥[とり]の鳴[な]き声[ごえ]や犬[いぬ]の足音[あしおと]が、近隣[きんりん]の住民[じゅうみん]の迷惑[めいわく]になることもあるからだ。また、引[ひ]っ越[こ]しや転勤[てんきん]の際[さい]、ペットを連[つ]れて行[い]ける住[す]まいを探[さが]すのは意外[いがい]に難[むずか]しい。経済的[けいざいてき]な負担[ふたん]も無視[むし]できない。食事[しょくじ]や医療[いりょう]、予防接種[よぼうせっしゅ]など、動物[どうぶつ]を飼[か]うことにかかる費用[ひよう]は、長[なが]い目[め]で見[み]ると決[けっ]して少[すく]ない。",
      "最[さい]重要[じゅうよう]なのは、ペットの命[いのち]に対[たい]する責任[せきにん]だ。「飼[か]いたい」という気持[きも]ちだけで始[はじ]めると、後[あと]で手[て]放[ばな]したくなるかもしれない。しかし、動物[どうぶつ]は物[もの]ではなく、生涯[しょうがい]を共[とも]にする家族[かぞく]である。住[す]まいや経済的[けいざいてき]な事情[じじょう]だけでなく、自分[じぶん]がその動物[どうぶつ]の一生[いっしょう]に責任[せきにん]を持[も]てるかどうかを、十分[じゅうぶん]に考[かんが]えたうえで決[き]めるべきだろう。"
    ],
    translation: [
      "Recently, \"pet-friendly\" properties have increased, and it has become possible to live with pets even in apartments and condominiums. For single elderly people and households without children, pets are becoming family-like presences. Many people feel their stress has decreased through contact with animals, and health benefits are also being researched. However, keeping a pet in one's home involves several things to consider.",
      "First, in rental properties, the types and numbers of animals allowed are sometimes decided in detail. This is because birds' cries or dogs' footsteps can be a nuisance to nearby residents. Also, when moving or transferring jobs, finding a home where the pet can come along is unexpectedly difficult. The financial burden cannot be ignored either. The costs of keeping an animal, such as food, medical care, and vaccinations, are by no means small when seen over the long term.",
      "The most important thing is responsibility for the pet's life. If you start only from the feeling of \"wanting to keep one,\" you might later want to give it up. But animals are not things; they are family members who share their whole life with you. You should decide after thinking carefully not only about housing and financial circumstances, but also about whether you can take responsibility for that animal's entire life."
    ],
    questions: [
      {
        q: "For whom are pets becoming family-like presences, according to the passage?",
        choices: ["Only university students", "Landlords and managers", "Single elderly people and households without children", "Office workers in big cities"],
        answerIndex: 0,
        explanation: "Pets are becoming like family for single elderly people and childless households (独身の高齢者や、子どもがいない世帯にとって、ペットは家族のような存在になりつつある)."
      },
      {
        q: "What is often decided in detail in rental properties?",
        choices: ["The color of pet toys", "The types and numbers of animals allowed", "The pets' names", "The veterinary clinic to use"],
        answerIndex: 1,
        explanation: "Rental rules sometimes specify allowed species and numbers precisely (賃貸物件では、飼ってよい動物の種類や数が細かく決められている場合がある)."
      },
      {
        q: "What financial costs of pet ownership are listed?",
        choices: ["Only the pet's food", "Grooming and travel", "None — pets are free", "Food, medical care, and vaccinations"],
        answerIndex: 3,
        explanation: "Costs include food, medical care, and vaccinations, which are not small long-term (食事や医療、予防接種など…費用は…決して少ない)."
      },
      {
        q: "What does the author say is the most important consideration before getting a pet?",
        choices: ["Choosing a cute breed", "Getting a large apartment", "Whether one can take responsibility for the animal's whole life", "Buying the cheapest food"],
        answerIndex: 2,
        explanation: "The most important thing is responsibility for the pet's life; decide after considering whether you can bear it (ペットの命に対する責任だ…十分に考えたうえで決めるべきだろう)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-63 — Hanami and momijigari
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-63",
    title: "季節[きせつ]を楽[たの]しむ花見[はなみ]と紅葉[もみじ]狩[がり]",
    titleReading: "きせつをたのしむはなみともみじがり",
    level: "N3",
    summary: "Japan's seasonal customs of cherry-blossom viewing and autumn-leaf walks, their history and aesthetics, and modern challenges of crowds and manners.",
    estMinutes: 5,
    tags: ["hanami", "momiji", "seasonal customs"],
    body: [
      "日本[にほん]には、季節[きせつ]の変[か]わり目[め]に自然[しぜん]を楽[たの]しむ習慣[しゅうかん]が昔[むかし]からあった。春[はる]になると、桜[さくら]の下[した]で食事[しょくじ]をしたりお酒[さけ]を飲[の]んだりする「花見[はなみ]」を、家族[かぞく]や会社[かいしゃ]の人[ひと]たちと楽[たの]しむ。秋[あき]には、赤[あか]や黄色[きいろ]に染[そ]まった紅葉[こうよう]を見[み]ながら山[やま]や寺[てら]を散策[さんさく]する「紅葉[もみじ]狩[がり]」が人気[にんき]だ。ただ花[はな]や木[き]を見[み]るだけのことに思[おも]えるかもしれないが、これらは単[たん]なる娯楽[ごらく]ではない。",
      "花見[はなみ]の歴史[れきし]は古[ふる]く、貴族[きぞく]の間[あいだ]で行[おこ]われていた行事[ぎょうじ]が、次第[しだい]に庶民[しょみん]にも広[ひろ]まっていったとされる。桜[さくら]が一[いっ]週間[しゅうかん]ほどで散[ち]ってしまうことから、儚[はかな]いものの美[うつく]しさを感[かん]じるという独特[どくとく]の感性[かんせい]も育[はぐく]まれてきた。満開[まんかい]の桜[さくら]の下[した]で、その年[とし]しか会[あ]えない人[ひと]と過[す]ごす時間[じかん]には、特別[とくべつ]な価値[かち]があると考[かんが]えられてきたのだ。",
      "近年[きんねん]では、海外[かいがい]からの観光客[かんこうきゃく]も花見[はなみ]や紅葉[こうよう]の名所[めいしょ]に大勢[たいせい]訪[おとず]れるようになった。しかし、人気[にんき]のスポットでは場所[ばしょ]取[ど]りのトラブルやごみの問題[もんだい]も起[お]きている。美[うつく]しい景観[けいかん]を維持[いじ]するためには、訪[おとず]れる人[ひと]一人[ひとり]のマナーが問[と]われる。次[つぎ]の世代[せだい]にもこの季節[きせつ]の楽[たの]しみを残[のこ]すため、楽[たの]しむことと守[まも]ることのバランスを取[と]ることが求[もと]められている。"
    ],
    translation: [
      "In Japan, there has long been a custom of enjoying nature at the turn of the seasons. When spring comes, people enjoy \"hanami,\" eating and drinking under cherry trees, with family or colleagues. In autumn, \"momijigari,\" strolling through mountains and temples while viewing leaves dyed red and yellow, is popular. These may seem like merely looking at flowers and trees, but they are not just entertainment.",
      "The history of hanami is old; it is said that the event held among nobles gradually spread to common people as well. Since cherry blossoms fall in about a week, a unique sensibility of feeling the beauty of fleeting things has also been nurtured. It has been thought that time spent under fully bloomed cherry trees with people you can only meet that year has special value.",
      "In recent years, large numbers of tourists from abroad also visit hanami spots and famous autumn-leaf places. However, at popular spots, troubles over reserving places and trash problems also occur. To maintain the beautiful scenery, the manners of each visitor are called into question. To leave this seasonal enjoyment for the next generation, balancing enjoying and protecting is required."
    ],
    questions: [
      {
        q: "What do hanami and momijigari involve, according to the passage?",
        choices: ["Competitive sports festivals", "Eating and drinking under cherry trees in spring and strolling to view autumn leaves", "Cleaning temples in spring and summer", "Only taking photographs of trees"],
        answerIndex: 1,
        explanation: "Hanami means meals under cherry trees, and momijigari is strolling mountains and temples to view red and yellow leaves (桜の下で食事をしたり…山や寺を散策する)."
      },
      {
        q: "How did hanami develop historically?",
        choices: ["It began as a noble event and gradually spread to common people", "It started as a tourist campaign", "It was created after World War II", "It spread from China directly to farmers"],
        answerIndex: 0,
        explanation: "An event held among nobles is said to have gradually spread to ordinary people (貴族の間で行われていた行事が、次第に庶民にも広まっていったとされる)."
      },
      {
        q: "What aesthetic feeling has been nurtured by cherry blossoms falling quickly?",
        choices: ["A love of winter cold", "A unique sense of the beauty of fleeting things", "A preference for artificial flowers", "Fear of spring"],
        answerIndex: 1,
        explanation: "Because sakura scatter within about a week, a unique sensibility feeling the beauty of transient things grew (儚いものの美しさを感じるという独特の感性も育まれてきた)."
      },
      {
        q: "What problems at popular spots are mentioned?",
        choices: ["High entrance fees", "Closed train stations", "Troubles over occupying spots and trash problems", "Too many restaurants"],
        answerIndex: 2,
        explanation: "Popular spots see place-reservation troubles and trash issues, so each visitor's manners matter (場所取りのトラブルやごみの問題も起きている)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-64 — House design
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-64",
    title: "快適[かいてき]な住[す]まいの条件[じょうけん]",
    titleReading: "かいてきなすまいのじょうけん",
    level: "N3",
    summary: "Why daily life matters more than looks when choosing a home: layout, sunlight and airflow, insulation economics, and designing for old age.",
    estMinutes: 4,
    tags: ["house design", "housing"],
    body: [
      "一生[いっしょう]のうち、大半[たいはん]の時間[じかん]を過[す]ごす住[す]まいは、とても重要[じゅうよう]な空間[くうかん]だ。家[いえ]を選[えら]ぶとき、人[ひと]はつい見[み]た目[め]や広[ひろ]さに目[め]が行[い]きがちだが、本当[ほんとう]に大切[たいせつ]なのは、その家[いえ]でどんな生活[せいかつ]をするかという点[てん]だ。例[たと]えば、家族[かぞく]が多[おお]いなら、キッチンやお風呂[ふろ]を同時[どうじ]に使[つか]うことを考[かんが]えて設計[せっけい]する必要[ひつよう]がある。在宅勤務[ざいたくきんむ]が増[ふ]えた今[いま]、仕事[しごと]スペースの確保[かくほ]も重要[じゅうよう]な条件[じょうけん]になってきた。",
      "また、日照[にっしょう]や風通[かざとお]しも、住[す]み心地[ごこち]を大[おお]きく左右[さゆう]する。太陽[たいよう]の光[ひかり]がよく入[はい]る部屋[へや]は、冬[ふゆ]でも暖[あたた]かく、気分[きぶん]も明[あか]るくなる。風[かぜ]がよく通[とお]る家[いえ]は、夏[なつ]の湿気[しっけ]やカビの発生[はっせい]も防[ふせ]げる。最近[さいきん]は省[しょう]エネの観点[かんてん]から、断熱[だんねつ]性[せい]の高[たか]い住宅[じゅうたく]が注目[ちゅうもく]されている。光熱費[こうねつひ]を減[へ]らしながら快適[かいてき]に暮[く]らせる家[いえ]は、長[なが]期的[てき]に見[み]れば経済的[けいざいてき]でもあるのだ。",
      "さらに、老後[ろうご]の生活[せいかつ]まで視野[しや]に入[い]れた設計[せっけい]も増[ふ]えている。段差[だんさ]を少[すく]なくする、手[て]すりを付[つ]けるといった工夫[くふう]は、年齢[ねんれい]を重[かさ]ねたときの安全[あんぜん]につながる。子[こ]どもがいる家庭[かてい]にとっては、子[こ]どもが成長[せいちょう]する過程[かてい]で間取[まどり]を変[か]えられる可変[かへん]性[せい]も魅力的[みりょくてき]だ。このように、快適[かいてき]な住[す]まいとは、見[み]た目[め]ではなく、住[す]む人[ひと]の生活[せいかつ]に合[あ]わせて考[かんが]え抜[ぬ]かれた空間[くうかん]なのだ。"
    ],
    translation: [
      "One's home, where one spends the greater part of a lifetime, is a very important space. When choosing a house, people tend to be drawn to appearance and size, but what is truly important is what kind of life will be lived in that house. For example, if the family is large, the house must be designed considering simultaneous use of the kitchen and bath. Now that remote work has increased, securing a workspace has also become an important condition.",
      "Also, sunlight and airflow greatly influence comfort of living. A room where sunlight enters well is warm even in winter and lifts one's mood. A house with good ventilation can also prevent summer humidity and the growth of mold. Recently, houses with high insulation have drawn attention from an energy-saving viewpoint. A house where you can live comfortably while reducing utility bills is also economical in the long run.",
      "Furthermore, designs that take life in old age into account are increasing too. Devices such as reducing level differences and installing handrails lead to safety as one ages. For families with children, flexible layouts that can be changed as the child grows are also attractive. In this way, a comfortable home is not about appearance but a space thought through to match the residents' life."
    ],
    questions: [
      {
        q: "According to the passage, what is truly important when choosing a house?",
        choices: ["Its exterior color", "What kind of daily life will be lived there", "Its distance from the station", "The fame of the builder"],
        answerIndex: 1,
        explanation: "Looks and size attract people, but what matters is what life will be lived in the house (本当に大切なのは、その家でどんな生活をするかという点だ)."
      },
      {
        q: "What benefit of good sunlight is mentioned?",
        choices: ["It raises the house price", "It removes all furniture", "Rooms are warm in winter and one's mood brightens", "It eliminates the need for electricity"],
        answerIndex: 2,
        explanation: "Sunlit rooms stay warm even in winter and make one's mood brighter (太陽の光がよく入る部屋は、冬でも暖かく、気分も明るくなる)."
      },
      {
        q: "Why are well-insulated houses economical in the long term?",
        choices: ["They need no repairs", "They are always cheap to buy", "They cut utility bills while keeping comfort", "They never need cleaning"],
        answerIndex: 2,
        explanation: "Houses that reduce utility bills while staying comfortable are economical over time (光熱費を減らしながら快適に暮らせる家は、長期的に見れば経済的でもある)."
      },
      {
        q: "What design features are mentioned for aging safely?",
        choices: ["Larger windows and gardens", "Fewer level differences and handrails", "Higher ceilings", "Automatic doors"],
        answerIndex: 1,
        explanation: "Reducing level differences and adding handrails support safety in old age (段差を少なくする、手すりを付けるといった工夫は…安全につながる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-65 — Volunteering
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-65",
    title: "ボランティア活動[かつどう]の意義[いぎ]",
    titleReading: "ぼらんてぃあかつどうのいぎ",
    level: "N3",
    summary: "Volunteering as unpaid, voluntary help for others and society, the need for training and rules so goodwill does not become a burden, and what participants gain.",
    estMinutes: 4,
    tags: ["volunteering", "community"],
    body: [
      "災害[さいがい]のニュースを見[み]ると、現地[げんち]に駆[か]け付[つ]けるボランティアたちの姿[すがた]がよく報道[ほうどう]される。ボランティアとは、お礼[れい]を求[もと]めずに、他人[たにん]や社会[しゃかい]のために自発的[じはつてき]に働[はたら]く活動[かつどう]のことだ。参加[さんか]する人[ひと]たちの動機[どうき]は様々[さまざま]だが、「誰[だれ]かの役[やく]に立[た]ちたい」という思[おも]いは共通[きょうつう]しているようだ。報[むく]いを期待[きたい]しないからこそ、その活動[かつどう]には温[あたた]かさがあふれている。",
      "もっとも、善意[ぜんい]だけでは活動[かつどう]は続[つづ]けられないこともある。現地[げんち]の状況[じょうきょう]を知[し]らないまま乗[の]り込[こ]むと、かえって現地[げんち]の人[ひと]たちの負担[ふたん]になってしまう場合[ばあい]もある。そのため、多[おお]くの団体[だんたい]では、参加[さんか]前[まえ]に研修[けんしゅう]を受[う]けたり、ルールを学[まな]んだりすることを求[もと]めている。また、長期間[ちょうきかん]の活動[かつどう]には資金[しきん]も必要[ひつよう]なので、継続的[けいぞくてき]な支援[しえん]の仕組[しく]みを作[つく]ることが課題[かだい]とされている。",
      "ボランティアは、助[たす]けられる側[がわ]だけでなく、参加[さんか]する側[がわ]にも大[おお]きな学[まな]びをもたらす。普段[ふだん]出会[であ]わない人[ひと]たちと協力[きょうりょく]する中[なか]で、社会[しゃかい]の問題[もんだい]を自分[じぶん]のこととして考[かんが]えるようになる。学校[がっこう]でも、体験[たいけん]型[がた]の学習[がくしゅう]の一[ひと]つとして、ボランティアを推奨[すいしょう]する動[うご]きがある。「与[あた]えること」が実[じつ]は「受[う]け取[と]ること」でもある——これがボランティアの魅力[みりょく]なのだろう。"
    ],
    translation: [
      "When you watch disaster news, volunteers rushing to the affected area are often reported. Volunteering means activity in which people work voluntarily for others or society without seeking a reward. The motives of participants vary, but the wish of \"wanting to be of use to someone\" seems common. Precisely because no repayment is expected, that activity overflows with warmth.",
      "That said, activity cannot always continue on goodwill alone. If people rush in without knowing the local situation, it may instead become a burden for the local people. Therefore, many organizations require receiving training or learning rules before participating. Also, since long-term activity needs funds, creating a system of continuing support is considered a challenge.",
      "Volunteering brings great learning not only to those helped but also to the participants. Through cooperating with people they would not normally meet, they come to think of social problems as their own. At schools too, there are movements recommending volunteering as one form of experiential learning. \"Giving\" is in fact also \"receiving\" — that is probably the charm of volunteering."
    ],
    questions: [
      {
        q: "How does the passage define volunteering?",
        choices: ["Paid work for charity firms", "Working voluntarily for others or society without seeking rewards", "Government disaster relief", "Studying social problems at school"],
        answerIndex: 1,
        explanation: "Volunteering is defined as voluntary work for others or society without asking for rewards (お礼を求めずに、他人や社会のために自発的に働く活動)."
      },
      {
        q: "Why do many organizations require training or rules before participation?",
        choices: ["To raise money", "Because arriving without knowing the situation can burden local people", "To filter out foreigners", "Because insurance demands it"],
        answerIndex: 1,
        explanation: "Rushing in without knowing local conditions can ironically burden the locals, hence training (現地の状況を知らないまま乗り込むと、かえって…負担になってしまう場合もある)."
      },
      {
        q: "What is mentioned as a challenge for long-term volunteer activity?",
        choices: ["Building a system of continuing support since funds are needed", "Finding young volunteers only", "Reducing the number of participants", "Avoiding all media coverage"],
        answerIndex: 0,
        explanation: "Long-term activity requires funds, so a mechanism of ongoing support is the challenge (長期間の活動には資金も必要…継続的な支援の仕組みを作ることが課題)."
      },
      {
        q: "What do volunteers themselves gain, according to the passage?",
        choices: ["Higher salaries", "Free travel tickets", "The habit of treating social problems as their own — giving is also receiving", "Fame on social media"],
        answerIndex: 2,
        explanation: "By cooperating with people they rarely meet, volunteers learn to see social issues as their own; giving is also receiving (社会の問題を自分のこととして考えるようになる / 「与えること」が実は「受け取ること」でもある)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-66 — Entertainment
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-66",
    title: "エンターテインメントの力[ちから]",
    titleReading: "えんたーていんめんとのちから",
    level: "N3",
    summary: "Entertainment as mental recharge and a mirror of society and culture, along with warnings about spending too much time on games and videos.",
    estMinutes: 4,
    tags: ["entertainment", "modern life"],
    body: [
      "映画[えいが]、ドラマ、コンサート、ゲーム——エンターテインメントは私[わたし]たちの生活[せいかつ]に息[いき]づいている。疲[つか]れた一日[いちにち]の終[お]わりに、お気[き]に入[いり]の作品[さくひん]を楽[たの]しむのは、多[おお]くの人[ひと]にとって大[おお]きな安[やす]らぎ[らぎ]だ。楽[たの]しいだけではなく、感動[かんどう]させられたり、涙[なみだ]を流[なが]したりすることもある。エンターテインメントには、心[こころ]のエネルギーを充電[じゅうでん]する力[ちから]があるのだ。",
      "さらに、エンターテインメントは時代[じだい]や社会[しゃかい]を映[うつ]し出[だ]す鏡[かがみ]でもある。ある時代[じだい]に人気[にんき]があった作品[さくひん]を調[しら]べると、その時代[じだい]の人[ひと]たちが何[なに]を求[もと]め、何[なに]を恐[おそ]れていたのかが見[み]えてくる。また、遠[とお]い国[くに]の作品[さくひん]を通[つう]じて、その文化[ぶんか]や価値観[かちかん]に触[ふ]れることもできる。言語[げんご]が違[ちが]っていても、面白[おもしろ]い物語[ものがたり]は国境[こっきょう]を越[こ]えて人々[ひとびと]の心[こころ]を動[うご]かす。",
      "一方[いっぽう]で、エンターテインメントに使[つか]う時間[じかん]が多[おお]すぎるという心配[しんぱい]の声[こえ]もある。若[わか]い世代[せだい]では、ゲームや動画[どうが]に長時間[ちょうじかん]費[つい]やし、睡眠[すいみん]時間[じかん]が減[へ]ってしまうケースが少[すく]なくない。楽[たの]しむこと自体[じたい]は悪[わる]いことではないが、バランスが大切[たいせつ]だ。適度[てきど]に楽[たの]しみ、現実[げんじつ]の生活[せいかつ]を豊[ゆた]かにするための息抜[いきぬ]きとして活[いか]せば、エンターテインメントは人生[じんせい]をより豊[ゆた]かにしてくれるだろう。"
    ],
    translation: [
      "Movies, dramas, concerts, games — entertainment lives in our daily lives. Enjoying a favorite work at the end of a tiring day is a great comfort for many people. It is not just fun; sometimes we are moved to tears. Entertainment has the power to recharge the heart's energy.",
      "Furthermore, entertainment is also a mirror that reflects eras and society. When you examine works that were popular in a certain era, you can see what the people of that era sought and what they feared. Also, through works of distant countries, you can touch their culture and values. Even with different languages, interesting stories cross borders and move people's hearts.",
      "On the other hand, there are also voices of concern that too much time is spent on entertainment. Among the younger generation, cases of spending long hours on games and videos and losing sleep are not rare. Enjoying it is not bad in itself, but balance is important. If enjoyed in moderation and used as a breather to enrich real life, entertainment will make life even richer."
    ],
    questions: [
      {
        q: "What effect does entertainment have on tired people, according to the passage?",
        choices: ["It makes them work harder", "It replaces sleep", "It recharges their mental energy and comforts them", "It causes more stress"],
        answerIndex: 2,
        explanation: "Entertainment has the power to recharge the heart's energy (心のエネルギーを充電する力があるのだ)."
      },
      {
        q: "What can popular works of a certain era reveal?",
        choices: ["The weather of that time", "What people of that era sought and feared", "The exact population of the country", "The inventor's biography"],
        answerIndex: 1,
        explanation: "Studying popular works shows what people of that era wanted and feared (その時代の人たちが何を求め、何を恐れていたのかが見えてくる)."
      },
      {
        q: "What concern is raised about entertainment?",
        choices: ["Too many movies are made", "It is too expensive", "Long hours on games and videos reduce sleep, especially among the young", "It lowers national literacy"],
        answerIndex: 2,
        explanation: "The young sometimes spend long hours on games and videos, cutting their sleep time (ゲームや動画に長時間費やし、睡眠時間が減ってしまうケースが少なくない)."
      },
      {
        q: "What is the author's recommended attitude?",
        choices: ["Avoid all entertainment", "Enjoy in moderation as a breather that enriches real life", "Play games all night", "Only watch foreign works"],
        answerIndex: 1,
        explanation: "Enjoying moderately and using it to enrich real life makes life richer (適度に楽しみ…息抜きとして活かせば…人生をより豊かにしてくれるだろう)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-67 — Part-time jobs
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-67",
    title: "学生[がくせい]時代[じだい]のアルバイト体験[たいけん]",
    titleReading: "がくせいじだいのあるばいとたいけん",
    level: "N3",
    summary: "Why students work part-time, the workplace skills gained, the danger of neglecting studies, and labor-law protections against overwork and unpaid wages.",
    estMinutes: 5,
    tags: ["part-time jobs", "student life"],
    body: [
      "日本[にほん]では、学生[がくせい]の間[あいだ]にアルバイトをするのが珍[めずら]しくない。ファミリーレストランやコンビニなどで働[はたら]く学生[がくせい]の姿[すがた]は、街[まち]のどこでも見[み]られる。アルバイトの最大[さいだい]の目的[もくてき]は、学費[がくひ]や生活[せいかつ]費[ひ]を自分[じぶん]で稼[かせ]ぐことだろう。しかし、それだけではない。実際[じっさい]に社会[しゃかい]で働[はたら]く経験[けいけん]を通[つう]じて、学校[がっこう]では学[まな]べないことを吸収[きゅうしゅう]できる点[てん]も、大[おお]きな価値[かち]があると言[い]われている。",
      "例[たと]えば、接客[せっきゃく]のアルバイトでは、お客[きゃく]さまへの礼儀作法[れいぎさほう]や、忙[いそが]しい時間帯[じかんたい]でも冷静[れいせい]に対応[たいおう]する力[ちから]が身[み]につく。同僚[どうりょう]と協力[きょうりょく]して仕事[しごと]を進[すす]める経験[けいけん]も、将来[しょうらい]の職場[しょくば]生活[せいかつ]に役[やく]立[だ]つだろう。一方[いっぽう]で、収入[しゅうにゅう]の良[よ]さにつられて、勉強[べんきょう]をおろそかにしてしまう学生[がくせい]もいる。本業[ほんぎょう]は学業[がくぎょう]であるという優先順位[ゆうせんじゅんい]を忘[わす]れてはならない。",
      "また、労働[ろうどう]基準法[きじゅんほう]によって、学生[がくせい]が働[はたら]ける時間[じかん]には制限[せいげん]がある。長時間[ちょうじかん]の労働[ろうどう]を強[し]いられたり、給料[きゅうりょう]が正[ただ]しく払[はら]われたりしないといったトラブルも、実[じつ]は少[すく]なくない。契約書[けいやくしょ]の内容[ないよう]をよく確認[かくにん]し、違法[いほう]な要求[ようきゅう]には断[ことわ]る勇気[ゆうき]を持[も]つことも大切[たいせつ]だ。アルバイトは若[わか]い時[とき]にしかできない貴重[きちょう]な体験[たいけん]である。だからこそ、正[ただ]しい知識[ちしき]を持[も]って、安全[あんぜん]に取[と]り組[く]みたいものだ。"
    ],
    translation: [
      "In Japan, it is not unusual for students to work part-time jobs. Students working at family restaurants or convenience stores can be seen everywhere in town. The greatest purpose of a part-time job is probably earning tuition and living expenses by oneself. But that is not all. It is also said to have great value in that, through the experience of actually working in society, students absorb things that cannot be learned at school.",
      "For example, in customer-service jobs, students acquire manners toward customers and the ability to respond calmly even during busy hours. The experience of advancing work in cooperation with colleagues will also be useful for future working life. On the other hand, some students neglect their studies, lured by good income. One must not forget the order of priorities: one's main occupation is study.",
      "Also, under labor standards law, there are limits on the hours students can work. In fact, troubles such as being forced into long hours or not being paid wages properly are not rare. It is important to check the contents of the contract well and to have the courage to refuse illegal demands. A part-time job is a precious experience possible only when young. Precisely for that reason, we want to tackle it safely with correct knowledge."
    ],
    questions: [
      {
        q: "What are the two values of student part-time work mentioned in the passage?",
        choices: ["Travel discounts and free meals", "Earning money and learning things school cannot teach", "Making friends and getting famous", "Getting a driver's license and learning English"],
        answerIndex: 1,
        explanation: "Earning tuition and living costs, plus absorbing lessons from real work experience (学費や生活費を自分で稼ぐ / 学校では学べないことを吸収できる)."
      },
      {
        q: "What skills are gained from customer-service part-time jobs?",
        choices: ["Programming and typing", "Manners toward customers and calm responses even when busy", "Driving and cooking", "Negotiating contracts"],
        answerIndex: 1,
        explanation: "Such jobs teach etiquette toward customers and calm handling of busy periods (お客さまへの礼儀作法や…冷静に対応する力が身につく)."
      },
      {
        q: "What risk is warned about in the passage?",
        choices: ["Getting injured at work", "Losing friends at school", "Neglecting studies because of attractive income", "Paying too much tax"],
        answerIndex: 2,
        explanation: "Some students are lured by income and neglect study, forgetting that study is the main occupation (収入の良さにつられて、勉強をおろそかにしてしまう学生もいる)."
      },
      {
        q: "What troubles does the passage say actually occur?",
        choices: ["Only minor schedule mistakes", "Being forced into long hours or not being paid properly", "High rent near workplaces", "Losing student discounts"],
        answerIndex: 1,
        explanation: "Being forced into overtime or unpaid wages are not rare, so check contracts and refuse illegal demands (長時間の労働を強いられたり、給料が正しく払われたりしないといったトラブルも…少なくない)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-68 — Mountain climbing
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-68",
    title: "山[やま]登[のぼ]りの魅力[みりょく]と準備[じゅんび]",
    titleReading: "やまのぼりのみりょくとじゅんび",
    level: "N3",
    summary: "The appeal of mountain climbing for body and mind, the dangers of poor preparation and sudden weather, and the etiquette of respecting nature.",
    estMinutes: 4,
    tags: ["mountain climbing", "nature"],
    body: [
      "週末[しゅうまつ]になると、山[やま]へ向[む]かう人[ひと]たちの姿[すがた]が多[おお]くなる。山登[やまのぼ]りは、運動不足[うんどうぶそく]を解消[かいしょう]するだけでなく、日常[にちじょう]から離[はな]れた環境[かんきょう]で心[こころ]をリセットできるのが魅力[みりょく]だ。頂上[ちょうじょう]に立[た]った瞬間[しゅんかん]に見[み]える景色[けしき]は、何[なに]ものにも代[か]えがたい体験[たいけん]だと言[い]う人[ひと]もいる。また、山[やま]の天気[てんき]や地形[ちけい]を学[まな]ぶことで、自然[しぜん]への理解[りかい]も深[ふか]まる。",
      "しかし、山[やま]は決[けっ]して気軽[きがる]に行[い]ける場所[ばしょ]ではない。天気[てんき]の変化[へんか]が激[はげ]しく、朝[あさ]と昼[ひる]では気温[きおん]が大[おお]きく違[ちが]うこともある。装備[そうび]が不十分[ふじゅうぶん]なまま入山[にゅうざん]すると、遭難[そうなん]の危険[きけん]もある。実際[じっさい]、毎年[まいとし]、準備[じゅんび]不足[ぶそく]が原因[げんいん]の事故[じこ]が起[お]きている。山[やま]に入[はい]る前[まえ]には、天気予報[てんきよほう]の確認[かくにん]、地図[ちず]や飲[いん]み物[もの]の準備[じゅんび]、そして体調[たいちょう]管理[かんり]を、必[かなら]ず行[おこな]うべきだ。",
      "また、マナーの面[めん]でも注意[ちゅうい]が必要[ひつよう]だ。山道[やまみち]で会[あ]った人[ひと]と挨拶[あいさつ]を交[か]わすことや、ごみを必[かなら]ず持[も]ち帰[かえ]ることは、登山[とざん]の基本[きほん]とされている。自然[しぜん]の中[なか]で取[と]れる植物[しょくぶつ]や石[いし]を持[も]ち帰[かえ]ることは、禁止[きんし]されている地域[ちいき]もある。山[やま]は自然[しぜん]の恵[めぐ]みであり、私[わたし]たちの所有物[しょゆうぶつ]ではない。自然[しぜん]への感謝[かんしゃ]と謙虚[けんきょ]な姿勢[しせい]を持[も]って山[やま]に向[む]かうことこそが、本当[ほんとう]の楽[たの]しみ方[かた]なのだろう。"
    ],
    translation: [
      "When the weekend comes, the figures of people heading for the mountains increase. Mountain climbing's charm is that it not only relieves lack of exercise but also lets you reset your mind in an environment away from daily life. Some say the scenery seen at the moment you stand on the summit is an experience that nothing can replace. Also, by learning about mountain weather and terrain, understanding of nature deepens.",
      "However, mountains are by no means places to visit casually. Weather changes are severe, and temperatures can differ greatly between morning and midday. If you enter the mountain with insufficient equipment, there is even danger of getting lost. In fact, accidents caused by lack of preparation happen every year. Before entering the mountain, you should always check the weather forecast, prepare maps and drinks, and manage your physical condition.",
      "Attention is also necessary regarding manners. Exchanging greetings with people met on mountain paths and always carrying trash home are considered basics of mountaineering. In some areas, taking plants or stones found in nature home is prohibited. Mountains are gifts of nature, not our possessions. Heading for the mountain with gratitude and a humble attitude toward nature is probably the true way of enjoying it."
    ],
    questions: [
      {
        q: "What are mentioned as the attractions of mountain climbing?",
        choices: ["High salaries and fame", "Cheap hotels and restaurants", "Solving lack of exercise and resetting the mind away from daily life", "Meeting celebrities"],
        answerIndex: 2,
        explanation: "Climbing relieves lack of exercise and lets one reset the mind away from daily surroundings (運動不足を解消するだけでなく…心をリセットできるのが魅力だ)."
      },
      {
        q: "Why is careful preparation so important before entering mountains?",
        choices: ["Because maps are expensive", "Because mountain weather changes sharply and accidents from poor preparation occur yearly", "Because trains stop running", "Because guides refuse to work weekends"],
        answerIndex: 1,
        explanation: "Weather changes are intense, temperatures differ between morning and noon, and unprepared climbers face danger (天気の変化が激しく…準備不足が原因の事故が起きている)."
      },
      {
        q: "What are considered the basics of mountaineering etiquette?",
        choices: ["Photographing strangers", "Singing on the trail", "Greeting people met on the path and carrying trash home", "Feeding wild animals"],
        answerIndex: 2,
        explanation: "Greeting fellow climbers and always taking trash home are the basics (山道で会った人と挨拶を交わすことや、ごみを必ず持ち帰ることは、登山の基本)."
      },
      {
        q: "What is the author's view on the true way to enjoy mountains?",
        choices: ["Climbing as fast as possible", "Collecting plants and stones freely", "Approaching with gratitude and humility toward nature", "Avoiding all other climbers"],
        answerIndex: 2,
        explanation: "Mountains are nature's gifts, not possessions; gratitude and a humble attitude are the real enjoyment (自然への感謝と謙虚な姿勢を持って山に向かうことこそが、本当の楽しみ方)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-69 — Photography
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-69",
    title: "写真[しゃしん]という記録[きろく]",
    titleReading: "しゃしんというきろく",
    level: "N3",
    summary: "How smartphones made photography easy, photos' power to revive memories and sharpen everyday observation, and the warning not to trade experience for recording.",
    estMinutes: 4,
    tags: ["photography", "memory"],
    body: [
      "スマートフォンが普及[ふきゅう]して以来[いらい]、誰[だれ]でも気軽[きがる]に写真[しゃしん]を撮[と]れるようになった。旅行[りょこう]先[さき]や食事[しょくじ]の場面[ばめん]を撮[と]るのはもちろん、日々[ひび]の小[ちい]さな出来事[できごと]も記録[きろく]できる。かつてはフィルムの時代[じだい]で、現像[げんぞう]するまで写[うつ]りを確認[かくにん]できなかったが、今[いま]ではその場[ば]で確認[かくにん]し、すぐに共有[きょうゆう]することもできる。写真[しゃしん]を撮[と]ることへの心理的[しんりてき]なハードルは、大[おお]きく下[さ]がった。",
      "写真[しゃしん]は、記憶[きおく]を形[かたち]に残[のこ]す強[つよ]い道具[どうぐ]だ。数[すう]年[ねん]前[まえ]の一枚[いちまい]を見[み]ると、その日[ひ]の天気[てんき]や一緒[いっしょ]にいた人[ひと]の笑顔[えがお]まで、はっきりと思[おも]い出[だ]すことがある。文字[もじ]だけの記録[きろく]にはない力[ちから]である。また、写真[しゃしん]を撮[と]ること自体[じたい]が、撮[と]り手[て]に日常[にちじょう]を丁寧[ていねい]に見[み]つめさせる面[めん]もある。いつも通[とお]り過[す]ぎてしまう街[まち]の風景[ふうけい]も、カメラを向[む]けることで新[あたら]しく見[み]えてくるのだ。",
      "ただし、写真[しゃしん]に頼[たよ]りすぎることへの警鐘[けいしょう]も鳴[な]らされている。景色[けしき]や料理[りょうり]の撮影[さつえい]に夢中[むちゅう]になりすぎて、その場[ば]の空気[くうき]をじっくり味[あじ]わうのを忘[わす]れてしまう人[ひと]もいる。写真[しゃしん]は記録[きろく]であって、体験[たいけん]そのものではない。まずは自分[じぶん]の目[め]と心[こころ]でしっかりその瞬間[しゅんかん]を楽[たの]しみ、そのうえで記録[きろく]として残[のこ]す。そんな使[つか]い方[かた]ができれば、写真[しゃしん]は私[わたし]たちの人生[じんせい]をより豊[ゆた]かにしてくれるだろう。"
    ],
    translation: [
      "Since smartphones spread, anyone has been able to take photos easily. Taking pictures of travel destinations and meals goes without saying; even small daily events can be recorded. In the past it was the film era, and you could not check the image until it was developed, but now you can check it on the spot and even share it immediately. The psychological hurdle to taking photos has dropped greatly.",
      "Photos are a powerful tool for leaving memory in form. When you look at a photo from several years ago, you can sometimes clearly recall even that day's weather and the smiles of the people who were with you. It is a power that text-only records do not have. Also, the act of taking photos itself sometimes makes the photographer look carefully at daily life. Even the townscapes we always pass by appear new when we point a camera at them.",
      "However, alarm bells have also been rung about relying too much on photos. Some people become too absorbed in photographing scenery or food and forget to carefully savor the atmosphere of the place. A photo is a record, not the experience itself. First, enjoy the moment firmly with your own eyes and heart, and then leave it as a record. If we can use photos that way, they will make our lives richer."
    ],
    questions: [
      {
        q: "What changed when smartphones spread, compared with the film era?",
        choices: ["Films became cheaper", "Photos could be checked on the spot and shared immediately", "Cameras became heavier", "People stopped taking photos of food"],
        answerIndex: 1,
        explanation: "In the film era you couldn't check images until developing; now they can be confirmed instantly and shared (今ではその場で確認し、すぐに共有することもできる)."
      },
      {
        q: "What power do photos have, according to the passage?",
        choices: ["They can replace diaries completely", "They can prove legal facts", "They can vividly revive detailed memories that text alone cannot", "They can predict the future"],
        answerIndex: 2,
        explanation: "One photo can recall even weather and friends' smiles — a power text-only records lack (文字だけの記録にはない力である)."
      },
      {
        q: "What effect can the act of taking photos have on the photographer?",
        choices: ["It makes them dislike people", "It makes them spend more money", "It makes them notice scenery they always pass by", "It reduces their eyesight"],
        answerIndex: 2,
        explanation: "Photography makes the person observe daily life carefully; familiar streetscapes look new (日常を丁寧に見つめさせる / 通り過ぎてしまう街の風景も…新しく見えてくる)."
      },
      {
        q: "What warning is given about photography?",
        choices: ["Photos damage phone batteries", "Photos cost money to store", "Being too absorbed in shooting makes people forget to savor the moment itself", "Photos attract insects"],
        answerIndex: 2,
        explanation: "Getting too absorbed in shooting scenery or food can make one forget to enjoy the atmosphere of the place (撮影に夢中になりすぎて…味わうのを忘れてしまう人もいる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-70 — City vs country
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-70",
    title: "都市[とし]と地方[ちほう]、どちらで暮[く]らすか",
    titleReading: "としとちほう、どちらでくらすか",
    level: "N3",
    summary: "Comparing urban and rural life — costs, commutes, nature, and services — clarifying one's own priorities, and telework plus subsidies expanding the choices.",
    estMinutes: 5,
    tags: ["city vs country", "housing"],
    body: [
      "進学[しんがく]や就職[しゅうしょく]を機会[きかい]に地方[ちほう]から都市[とし]へ移[うつ]り住[す]む人[ひと]は多[おお]いが、最近[さいきん]はその逆[ぎゃく]の動[うご]きも見[み]られる。都市[とし]には仕事[しごと]の機会[きかい]や娯楽[ごらく]が集中[しゅうちゅう]している一方[いっぽう]、家賃[やちん]が高[たか]く、通勤[つうきん]ラッシュにも苦[くる]しまされる。地方[ちほう]では、自然[しぜん]が近[ちか]くにあり、生活[せいかつ]のリズムもゆったりしている。しかし、車[くるま]がないと移動[いどう]が難[むずか]しかったり、医療[いりょう]機関[きかん]までが遠[とお]かったりすることもある。",
      "どちらの生活[せいかつ]にも、長所[ちょうしょ]と短所[たんしょ]がある。重要[じゅうよう]なのは、他人[たにん]の評判[ひょうばん]やイメージではなく、自分[じぶん]が何[なに]を重視[じゅうし]するかを明確[めいかく]にすることだ。仕事[しごと]の発展[はってん]を優先[ゆうせん]するなら都市[とし]が向[む]いているかもしれないし、家族[かぞく]との時間[じかん]や趣味[しゅみ]を大切[たいせつ]にしたいなら地方[ちほう]も悪[わる]くない。移住[いじゅう]の際[さい]には、実際[じっさい]にその土地[とち]に住[す]む人[ひと]の話[はなし]を聞[き]いたり、数[すう]日[にち]滞在[たいざい]して確認[かくにん]したりするのがよいだろう。",
      "注目[ちゅうもく]すべきは、テレワークの普及[ふきゅう]によって、この選択[せんたく]の自由度[じゆうど]が高[たか]まったことだ。都市[とし]の会社[かいしゃ]に勤[つと]めながら地方[ちほう]で暮[く]らすという、従来[じゅうらい]ならあり得[え]なかった働[はたら]き方[かた]も可能[かのう]になった。また、地方[ちほう]自治体[じちたい]の中[なか]には、移住[いじゅう]者[しゃ]への補助金[ほじょきん]や住宅[じゅうたく]支援[しえん]を行[おこな]うところもある。今後[こんご]は「都市[とし]か地方[ちほう]か」という二者択一[にしゃたくいつ]の選択[せんたく]ではなく、両方[りょうほう]の良[よ]さを組[く]み合[あ]わせた多様[たよう]な暮[く]らし方[かた]が広[ひろ]がっていくだろう。"
    ],
    translation: [
      "Many people move from rural areas to cities for schooling or employment, but recently the opposite movement can also be seen. While cities concentrate work opportunities and entertainment, rents are high and people suffer from commuter rushes. In rural areas, nature is close and the rhythm of life is relaxed. However, movement can be difficult without a car, and medical facilities may be far away.",
      "Both ways of life have strengths and weaknesses. What is important is clarifying what you yourself value, not other people's reputations or images. If you prioritize career development, the city may suit you; if you want to value time with family and hobbies, the countryside is not bad either. When relocating, it is probably good to hear from people actually living there or to stay a few days to check things out.",
      "What deserves attention is that the spread of telework has raised the freedom of this choice. Working for a city company while living in the countryside — a working style that was previously impossible — has become possible. Also, some local governments provide subsidies for migrants and housing support. From now on, instead of an either-or choice of \"city or countryside,\" diverse ways of living combining the merits of both will probably spread."
    ],
    questions: [
      {
        q: "What disadvantages of city life are mentioned in the passage?",
        choices: ["Too few shops", "No public transportation", "No entertainment at all", "High rents and suffering from commuter rush"],
        answerIndex: 3,
        explanation: "Cities concentrate jobs and fun, but rents are high and people are worn by rush-hour commuting (家賃が高く、通勤ラッシュにも苦しまされる)."
      },
      {
        q: "What inconveniences can rural life have?",
        choices: ["Always cold weather", "Too many tourists", "Nothing — it is perfect", "Needing a car to move and far medical facilities"],
        answerIndex: 3,
        explanation: "In the countryside movement without a car is hard and hospitals may be distant (車がないと移動が難しかったり、医療機関までが遠かったりすることもある)."
      },
      {
        q: "What does the author say matters most when choosing where to live?",
        choices: ["Following friends' choices", "Clarifying what you yourself value", "Choosing the cheapest place", "Choosing the biggest city"],
        answerIndex: 1,
        explanation: "Not others' reputations but clarifying one's own priorities is important (他人の評判やイメージではなく、自分が何を重視するかを明確にすることだ)."
      },
      {
        q: "How has telework changed the choice between city and country?",
        choices: ["It made cities mandatory", "It raised the freedom of choice, e.g., working for a city company while living in the countryside", "It banned city living", "It forced everyone to move"],
        answerIndex: 1,
        explanation: "Telework made previously impossible styles like country living with a city job possible, and subsidies support migrants (テレワークの普及によって…自由度が高まった / 補助金や住宅支援を行うところもある)."
      }
    ]
  }
];
