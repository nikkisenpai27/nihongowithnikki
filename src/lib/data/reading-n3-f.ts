import type { ReadingPassage } from "@/lib/types";

// N3 reading passages set F (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN3F: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n3-51 — Convenience stores
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-51",
    title: "コンビニの役割[やくわり]",
    titleReading: "コンビニのやくわり",
    level: "N3",
    summary: "An examination of how convenience stores have grown beyond simple shops into all-purpose service hubs, and the hidden burdens behind that convenience.",
    estMinutes: 4,
    tags: ["convenience stores", "daily life", "society"],
    body: [
      "今[こん]どき、コンビニは日本[にほん]の生活[せいかつ]に欠[か]かせない存在[そんざい]になっている。全国[ぜんこく]には五万以上[ごまんいじょう]の店[みせ]があり、どこに住[す]んでいても、歩[ある]いて数分[すうふん]のところで見[み]つけられるだろう。食[た]べ物[もの]や飲[の]み物[もの]だけでなく、日常用品[にちじょうようひん]や郵便[ゆうびん]のサービスも提供[ていきょう]している。また、二十四時間[にじゅうよじかん]営業[えいぎょう]なので、深夜[しんや]に急[きゅう]に必要[ひつよう]になったものも買[か]える。",
      "コンビニの便利[べんり]さは、店舗[てんぽ]そのものだけではない。近年[きんねん]では、宅配便[たくはいびん]の受[う]け取[と]りや公共料金[こうきょうりょうきん]の支払[しはら]い、チケットの購入[こうにゅう]など、生活[せいかつ]に関[かん]するさまざまな用事[ようじ]を一[ひと]つの店[みせ]で済[す]ませることができる。お年寄[としより]の中[なか]には、近[ちか]くのコンビニが事実上[じじつじょう]、地域[ちいき]の窓口[まどぐち]になっているという人[ひと]もいる。このように、コンビニの役割[やくわり]は単[たん]なる買[か]い物[もの]の場所[ばしょ]を超[こ]えて広[ひろ]がっている。",
      "しかし、その便利[べんり]さには問題点[もんだいてん]もある。電気[でんき]を一日中[いちにちじゅう]つけ、ゴミも多[おお]く出[だ]すため、環境[かんきょう]への負担[ふたん]が指摘[してき]されている。また、二十四時間[にじゅうよじかん]営業[えいぎょう]は、少[すく]ない人員[じんいん]で働[はたら]く店員[てんいん]に大[おお]きな負担[ふたん]を与[あた]えているという指摘[してき]もある。便利[べんり]なものに慣[な]れすぎると、それが当[あ]たり前[まえ]になってしまい、実[じつ]は維持[いじ]が難[むずか]しいシステムだということに気[き]づきにくい。利用者[りようしゃ]の一人[ひとり]として、その裏側[うらがわ]も考[かんが]えてみる必要[ひつよう]があるだろう。"
    ],
    translation: [
      "Nowadays, convenience stores have become an indispensable part of life in Japan. There are more than fifty thousand stores nationwide, so no matter where you live, you can probably find one within a few minutes' walk. They provide not only food and drinks but also everyday goods and postal services. Moreover, because they operate twenty-four hours a day, you can buy things you suddenly need late at night.",
      "The convenience of convenience stores is not limited to the stores themselves. In recent years, you can handle various errands related to daily life at a single store, such as receiving package deliveries, paying public utility bills, and buying tickets. Among the elderly, some say that the nearby convenience store has effectively become the local service counter. In this way, the role of convenience stores has expanded beyond being simply a place to shop.",
      "However, that convenience also has problems. Because electricity is kept on all day and a lot of trash is produced, the burden on the environment has been pointed out. In addition, some also point out that twenty-four-hour operation places a heavy burden on store clerks working with small staffs. When people get too used to convenient things, they come to take them for granted and find it hard to notice that this is actually a system that is difficult to maintain. As one of its users, we probably need to think about the hidden side of it as well."
    ],
    questions: [
      {
        q: "According to the passage, what can people do at convenience stores besides buying food and drinks?",
        choices: ["Only banking", "Receiving packages, paying public utility bills, and buying tickets", "Renewing passports", "Borrowing books"],
        answerIndex: 1,
        explanation: "The passage lists 宅配便の受け取りや公共料金の支払い、チケットの購入など as errands that can be done at one store."
      },
      {
        q: "How do some elderly people regard their local convenience store?",
        choices: ["As a place to avoid", "As a rival to supermarkets", "As a de facto community service window", "As a workplace for young people"],
        answerIndex: 2,
        explanation: "Some elderly people say the nearby store has effectively become the local window (近くのコンビニが事実上、地域の窓口になっている)."
      },
      {
        q: "What problems with convenience stores are pointed out in the passage?",
        choices: ["High prices and small portions", "Environmental burden from electricity and trash, and the burden on clerks from 24-hour operation", "Too few stores in rural areas", "Poor customer service"],
        answerIndex: 1,
        explanation: "Electricity on all day and much trash burden the environment, and 24-hour operation burdens understaffed clerks (環境への負担が指摘されている / 店員に大きな負担を与えている)."
      },
      {
        q: "What does the author suggest users of convenience stores should do?",
        choices: ["Demand even longer opening hours", "Stop using convenience stores completely", "Think about the hidden side of this convenient system", "Blame the store clerks"],
        answerIndex: 2,
        explanation: "The author says users should also consider the other side, since the system is actually hard to maintain (その裏側も考えてみる必要がある)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-52 — Language learning
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-52",
    title: "外国語[がいこくご]を学[まな]ぶということ",
    titleReading: "がいこくごをまなぶということ",
    level: "N3",
    summary: "Why vocabulary and grammar alone cannot make a language usable, how language exchange helps, and why continuing without fearing mistakes is the real shortcut.",
    estMinutes: 5,
    tags: ["language learning", "study methods"],
    body: [
      "ある言語[げんご]を話[はな]せるようになりたいと思[おも]ったとき、何[なに]から始[はじ]めるべきだろうか。単語[たんご]を覚[おぼ]えることや文法[ぶんぽう]の規則[きそく]を理解[りかい]することは当然[とうぜん]必要[ひつよう]だが、それだけでは実際[じっさい]に使[つか]えるようにはならない。言語[げんご]は、あくまでもコミュニケーションの道具[どうぐ]なので、実際[じっさい]に人[ひと]とやり取[と]りしながら使[つか]う機会[きかい]を持[も]つことが重要[じゅうよう]だと言[い]われている。",
      "しかし、日本[にほん]で外国語[がいこくご]を学[まな]ぶ場合[ばあい]、その機会[きかい]を作[つく]るのは必[かなら]ずしも容易[ようい]ではない。周[まわ]りに話[はな]し相手[あいて]がいないと、授業[じゅうぎょう]で学[まな]んだことを使[つか]う場面[ばめん]がほとんどない。そこで、オンラインのサービスを利用[りよう]して、遠[とお]くにいる人[ひと]と言語[げんご]を交換[こうかん]しながら練習[れんしゅう]する学習者[がくしゅうしゃ]が増[ふ]えている。お互[たが]いの母語[ぼご]を教[おし]え合[あ]う方法[ほうほう]であれば、お金[かね]をほとんどかけずに練習[れんしゅう]を続[つづ]けられる。",
      "ただし、言語[げんご]の上達[じょうたつ]には時間[じかん]がかかるものである。数[すう]か月[げつ]続[つづ]けても思[おも]うように話[はな]せないと、やる気[き]が下[さ]がってしまい、途中[とうちゅう]であきらめる人[ひと]も少[すく]なくない。上達[じょうたつ]が感[かん]じられない時期[じき]こそ、続[つづ]けるかどうかが重要[じゅうよう]だと言[い]える。完璧[かんぺき]な表現[ひょうげん]を気[き]にしすぎず、間違[まちが]いを恐[おそ]れず使[つか]い続[つづ]けることこそ、言語[げんご]を身[み]につけるための近道[ちかみち]なのだろう。"
    ],
    translation: [
      "When you want to become able to speak a language, what should you start with? Memorizing vocabulary and understanding grammar rules are naturally necessary, but with those alone you cannot become able to actually use it. Since a language is, after all, a tool for communication, it is said to be important to have opportunities to use it while actually interacting with people.",
      "However, when learning a foreign language in Japan, creating such opportunities is not necessarily easy. If there is no one around to talk with, there are hardly any situations to use what was learned in class. Therefore, more learners are using online services to practice by exchanging languages with people far away. With a method where each teaches the other his or her mother tongue, you can continue practicing with almost no money.",
      "That said, progress in a language takes time. If you cannot speak as well as you hoped even after continuing for a few months, your motivation drops, and not a few people give up halfway. It is precisely during the period when progress is hard to feel that whether you keep going matters. Not worrying too much about perfect expressions and continuing to use the language without fearing mistakes is probably the shortcut to mastering it."
    ],
    questions: [
      {
        q: "Why is memorizing vocabulary and grammar alone not enough?",
        choices: ["Because vocabulary changes too quickly", "Because language is a communication tool and must be used with people", "Because grammar rules are unimportant", "Because teachers do not teach vocabulary"],
        answerIndex: 0,
        explanation: "The passage says language is a tool for communication, so chances to use it while interacting are essential (言語はコミュニケーションの道具なので、実際に人とやり取りしながら使う機会を持つことが重要)."
      },
      {
        q: "What advantage does language exchange have, according to the passage?",
        choices: ["It guarantees native-level pronunciation", "It replaces classroom lessons entirely", "It is faster than any other method", "It allows practice with almost no money"],
        answerIndex: 3,
        explanation: "By teaching each other's mother tongues, learners can keep practicing with little cost (お互いの母語を教え合う方法であれば、お金をほとんどかけずに練習を続けられる)."
      },
      {
        q: "Why do some language learners give up halfway?",
        choices: ["Because they cannot speak as hoped after a few months and lose motivation", "Because online services are too expensive", "Because grammar is too difficult", "Because teachers assign too much homework"],
        answerIndex: 1,
        explanation: "When months of effort do not produce the hoped-for speaking ability, motivation drops and some quit (思うように話せないと、やる気が下がってしまい、途中であきらめる人も少なくない)."
      },
      {
        q: "What is the author's final advice for language learners?",
        choices: ["Focus only on perfect grammar", "Avoid speaking until you are fluent", "Keep using the language without fearing mistakes", "Learn many languages at once"],
        answerIndex: 2,
        explanation: "Continuing to use the language without fear of mistakes, rather than obsessing over perfect expressions, is the shortcut (間違いを恐れず使い続けることこそ、言語を身につけるための近道)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-53 — Remote work
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-53",
    title: "在宅[ざいたく]勤務[きんむ]という選択[せんたく]",
    titleReading: "ざいたくきんむというせんたく",
    level: "N3",
    summary: "The benefits of working from home for employees and companies, its hidden difficulties in communication and self-management, and hybrid styles as a solution.",
    estMinutes: 4,
    tags: ["remote work", "working styles"],
    body: [
      "数年前[すうねんまえ]から、日本[にほん]でも自宅[じたく]で働[はたら]く「在宅勤務[ざいたくきんむ]」を取[と]り入[い]れる会社[かいしゃ]が増[ふ]えている。通勤[つうきん]に使[つか]っていた時間[じかん]がなくなるため、従業員[じゅうぎょういん]にとっては自由[じゆう]な時間[じかん]が増[ふ]えるという大[おお]きなメリットがある。また、会社[かいしゃ]側[がわ]にとっても、オフィスの面積[めんせき]を小[ちい]さくするなどのコストの削減[さくげん]につながる。さらに、遠[とお]くに住[す]んでいる人[ひと]でも働[はたら]けるようになるため、採用[さいよう]の範囲[はんい]が広[ひろ]がる点[てん]も見[み]逃[のが]せない。",
      "一方[いっぽう]で、在宅勤務[ざいたくきんむ]には難[むずか]しさもある。上司[じょうし]や同僚[どうりょう]と顔[かお]を合[あ]わせる機会[きかい]が減[へ]るため、相談[そうだん]したいことがあっても、声[こえ]をかけるタイミングがつかみにくい。仕事[しごと]の進[すす]み方[かた]が見[み]えにくいので、勤務[きんむ]時間[じかん]をきちんと管理[かんり]する自己[じこ]管理[かんり]の力[ちから]が求[もと]められる。家[いえ]の中[なか]に誘惑[ゆうわく]が多[おお]いことを理由[りゆう]に、集中[しゅうちゅう]できなくなってしまう人[ひと]もいるようだ。",
      "そのため、リモートワークを成功[せいこう]させるには、工夫[くふう]が必要[ひつよう]だ。例[たと]えば、作業[さぎょう]スペースを決[き]めたり、休[やす]む時間[じかん]をはっきりさせるといった方法[ほうほう]がある。また、週[しゅう]のうち数[すう]日[にち]はオフィスに出勤[しゅっきん]するというハイブリッド型[がた]の働[はたら]き方[かた]を取[と]り入[い]れる会社[かいしゃ]も多[おお]くなった。在宅勤務[ざいたくきんむ]は単[たん]なる流行[りゅうこう]ではなく、これからの働[はたら]き方[かた]の一[ひと]つの形[かたち]として、改善[かいぜん]されながら定着[ていちゃく]していくだろう。"
    ],
    translation: [
      "For the past few years, companies in Japan that adopt \"remote work,\" working from home, have been increasing. Since the time once spent commuting disappears, there is a big benefit for employees in having more free time. Also for companies, it leads to cost reductions such as making office space smaller. Furthermore, since even people living far away can work, the range of hiring widens, which is also a point not to be overlooked.",
      "On the other hand, remote work has difficulties too. Because chances to meet bosses and colleagues face to face decrease, even when you want to consult about something, it is hard to find the timing to speak up. Since how work is progressing is hard to see, the ability to properly manage one's own working hours is required. It seems there are also people who become unable to concentrate, citing the many temptations at home.",
      "For that reason, ingenuity is necessary to make remote work succeed. For example, there are methods like deciding on a workspace or making rest times clear. In addition, more companies have adopted a hybrid style in which employees go to the office several days a week. Remote work is not a mere trend; it will probably take root as one form of future working styles while being improved."
    ],
    questions: [
      {
        q: "According to the passage, what is one benefit of remote work for companies?",
        choices: ["Employees work longer hours", "Cost reductions such as smaller offices and a wider hiring range", "Less need for computers", "Higher employee salaries"],
        answerIndex: 1,
        explanation: "Companies can cut costs by shrinking office space, and hiring range widens (オフィスの面積を小さくするなどのコストの削減につながる / 採用の範囲が広がる)."
      },
      {
        q: "What is one difficulty of remote work mentioned in the passage?",
        choices: ["It is impossible to take breaks", "Hard-to-find timing for consultations and the need for self-management", "Colleagues talk too much", "Offices become too crowded"],
        answerIndex: 0,
        explanation: "With fewer face-to-face chances, it is hard to find the timing to ask for advice, and self-management of working hours is required (声をかけるタイミングがつかみにくい / 自己管理の力が求められる)."
      },
      {
        q: "Why do some people lose the ability to concentrate while working from home?",
        choices: ["Because offices are too noisy", "Because they commute every day", "Because there are too many temptations at home", "Because the internet is slow"],
        answerIndex: 2,
        explanation: "Some people cite the many temptations at home as the reason they cannot concentrate (家の中に誘惑が多いことを理由に、集中できなくなってしまう人もいる)."
      },
      {
        q: "What working style have more companies adopted as a compromise?",
        choices: ["Working only at night", "A hybrid style with several office days per week", "Abolishing offices completely", "Four-day weekends"],
        answerIndex: 1,
        explanation: "A hybrid style of going to the office a few days a week has become common (週のうち数日はオフィスに出勤するというハイブリッド型の働き方)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-54 — Social media
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-54",
    title: "SNSとの上手[じょうず]な付[つ]き合[あ]い方[かた]",
    titleReading: "エヌエスエスとのじょうずなつきあいかた",
    level: "N3",
    summary: "The convenience of social media for staying connected, the risk of unfair self-comparison, and the need for careful judgment about what we post.",
    estMinutes: 4,
    tags: ["social media", "mental health"],
    body: [
      "スマートフォンの普及[ふきゅう]により、SNSを毎日[まいにち]利用[りよう]する人[ひと]が急[きゅう]増[ぞう]している。遠[とお]くにいる友人[ゆうじん]と気軽[きがる]に連絡[れんらく]を取[と]れたり、興味[きょうみ]のある情報[じょうほう]を集[あつ]められたりと、便利[べんり]な面[めん]は多[おお]い。また、普段[ふだん]会[あ]えない人[ひと]の近況[きんきょう]を知[し]ることができ、人[ひと]と人[ひと]とのつながりを保[たも]つ助[たす]けにもなっている。",
      "しかしその一方[いっぽう]、SNSの使[つか]い方[かた]を間違[まちが]えると、心[こころ]の健康[けんこう]を損[そこ]なうことがある。例[たと]えば、友人[ゆうじん]が楽[たの]しそうに旅行[りょこう]の写真[しゃしん]を投稿[とうこう]しているのを見[み]ると、自分[じぶん]の生活[せいかつ]と比[くら]べて劣[おと]っているように感[かん]じてしまう人[ひと]もいる。だが、SNSには見[み]せたい場面[ばめん]だけが載[の]っていることが多[おお]く、それは生活[せいかつ]の一部[いちぶ]にすぎない。他[ほか]の人[ひと]と比[くら]べたところで、あまり意味[いみ]はないのだ。",
      "また、投稿[とうこう]する内容[ないよう]についても注意[ちゅうい]が必要[ひつよう]だ。一度[いちど]公開[こうかい]した情報[じょうほう]は、消[け]しても完全[かんぜん]に消[き]えるとは限[かぎ]らない。就職[しゅうしょく]の際[さい]に、過去[かこ]の投稿[とうこう]が原因[げんいん]で評価[ひょうか]に影響[えいきょう]を与[あた]えたという話[はなし]も聞[き]く。SNSは便利[べんり]な道具[どうぐ]だが、使[つか]う人[ひと]の側[がわ]の判断[はんだん]が大[おお]きく問[と]われる。便利[べんり]さに頼[たよ]りすぎず、上手[じょうず]に付[つ]き合[あ]っていく姿勢[しせい]が大切[たいせつ]だろう。"
    ],
    translation: [
      "Due to the spread of smartphones, the number of people using social media every day has increased rapidly. There are many convenient aspects, such as easily keeping in touch with friends far away and gathering information of interest. Also, you can learn the latest news of people you do not usually meet, which helps maintain connections between people.",
      "However, on the other hand, using social media in the wrong way can harm one's mental health. For example, when people see a friend happily posting travel photos, some feel inferior compared to their own lives. But social media often carries only the scenes people want to show, and that is merely a part of life. Comparing yourself with others hardly has any meaning.",
      "Also, attention is necessary regarding what you post. Information published once does not necessarily disappear completely even if you delete it. There are also stories that in job hunting, past posts affected a person's evaluation. Social media is a convenient tool, but the judgment of the user is greatly tested. Rather than relying too much on its convenience, an attitude of handling it skillfully is important."
    ],
    questions: [
      {
        q: "What is mentioned as a benefit of social media in the passage?",
        choices: ["It raises salaries", "It replaces all face-to-face meetings", "It helps maintain connections by letting people know how others are doing", "It removes the need for telephones"],
        answerIndex: 2,
        explanation: "You can learn the latest situations of people you rarely meet, which helps keep human connections (普段会えない人の近況を知ることができ、人と人とのつながりを保つ助けにもなっている)."
      },
      {
        q: "Why does the author say comparing yourself with friends' posts is meaningless?",
        choices: ["Because friends post fake accounts", "Because social media often shows only the scenes people want to show", "Because travel photos are always boring", "Because likes are bought"],
        answerIndex: 1,
        explanation: "SNS carries mostly the scenes people want to show, which is only a part of life (SNSには見せたい場面だけが載っていることが多く、それは生活の一部にすぎない)."
      },
      {
        q: "What risk about posted information is pointed out?",
        choices: ["Deleted information may not disappear completely and can affect job hunting", "Posts automatically become public news", "Photos always cost money", "Accounts are deleted every year"],
        answerIndex: 0,
        explanation: "Once published, information does not necessarily vanish even if deleted, and there are stories of it affecting job-hunting evaluations (消しても完全に消えるとは限らない / 就職の際に…評価に影響を与えた)."
      },
      {
        q: "What attitude does the author recommend toward social media?",
        choices: ["Posting as much as possible", "Avoiding it entirely", "Believing everything shown there", "Not relying on it too much and handling it skillfully"],
        answerIndex: 3,
        explanation: "The author urges not depending too much on its convenience but maintaining a posture of dealing with it well (便利さに頼りすぎず、上手に付き合っていく姿勢が大切)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-55 — Recycling
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-55",
    title: "ごみの分別[ぶんべつ]と資源[しげん]のリサイクル",
    titleReading: "ごみのぶんべつとしげんのりさいくる",
    level: "N3",
    summary: "How Japan's trash separation feeds a recycling system that turns waste into new resources, and why reducing waste from the start matters even more.",
    estMinutes: 5,
    tags: ["recycling", "environment"],
    body: [
      "日本[にほん]では、家庭[かてい]から出[だ]るごみを種類[しゅるい]ごとに分[わ]けて出[だ]すことが、地域[ちいき]のルールとして決[き]められている。燃[も]えるごみ、燃[も]えないごみ、資源[しげん]ごみなど、分類[ぶんるい]は自治体[じちたい]によって様々[さまざま]だ。初[はじ]めて日本[にほん]で暮[く]らす外国人[がいこくじん]の中[なか]には、この分別[ぶんべつ]の複雑[ふくざつ]さに驚[おどろく]人[ひと]もいる。しかし、この地道[じてい]な努力[どりょく]があるからこそ、資源[しげん]が有効[ゆうこう]に使[つか]われているのだ。",
      "リサイクルとは、使[つか]わなくなった物[もの]を新[あたら]しい資源[しげん]として再利用[さいりよう]することである。例[たと]えば、ペットボトルは、回収[かいしゅう]された後[あと]、加工[かこう]されて服[ふく]や文房具[ぶんぼうぐ]などに変[か]わることがある。びんや缶[かん]も、また同[おな]じ物[もの]の原料[げんりょう]として生[う]まれ変[か]わる。ごみを減[へ]らすだけでなく、新[あたら]しい資源[しげん]を生[う]み出[だ]すこのシステムは、資源[しげん]が少[すく]ない日本[にほん]にとって特[とく]に重要[じゅうよう]なものだと言[い]える。",
      "ただ、リサイクルにはコストもかかる。せっかく分[わ]けても、回収[かいしゅう]や加工[かこう]に多[おお]くのエネルギーを使[つか]う場合[ばあい]もある。それならば、もともとごみを出[だ]さない工夫[くふう]のほうが効果的[こうかてき]だという考[かんが]え方[かた]も広[ひろ]がってきた。買[か]い物[もの]の時[とき]にはマイバッグを持[も]参[さん]し、余[あま]り買[か]わないようにするなど、消費者[しょうひしゃ]一人[ひとり]の行動[こうどう]も影響力[えいきょうりょく]を持[も]っている。まずは「分[わ]ける」から「減[へ]らす」へと、意識[いしき]を変[か]えていく段階[だんかい]にあるのだろう。"
    ],
    translation: [
      "In Japan, taking out household trash separated by type is set as a local rule. The classification, such as burnable trash, non-burnable trash, and recyclable resources, varies by municipality. Among foreigners living in Japan for the first time, there are people surprised by the complexity of this separation. However, it is precisely because of this steady effort that resources are used effectively.",
      "Recycling means reusing things we no longer use as new resources. For example, after PET bottles are collected, they are sometimes processed and turned into clothing or stationery. Bottles and cans are also reborn as raw materials for the same products. This system, which not only reduces trash but also creates new resources, is especially important for Japan, which has few resources.",
      "However, recycling also costs money. Even though things are carefully separated, collection and processing sometimes use much energy. For that reason, the way of thinking that devising not to produce trash in the first place is more effective has spread too. Actions of each consumer, such as bringing their own bag when shopping and avoiding buying too much, also have influence. We are probably at the stage of shifting our awareness from \"separating\" to \"reducing.\""
    ],
    questions: [
      {
        q: "What surprises some foreigners who first live in Japan?",
        choices: ["The high price of trash bags", "The complexity of trash separation rules", "The smell of burnable trash", "The number of trash trucks"],
        answerIndex: 1,
        explanation: "Some foreigners are surprised by how complicated the separation rules are (この分別の複雑さに驚く人もいる)."
      },
      {
        q: "What example of recycling is given in the passage?",
        choices: ["Old newspapers become money", "Bottles are thrown into the sea", "PET bottles are turned into clothing or stationery", "Food waste becomes fertilizer"],
        answerIndex: 2,
        explanation: "Collected PET bottles are processed and can become clothing or stationery (ペットボトルは…加工されて服や文房具などに変わることがある)."
      },
      {
        q: "Why is this system especially important for Japan according to the passage?",
        choices: ["Because Japan has many tourists", "Because Japan produces the most trash in the world", "Because Japan has few natural resources", "Because Japanese people love shopping"],
        answerIndex: 2,
        explanation: "A system creating new resources is especially important for resource-poor Japan (資源が少ない日本にとって特に重要なものだと言える)."
      },
      {
        q: "What shift in thinking does the author describe at the end?",
        choices: ["From recycling to incineration", "From \"separating\" to \"reducing\" waste in the first place", "From burning to burying trash", "From personal action to government action only"],
        answerIndex: 1,
        explanation: "The author says we are at the stage of changing awareness from \"separating\" to \"reducing,\" e.g., bringing one's own bag (「分ける」から「減らす」へと、意識を変えていく段階にある)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-56 — Eating abroad
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-56",
    title: "海外[かいがい]での食事[しょくじ]という冒険[ぼうけん]",
    titleReading: "かいがいでのしょくじというぼうけん",
    level: "N3",
    summary: "Encountering different table customs and unexpected flavors when eating abroad, the fun of daring to try, and basic rules for staying healthy.",
    estMinutes: 4,
    tags: ["travel", "food culture"],
    body: [
      "海外[かいがい]へ旅行[りょこう]すると、その土地[とち]の料理[りょうり]を楽[たの]しみにしている人[ひと]が多[おお]いだろう。しかし、実際[じっさい]に現地[げんち]の食[しょく]文化[ぶんか]に触[ふ]れてみると、日本[にほん]とは全[まった]く違[ちが]う習慣[しゅうかん]に面食[めんく]らうこともある。例[たと]えば、スープを飲[の]むときの音[おと]、手[て]で食[た]べるかどうか、チップの文化[ぶんか]の有無[うむ]など、国[くに]によって常識[じょうしき]が違[ちが]う。旅程[りょてい]を楽[たの]しむためには、あらかじめその国[くに]のマナーを調[しら]べておくと安心[あんしん]だ。",
      "味[あじ]の面[めん]でも、予想[よそう]外[がい]のことが起[お]こる。香辛料[こうしんりょう]が強[つよ]すぎて食[た]べられないこともあれば、逆[ぎゃく]に日本[にほん]の食[しょく]べ物[もの]に近[ちか]くてほっとすることもある。中[なか]には、外見[がいけん]からは中身[なかみ]が分[わ]からない料理[りょうり]もあり、注文[ちゅうもん]する際[さい]には勇気[ゆうき]がいる。だが、こうした挑戦[ちょうせん]こそが、旅[たび]の楽[たの]しみの一[ひと]つだと考[かんが]える人[ひと]も多[おお]い。その土地[とち]の味[あじ]は、後[あと]まで記憶[きおく]に残[のこ]るものだ。",
      "もちろん、体調[たいちょう]管理[かんり]も大切[たいせつ]だ。水[みず]や食[しょく]べ物[もの]が合[あ]わずに、旅[たび]の途中[とうちゅう]で体[からだ]を壊[こわ]してしまう観光客[かんこうきゃく]もいる。安心[あんしん]のためには、生[なま]ものを避[さ]ける、水分[すいぶん]補給[ほきゅう]にはボトル水[みず]を飲[の]むなど、いくつかの基本[きほん]的[てき]なルールを守[まも]るのがよい。食事[しょくじ]は旅[たび]の最大[さいだい]の楽[たの]しみでもあるから、健康[けんこう]に気[き]をつけながら、現地[げんち]の味[あじ]を思[おも]いきり味[あじ]わってみたいものだ。"
    ],
    translation: [
      "When traveling abroad, many people look forward to the local cuisine. However, when you actually encounter the local food culture, you are sometimes taken aback by customs completely different from Japan's. For example, the sound of drinking soup, whether to eat with your hands, the presence or absence of a tipping culture — common sense differs by country. To enjoy your itinerary with peace of mind, it is safe to research that country's manners beforehand.",
      "In terms of taste, unexpected things happen too. Sometimes the spices are too strong to eat; other times the food is close to Japanese dishes and you feel relieved. Among them are dishes whose contents cannot be guessed from their appearance, and ordering them takes courage. But many people think that such challenges are one of the joys of travel. The taste of that place is something that stays in your memory long after.",
      "Of course, managing your physical condition is also important. There are tourists who fall ill during their trip because the water or food does not agree with them. For peace of mind, it is good to observe several basic rules, such as avoiding raw foods and drinking bottled water for hydration. Since meals are one of the greatest pleasures of travel, we want to savor local flavors to our heart's content while taking care of our health."
    ],
    questions: [
      {
        q: "Why does the author recommend researching a country's manners beforehand?",
        choices: ["To save money on restaurants", "Because table customs and common sense differ from country to country", "Because reservations are required everywhere", "To avoid learning the language"],
        answerIndex: 1,
        explanation: "Common sense differs by country — soup sounds, eating with hands, tipping culture (国によって常識が違う)."
      },
      {
        q: "What is one possible surprise regarding taste mentioned in the passage?",
        choices: ["All foreign food is sweet", "Foreign food never changes", "Spices may be too strong, or food may be surprisingly close to Japanese dishes", "Restaurants refuse foreign customers"],
        answerIndex: 2,
        explanation: "Sometimes spices are too strong to eat, and sometimes food is close to Japanese food and a relief (香辛料が強すぎて食べられないこともあれば、逆に…近くてほっとすることもある)."
      },
      {
        q: "Why do some tourists get sick during their trips?",
        choices: ["They walk too much", "Because the water or food does not suit their bodies", "They sleep in trains", "Because hotels are cold"],
        answerIndex: 0,
        explanation: "Water or food that does not agree with them makes some tourists break down mid-trip (水や食べ物が合わずに、旅の途中で体を壊してしまう観光客もいる)."
      },
      {
        q: "Which rule is suggested for staying healthy while eating abroad?",
        choices: ["Eat only at hotels", "Avoid raw foods and drink bottled water", "Skip all meals", "Drink tap water everywhere"],
        answerIndex: 3,
        explanation: "Basic rules like avoiding raw food and using bottled water for hydration are recommended (生ものを避ける、水分補給にはボトル水を飲むなど)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-57 — Train manners
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-57",
    title: "電車[でんしゃ]の中[なか]のマナーについて",
    titleReading: "でんしゃのなかのマナーについて",
    level: "N3",
    summary: "Unwritten rules on Japanese trains, unconscious forms of nuisance, regional differences, and the idea that manners are really consideration for others.",
    estMinutes: 4,
    tags: ["train manners", "society"],
    body: [
      "日本[にほん]の電車[でんしゃ]の中[なか]では、さまざまなマナーが守[まも]られている。乗客[じょうきゃく]はきっぷを買[か]い、並[なら]んで待[ま]ち、順番[じゅんばん]に乗[の]り込[こ]む。車内[しゃない]では大[おお]きな声[こえ]で話[はな]すことや通話[つうわ]をすることを避[さ]けるのが普通[ふつう]だ。混[こ]んでいる時間帯[じかんたい]には、お年寄[としより]や体[からだ]の不自由[ふじゆう]な人[ひと]に席[せき]を譲[ゆず]る動[うご]きも見[み]られる。これらは特[とく]に法律[ほうりつ]で決[き]められているわけではないが、多[おお]くの人[ひと]が当[あ]たり前[まえ]のこととして実践[じっせん]している。",
      "しかし、すべての乗客[じょうきゃく]が同[おな]じように考[かんが]えているわけではない。大声[おおごえ]で話[はな]す人[ひと]、足[あし]を広[ひろ]げて座[すわ]る人[ひと]、優先席[ゆうせんせき]を占[し]めたままスマホを見[み]ている人[ひと]もいる。中[なか]には、自分[じぶん]では守[まも]っているつもりでも、音量[おんりょう]の大[おお]きいイヤホンのように無意識[むいしき]に迷惑[めいわく]をかけている場合[ばあい]もある。マナーは他人[たにん]から指摘[してき]されるまで気[き]づかないこともあるのだ。",
      "興味深[きょうみぶ]いのは、地域[ちいき]による差[さ]だ。大[おお]きな都市[とし]では静[しず]かにするのが常識[じょうしき]だが、地方[ちほう]の電車[でんしゃ]では、初[はじ]めて会[あ]う人[ひと]同士[どうし]が気楽[きらく]に会話[かいわ]をすることもある。どちらが正[ただ]しいというものではなく、その地域[ちいき]の空気[くうき]に合[あ]わせた振[ふ]る舞[ま]いが求[もと]められる。マナーとは、単[たん]なる規則[きそく]ではなく、共[とも]に過[す]ごす人[ひと]への思[おも]いやりである。相手[あいて]の気持[きも]ちを想像[そうぞう]する習慣[しゅうかん]こそが、快適[かいてき]な車内[しゃない]を作[つく]るのだろう。"
    ],
    translation: [
      "Inside Japanese trains, various manners are observed. Passengers buy tickets, wait in line, and board in order. Inside the cars, it is normal to avoid talking loudly or making phone calls. During crowded hours, movements of giving up seats to the elderly or people with disabilities can also be seen. These are not especially established by law, but many people practice them as a matter of course.",
      "However, not all passengers think the same way. There are people who talk in loud voices, people who sit with their legs spread, and people who stare at their phones while occupying priority seats. Among them are cases of causing nuisance unconsciously, like loud earphones, even though the person believes they are following the rules. Manners are sometimes not noticed until someone else points them out.",
      "What is interesting is the difference by region. In big cities, keeping quiet is common sense, but on local trains, strangers sometimes chat casually with each other. Neither is simply right; behavior that fits the atmosphere of the region is required. Manners are not mere rules but consideration for the people spending time together. The habit of imagining how others feel is probably what creates a comfortable train car."
    ],
    questions: [
      {
        q: "Which behavior is considered normal inside Japanese trains?",
        choices: ["Talking on the phone loudly", "Sitting with legs spread wide", "Avoiding loud talking and phone calls", "Rushing ahead of others when boarding"],
        answerIndex: 2,
        explanation: "In train cars it is normal to avoid loud talking and phone calls (車内では大きな声で話すことや通話をすることを避けるのが普通だ)."
      },
      {
        q: "What is given as an example of causing nuisance without realizing it?",
        choices: ["Eating snacks", "Wearing earphones at high volume", "Reading a book", "Standing near the door"],
        answerIndex: 1,
        explanation: "Loud earphones are cited as unconscious nuisance even by people who think they follow the rules (音量の大きいイヤホンのように無意識に迷惑をかけている場合もある)."
      },
      {
        q: "What regional difference about train manners is mentioned?",
        choices: ["Trains do not run in the countryside", "Big cities allow loud conversation", "Local trains sometimes have casual conversation among strangers", "Priority seats exist only in Tokyo"],
        answerIndex: 2,
        explanation: "In cities silence is the norm, but on local trains strangers sometimes talk casually (地方の電車では、初めて会う人同士が気楽に会話をすることもある)."
      },
      {
        q: "What does the author say manners fundamentally are?",
        choices: ["Rules written into law", "Consideration for the people sharing the space", "Habits only for the elderly", "A way to punish rude passengers"],
        answerIndex: 3,
        explanation: "Manners are not mere rules but thoughtfulness toward people spending time together (マナーとは、単なる規則ではなく、共に過ごす人への思いやりである)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-58 — Traditional crafts
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-58",
    title: "伝統[でんとう]工芸[こうげい]を次[つぎ]へつなぐ",
    titleReading: "でんとうこうげいをつぎへつなぐ",
    level: "N3",
    summary: "The value of handcrafted Japanese traditional crafts, the crisis of cheap imports and aging artisans, and new moves to modernize and sell globally.",
    estMinutes: 5,
    tags: ["traditional crafts", "culture"],
    body: [
      "長[なが]い歴史[れきし]を持[も]つ日本[にほん]の伝統工芸[でんとうこうげい]には、陶器[とうき]、染[そ]め物[もの]、漆器[しっき]など、実[じつ]に多[おお]くの種類[しゅるい]がある。どの分野[ぶんや]でも、職人[しょくにん]たちは年月[としつき]をかけて技[わざ]を磨[みが]いてきた。一枚[いちまい]の布[ぬの]、一[ひと]つの器[うつわ]が完成[かんせい]するまでには、何[なん]十[じゅう]もの工程[こうてい]と、多[おお]くの時間[じかん]がかかる。機械[きかい]で作[つく]られた物[もの]にはない温[ぬく]もりがあると、愛好者[あいこうしゃ]たちから高[たか]い評価[ひょうか]を得[え]ている。",
      "しかし、伝統工芸[でんとうこうげい]の世界[せかい]は、今[いま]、大[おお]きな壁[かべ]に直面[ちょくめん]している。海外[かいがい]から安[やす]い製品[せいひん]が輸入[ゆにゅう]され、国内[こくない]の製品[せいひん]は売[う]れにくくなっている。また、職人[しょくにん]の高齢化[こうれいか]が進[すす]み、技[わざ]を受け[う]け継[つ]ぐ若[わか]い人[ひと]が足[た]りないという問題[もんだい]も深刻[しんこく]だ。習得[しゅうとく]までに時間[じかん]がかかるうえ、収入[しゅうにゅう]が安[やす]定[てい]しにくいためだ。このままでは、貴重[きちょう]な技[わざ]が失[うしな]われてしまうおそれもある。",
      "そんな中[なか]、新[あたら]しい動[うご]きも始[はじ]まっている。デザインを現代[げんだい]の生活[せいかつ]に合[あ]うように変[か]え、若[わか]い世代[せだい]向[む]け[け]の商品[しょうひん]を開発[かいはつ]する工房[こうぼう]が増[ふ]えている。インターネットを使[つか]えば、海外[かいがい]の客[きゃく]に直接[ちょくせつ]売[う]ることもできる。技[わざ]を守[まも]るだけでなく、時代[じだい]に合[あ]わせて進化[しんか]させる姿勢[しせい]こそが、伝統工芸[でんとうこうげい]を未来[みらい]へつなぐ力[ちから]になるのではないだろうか。"
    ],
    translation: [
      "Japanese traditional crafts with long histories include truly many types, such as ceramics, dyed fabrics, and lacquerware. In every field, artisans have spent years polishing their techniques. Completing a single piece of cloth or a single vessel requires dozens of processes and much time. Because of a warmth that machine-made products lack, they receive high praise from enthusiasts.",
      "However, the world of traditional crafts now faces a big wall. Cheap products are imported from overseas, and domestic products have become hard to sell. Also, the aging of artisans is advancing, and the problem of not having enough young people to inherit the techniques is serious. This is because it takes a long time to master the skills, and income is not easily stable. If things continue like this, there is a risk that precious techniques will be lost.",
      "Amid this, new movements have begun too. Workshops that change designs to suit modern life and develop products for younger generations are increasing. Using the internet, it is also possible to sell directly to overseas customers. Rather than merely protecting the techniques, it is probably the attitude of evolving them to fit the times that becomes the power to connect traditional crafts to the future."
    ],
    questions: [
      {
        q: "Why do enthusiasts highly value traditional crafts according to the passage?",
        choices: ["Because they are cheap", "Because they can be mass-produced", "Because they have a warmth that machine-made products lack", "Because they are easy to repair"],
        answerIndex: 2,
        explanation: "Crafts requiring dozens of processes are praised for the warmth absent in machine-made goods (機械で作られた物にはない温もりがあると…高い評価を得ている)."
      },
      {
        q: "What two serious problems does the craft world face?",
        choices: ["High taxes and bad weather", "Too many customers and high rents", "Poor designs and weak colors", "Cheap imports and a shortage of young successors"],
        answerIndex: 3,
        explanation: "Cheap products are imported while aging artisans lack young successors (海外から安い製品が輸入され / 技を受け継ぐ若い人が足りないという問題も深刻だ)."
      },
      {
        q: "Why is it hard to attract young people to become artisans?",
        choices: ["Training takes long and income is not easily stable", "Workshops are too crowded", "The tools are dangerous", "Young people dislike art"],
        answerIndex: 0,
        explanation: "Mastering the craft takes time and income is hard to stabilize (習得までに時間がかかるうえ、収入が安定しにくいためだ)."
      },
      {
        q: "What new movements are described in the passage?",
        choices: ["Raising prices sharply", "Banning internet sales", "Handing techniques to machines entirely", "Redesigning for modern life and selling directly overseas online"],
        answerIndex: 3,
        explanation: "Workshops adapt designs to modern life, and the internet enables direct sales to foreign customers (デザインを現代の生活に合うように変え…海外の客に直接売ることもできる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-59 — Music streaming
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-59",
    title: "音楽[おんがく]の楽[たの]しみ方[かた]の変化[へんか]",
    titleReading: "おんがくのたのしみかたのへんか",
    level: "N3",
    summary: "From buying records and CDs to unlimited streaming: wider access to music, shallower listening, and new ways fans can support artists.",
    estMinutes: 4,
    tags: ["music streaming", "entertainment"],
    body: [
      "かつて音楽[おんがく]を聞[き]くには、レコードやCDを買[か]う必要[ひつよう]があった。店[みせ]に並[なら]んでいる中[なか]から選[えら]んで、お金[かね]を払[はら]って手[て]に入[い]れる。それが当[あ]たり前[まえ]だった時代[じだい]は、アルバム一枚[いちまい]を通[つう]して聞[き]くことが多[おお]く、気[き]に入[い]った曲[きょく]を何[なん]度[ど]も繰[く]り返[かえ]し聞[き]いたものだ。現在[げんざい]では、契約[けいやく]すれば多[おお]くの曲[きょく]を聞[き]き放題[ほうだい]で楽[たの]しめるサービスが普及[ふきゅう]し、音楽[おんがく]の楽[たの]しみ方[かた]は大[おお]きく変[か]わった。",
      "この変化[へんか]には、良[よ]い面[めん]と悪[わる]い面[めん]の両方[りょうほう]がある。良[よ]い面[めん]は、世界中[せかいじゅう]の音楽[おんがく]に少[すく]ない負担[ふたん]で触[ふ]れられるようになったことだ。新[あたら]しいジャンルに出会[であ]う機会[きかい]も増[ふ]え、音楽[おんがく]の幅[はば]は広[ひろ]がった。一方[いっぽう]、曲[きょく]が多[おお]すぎるため、一[ひと]つの音楽家[おんがくか]を深[ふか]く追[お]いかける人[ひと]は減[へ]ったとも言[い]われる。すぐに次[つぎ]の曲[きょく]へ移[うつ]ってしまうので、何[なに]かにじっくり向[む]き合[あ]う経験[けいけん]が少[すく]なくなりつつあるという指摘[してき]だ。",
      "また、収入[しゅうにゅう]の面[めん]でも変化[へんか]があった。CDの売上[うりあげ]が減[へ]った今[いま]、音楽家[おんがくか]たちはコンサートや配信[はいしん]など、さまざまな形[かたち]で活動[かつどう]している。聞[き]く側[がわ]も、応援[おうえん]したい音楽家[おんがくか]がいれば、ライブに通[かよ]ったり公式[こうしき]のグッズを買[か]ったりすることで支[ささ]えられる。音楽[おんがく]との付[つ]き合[あ]い方[かた]が多様[たよう]になった今[いま]、私[わたし]たちも、自分[じぶん]らしい楽[たの]しみ方[かた]を考[かんが]えてみるとよいだろう。"
    ],
    translation: [
      "In the past, listening to music required buying records or CDs. You chose from what lined the store shelves and paid money to obtain it. In the era when that was the norm, people often listened through one whole album and played favorite songs over and over. Nowadays, services where you can enjoy many songs as much as you like once you subscribe have spread, and the way of enjoying music has changed greatly.",
      "This change has both good and bad sides. The good side is that people can now engage with music from around the world at little cost. Chances to encounter new genres have increased, and the range of music has widened. On the other hand, because there are too many songs, it is said that people who deeply follow one musician have decreased. Since we quickly move on to the next song, there is criticism that experiences of carefully engaging with something are becoming fewer.",
      "There have also been changes on the income side. Now that CD sales have declined, musicians are active in various forms, such as concerts and streaming. On the listening side too, if there is a musician you want to support, you can support them by attending live shows or buying official goods. Now that ways of relating to music have diversified, we too should probably think about a way of enjoying it that suits ourselves."
    ],
    questions: [
      {
        q: "How did people commonly enjoy music in the past, according to the passage?",
        choices: ["By renting songs from libraries", "By listening only on the radio", "By streaming for free", "By buying records or CDs and listening to favorite songs repeatedly"],
        answerIndex: 3,
        explanation: "People bought records or CDs and listened to liked songs many times (レコードやCDを買う…気に入った曲を何度も繰り返し聞いた)."
      },
      {
        q: "What is described as a good side of streaming services?",
        choices: ["Artists earn more from CDs", "People can access music worldwide at little cost and find new genres", "Songs never change", "Concerts disappeared"],
        answerIndex: 1,
        explanation: "World music became accessible at low cost, and encounters with new genres increased (世界中の音楽に少ない負担で触れられる / 新しいジャンルに出会う機会も増えた)."
      },
      {
        q: "What concern is raised about having too many songs available?",
        choices: ["People deeply following one musician have decreased", "Musicians write fewer songs", "Concert tickets got cheaper", "Songs became shorter"],
        answerIndex: 0,
        explanation: "Because songs are too many, listeners quickly move on, so deep engagement with one artist is declining (一つの音楽家を深く追いかける人は減ったとも言われる)."
      },
      {
        q: "How can listeners support musicians nowadays?",
        choices: ["Only by buying CDs", "By reporting illegal downloads", "By ignoring streaming services", "By attending live shows and buying official goods"],
        answerIndex: 3,
        explanation: "Fans can support artists through concerts and official merchandise (ライブに通ったり公式のグッズを買ったりすることで支えられる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n3-60 — Exercise and health
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n3-60",
    title: "運動[うんどう]の習慣[しゅうかん]と健康[けんこう]",
    titleReading: "うんどうのしゅうかんとけんこう",
    level: "N3",
    summary: "Why busy people quit exercising, experts' advice that light daily activity is enough, the power of exercising with friends, and consulting doctors first.",
    estMinutes: 4,
    tags: ["exercise", "health"],
    body: [
      "健康[けんこう]のためには運動[うんどう]が大切[たいせつ]だということは、誰[だれ]でも知[し]っている。しかし、実際[じっさい]に運動[うんどう]を続[つづ]けられている人[ひと]はそう多[おお]くない。仕事[しごと]が忙[いそが]しいと、体[からだ]を動[うご]かす時間[じかん]を取[と]るのが難[むずか]しいからだ。「時間[じかん]がない」ことを理由[りゆう]に運動[うんどう]をやめてしまうと、体力[たいりょく]は年々[ねんねん]落[お]ちていく。そうなってから慌[あわ]てても、遅[おそ]すぎる場合[ばあい]もある。",
      "専門家[せんもんか]によると、運動[うんどう]は激[はげ]しいものばかりでなくてもよいらしい。一日[いちにち]十五分[じゅうごふん]の散歩[さんぽ]でも、階段[かいだん]を上[のぼ]るだけでも、体[からだ]には十分[じゅうぶん]な刺激[しげき]になるという。大切[たいせつ]なのは、無理[むり]のない形[かたち]で、少[すこ]しずつ続[つづ]けることだ。友[とも]達[だち]と約束[やくそく]をすれば、それだけ続[つづ]けやすくなるというデータもある。一緒[いっしょ]にやることで楽[たの]しみが増[ふ]え、やる気[き]を保[たも]ちやすいのだろう。",
      "もちろん、体[からだ]の状態[じょうたい]は人[ひと]それぞれだ。同[おな]じ運動[うんどう]でも、ある人[ひと]には適[てき]しているが、別[べつ]の人[ひと]には負担[ふたん]になることもある。特[とく]に、年齢[ねんれい]や持病[じびょう]がある人[ひと]は、医者[いしゃ]に相談[そうだん]してから始[はじ]めたほうが安全[あんぜん]だ。運動[うんどう]の効果[こうか]はすぐには感[かん]じられにくいが、数[すう]年[ねん]続[つづ]ければ確実[かくじつ]に差[さ]が出[で]る。健康[けんこう]は一[いち]度[ど]失[うしな]うと取[と]り戻[もど]すのが難[むずか]しいからこそ、今[いま]から少[すこ]しずつ行動[こうどう]を変[か]えていきたいものである。"
    ],
    translation: [
      "Everyone knows that exercise is important for health. However, not so many people actually keep exercising. When work is busy, it is hard to find time to move the body. If you quit exercise citing \"no time,\" your physical strength declines year by year. Even if you panic after that, it may be too late.",
      "According to experts, exercise does not always have to be intense. Even a fifteen-minute walk a day, or just climbing stairs, provides sufficient stimulation for the body. What matters is continuing little by little in a form without strain. There is also data that making promises with friends makes it that much easier to continue. Doing it together probably increases enjoyment and makes it easier to keep motivation.",
      "Of course, the condition of the body differs from person to person. Even the same exercise may suit one person but burden another. Especially, people with age or chronic illnesses should consult a doctor before starting, for safety. The effects of exercise are hard to feel immediately, but continuing for several years will surely make a difference. Precisely because health is hard to recover once lost, we want to start changing our behavior little by little from now."
    ],
    questions: [
      {
        q: "Why do many people stop exercising, according to the passage?",
        choices: ["They dislike sports centers", "Because busy work leaves no time and they use \"no time\" as the reason", "Doctors forbid exercise", "Exercise is too expensive"],
        answerIndex: 1,
        explanation: "Busy work makes it hard to find time, and people quit citing lack of time (「時間がない」ことを理由に運動をやめてしまうと…)."
      },
      {
        q: "What do experts say about the intensity of exercise?",
        choices: ["It must be daily and very hard", "It must only be swimming", "Light activity like walking or stairs gives sufficient stimulation", "Exercise is unnecessary for healthy people"],
        answerIndex: 2,
        explanation: "Experts say even a 15-minute walk or climbing stairs is enough stimulation (運動は激しいものばかりでなくてもよいらしい / 十分な刺激になる)."
      },
      {
        q: "How can friends help someone continue exercising?",
        choices: ["By exercising for them", "By criticizing their form", "By buying equipment for them", "By making promises, which makes it easier to keep going"],
        answerIndex: 3,
        explanation: "There is data that promising friends makes continuing easier, since doing it together adds fun (友達と約束をすれば、それだけ続けやすくなるというデータもある)."
      },
      {
        q: "Who should consult a doctor before starting exercise?",
        choices: ["All university students", "Professional athletes only", "Children under ten", "People who are older or have chronic illnesses"],
        answerIndex: 3,
        explanation: "Especially people with age-related conditions or chronic disease should consult a doctor for safety (年齢や持病がある人は、医者に相談してから始めたほうが安全だ)."
      }
    ]
  }
];
