import type { ReadingPassage } from "@/lib/types";

// N3 reading passages set I (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN3I: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n3-81 — The culture of vending machines
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-81",
    title: "自動販売機[じどうはんばいき]の文化[ぶんか]",
    titleReading: "じどうはんばいきのぶんか",
    level: "N3",
    summary: "Why vending machines spread across Japan, their conveniences and hidden costs, and how they have grown into a small part of local culture.",
    estMinutes: 4,
    tags: ["culture", "daily life", "technology"],
    body: [
      "日本[にほん]の街[まち]を歩[ある]いていると、あちこちに自動販売機[じどうはんばいき]が置[お]かれていることに気[き]がつく。売[う]っているのは飲[の]み物[もの]だけではなく、アイスクリームやおにぎり、傘[かさ]まで売[う]る機械[きかい]もあり、その種類[しゅるい]の多[おお]さは外国[がいこく]から来[き]た人[ひと]を驚[おどろ]かせるという。なぜ日本[にほん]はこれほど自動販売機[じどうはんばいき]が普及[ふきゅう]したのだろうか。背景[はいけい]には、夜[よる]でも盗[ぬす]まれにくい治安[ちあん]の良[よ]さと、店員[てんいん]を雇[やと]う費用[ひよう]の上昇[じょうしょう]があると考[かんが]えられている。",
      "この機械[きかい]の何[なに]よりも良[よ]い点[てん]は、便利[べんり]なことだ。夜中[よなか]でも温[あたた]かいコーヒーが買[か]えるし、店員[てんいん]と話[はな]さなくてもいいので、急[いそ]ぐ時[とき]にはとても助[たす]かる。店[みせ]の側[がわ]にとっても、人[ひと]を雇[やと]う必要[ひつよう]がないため、少[すく]ない費用[ひよう]で二十四時間[にじゅうよじかん]営業[えいぎょう]ができる。ただし、便利[べんり]な面[めん]ばかりではない。清掃[せいそう]や補充[ほじゅう]、故障[こしょう]した時[とき]の修理[しゅうり]には手間[てま]もお金[かね]もかかるし、地震[じしん]などで倒[たお]れて道[みち]をふさぐ危険[きけん]を指摘[してき]する専門家[せんもんか]もいる。",
      "もっと面白[おもしろ]いのは、自動販売機[じどうはんばいき]が単[たん]なる道具[どうぐ]ではなく、一[ひと]つの文化[ぶんか]になりつつある点[てん]だ。人通[ひとどお]りの少[すく]ない地方[ちほう]の道[みち]では、夜[よる]に光[ひか]る機械[きかい]が道[みち]しるべの役割[やくわり]を果[は]たしている。地元[じもと]の野菜[やさい]を扱[あつか]う機械[きかい]が観光[かんこう]の名物[めいぶつ]になっている所[ところ]さえある。便利[べんり]さの裏[うら]には、守[まも]る人[ひと]のお金[かね]と手間[てま]がかかっていることを知[し]れば、次[つぎ]に前[まえ]を通[とお]る時[とき]、少[すこ]し感謝[かんしゃ]したくなるかもしれない。"
    ],
    translation: [
      "Walking through the streets of Japan, you notice vending machines placed here and there. What they sell is not only drinks; there are also machines selling ice cream, rice balls, and even umbrellas, and it is said that the variety surprises visitors from abroad. Why have vending machines spread so widely in Japan? Behind it, it is thought, lie Japan's good public safety, which makes them hard to steal even at night, and the rising cost of hiring staff.",
      "The greatest advantage of these machines is convenience. Even in the middle of the night you can buy hot coffee, and since you do not need to talk to a clerk, they are a great help when you are in a hurry. For shops, too, there is no need to hire people, so they can stay open twenty-four hours at low cost. However, it is not all convenience. Cleaning, restocking, and repairs when a machine breaks down take both time and money, and some experts point out the danger of machines falling over and blocking roads in an earthquake.",
      "What is more interesting is that vending machines are becoming a kind of culture, not just tools. On little-traveled country roads, the glowing machines serve as signposts at night. There are even places where machines selling local vegetables have become a tourist attraction. If you know that convenience hides somebody's money and labor, the next time you pass one you may feel a little grateful."
    ],
    questions: [
      {
        q: "According to the passage, why did vending machines spread so widely in Japan?",
        choices: ["Because the government gives machines to shops for free", "Because Japan is safe at night and labor costs have risen", "Because machines never break down", "Because Japanese people dislike talking to clerks"],
        answerIndex: 1,
        explanation: "The passage cites night-time safety making theft difficult and rising staff costs (夜でも盗まれにくい治安の良さと、店員を雇う費用の上昇)."
      },
      {
        q: "What problem with vending machines is mentioned?",
        choices: ["They sell only drinks", "They cannot be used in winter", "Cleaning, restocking, and repairs cost time and money", "They cause traffic jams on highways"],
        answerIndex: 2,
        explanation: "Cleaning, restocking, and repairs take time and money, and earthquake danger is also noted (清掃や補充、修理には手間もお金もかかる)."
      },
      {
        q: "What role do vending machines play in rural areas?",
        choices: ["Their light acts as a signpost on dark roads", "They sell train tickets to tourists", "They warn people about earthquakes", "They collect garbage at night"],
        answerIndex: 0,
        explanation: "On country roads with few pedestrians, the glowing machines serve as signposts at night (夜に光る機械が道しるべの役割を果たしている)."
      },
      {
        q: "What does the author suggest at the end of the passage?",
        choices: ["Vending machines should be removed from cities", "Buying from machines should be avoided", "Machines will soon disappear", "You may feel a little gratitude toward the people who maintain them"],
        answerIndex: 3,
        explanation: "Knowing the money and effort behind the convenience, you might feel a little gratitude (少し感謝したくなるかもしれない)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-82 — Eating foods in season
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-82",
    title: "旬[しゅん]の食[た]べ物[もの]を楽[たの]しむ",
    titleReading: "しゅんのたべものをたのしむ",
    level: "N3",
    summary: "The Japanese idea of shun — eating foods in season — its taste and health benefits, how modern convenience weakens seasonal awareness, and a simple way to rediscover it.",
    estMinutes: 4,
    tags: ["food", "culture", "seasons"],
    body: [
      "日本[にほん]の食[しょく]卓[たく]には「旬[しゅん]」という考[かんが]え方[かた]がある。旬[しゅん]とは、その食[た]べ物[もの]が最[もっと]もおいしく、たくさん獲[と]れる時期[じき]のことだ。例[たと]えば、春[はる]のたけのこ、夏[なつ]のとうもろこし、秋[あき]のさんま、冬[ふゆ]の大根[だいこん]というように、季節[きせつ]ごとに店[みせ]に並[なら]ぶ物[もの]が変[か]わる。スーパーの売[う]り場[ば]を見[み]るだけでも、今[いま]がどんな季節[きせつ]かが分[わ]かるほどだ。昔[むかし]の人[ひと]は暦[こよみ]を見[み]なくても、食[た]べ物[もの]から季節[きせつ]の移[うつ]り変[か]わりを感[かん]じ取[と]っていたと言[い]われている。",
      "旬[しゅん]の食[た]べ物[もの]には、味[あじ]だけでなく健康[けんこう]の面[めん]でも良[よ]さがある。その季節[きせつ]に必要[ひつよう]な栄養[えいよう]が多[おお]く含[ふく]まれていると言[い]われ、夏[なつ]のきゅうりは体[からだ]を冷[ひ]やし、冬[ふゆ]の大根[だいこん]は体[からだ]を温[あたた]めるという話[はなし]は有名[ゆうめい]だ。値段[ねだん]も安[やす]くなるので、お財布[さいふ]に優[やさ]しいという利点[りてん]もある。しかし、輸送[ゆそう]の技術[ぎじゅつ]や温室[おんしつ]の発達[はったつ]によって、一年中[いちねんじゅう]どんな野菜[やさい]でも手[て]に入[はい]るようになった。便利[べんり]になった反面[はんめん]、旬[しゅん]を意識[いしき]しないで食[た]べる人[ひと]が増[ふ]え、旬[しゅん]の味[あじ]を知[し]らない子[こ]どももいるそうだ。",
      "だからといって、いつでも食[た]べられる物[もの]が悪[わる]いというわけではない。遠[とお]い国[くに]の食材[しょくざい]を楽[たの]しむのは、食[しょく]の幅[はば]を広[ひろ]げる良[よ]い機会[きかい]でもある。大切[たいせつ]なのは、旬[しゅん]の物[もの]を食[しょく]卓[たく]にのせる習慣[しゅうかん]を取[と]り戻[もど]すことではないだろうか。近所[きんじょ]の店[みせ]で「今[いま]が旬[しゅん]です」と書[か]かれた野菜[やさい]を一[ひと]つ選[えら]んでみる。そんな小[ちい]さな習慣[しゅうかん]から、季節[きせつ]の楽[たの]しみを再発見[さいはっけん]できるはずだ。"
    ],
    translation: [
      "Japanese dining tables have the concept of 'shun.' Shun is the period when a food is at its most delicious and is caught or harvested in abundance. For example, bamboo shoots in spring, corn in summer, saury in autumn, and daikon radish in winter — the items lining store shelves change with each season. Just looking at a supermarket display is enough to tell what season it is now. It is said that people in the past sensed the turn of the seasons from food, even without looking at a calendar.",
      "Foods in season are good not only in taste but also for health. They are said to contain much of the nutrition needed in that season, and it is famous that summer cucumbers cool the body while winter daikon warms it. Prices drop too, so they are gentle on your wallet. However, thanks to developments in transport technology and greenhouses, any vegetable can now be obtained all year round. On the flip side of this convenience, more people eat without thinking of the season, and reportedly there are even children who do not know the taste of shun.",
      "That said, foods available all year are not bad. Enjoying ingredients from distant countries is also a good chance to widen the range of your diet. What matters is restoring the habit of putting seasonal items on the table, isn't it? Try picking out one vegetable labeled 'now in season' at a nearby shop. From such a small habit, you should be able to rediscover the pleasures of the seasons."
    ],
    questions: [
      {
        q: "What does 'shun' mean in the passage?",
        choices: ["A season when food is scarce", "The time when a food is most delicious and plentiful", "A type of greenhouse", "A famous Japanese dish"],
        answerIndex: 1,
        explanation: "Shun is defined as the period when food is most delicious and abundant (最もおいしく、たくさん獲れる時期のことだ)."
      },
      {
        q: "What is said about summer cucumbers and winter daikon?",
        choices: ["They are expensive in season", "They contain little nutrition", "They must be eaten together", "Cucumbers cool the body while daikon warms it"],
        answerIndex: 3,
        explanation: "Summer cucumbers cool the body and winter daikon warms it, showing the link between seasons and health (夏のきゅうりは体を冷やし、冬の大根は体を温める)."
      },
      {
        q: "What development lets people buy any vegetable all year round?",
        choices: ["A new law about vegetables", "The closing of small shops", "Progress in transport technology and greenhouses", "A decrease in farmers' wages"],
        answerIndex: 2,
        explanation: "Transport technology and greenhouse development made all vegetables available year-round (輸送の技術や温室の発達によって)."
      },
      {
        q: "What small habit does the author recommend?",
        choices: ["Choosing a vegetable labeled as being in season", "Buying only imported food", "Stopping the use of greenhouses", "Eating out more often"],
        answerIndex: 0,
        explanation: "The author suggests picking a vegetable marked 'now in season' as a small habit (「今が旬です」と書かれた野菜を一つ選んでみる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-83 — Starting an instrument as an adult
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-83",
    title: "楽器[がっき]を習[なら]い始[はじ]めるということ",
    titleReading: "がっきをならいはじめるということ",
    level: "N3",
    summary: "Why it is never too late to start an instrument, the advantages adult learners have, and the mindset that keeps practice enjoyable.",
    estMinutes: 4,
    tags: ["hobbies", "music", "learning"],
    body: [
      "「子[こ]どもの時[とき]に習[なら]っていればよかった」と思[おも]っている大人[おとな]は多[おお]い。確[たし]かに、ピアノやバイオリンのような楽器[がっき]は、小[ちい]さい頃[ころ]から始[はじ]めた方[ほう]が指[ゆび]が動[うご]きやすいと言[い]われる。しかし、楽器[がっき]を始[はじ]めるのに遅[おそ]すぎるということは決[けっ]してない。実際[じっさい]、近年[きんねん]は大人[おとな]向[む]けの音楽教室[おんがくきょうしつ]が増[ふ]えており、会社帰[かいしゃがえ]りにギターを習[なら]う人[ひと]や、退職[たいしょく]後[ご]にピアノを始[はじ]める人[ひと]も珍[めずら]しくなくなった。",
      "大人[おとな]になってから始[はじ]めることには、逆[ぎゃく]に有利[ゆうり]な点[てん]もある。まず、音楽[おんがく]について自分[じぶん]で調[しら]べ、練習[れんしゅう]の計画[けいかく]を立[た]てられる。子[こ]どもと違[ちが]い、練習[れんしゅう]が必要[ひつよう]な理由[りゆう]を理解[りかい]してコツコツ続[つづ]けられる人[ひと]は多[おお]い。また、好[す]きな曲[きょく]を自分[じぶん]のペースで弾[ひ]けるようになった時[とき]の喜[よろこ]びは、何[なに]にも代[か]えがたい。もちろん、仕事[しごと]や家事[かじ]と両立[りょうりつ]するのは難[むずか]しく、思[おも]うように上達[じょうたつ]しない時期[じき]もある。そんな時[とき]は、「人[ひと]と比[くら]べるのではなく、先月[せんげつ]の自分[じぶん]と比[くら]べる」という考[かんが]え方[かた]を思[おも]い出[だ]すと、気持[きも]ちが楽[らく]になるそうだ。",
      "何[なに]よりも大切[たいせつ]なのは、完璧[かんぺき]を目指[めざ]さないことだ。間違[まちが]いを恐[おそ]れて弾[ひ]かなければ、上達[じょうたつ]も楽[たの]しさも得[え]られない。週[しゅう]に二回[にかい]、通勤[つうきん]の前[まえ]に十五分[じゅうごふん]だけ練習[れんしゅう]する、月[つき]に一度[いちど]は発表会[はっぴょうかい]のある教室[きょうしつ]に通[かよ]う——やり方[かた]は人[ひと]それぞれでいい。楽器[がっき]は、年[とし]を取[と]った脳[のう]に新[あたら]しい刺激[しげき]を与[あた]えるとも言[い]われている。音楽[おんがく]が好[す]きだという気持[きも]ちさえあれば、始[はじ]めるのに遅[おそ]すぎる年齢[ねんれい]は存在[そんざい]しないのである。"
    ],
    translation: [
      "Many adults think, 'I wish I had learned when I was a child.' It is true that for instruments like the piano or violin, starting young is said to make the fingers more agile. However, there is never a time that is too late to start an instrument. In fact, in recent years music schools for adults have been increasing, and it is no longer rare to find people learning guitar on the way home from work or starting piano after retirement.",
      "Starting as an adult has, conversely, some advantages. First, you can research music on your own and make a practice plan. Unlike children, many adults understand why practice is necessary and can keep at it steadily. Moreover, the joy of being able to play a favorite song at your own pace is beyond compare. Of course, balancing it with work and housework is hard, and there are periods when you do not improve as you wish. At such times, remembering the idea 'compare yourself not with others but with your self of last month' makes you feel lighter.",
      "Above all, what matters is not aiming for perfection. If you are afraid of mistakes and do not play, you gain neither improvement nor enjoyment. Practicing just fifteen minutes before commuting twice a week, or attending a school with a monthly recital — each person's way is fine. Instruments are also said to give fresh stimulation to an aging brain. As long as you have the feeling of loving music, there is no age too late to begin."
    ],
    questions: [
      {
        q: "What trend is mentioned about music education?",
        choices: ["Music schools are closing down", "Music schools for adults are increasing", "Children are starting earlier than ever", "Online lessons are now banned"],
        answerIndex: 1,
        explanation: "In recent years, music schools for adults have increased (近年は大人向けの音楽教室が増えており)."
      },
      {
        q: "What advantage do adult learners have over children?",
        choices: ["They have more free time than children", "Their fingers move faster", "They can plan practice and understand why it is needed", "They never make mistakes"],
        answerIndex: 2,
        explanation: "Adults can research by themselves, make plans, and keep practicing steadily with understanding (計画を立てられる、練習が必要な理由を理解して続けられる)."
      },
      {
        q: "What advice helps when progress stalls?",
        choices: ["Comparing yourself with your self of last month, not with others", "Quitting the instrument for a while", "Practicing ten hours a day", "Buying a more expensive instrument"],
        answerIndex: 0,
        explanation: "Comparing with last month's self rather than with others eases the mind (人と比べるのではなく、先月の自分と比べる)."
      },
      {
        q: "According to the author, what is the most important attitude?",
        choices: ["Aiming to play every piece perfectly", "Never playing in front of others", "Practicing only when motivated", "Not fearing mistakes and not aiming for perfection"],
        answerIndex: 3,
        explanation: "Not aiming for perfection is key; fearing mistakes blocks both improvement and enjoyment (完璧を目指さないこと、間違いを恐れて弾かなければ得られない)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-84 — Online shopping versus real stores
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-84",
    title: "ネット通販[つうはん]と実際[じっさい]の店[みせ]",
    titleReading: "ネットつうはんとじっさいのみせ",
    level: "N3",
    summary: "How online shopping and physical stores are learning to coexist: the strengths of real shops, the convenience of the internet, and new habits that split the two.",
    estMinutes: 4,
    tags: ["shopping", "modern life", "technology"],
    body: [
      "買[か]い物[もの]の仕方[しかた]は大[おお]きく変[か]わった。スマホの画面[がめん]を数回[すうかい]タップすれば、品物[しなもの]が翌日[よくじつ]に届[とど]く。雨[あめ]の日[ひ]に荷物[にもつ]を持[も]って歩[ある]く必要[ひつよう]もなく、値段[ねだん]の比較[ひかく]も簡単[かんたん]だ。この便利[べんり]さの前[まえ]では、実際[じっさい]の店[みせ]は勝[か]てないのではないかという声[こえ]もあった。ところが、ここ数年[すうねん]、店[みせ]に足[あし]を運[はこ]ぶ客[きゃく]がまた増[ふ]えているという調査[ちょうさ]結果[けっか]が出[で]て、関係者[かんけいしゃ]を少[すこ]し驚[おどろ]かせている。",
      "実際[じっさい]の店[みせ]には、ネットでは得[え]られない価値[かち]がある。服[ふく]なら、着[き]てみなければ分[わ]からないサイズ感[かん]や手触[てざわ]りを確[たし]かめられる。食品[しょくひん]なら、色[いろ]や香[かお]りで新鮮[しんせん]さを見分[みわ]けられる。さらに、店員[てんいん]の説明[せつめい]を聞[き]き、その場[ば]で質問[しつもん]に答[こた]えてもらえる安心感[あんしんかん]も大[おお]きい。「買[か]う前[まえ]に触[ふ]れられる」という体験[たいけん]こそが、実[じつ]の店[みせ]の最[もっと]も強[つよ]い点[てん]だと言[い]えるだろう。",
      "一方[いっぽう]、ネット通販[つうはん]には、深夜[しんや]でも注文[ちゅうもん]でき、重[おも]い物[もの]を家[いえ]まで運[はこ]んでくれる利点[りてん]がある。最近[さいきん]の傾向[けいこう]を見[み]ると、毎日[まいにち]の買[か]い物[もの]はネットで、特別[とくべつ]な物[もの]や楽[たの]しみのための買[か]い物[もの]は店[みせ]で、と使[つか]い分[わ]ける人[ひと]が増[ふ]えているらしい。つまり、どちらか一方[いっぽう]が消[き]えるのではなく、それぞれの良[よ]さを生[い]かした形[かたち]に変[か]わっていくのだろう。買[か]い物[もの]は「物[もの]を手[て]に入[い]れる行為[こうい]」から、「時間[じかん]を楽[たの]しむ行為[こうい]」へと進化[しんか]しつつあるのかもしれない。"
    ],
    translation: [
      "The way people shop has changed greatly. A few taps on a smartphone screen, and goods arrive the next day. There is no need to walk in the rain carrying luggage, and comparing prices is easy. Some voices said that real stores could not win against such convenience. Yet a survey finding that customers are again visiting stores more in recent years has somewhat surprised people involved.",
      "Physical stores have value that the internet cannot provide. With clothes, you can check the fit and texture that you cannot know without trying them on. With food, you can judge freshness by color and smell. In addition, the reassurance of hearing a clerk's explanation and having your questions answered on the spot is great. The experience of 'being able to touch before buying' can be called the strongest point of real stores.",
      "On the other hand, online shopping lets you order even late at night and brings heavy items to your home. Looking at recent trends, it seems more people divide their use: everyday shopping online, and special or pleasure shopping in stores. In other words, neither side will disappear; the practice will change into a form that makes the best of each one's strengths. Shopping may be evolving from an act of obtaining things into an act of enjoying time."
    ],
    questions: [
      {
        q: "Why did some people think physical stores could not compete?",
        choices: ["Stores had too many staff members", "Products in stores were always broken", "Online shopping was too convenient", "The government supported online shops"],
        answerIndex: 2,
        explanation: "The convenience of next-day delivery and easy comparison made some say real stores could not win (実際の店は勝てないのではないか)."
      },
      {
        q: "What is described as the strongest point of physical stores?",
        choices: ["Being able to touch products before buying", "Being open twenty-four hours", "Having lower prices than the internet", "Offering free delivery"],
        answerIndex: 0,
        explanation: "The experience of being able to touch before buying is the strongest point (買う前に触れられるという体験こそが最も強い点)."
      },
      {
        q: "How do people increasingly divide their shopping?",
        choices: ["Everything is bought in stores", "Everything is bought online", "Food is only bought in stores", "Daily shopping online and special purchases in stores"],
        answerIndex: 3,
        explanation: "Many people use the internet for daily items and stores for special or fun purchases (毎日の買い物はネットで、特別な物や楽しみのための買い物は店で)."
      },
      {
        q: "What does the author conclude about the future of shopping?",
        choices: ["Online shopping will destroy all stores", "The two forms will merge, each using its strengths", "Stores will ban smartphones", "Prices will keep falling forever"],
        answerIndex: 1,
        explanation: "Neither side will vanish; shopping will change into a form using each one's good points (どちらか一方が消えるのではなく、それぞれの良さを生かした形に)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-85 — Sports injuries and prevention
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-85",
    title: "スポーツ障害[しょうがい]と予防[よぼう]",
    titleReading: "スポーツしょうがいとよぼう",
    level: "N3",
    summary: "How sports injuries in youth club activities develop slowly and go unnoticed, three basics of prevention, and why rest is an investment, not laziness.",
    estMinutes: 5,
    tags: ["sports", "health", "youth"],
    body: [
      "運動[うんどう]が健康[けんこう]に良[よ]いことは分[わ]かっていても、やり方[かた]を間違[まちが]えると体[からだ]を痛[いた]めてしまうことがある。特[とく]に、高校[こうこう]生[せい]の部活動[ぶかつどう]では、同[おな]じ動作[どうさ]を毎日[まいにち]何時間[なんじかん]も繰[く]り返[かえ]すため、肩[かた]やひざ、腰[こし]を痛[いた]める選手[せんしゅ]が後[あと]を絶[た]たない。こうしたスポーツによる体[からだ]の障害[しょうがい]は、大[おお]きな事故[じこ]と違[ちが]って少[すこ]しずつ進[すす]むため、本人[ほんにん]が気[き]づきにくいという特徴[とくちょう]がある。",
      "障害[しょうがい]を防[ふせ]ぐ基本[きほん]は、三[みっ]つある。一[ひと]つ目[め]は、練習[れんしゅう]の前後[ぜんご]にしっかり体[からだ]を動[うご]かして準備[じゅんび]することだ。二[ふた]つ目[め]は、痛[いた]みを我慢[がまん]しないことである。「少[すこ]し痛[いた]いけど大丈夫[だいじょうぶ]」と続[つづ]けた結果[けっか]、一年間[いちねんかん]プレーできなくなった例[れい]も少[すく]なくない。三[みっ]つ目[め]は、休養[きゅうよう]も練習[れんしゅう]の一[いち]部[ぶ]だと考[かんが]えることだ。筋肉[きんにく]は、動[うご]かしている間[あいだ]ではなく、休[やす]んでいる間[あいだ]に強[つよ]くなるという研究[けんきゅう]結果[けっか]もあり、休[やす]むことはサボりではなく、上達[じょうたつ]のための投資[とうし]なのだ。",
      "コーチや親[おや]の対応[たいおう]も重要[じゅうよう]だ。痛[いた]みを「頑張[がんば]りが足[た]りないからだ」と決[き]めつけず、痛[いた]みを言葉[ことば]にできた時[とき]にほめる指導[しどう]も広[ひろ]がりつつある。選手[せんしゅ]本人[ほんにん]も、体[からだ]の状態[じょうたい]を毎日[まいにち]記録[きろく]しておけば、小[ちい]さな変化[へんか]に早[はや]く気[き]づける。体[からだ]は一生[いっしょう]使[つか]う物[もの]だ。今[いま]の大会[たいかい]のために体[からだ]を壊[こわ]しては元[もと]も子[こ]もない。長[なが]くスポーツを楽[たの]しむためにも、賢[かしこ]い休[やす]み方[かた]を身[み]につけたい物[もの]だ。"
    ],
    translation: [
      "Even knowing that exercise is good for health, you can hurt your body if the way you do it is wrong. Especially in high school club activities, where the same motions are repeated for hours every day, players damaging shoulders, knees, or backs never cease to appear. Unlike a big accident, such sports injuries progress little by little, so the players themselves tend not to notice them.",
      "There are three basics for preventing injury. First, move your body thoroughly before and after practice to prepare it. Second, do not endure pain. There are many cases of players who kept going thinking 'it hurts a little but it's fine' and ended up unable to play for a year. Third, treat rest as part of practice. Some research results show that muscles grow stronger while resting, not while moving — in short, resting is not laziness but an investment in improvement.",
      "The response of coaches and parents also matters. Guidance that does not dismiss pain as laziness due to lack of effort, and instead praises players when they can put pain into words, is spreading too. Players themselves, if they record their physical condition daily, can notice small changes early. The body is used for a whole life. Ruining it for today's tournament means losing everything. To enjoy sports for a long time, let us acquire a wise way of resting."
    ],
    questions: [
      {
        q: "Why are sports injuries in club activities hard for players to notice?",
        choices: ["They happen only during matches", "They develop little by little, unlike big accidents", "They cause no pain at all", "Coaches hide them from players"],
        answerIndex: 1,
        explanation: "Unlike big accidents, these injuries progress gradually, so players find them hard to notice (少しずつ進むため、本人が気づきにくい)."
      },
      {
        q: "What does the passage say about enduring pain?",
        choices: ["Endurance builds character", "Pain always disappears in a day", "It can lead to being unable to play for a year", "It is required by most coaches"],
        answerIndex: 2,
        explanation: "Ignoring pain with 'a bit sore but fine' has left players unable to play for a year (一年間プレーできなくなった例も少なくない)."
      },
      {
        q: "According to the research mentioned, when do muscles become stronger?",
        choices: ["While resting rather than while exercising", "Only while lifting heavy weights", "Immediately after drinking water", "Only during competition"],
        answerIndex: 0,
        explanation: "Muscles grow stronger while resting, not while moving (休んでいる間に強くなるという研究結果)."
      },
      {
        q: "How should coaches and parents treat complaints of pain?",
        choices: ["Tell players to try harder", "Ignore all complaints", "Send players home immediately", "Not dismiss it as laziness, and praise players who put pain into words"],
        answerIndex: 3,
        explanation: "Guidance that does not decide pain is just lack of effort, and praises players who can verbalize it, is spreading (痛みを…決めつけず、言葉にできた時にほめる指導)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-86 — Getting along with the news
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-86",
    title: "ニュースとの付[つ]き合[あ]い方[かた]",
    titleReading: "ニュースとのつきあいかた",
    level: "N3",
    summary: "The problems of constant news notifications and biased information selection, and habits — fixed viewing times and checking sources — for surviving an age of too much information.",
    estMinutes: 4,
    tags: ["media", "information", "modern life"],
    body: [
      "朝[あさ]起[お]きてすぐにニュースを見[み]る人[ひと]は多[おお]い。スマホのおかげで、いつでもどこでも世界[せかい]のでき事[ごと]を知[し]れる時代[じだい]になった。これは大[おお]きな進歩[しんぽ]だが、同時[どうじ]に新[あたら]しい問題[もんだい]も生[う]んでいる。通知[つうち]が来[く]るたびに画面[がめん]を見[み]てしまい、気[き]がつけば何時間[なんじかん]も情報[じょうほう]を見[み]ていた、という経験[けいけん]はないだろうか。また、情報[じょうほう]を取[と]りすぎると、かえって不安[ふあん]が強[つよ]くなるという研究[けんきゅう]結果[けっか]も報告[ほうこく]されている。",
      "さらに、ニュースには「選[えら]ぶ」という動作[どうさ]が含[ふく]まれている。配信[はいしん]側[がわ]は読[よ]まれやすい見出[みだ]しを作[つく]り、読[よ]む側[がわ]の私[わたし]たちは自分[じぶん]の好[す]きな意見[いけん]ばかりを選[えら]んで見[み]てしまう。その結果[けっか]、世界[せかい]は自分[じぶん]の思[おも]う通[とお]りのものでできているような気[き]がしてしまう。しかし、現実[げんじつ]はもっと複雑[ふくざつ]だ。自分[じぶん]と違[ちが]う立場[たちば]の人[ひと]の言葉[ことば]にも、一度[いちど]は耳[みみ]を傾[かたむ]ける姿勢[しせい]が必要[ひつよう]だろう。",
      "健康的[けんこうてき]な付[つ]き合[あ]い方[かた]としては、見[み]る時間[じかん]を決[き]める、情報源[じょうほうげん]を一[ひと]つか二[ふた]つに限[かぎ]る、見[み]た情報[じょうほう]が正[ただ]しいか別[べつ]の情報源[じょうほうげん]で確[たし]かめる、といった習慣[しゅうかん]が挙[あ]げられる。ニュースは私[わたし]たちの生活[せいかつ]に役立[やくだ]つ道具[どうぐ]であって、一日中[いちにちじゅう]付[つ]き合[あ]う相[あいて]手[て]ではない。受[う]け取[と]る側[がわ]の私[わたし]たちが賢[かしこ]く選[えら]び、適度[てきど]な距離[きょり]を保[たも]つこと。それが、情報過多[じょうほうかた]の時代[じだい]を生[い]き抜[ぬ]くコツなのだろう。"
    ],
    translation: [
      "Many people look at the news as soon as they wake up. Thanks to smartphones, we live in an age when we can know what happens in the world anytime, anywhere. This is great progress, but it has also created new problems. Isn't there the experience of looking at the screen every time a notification arrives, and realizing hours have passed watching information? Research results also report that taking in too much information can actually strengthen anxiety.",
      "Moreover, news includes the act of 'choosing.' The distributing side creates headlines that are easy to read, and we readers choose and watch only the opinions we like. As a result, we come to feel that the world is made of things just as we think. However, reality is more complicated. We need the attitude of lending an ear at least once to the words of people with different positions.",
      "As for healthy ways of dealing with news, habits such as deciding when to watch, limiting information sources to one or two, and checking whether what you saw is correct in another source can be named. News is a tool useful for our lives, not a partner to keep company with all day. We on the receiving side should choose wisely and keep a moderate distance. That is the knack for surviving an age of information overload."
    ],
    questions: [
      {
        q: "What experience is described in the first paragraph?",
        choices: ["Getting a job through a news app", "Losing a phone during a trip", "Realizing hours passed while looking at information after notifications", "Winning a prize for reading many articles"],
        answerIndex: 2,
        explanation: "Notifications make people keep looking, and hours pass before they notice (通知が来るたびに画面を見てしまい、気がつけば何時間も)."
      },
      {
        q: "According to the passage, why can our view of the world become distorted?",
        choices: ["Because news is always false", "Because we tend to read only opinions we like, chosen by easy headlines", "Because few people own smartphones", "Because the world changes too fast"],
        answerIndex: 1,
        explanation: "Distributors make easy headlines and we select only opinions we like, so the world seems as we think (自分の好きな意見ばかりを選んで見てしまう)."
      },
      {
        q: "Which habit does the author recommend?",
        choices: ["Watching the news all day long", "Believing every headline at once", "Never using a smartphone again", "Watching at fixed times and verifying facts in another source"],
        answerIndex: 3,
        explanation: "Recommended habits are deciding viewing time, limiting sources, and checking facts elsewhere (見る時間を決める…別の情報源で確かめる)."
      },
      {
        q: "What is the final advice for living in an age of information overload?",
        choices: ["Keep a moderate distance and choose wisely", "Subscribe to as many sources as possible", "Let applications decide everything", "Share every article you read"],
        answerIndex: 0,
        explanation: "The knack is choosing wisely and keeping a moderate distance (賢く選び、適度な距離を保つこと)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-87 — The joys of a home vegetable garden
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-87",
    title: "家庭[かてい]菜園[さいえん]の楽[たの]しみ",
    titleReading: "かていさいえんのたのしみ",
    level: "N3",
    summary: "The growing popularity of home vegetable gardening: how easy it can be, its taste and environmental benefits, and the deeper respect for food it teaches.",
    estMinutes: 4,
    tags: ["gardening", "food", "environment"],
    body: [
      "ベランダや小[ちい]さな庭[にわ]で野菜[やさい]を育[そだ]てる人[ひと]が増[ふ]えている。プランターと土[つち]、種[たね]があれば、ミニトマトやきゅうりは意外[いがい]と簡単[かんたん]に育[そだ]つ。手入[てい]れと言[い]っても、水[みず]をやり、実[み]が重[おも]くなるにつれて支[ささ]えを立[た]てるくらいだ。それでも、初[はじ]めて実[み]が赤[あか]くなった時[とき]の喜[よろこ]びは大[おお]きく、「子[こ]どもの頃[ころ]の自由研究[じゆうけんきゅう]を思[おも]い出[だ]す」と話[はな]す人[ひと]もいる。",
      "家庭[かてい]菜園[さいえん]の良[よ]さは、何[なに]よりも味[あじ]と新鮮[しんせん]さだ。収穫[しゅうかく]したての野菜[やさい]の味[あじ]は、店[みせ]で買[か]う物[もの]とは別格[べっかく]だという声[こえ]が多[おお]い。環境[かんきょう]の面[めん]でも、店[みせ]の野菜[やさい]は遠[とお]くから運[はこ]ばれてくるが、自分[じぶん]の部屋[へや]で育[そだ]てた物[もの]は輸送[ゆそう]のエネルギーがほぼゼロだ。栄養[えいよう]も、収穫[しゅうかく]直後[ちょくご]が最[もっと]も多[おお]いと言[い]われている。もちろん、虫[むし]に食[た]べられたり、水[みず]のやりすぎで枯[か]らしたりと、失敗[しっぱい]もあろう。しかし、その失敗[しっぱい]から学[まな]ぶことも多[おお]いのだ。",
      "さらにおもしろいのは、野菜[やさい]を育[そだ]てた経験[けいけん]が、食[た]べ物[もの]への感謝[かんしゃ]の気持[きも]ちを変[か]えることだ。自分[じぶん]で育[そだ]てたことがある人[ひと]は、スーパーで野菜[やさい]を見[み]る目[め]が変[か]わる。畑[はたけ]仕事[しごと]の人[ひと]の大変[たいへん]さが分[わ]かるようになり、食[た]べ残[のこ]しが減[へ]ったという報告[ほうこく]もある。小[ちい]さなプランターから大[おお]きな学[まな]びが生[う]まれる。これこそが、家庭[かてい]菜園[さいえん]の本当[ほんとう]の楽[たの]しみなのではないだろうか。"
    ],
    translation: [
      "More people are growing vegetables on balconies or in small gardens. With a planter, soil, and seeds, mini tomatoes and cucumbers grow surprisingly easily. Maintenance just means watering and setting up supports as the fruit grows heavy. Even so, the joy when the fruit first turns red is great, and some people say it reminds them of their childhood summer research project.",
      "The best thing about home gardening is the taste and freshness. Many say vegetables just harvested are in a class apart from store-bought ones. Environmentally too, store vegetables are carried from far away, but what you grow in your own room needs almost no transport energy. Nutrition is also said to be highest right after harvest. Of course, there will be failures — insects eating your plants, or wilting from overwatering. But much can also be learned from those failures.",
      "Even more interesting is that the experience of growing vegetables changes your feeling of gratitude toward food. People who have grown their own see supermarket vegetables with different eyes. Reports even say people come to understand the hardship of farm work and waste less food. A big lesson grows from a small planter. That may be the true pleasure of home gardening."
    ],
    questions: [
      {
        q: "What is said about growing mini tomatoes and cucumbers?",
        choices: ["They need a large field", "They grow surprisingly easily with a planter, soil, and seeds", "They never bear fruit at home", "They require expensive machines"],
        answerIndex: 1,
        explanation: "With a planter, soil, and seeds they grow surprisingly easily (プランターと土、種があれば…意外と簡単に育つ)."
      },
      {
        q: "What environmental benefit is mentioned?",
        choices: ["It cools the city in summer", "It increases the number of bees", "It needs almost no transport energy", "It reduces neighborhood noise"],
        answerIndex: 2,
        explanation: "Homegrown vegetables need almost no transport energy, unlike store vegetables carried from afar (輸送のエネルギーがほぼゼロだ)."
      },
      {
        q: "What kinds of failure are mentioned?",
        choices: ["Insects eating plants and wilting from too much water", "Neighbors stealing the harvest", "Seeds that never sprout at all", "Vegetables growing too fast"],
        answerIndex: 0,
        explanation: "Failures include being eaten by insects and wilting from overwatering (虫に食べられたり、水のやりすぎで枯らしたり)."
      },
      {
        q: "How can growing vegetables change a person?",
        choices: ["They begin selling vegetables for profit", "They stop eating vegetables entirely", "They become professional farmers quickly", "They understand farm work's hardship and waste less food"],
        answerIndex: 3,
        explanation: "Growers understand farmers' hardship, and reports say food waste decreases (畑仕事の人の大変さが分かるようになり、食べ残しが減った)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-88 — Teenagers and smartphones
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-88",
    title: "十代[じゅうだい]とスマートフォン",
    titleReading: "じゅうだいとスマートフォン",
    level: "N3",
    summary: "For teenagers the smartphone is clock, dictionary, and social lifeline; the real issues are sleep, comparison anxiety, and online traces — and adults should teach judgment, not just forbid.",
    estMinutes: 4,
    tags: ["technology", "teenagers", "education"],
    body: [
      "スマートフォンは今[いま]の十代[じゅうだい]の若者[わかもの]にとって、目覚[めざ]まし時計[どけい]でもあり、辞書[じしょ]でもあり、友達[ともだち]との連絡[れんらく]手段[しゅだん]でもある。親[おや]の世代[せだい]には、友達[ともだち]と話[はな]すのは学校[がっこう]か公衆電話[こうしゅうでんわ]だったが、今[いま]の子[こ]どもたちは寝[ね]る前[まえ]もメッセージを交[か]わしている。だからといって、スマホが悪[わる]いと決[き]めるのは早[はや]すぎるだろう。道具[どうぐ]そのものには、良[よ]い面[めん]と悪[わる]い面[めん]の両方[りょうほう]がある物[もの]だ。",
      "問題[もんだい]は使[つか]い方[かた]だ。夜[よる]遅[おそ]くまで画面[がめん]を見[み]ると、睡眠[すいみん]の質[しつ]が下[さ]がり、次[つぎ]の日[ひ]の授業[じゅぎょう]に集中[しゅうちゅう]できなくなる。また、友達[ともだち]の投稿[とうこう]を見[み]るたびに「自分[じぶん]だけ取[と]り残[のこ]されている」と感[かん]じる気持[きも]ちが、十代[じゅうだい]の心[こころ]を疲[つか]れさせるという調査[ちょうさ]結果[けっか]もある。さらに、一度[いちど]ネットに書[か]いた物[もの]は消[け]しても残[のこ]ることがあり、書[か]く前[まえ]に考[かんが]える習慣[しゅうかん]が要[い]る。",
      "一方[いっぽう]で、うまく使[つか]えば、スマホは学[まな]びの強[つよ]い味方[みかた]になる。分[わ]からない言葉[ことば]をすぐ調[しら]べられるし、遠[とお]くの先生[せんせい]の講義[こうぎ]を見[み]ることもできる。大切[たいせつ]なのは、大人[おとな]が「使[つか]うな」と叫[さけ]ぶのではなく、考[かんが]え方[かた]を一緒[いっしょ]に学[まな]ぶことだ。自分[じぶん]で時間[じかん]を決[き]め、使[つか]った後[あと]に気分[きぶん]が良[よ]くなるかどうかで取捨選択[しゅしゃせんたく]する。そんな力[ちから]は、学校[がっこう]の授業[じゅぎょう]より先[さき]に、家庭[かてい]の中[なか]で育[そだ]てられるべきだろう。"
    ],
    translation: [
      "For today's teenagers, the smartphone is an alarm clock, a dictionary, and a means of contact with friends. In their parents' generation, talking with friends meant school or a public phone, but today's children exchange messages even before sleeping. That said, it is too early to decide that smartphones are bad. A tool itself has both good sides and bad sides.",
      "The problem is how they are used. Looking at the screen late into the night lowers the quality of sleep and makes it hard to concentrate in the next day's classes. Also, survey results show that feeling 'only I am left out' each time they see friends' posts tires teenagers' hearts. Furthermore, what is once written online can remain even after deletion, so the habit of thinking before posting is needed.",
      "On the other hand, used well, a smartphone becomes a strong ally of learning. You can look up unknown words at once, and even watch lectures by teachers far away. What matters is not for adults to shout 'don't use it' but to learn ways of thinking together. Deciding your own time and choosing by whether using it makes you feel better afterward — such ability should be raised at home before school classes."
    ],
    questions: [
      {
        q: "How does the author view the smartphone itself?",
        choices: ["It is purely harmful for teenagers", "As a tool, it has both good and bad sides", "It should be replaced by public phones", "It is useless without adults"],
        answerIndex: 1,
        explanation: "The tool itself has both good and bad sides; blaming it is premature (道具そのものには、良い面と悪い面の両方がある)."
      },
      {
        q: "What does research show about teenagers and friends' posts?",
        choices: ["Posts improve sleep quality", "Posts help concentration in class", "Feeling left out tires their hearts", "Posts replace real friendship"],
        answerIndex: 2,
        explanation: "Feeling only oneself is left out when seeing friends' posts wears out teens' hearts (自分だけ取り残されている…心を疲れさせる調査結果)."
      },
      {
        q: "What is said about things written online?",
        choices: ["They may remain even after being deleted", "They disappear after one day", "They can be seen only by teachers", "They cost money to post"],
        answerIndex: 0,
        explanation: "Once written online, things can remain even if deleted, so think before posting (消しても残ることがあり、書く前に考える習慣が要る)."
      },
      {
        q: "What role should adults play according to the passage?",
        choices: ["Confiscate all phones at night", "Buy the newest phone models for children", "Read every message secretly", "Learn ways of thinking together instead of simply forbidding use"],
        answerIndex: 3,
        explanation: "Adults should not just shout 'don't use it' but learn thinking together (考え方を一緒に学ぶことだ)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-89 — Shrines and temples in daily life
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-89",
    title: "身近[みぢか]な神社[じんじゃ]とお寺[てら]",
    titleReading: "みぢかなじんじゃとおてら",
    level: "N3",
    summary: "The quiet presence of shrines and temples in daily Japanese life, how to tell them apart, and the small community actions that keep this culture alive for the next generation.",
    estMinutes: 5,
    tags: ["culture", "tradition", "community"],
    body: [
      "あなたの家[いえ]の近[ちか]くに、神社[じんじゃ]やお寺[てら]はあるだろうか。正月[しょうがつ]の初詣[はつもうで]以外[いがい]は、ほとんど気[き]にしたことがないという人[ひと]も多[おお]いのではないか。しかし、その存在[そんざい]は意外[いがい]と古[ふる]く、何百年[なんびゃくねん]もの間[あいだ]この土地[とち]を見守[みまも]ってきた。境内[けいだい]の大[おお]きな木[き]や石[いし]は、この町[まち]の歴史[れきし]そのものである。お宮参[みやまい]りや七五三[しちごさん]、お葬式[そうしき]など、人生[じんせい]の大[おお]きな場面[ばめん]も、多[おお]くの人[ひと]は神社[じんじゃ]やお寺[てら]と共[とも]に歩[あゆ]んできた。",
      "神社[じんじゃ]とお寺[てら]の違[ちが]いを正確[せいかく]に説明[せつめい]できる人[ひと]は、案外[あんがい]少[すく]ない。簡単[かんたん]に言[い]えば、神社[じんじゃ]は日本[にほん]古来[こらい]の神[かみ]さまをおまつりする場所[ばしょ]で、お寺[てら]は仏[ほとけ]さまの教[おし]えを広[ひろ]める場所[ばしょ]だ。神社[じんじゃ]の入口[いりぐち]には鳥居[とりい]があり、お寺[てら]にはお墓[はか]があることが多[おお]い。参拝[さんぱい]の仕方[しかた]も違[ちが]う。神社[じんじゃ]では二礼二拍手一礼[にれいにはくしゅいちれい]、お寺[てら]では手[て]を合[あ]わせておじぎをする。正[ただ]しい作法[さほう]を知[し]っていれば、旅行[りょこう]先[さき]でも役[やく]に立[た]つだろう。",
      "最近[さいきん]は、地域[ちいき]のお祭[まつ]りを手伝[てつだ]う人[ひと]が減[へ]り、神社[じんじゃ]やお寺[てら]が経営[けいえい]の問題[もんだい]を抱[かか]えることも増[ふ]えた。だからこそ、私[わたし]たちにできることは多い。掃除[そうじ]に参加[さんか]する、お祭[まつ]りの運営[うんえい]を手伝[てつだ]う、参拝[さんぱい]の作法[さほう]を子[こ]どもに教[おし]える。こうした小[ちい]さな活動[かつどう]が、文化[ぶんか]を次[つぎ]の世代[せだい]へつなぐ。歴史[れきし]ある建物[たてもの]や木々[きぎ]を守[まも]るのは、専門家[せんもんか]だけではなく、その土地[とち]に住[す]む全[すべ]ての人[ひと]の役目[やくめ]なのだ。"
    ],
    translation: [
      "Is there a shrine or temple near your house? Many people, aside from the New Year's first visit, hardly pay attention to them. Yet their presence is surprisingly old, watching over this land for hundreds of years. The big trees and stones on the grounds are the very history of the town. Through great scenes of life — the first shrine visit of a baby, the seven-five-three celebration, funerals — many people have walked together with shrines and temples.",
      "Few people can accurately explain the difference between shrines and temples. Simply put, shrines are places that enshrine the gods of ancient Japan, while temples are places that spread the Buddha's teachings. Shrines have torii gates at the entrance, and temples often have graves. The way of worship also differs: at shrines, two bows, two claps, and one bow; at temples, you put your hands together and bow. Knowing the correct manners will be useful even when traveling.",
      "Recently, fewer people help with local festivals, and shrines and temples increasingly face management problems. That is why there is much we can do: join in cleaning, help run festivals, teach children the manners of worship. Such small activities hand the culture to the next generation. Protecting historic buildings and trees is the role of everyone living on the land, not only of experts."
    ],
    questions: [
      {
        q: "What role have shrines and temples played in people's lives?",
        choices: ["They were built only for tourists", "They opened only in modern times", "They have accompanied people through major life events", "They are mainly places for business meetings"],
        answerIndex: 2,
        explanation: "From baby visits to funerals, people have walked life's big scenes with shrines and temples (人生の大きな場面も…共に歩んできた)."
      },
      {
        q: "Which is a simple difference between shrines and temples?",
        choices: ["Shrines are newer than temples", "Shrines enshrine Japanese gods and have torii; temples spread Buddhism and often have graves", "Temples never hold ceremonies", "Shrines are only in cities"],
        answerIndex: 1,
        explanation: "Shrines enshrine Japan's ancient gods and have torii; temples spread the Buddha's teachings and often have graves (神社は…神さまをおまつりする場所で、お寺は…)."
      },
      {
        q: "What is the correct worship style at a shrine?",
        choices: ["Putting hands together and bowing only", "Clapping ten times quickly", "Ringing a bell with a hammer", "Two bows, two claps, and one bow"],
        answerIndex: 3,
        explanation: "At shrines the style is two bows, two claps, one bow (神社では二礼二拍手一礼)."
      },
      {
        q: "What can ordinary people do to support shrines and temples?",
        choices: ["Join cleaning, help festivals, and teach children the manners", "Donate all their savings", "Move to live beside famous temples", "Avoid visiting to keep them quiet"],
        answerIndex: 0,
        explanation: "Joining cleaning, helping festivals, and teaching children are named as things we can do (掃除に参加する、運営を手伝う、作法を教える)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-90 — How anime is made
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-90",
    title: "アニメはどう作[つく]られるか",
    titleReading: "アニメはどうつくられるか",
    level: "N3",
    summary: "A look behind Japanese animation: the many stages from storyboard to voice recording, the harsh schedules, and what viewers can do to support the creators.",
    estMinutes: 5,
    tags: ["anime", "culture", "industry"],
    body: [
      "日本[にほん]のアニメは世界[せかい]で愛[あい]されているが、その制作[せいさく]の裏側[うらがわ]を知[し]る人[ひと]は少[すく]ない。一本[いっぽん]のアニメは、絵[え]を描[か]く人[ひと]、色[いろ]を塗[ぬ]る人[ひと]、声[こえ]を出[だ]す人[ひと]、音楽[おんがく]を作[つく]る人[ひと]など、何十人[なんじゅうにん]もの手[て]を経[へ]て完成[かんせい]する。まず原作[げんさく]となる漫画[まんが]や小説[しょうせつ]があり、それを絵[え]コンテと呼[よ]ばれる設計図[せっけいず]に直[なお]す。この段階[だんかい]で、話[はなし]の流[なが]れやカメラの位置[いち]がほぼ決[き]まってしまうのだ。",
      "作画[さくが]では、一秒間[いちびょうかん]を何枚[なんまい]もの絵[え]で表現[ひょうげん]する。背景[はいけい]と、動[うご]くキャラクターは別[べつ]のチームが担当[たんとう]するため、合[あ]わせる仕事[しごと]も必要[ひつよう]だ。色[いろ]が塗[ぬ]られ、撮影[さつえい]が終[お]わると、最後[さいご]に声優[せいゆう]の録音[ろくおん]と音楽[おんがく]の作業[さぎょう]が待[ま]っている。放送[ほうそう]は深夜[しんや]の三十分[さんじゅっぷん]だが、その三十分[さんじゅっぷん]を作[つく]るのに実[じつ]は数[すう]か月[げつ]がかかっている。厳[きび]しいスケジュールは業界[ぎょうかい]の大[おお]きな課題[かだい]とされ、若[わか]い作[つく]り手[て]が続[つづ]かない問題[もんだい]も指摘[してき]されている。",
      "観客[かんきゃく]にできることもある。まず、海賊版[かいざくばん]を見[み]ないことだ。違法[いほう]なサイトで見[み]られる動画[どうが]のせいで、作[つく]り手[て]に入[はい]るお金[かね]が減[へ]ってしまう。公式[こうしき]の配信[はいしん]サービスやディスクを利用[りよう]すれば、そのお金[かね]が次[つぎ]の作品[さくひん]を作[つく]る力[ちから]になる。字幕[じまく]で見[み]れば日本語[にほんご]の勉強[べんきょう]にもなる。「面白[おもしろ]かった」という一言[ひとこと]をSNSに書[か]くことだって、制作者[せいさくしゃ]の大[おお]きな応援[おうえん]になるのだ。"
    ],
    translation: [
      "Japanese animation is loved around the world, but few know what happens behind its production. One episode is completed through the hands of dozens of people: those who draw, those who paint colors, those who perform voices, those who make music. First there is an original manga or novel, which is turned into a design plan called an e-konte (storyboard). At this stage, the flow of the story and camera positions are mostly fixed.",
      "In the drawing stage, one second is expressed with many pictures. Backgrounds and moving characters are handled by different teams, so work to match them is needed too. After colors are painted and filming ends, the voice actors' recording and music work wait at the end. A broadcast is thirty minutes late at night, but in fact it takes several months to make those thirty minutes. The severe schedule is seen as a big problem in the industry, and the difficulty of young creators continuing is also pointed out.",
      "There are things viewers can do, too. First, do not watch pirated copies. Because of videos viewable on illegal sites, the money reaching creators decreases. If you use official streaming services or discs, that money becomes the power to make the next work. Watching with subtitles also helps you study Japanese. Even writing a single line like 'it was interesting' on social media is a great support for the creators."
    ],
    questions: [
      {
        q: "What is an 'e-konte' according to the passage?",
        choices: ["A type of voice recording", "A music sheet for the theme song", "A design plan where the story flow and camera positions are set", "The final broadcast timetable"],
        answerIndex: 2,
        explanation: "The original story is turned into a design plan called e-konte, fixing story flow and camera positions (絵コンテと呼ばれる設計図に直す)."
      },
      {
        q: "Why is the industry's schedule called a problem?",
        choices: ["Broadcasts are too long", "Thirty minutes of animation takes months, and young creators struggle to continue", "Voice actors refuse to work at night", "Studios are too far from cities"],
        answerIndex: 1,
        explanation: "Thirty minutes takes months to make, and the severe schedule plus young creators not lasting are cited (数か月がかかっている…作り手が続かない問題)."
      },
      {
        q: "What can viewers do to support creators?",
        choices: ["Avoid illegal sites and use official services", "Watch only late-night broadcasts", "Draw their own episodes", "Stop commenting on social media"],
        answerIndex: 0,
        explanation: "Not watching pirated copies and using official services turns money into power for the next work (海賊版を見ないこと…公式の配信サービスを利用)."
      },
      {
        q: "What extra benefit is mentioned about subtitles?",
        choices: ["They make episodes longer", "They reduce production costs", "They are required for broadcasts", "They help you study Japanese"],
        answerIndex: 3,
        explanation: "Watching with subtitles also becomes Japanese study (字幕で見れば日本語の勉強にもなる)."
      }
    ]
  }
];
