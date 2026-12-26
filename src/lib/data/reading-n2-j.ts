import type { ReadingPassage } from "@/lib/types";

// N2 reading passages set J (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN2J: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n2-91 — Ocean plastic
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-91",
    title: "海[うみ]に広[ひろ]がるプラスチックごみ",
    titleReading: "うみにひろがるぷらすちっくごみ",
    level: "N2",
    summary: "The scale of ocean plastic pollution, how microplastics travel through the food chain, why source reduction beats cleanup, and the international contradictions involved.",
    estMinutes: 6,
    tags: ["environment", "society"],
    body: [
      "世界中[せかいじゅう]の海[うみ]では、年間[ねんかん]数百万[すうひゃくまん]トンに及[およ]ぶプラスチックごみが問題[もんだい]になっている。ペットボトル、レジ袋[ふくろ]、漁網[ぎょうもう]——海に流[なが]れ込[こ]んだプラスチックは、波[なみ]や太陽光[たいようこう]によって細[ほそ]かく砕[くだ]かれ、「マイクロプラスチック」と呼[よ]ばれる微小[びしょう]な破片[はへん]になっていく。これらの破片は自然[しぜん]に分解[ぶんかい]されないため、海の中[なか]に半[はん]永久[えいきゅう]的[てき]に残[のこ]り続[つづ]ける。流れに乗[の]って集[あつ]まったごみが巨大[きょだい]な「ごみ帯[おび]」を形成[けいせい]する海域[かいいき]さえある。",
      "マイクロプラスチックの最[もっと]も深刻[しんこく]な問題は、食物連鎖[しょくもつれんさ]への影響[えいきょう]である。プランクトンが破片を誤[あやま]って食[た]べ、それを魚[さかな]が食べて、その魚を人間[にんげん]が食べる。このようにして、ごみは海から食卓[しょくたく]へと運[はこ]ばれていく。調査[ちょうさ]では多[おお]くの海洋生物[かいようせいぶつ]の体内[たいない]からプラスチックの破片が検出[けんしゅつ]されており、人体[じんたい]への影響が懸念[けねん]されている。また、海鳥[うみどり]や海亀[うみがめ]がごみを食べて死[し]ぬ事例[じれい]も後[あと]を絶[た]たない。",
      "対策[たいさく]は、ごみを回収[かいしゅう]することだけでは足[た]りない。最[もっと]も効果的[こうかてき]なのは、ごみを出[だ]さないことである。各国[かっこく]では、レジ袋の無償[むしょう]配布[はいふ]の禁止[きんし]や、使[つか]い捨[す]てプラスチック製品[せいひん]の使用[しよう]削減[さくげん]など、発生源[はっせいげん]を断[た]つ政策[せいさく]が進[すす]められている。企業[きぎょう]の中[なか]にも、容器[ようき]を再利用できるものに変[か]えたり、生分解性[せいぶんかいせい]の新材料[しんざいりょう]を開発[かいはつ]したりする動[うご]きが広[ひろ]がっている。一方[いっぽう]、先進国[せんしんこく]のごみの一部[いちぶ]が回収システムの不十分[ふじゅうぶん]な国へ輸出[ゆしゅつ]され、結局[けっきょく]海に流れ出[で]るという矛盾[むじゅん]も指摘[してき]されており、国際[こくさい]的な協力[きょうりょく]なしに問題は解決[かいけつ]できない。",
      "海洋[かいよう]プラスチック問題の本質[ほんしつ]は、「捨[す]てれば消[き]える」という便利な時代[じだい]の発想[はっそう]にあると言[い]えよう。私たちが日常[にちじょう]で使[つか]うプラスチックの行方[ゆくえ]を想像[そうぞう]すること。それは面倒[めんどう]な作業[さぎょう]に思[おも]えるかもしれないが、消費者[しょうひしゃ]一人[ひとり]ひとりの選択[せんたく]が、メーカーの製品設計[せいひんせっけい]と政策の方向[ほうこう]を変[か]える力[ちから]になり得[う]る。海は誰[だれ]のものでもない。だからこそ、誰もがその責任[せきにん]を負[お]うべきなのである。"
    ],
    translation: [
      "In the oceans of the world, plastic waste reaching several million tons a year has become a problem. Plastic that flows into the sea — PET bottles, shopping bags, fishing nets — is broken into fine pieces by waves and sunlight, becoming tiny fragments called microplastics. Because these fragments are not decomposed naturally, they continue to remain in the sea almost permanently. There are even sea areas where garbage carried by currents gathers and forms a huge 'garbage belt.'",
      "The most serious problem with microplastics is its effect on the food chain. Plankton mistakenly eat the fragments, fish eat the plankton, and humans eat those fish. In this way, the garbage is carried from the sea to the dinner table. Surveys have detected plastic fragments inside many marine organisms, and effects on the human body are a matter of concern. Moreover, cases of seabirds and sea turtles dying from eating garbage never cease.",
      "Countermeasures are not enough if limited to collecting garbage. The most effective measure is not producing waste in the first place. In various countries, policies cutting waste off at the source are advancing — banning free distribution of shopping bags, reducing use of single-use plastic products. Among companies, too, movements are spreading to switch to reusable containers or to develop biodegradable new materials. On the other hand, it is also pointed out that part of the waste of advanced nations is exported to countries with inadequate collection systems and ends up flowing into the sea, so the problem cannot be solved without international cooperation.",
      "The essence of the ocean plastic problem, one could say, lies in the convenient-era notion that 'once thrown away, it disappears.' Imagining where the plastic we use daily ends up — that may seem like a troublesome task, but the choices of each individual consumer can become a force that changes manufacturers' product design and the direction of policy. The sea belongs to no one. Precisely for that reason, everyone ought to bear responsibility for it."
    ],
    questions: [
      {
        q: "What happens to plastic waste that flows into the ocean?",
        choices: ["It sinks and disappears within weeks", "It is eaten entirely by fish", "It breaks into microplastics that remain almost permanently", "It turns into harmless salt"],
        answerIndex: 2,
        explanation: "波や太陽光で細かく砕かれ、マイクロプラスチックになり、自然に分解されず半永久的に残り続ける."
      },
      {
        q: "How does the passage describe the route by which microplastics reach humans?",
        choices: ["Through drinking water pipes only", "Via sea salt production", "By direct contact at beaches", "Through the food chain from plankton to fish to humans"],
        answerIndex: 3,
        explanation: "プランクトンが食べ、魚が食べ、その魚を人間が食べる — the food chain carries the waste to our tables."
      },
      {
        q: "What does the author identify as the most effective countermeasure?",
        choices: ["Collecting floating garbage with ships", "Not producing waste in the first place", "Building artificial islands of trash", "Waiting for plastic to decompose"],
        answerIndex: 1,
        explanation: "最も効果的なのは、ごみを出さないこと — cutting waste at the source beats collection."
      },
      {
        q: "What international contradiction is pointed out?",
        choices: ["Treaties ban all plastic trade", "Recycling is illegal in some countries", "Some advanced nations export waste to countries with weak collection systems, and it ends up in the sea", "Fish exports are banned worldwide"],
        answerIndex: 2,
        explanation: "先進国のごみの一部が回収システムの不十分な国へ輸出され、結局海に流れ出るという矛盾も指摘されている."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-92 — Cultural heritage preservation
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-92",
    title: "文化[ぶんか]遺産[いさん]を次[じ]世代[せだい]へ",
    titleReading: "ぶんかいさんをじせだいへ",
    level: "N2",
    summary: "Cultural heritage preservation — why it matters beyond nostalgia, debates over restoration, digital recording as a supplementary tool, and the duty to hand heritage on.",
    estMinutes: 6,
    tags: ["culture", "history", "technology"],
    body: [
      "文化[ぶんか]遺産[いさん]とは、過去[かこ]の人々[ひとびと]の暮[くら]らしや思想[しそう]を今[いま]に伝[つた]える貴重[きちょう]な証[あかし]である。古[ふる]い建築物[けんちくぶつ]、美術品[びじゅつひん]、伝統的[でんとうてき]な行事[ぎょうじ]——これらは一[いち]度[ど]失[うしな]われれば二度[にど]と元[もと]に戻[もど]らない。にもかかわらず、戦争[せんそう]、災害[さいがい]、開発[かいはつ]、そして保存[ほぞん]のための資金[しきん]不足[ぶそく]により、世界中で多[おお]くの遺産が消[き]えゆく危機[きき]に置[お]かれている。遺産を守[まも]ることは、過去への懐古[かいこ]とは違[ちが]う。それは、自分[じぶん]たちがどこから来[き]て、何[なに]を経[へ]て現在[げんざい]に至[いた]ったのかを知[し]る営[いとな]みなのである。",
      "保存[ほぞん]の方法[ほうほう]には、様々[さまざま]な考[かんが]え方がある。老朽化[ろうきゅうか]した建物[たてもの]を元の姿[すがた]に忠実[ちゅうじつ]に修理[しゅうり]するのか、それとも現状[げんじょう]のままで劣化[れっか]を止[と]めるのか。さらに、修復[しゅうふく]に最新[さいしん]の技術[ぎじゅつ]を使[つか]うべきかどうかも議論[ぎろん]の的[まと]だ。ある大聖堂[だいせいどう]の火災[かさい]後[ご]の再建[さいけん]をめぐっては、「歴史[れきし]の一部[いちぶ]として焦[こ]げた痕跡[こんせき]まで残[のこ]すべきだ」という意見[いけん]と、「元の美[うつく]しい姿を復元[ふくげん]すべきだ」という意見が対立[たいりつ]した。どちらが正[ただ]しいかは簡単[かんたん]には決[き]められないが、議論の過程[かてい]そのものが、遺産への理解[りかい]を深[ふか]める機会[きかい]となったのは事実[じじつ]である。",
      "近年[きんねん]注目[ちゅうもく]されているのは、デジタル技術による保存である。三次元[さんじげん]計測[けいそく]によって建物や彫刻[ちょうこく]の形[かたち]を精密[せいみつ]に記録[きろく]すれば、たとえ現物[げんぶつ]が災害で失[うしな]われても、将来[しょうらい]の復元に役[やく]立[だ]てられる。観光客[かんこうきゃく]が実際[じっさい]に現地[げんち]へ行[い]かなくても、高精細[こうせいさい]な画像[がぞう]で作品を鑑賞[かんしょう]できるサービスも登場[とうじょう]した。これは、訪問者[ほうもんしゃ]が多[おお]すぎることによる遺産の劣化という別[べつ]の問題の解決[かいけつ]にもつながるだろう。",
      "ただし、デジタル記録はあくまでも補助[ほじょ]手段[しゅだん]である。遺産の価値[かち]の多[おお]くは、その場所の空気[くうき]、規模[きぼ]、質感[しつかん]といった、画面[がめん]には写[うつ]らない要素[ようそ]にある。文化遺産を未来[みらい]へ手渡[てわた]すためには、記録技術[きろくぎじゅつ]と併[へい]用[よう]しながら、現地での保存活動を支[ささ]える人材[じんざい]と資金を確保[かくほ]しなければならない。遺産は先人[せんじん]からの借[か]り物[もの]である。次[つぎ]の世代に、少[すこ]しでも良[よ]い形[かたち]で返[かえ]すこと。それが私たちの世代の責任ではないだろうか。"
    ],
    translation: [
      "Cultural heritage is precious testimony conveying to the present the lives and thoughts of people of the past. Old buildings, works of art, traditional events — once these are lost, they can never return to their original state. Nevertheless, through war, disaster, development, and lack of funds for preservation, many heritage sites worldwide stand in crisis of disappearing. Protecting heritage is not nostalgia for the past. It is an undertaking of knowing where we came from and through what we arrived at the present.",
      "There are various views on methods of preservation. Should an aged building be repaired faithfully to its original form, or should deterioration merely be halted as it stands? Furthermore, whether the latest technology should be used in restoration is also a subject of debate. Over the reconstruction of a great cathedral after a fire, the opinion that even the burn traces should be kept as part of history clashed with the opinion that the original beautiful form should be restored. Which is right cannot be easily decided, but it is a fact that the process of debate itself became an opportunity to deepen understanding of heritage.",
      "What has drawn attention in recent years is preservation by digital technology. If the shapes of buildings and sculptures are recorded precisely by three-dimensional measurement, then even if the actual objects are lost to disaster, they can serve future restoration. Services have also appeared that let tourists appreciate works in high-definition images without actually traveling to the site. This is likely to lead to solving another problem as well: the deterioration of heritage caused by too many visitors.",
      "However, digital records are, after all, a supplementary means. Much of the value of heritage lies in elements that do not appear on a screen — the air of the place, its scale, its texture. To hand cultural heritage on to the future, alongside recording technology we must secure the personnel and funds to support preservation activities on site. Heritage is something borrowed from our ancestors. Returning it to the next generation in as good a form as possible — is that not the responsibility of our generation?"
    ],
    questions: [
      {
        q: "What does the author say preserving cultural heritage is really about?",
        choices: ["Nostalgia for the past", "Attracting more tourists", "Understanding where we came from and how we reached the present", "Increasing museum ticket sales"],
        answerIndex: 2,
        explanation: "自分たちがどこから来て、何を経て現在に至ったのかを知る営み — it is self-knowledge, not nostalgia."
      },
      {
        q: "What debate arose after a great cathedral fire, according to the passage?",
        choices: ["Whether to keep burn traces as part of history or restore the original beauty", "Whether to rebuild with cheaper materials", "Whether to demolish the site entirely", "Whether to charge admission during reconstruction"],
        answerIndex: 0,
        explanation: "焦げた痕跡まで残すべきだという意見と、元の美しい姿を復元すべきだという意見が対立した."
      },
      {
        q: "What benefit of digital recording is mentioned?",
        choices: ["It replaces the need for physical preservation", "It makes artifacts cheaper to buy", "It allows exact replicas for sale", "It helps future restoration even if originals are lost and eases damage from over-visiting"],
        answerIndex: 3,
        explanation: "三次元計測の記録は将来の復元に役立ち、現地訪問の代替により遺産の劣化という別の問題の解決にもつながる."
      },
      {
        q: "What does the author say digital records cannot do?",
        choices: ["Store precise measurements", "Convey the atmosphere, scale and texture of the actual place", "Survive for many years", "Be viewed outside museums"],
        answerIndex: 1,
        explanation: "空気、規模、質感といった画面には写らない要素にある価値は伝えにくい — digital is only a supplementary means."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-93 — Gig work
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-93",
    title: "ギグワークという働[はたら]き方[かた]",
    titleReading: "ギグワークというはたらきかた",
    level: "N2",
    summary: "The rise of gig work — its flexibility and appeal, the thin protection of workers outside employment contracts, and the social infrastructure needed for it to work.",
    estMinutes: 6,
    tags: ["work", "society", "economy"],
    body: [
      "従来[じゅうらい]の日本[にほん]では、一[ひと]つの企業[きぎょう]に長[なが]く勤[つと]め、安定[あんてい]した給料[きゅうりょう]を受[う]け取[と]るという働[はたら]き方[かた]が標準[ひょうじゅん]とされてきた。しかし近年[きんねん]、特定[とくてい]の雇用契約[こようけいやく]を結[むす]ばず、案件[あんけん]ごとに仕事[しごと]を請[う]け負[お]って報酬[ほうしゅう]を得[え]る「ギグワーク」と呼[よ]ばれる働き方が、若[わか]い世代[せだい]を中心[ちゅうしん]に広[ひろ]がりつつある。配達[はいたつ]、運転[うんてん]、デザイン、翻訳[ほんやく]、プログラミング——その形態[けいたい]は多岐[たき]にわたる。インターネットのマッチングサービスが発達[はったつ]したことで、個人[こじん]でも仕事を見[み]つけやすくなったことが、この潮流[ちょうりゅう]の背景[はいけい]にある。",
      "ギグワークの魅力[みりょく]は、自由[じゆう]の高[たか]さであろう。働[はたら]く時間[じかん]、場所[ばしょ]、そして仕事の内容[ないよう]を自分[じぶん]で選[えら]べるため、育児[いくじ]や介護[かいご]と両立[りょうりつ]させやすい。複数[ふくすう]の仕事を掛[か]け持[も]ちすれば、収入[しゅうにゅう]源[げん]を分散[ぶんさん]できるという利点[りてん]もある。また、企業側[きぎょうがわ]にとっては、必要[ひつよう]な時期[じき]に必要なだけ専門[せんもん]知識[ちしき]を持[も]つ人材[じんざい]を確保[かくほ]できるため、人件費[じんけんひ]の削減[さくげん]と業務[ぎょうむ]の柔軟[じゅうなん]化[か]が実現[じつげん]する。需要[じゅよう]の変動[へんどう]が激[はげ]しい分野[ぶんや]では、この効率性[こうりつせい]は大[おお]きな武器[ぶき]となる。",
      "しかし、光[ひかり]の部分[ぶぶん]ばかりではない。ギグワーカーの多[おお]くは、勤務先[きんむさき]から社会保険[しゃかいほけん]に加[か]入[にゅう]できないため、病気[びょうき]や失業[しつぎょう]の際[さい]の保障[ほしょう]が手薄[てうす]になる。収入も案件の有無[うむ]に左右[さゆう]され、生活[せいかつ]の設計[せっけい]が難[むずか]しい。さらに、仕事の評価[ひょうか]基準[きじゅん]がサービス運営[うんえい]会社[がいしゃ]に一方的[いっぽうてき]に決[き]められる仕組[しく]みでは、労働者[ろうどうしゃ]の立場[たちば]が弱[よわ]くなりやすい。自由と引[ひ]き換[か]えに、安定を失[うしな]っている人が多[おお]いというのが実情[じつじょう]である。",
      "ギグワーク自体[じたい]を良[よ]し悪[あ]しする時代は過[す]ぎた。問[と]われるべきは、この新しい働き方を社会がどう支[ささ]えるかである。個人事業主[こじんじぎょうぬし]向[む]けの保険制度[ほけんせいど]や、スキルを客観的[きゃっかんてき]に証明[しょうめい]できる資格[しかく]の整備[せいび]、労働者と運営企業の間[あいだ]の公正[こうせい]なルール——こうした基盤[きばん]が整[ととの]って初[はじ]めて、ギグワークは「安定の代替[だいたい]」ではなく「新しい選択肢[せんたくし]」として意味を持[も]つだろう。働き方の多様化[たようか]は止[と]まらない。社会の側[がわ]の受け止める体制[たいせい]づくりが急[いそ]がれる。"
    ],
    translation: [
      "In Japan's past, the way of working held up as standard was to stay long at one company and receive a stable salary. In recent years, however, a way of working called gig work — taking on jobs case by case and earning fees without entering a fixed employment contract — is spreading, mainly among the younger generation. Delivery, driving, design, translation, programming — its forms span many kinds. Behind this trend is the development of internet matching services, which has made it easier for individuals to find work.",
      "The attraction of gig work is its high degree of freedom. Because you can choose your working hours, place, and the content of your work yourself, it is easy to combine with child-rearing or nursing care. There is also the advantage that, by holding several jobs at once, one can diversify one's income sources. For companies, meanwhile, they can secure exactly the personnel with specialist knowledge they need when they need it, realizing cuts in labor costs and flexible operations. In fields with sharp demand swings, this efficiency becomes a great weapon.",
      "But it is not all bright. Most gig workers cannot join social insurance through their workplace, so protection in case of illness or unemployment is thin. Income too depends on whether jobs are available, making it hard to plan one's life. Furthermore, under systems where evaluation standards for work are decided unilaterally by the platform company, workers' position tends to be weak. The reality is that many people lose stability in exchange for freedom.",
      "The age of judging gig work itself as good or bad is over. What should be asked is how society supports this new way of working. Insurance schemes for sole proprietors, the development of qualifications that objectively certify skills, fair rules between workers and platform companies — only once such foundations are in place will gig work have meaning not as a substitute for stability but as a new choice. Diversification of work styles will not stop. Society must hurry to build the systems to receive it."
    ],
    questions: [
      {
        q: "What background trend does the passage identify for the spread of gig work?",
        choices: ["Government job creation programs", "Development of internet matching services that make it easy for individuals to find work", "Decline of the Japanese economy", "Rise of factory automation"],
        answerIndex: 1,
        explanation: "インターネットのマッチングサービスが発達し、個人でも仕事を見つけやすくなったことが背景にある."
      },
      {
        q: "What benefit does gig work offer workers, according to the passage?",
        choices: ["Guaranteed lifetime income", "Automatic enrollment in company pensions", "Free company housing", "Freedom over time, place and job content, making it easier to combine with childcare or care work"],
        answerIndex: 3,
        explanation: "働く時間、場所、仕事の内容を自分で選べるため、育児や介護と両立させやすい."
      },
      {
        q: "What is said about social insurance for gig workers?",
        choices: ["Many cannot join it through their work, leaving illness and unemployment thinly protected", "It is fully covered by platform companies", "It is cheaper than employee insurance", "It is mandatory for all gig workers"],
        answerIndex: 0,
        explanation: "勤務先から社会保険に加入できないため、病気や失業の際の保障が手薄になる."
      },
      {
        q: "What does the author say society should build for gig work to become a real alternative?",
        choices: ["Higher hourly wages set by law", "A ban on platform companies", "Insurance schemes, skill certification and fair rules between workers and platforms", "Limits on the number of gig workers"],
        answerIndex: 2,
        explanation: "保険制度、スキルを証明できる資格の整備、公正なルールが整って初めて、ギグワークは新しい選択肢として意味を持つ."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-94 — Reading habits
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-94",
    title: "読書[どくしょ]の時間[じかん]を取[と]り戻[もど]す",
    titleReading: "どくしょのじかんをとりもどす",
    level: "N2",
    summary: "Why reading is declining in the smartphone era, what unique value books offer, how avid readers build habits, and why reading is training for the information age.",
    estMinutes: 5,
    tags: ["culture", "lifestyle"],
    body: [
      "「最近[さいきん]、本[ほん]を読[よ]まなくなった」と感[かん]じる人[ひと]は少[すく]なくないだろう。調査[ちょうさ]によれば、日本[にほん]の成人[せいじん]の読書率[どくしょりつ]は長年[ちょうねん]低下[ていか]傾向[けいこう]にあり、一[いっ]か月[げつ]に一冊[いっさつ]も本を読まないという回答[かいとう]が半数[はんすう]を超[こ]える年[とし]もあるという。背景[はいけい]にあるのは、スマートフォンの普及[ふきゅう]である。隙間[すきま]時間[じかん]に手軽[てがる]に動画[どうが]やSNSを楽[たの]しめるようになった結果[けっか]、文字[もじ]を長[なが]く読み続[つづ]ける習慣[しゅうかん]そのものが失[うしな]われつつあると言[い]われる。",
      "しかし、読書には他[ほか]のメディアにはない独特[どくとく]な価値[かち]がある。まず、読者[どくしゃ]は自分[じぶん]のペースで理解[りかい]を進[すす]められる。分[わ]かりにくい部分[ぶぶん]は何度[なんど]も戻[もど]って読み直[なお]せるし、思[おも]い浮[う]かんだ疑問[ぎもん]を手許[てもと]の資料[しりょう]で確[たし]かめることもできる。さらに、文字だけの情報[じょうほう]から情景[じょうけい]や人物[じんぶつ]を自分の頭[あたま]の中[なか]で組[く]み立[た]てる作業[さぎょう]は、想像力[そうぞうりょく]を鍛[きた]える訓練[くんれん]でもある。長[なが]い文章[ぶんしょう]を通[つう]して著者[ちょしゃ]の論理[ろんり]を追体験[ついたいけん]する経験[けいけん]は、複雑[ふくざつ]な問題[もんだい]を筋道[すじみち]立[た]てて考[かんが]える力[ちから]を育[そだ]てるだろう。",
      "もっとも、本を読む時間は、特別[とくべつ]な環境[かんきょう]なしには生[う]まれない。通勤[つうきん]の電車[でんしゃ]の中[なか]で少[すこ]しでも読む、寝[ね]る前[まえ]の十五分[じゅうごふん]を習慣にする、読みたいと思[おも]う本をいつでも手の届[とど]く所[ところ]に置[お]いておく。読書家[どくしょか]たちの経験談[けいけんだん]を見[み]ると、彼[かれ]らは特別な才能[さいのう]を持っているわけではなく、環境を少しずつ工夫[くふう]しているだけであることが分かる。電子書籍[でんししょせき]や音声[おんせい]本[ぼん]の登場[とうじょう]は、「読[よ]む」形[かたち]を増[ふ]やし、従来より読書への敷居[しきい]を下[さ]げたとも言[い]える。",
      "情報[じょうほう]が溢[あふ]れる時代だからこそ、注意深[ちゅういぶか]く選[えら]んだ情報と静[しず]かに向[む]き合[あ]う時間は、これまで以上[いじょう]に貴重[きちょう]になっている。読書は義務[ぎむ]ではない。しかし、断片的[だんぺんてき]な情報の流[なが]れに流されたままでは、自分の考[かんが]えを組[く]み立[た]てる材料[ざいりょう]が育[は]たない。一冊[いっさつ]の本と長い時間を過[す]ごすこと。それは、情報社会[じょうほうしゃかい]を生[い]き抜[ぬ]くための、静かで確実[かくじつ]な訓練なのではないだろうか。"
    ],
    translation: [
      "There are probably not a few people who feel they have 'stopped reading books lately.' According to surveys, the reading rate of adults in Japan has long been on a downward trend, and there have been years when more than half answered that they did not read even one book in a month. In the background is the spread of smartphones. Now that videos and social media can be enjoyed effortlessly in spare moments, it is said that the very habit of reading text for long stretches is being lost.",
      "Reading, however, has a distinctive value that other media lack. First, readers can proceed with understanding at their own pace. Hard-to-understand parts can be reread any number of times, and questions that come to mind can be checked against materials at hand. Moreover, the work of assembling scenes and characters in one's own head from text alone is also training that forges the imagination. The experience of retracing an author's logic through a long text will cultivate the power to think complex problems through step by step.",
      "That said, time for reading books does not arise without some arrangement of one's environment. Reading a little on the commuter train, making fifteen minutes before bed a habit, keeping books one wants to read always within reach. Looking at avid readers' accounts of their experience, one finds that they do not possess special talent; they are simply devising their environment bit by bit. The appearance of e-books and audiobooks has increased the 'forms' of reading and can be said to have lowered the barrier to reading compared with before.",
      "Precisely because this is an age awash in information, time spent quietly facing carefully chosen information has become more precious than ever. Reading is not a duty. But if one is merely carried along by a fragmentary stream of information, the material for building one's own thoughts will not grow. Spending a long time with a single book — is that not quiet, reliable training for surviving in the information society?"
    ],
    questions: [
      {
        q: "What does the passage cite as the main cause of declining reading rates?",
        choices: ["Rising book prices", "Fewer bookstores in towns", "Longer working hours", "The spread of smartphones making videos and social media effortless"],
        answerIndex: 3,
        explanation: "隙間時間に手軽に動画やSNSを楽しめるようになった結果、文字を長く読み続ける習慣が失われつつある."
      },
      {
        q: "What is said about the act of building scenes from text alone?",
        choices: ["It wastes the reader's time", "It trains the imagination", "It is only possible for novelists", "It reduces vocabulary"],
        answerIndex: 1,
        explanation: "文字だけの情報から情景や人物を組み立てる作業は、想像力を鍛える訓練でもある."
      },
      {
        q: "How do avid readers manage to keep reading, according to the passage?",
        choices: ["They were born with special talent", "They read only bestsellers", "They gradually arrange their environment, such as reading on trains or keeping books at hand", "They avoid all digital media"],
        answerIndex: 2,
        explanation: "特別な才能ではなく、環境を少しずつ工夫しているだけ — habits are built through small environmental tweaks."
      },
      {
        q: "What does the author conclude about reading in the information age?",
        choices: ["It is an old-fashioned habit to abandon", "It should be replaced by audiobooks entirely", "It is only for students", "It is quiet, reliable training for surviving the flood of information"],
        answerIndex: 0,
        explanation: "情報社会を生き抜くための、静かで確実な訓練なのではないだろうか — the closing metaphor of the essay."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-95 — Food technology
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-95",
    title: "食[しょく]を支[ささ]える新[しん]技術[ぎじゅつ]",
    titleReading: "しょくをささえるしんぎじゅつ",
    level: "N2",
    summary: "New food technology under population and climate pressure — plant-based and cultured meat, the acceptance problems of novel foods, and technology's proper place in food culture.",
    estMinutes: 6,
    tags: ["food", "technology", "environment"],
    body: [
      "世界[せかい]の人口[じんこう]は今世紀[こんせいき]中[じゅう]に百億[ひゃくおく]人[にん]に達[たっ]すると予測[よそく]されており、食料[しょくりょう]の需給[じゅきゅう]が逼迫[ひっぱく]するおそれが指摘[してき]されている。一方[いっぽう]、現在[げんざい]の食料生産[しょくりょうせいさん]は、気候変動[きこうへんどう]による異常[いじょう]気象[きしょう]や、耕[こう]作[さく]地[ち]の減少[げんしょう]、水資源[みずしげん]の不足[ぶそく]など、数々[かずかず]の制約[せいやく]に直面[ちょくめん]している。このような状況[じょうきょう]の下[もと]で、食[しょく]をめぐる新[しん]技術[ぎじゅつ]への期待[きたい]が高[たか]まっている。植物工場[しょくぶつこうじょう]による安定[あんてい]生産、少ない水[みず]で育[そだ]てる新品種[しんひんしゅ]、人工肉[じんこうにく]や昆虫食[こんちゅうしょく]といった代替[だいたい]タンパク質[しつ]の開発[かいはつ]——いずれも従来[じゅうらい]の農業[のうぎょう]の限界[げんかい]を補[おぎな]う技術である。",
      "注目[ちゅうもく]すべきは人工肉の進展[しんてん]である。植物のタンパク質から肉[にく]のような食感[しょっかん]を再現[さいげん]した製品[せいひん]はすでに店頭[てんとう]に並[なら]んでおり、動物[どうぶつ]の細胞[さいぼう]から肉を作[つく]る培養[ばいよう]肉の研究[けんきゅう]も進[すす]んでいる。家畜[かちく]の飼育[しいく]には大量[たいりょう]の飼料[しりょう]と水、そして土地[とち]が必要であり、温室効果[おんしつこうか]ガスの排出[はいしゅつ]も多[おお]い。培養肉が実用化[じつようか]すれば、これらの負担[ふたん]を大幅[おおはば]に減[へ]らせる可能性[かのうせい]がある。味[あじ]や安全性[あんぜんせい]が消費者[しょうひしゃ]に受[う]け入[い]れられるかどうかが、今後[こんご]の焦点[しょうてん]となるだろう。",
      "しかし、新しい食品[しょくひん]技術には常[つね]に慎重[しんちょう]な議論[ぎろん]が付[つ]きまとう。「自然[しぜん]な食[た]べ物[もの]ではない」という感覚的[かんかくてき]な拒否[きょひ]反応[はんのう]、長期的[ちょうきてき]な健康影響[けんこうえいきょう]への不安[ふあん]、そして価格[かかく]の問題である。新技術の食品が普及[ふきゅう]した例[れい]を見ると、情報公開[じょうほうこうかい]を怠[おこた]り信頼[しんらい]を損[そこ]なった事例[じれい]では普及が頓挫[とんざ]した。逆[ぎゃく]に、作[つく]られる過程[かてい]を丁寧[ていねい]に説明[せつめい]し、規制機関[きせいきかん]が厳正[げんせい]に検査[けんさ]を行[おこな]う体制[たいせい]がある国では、比較的[ひかくてき]スムーズに受け入れられた。技術の優劣[ゆうれつ]だけでなく、社会との対話[たいわ]が普及を決[き]めるのである。",
      "食は、単[たん]なる栄養[えいよう]の補給[ほきゅう]ではない。文化[ぶんか]であり、楽[たの]しみであり、人[ひと]と人とをつなぐ営[いとな]みでもある。新技術はこの豊[ゆた]かな食文化を壊[こわ]すものではなく、食料供給[しょくりょうきょうきゅう]の脆[もろ]さを補[おぎな]う道具[どうぐ]として位置[い]付[づ]けるべきだろう。技術への過度[かど]な期待[きたい]と過度な不安、そのどちらにも流[なが]されず、何[なに]を食[た]べるのかを自分で判断[はんだん]する消費者の成熟[せいじゅく]が、技術の正[ただ]しい方向を決める鍵[かぎ]となる。"
    ],
    translation: [
      "The world's population is forecast to reach ten billion within this century, and it has been pointed out that food supply and demand may tighten. Meanwhile, current food production faces numerous constraints — abnormal weather caused by climate change, shrinking farmland, shortages of water resources. Under such circumstances, expectations for new food-related technology are rising. Stable production through plant factories, new varieties that grow with little water, development of alternative proteins such as artificial meat and insect food — all are technologies that supplement the limits of conventional agriculture.",
      "Worthy of attention is the progress of artificial meat. Products that recreate a meat-like texture from plant protein are already on store shelves, and research on cultured meat, made from animal cells, is also advancing. Raising livestock requires vast feed, water, and land, and emits much greenhouse gas. If cultured meat becomes practical, there is a possibility these burdens can be greatly reduced. Whether taste and safety win consumers' acceptance will be the focus going forward.",
      "However, new food technologies are always accompanied by cautious debate. There is the instinctive rejection — 'it is not natural food' — anxiety about long-term health effects, and the problem of price. Looking at cases where new food technologies spread, in cases where information disclosure was neglected and trust was damaged, the spread foundered. Conversely, in countries with systems where the production process was carefully explained and regulators conducted rigorous inspection, acceptance was comparatively smooth. Not only the merit of the technology but dialogue with society determines adoption.",
      "Food is not merely the supply of nutrition. It is culture, pleasure, and an undertaking that connects person to person. New technology should be positioned not as something that destroys this rich food culture but as a tool that shores up the fragility of the food supply. The maturity of consumers, who decide for themselves what to eat without being swayed by either excessive expectation of technology or excessive anxiety, will be the key that determines the right direction for technology."
    ],
    questions: [
      {
        q: "Why are new food technologies attracting attention, according to the passage?",
        choices: ["Because farmland prices are falling", "Because populations are shrinking worldwide", "Because food supply faces rising demand plus climate and resource constraints", "Because consumers demand cheaper snacks"],
        answerIndex: 2,
        explanation: "人口増加で需給が逼迫するおそれと、気候変動や耕地減少などの制約に直面する現状が背景にある."
      },
      {
        q: "What environmental benefit of cultured meat is mentioned?",
        choices: ["It requires more farmland than cattle", "It tastes exactly like beef", "It could greatly reduce the large feed, water, land and greenhouse gas burden of livestock", "It needs no refrigeration"],
        answerIndex: 2,
        explanation: "家畜の飼育には大量の飼料と水、土地が必要であり、温室効果ガスの排出も多い。培養肉が実用化すれば負担を大幅に減らせる."
      },
      {
        q: "What lesson about acceptance does the passage draw from past cases?",
        choices: ["Price is the only factor that matters", "Open explanation of processes and strict official testing made uptake smoother than secrecy", "Consumers never change their habits", "Regulation always blocks innovation"],
        answerIndex: 1,
        explanation: "情報公開を怠り信頼を損なった事例では普及が頓挫した。厳正な検査の体制がある国では比較的スムーズに受け入れられた."
      },
      {
        q: "How should new food technology be positioned, according to the author?",
        choices: ["As a complete replacement for farming", "As a luxury for the wealthy", "As a threat to food culture", "As a tool that shores up fragile supply without destroying food culture"],
        answerIndex: 3,
        explanation: "食文化を壊すものではなく、食料供給の脆さを補う道具として位置付けるべき — a supply backstop, not a culture replacement."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-96 — Climate migration
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-96",
    title: "気候[きこう]変動[へんどう]と人々[ひとびと]の移動[いどう]",
    titleReading: "きこうへんどうとひとびとのいどう",
    level: "N2",
    summary: "Climate migration — why people flee climate impacts, why they often stay nearby, the legal gap for cross-border climate displaced, and how planned relocation could work.",
    estMinutes: 6,
    tags: ["environment", "society", "policy"],
    body: [
      "気候変動[きこうへんどう]は、気温[きおん]の上昇[じょうしょう]だけの問題[もんだい]ではない。海面[かいめん]の上昇、干[かん]ばつ[ばつ]、洪水[こうずい]、そして繰[く]り返[かえ]される異常気象[いじょうきしょう]は、人々[ひとびと]の生活[せいかつ]基盤[きばん]そのものを破壊[はかい]しつつある。その結果[けっか]、生計[せいけい]を失[うしな]った人々が、生[い]き残[のこ]りを求[もと]めて故郷[こきょう]を離[はな]れるという現象[げんしょう]が、世界中[せかいじゅう]で起[お]こっている。気候変動によって強制[きょうせい]されるこの移動[いどう]は、「気候移住[きこういじゅう]」と呼[よ]ばれ、今後[こんご]数十年[すうじゅうねん]でその規模[きぼ]はさらに拡大[かくだい]すると予測[よそく]されている。",
      "この問題の難[むずか]しさは、移住[いじゅう]の決断[けつだん]が単純[たんじゅん]には下[さ]らない点[てん]にある。土地[とち]への愛着[あいちゃく]、家族[かぞく]や地域[ちいき]とのつながり、そして経済的[けいざいてき]な余裕[よゆう]のなさが、人々を故郷に留[とど]まらせる。実際[じっさい]、多[おお]くの場合[ばあい]、人々は国境[こっきょう]を越[こ]えず、同[おな]じ国の中[なか]の別[べつ]の地域へ、あるいは一度だけ近[ちか]くの町[まち]へ避難[ひなん]する。つまり、「気候移住」は一つの型[かた]に当[あ]てはまる現象ではなく、一時的[いちじてき]な避難から完全[かんぜん]な移住まで、様々[さまざま]な形を取[と]るのである。",
      "さらに、国際的[こくさいてき]な枠組み[わくぐみ]の欠如[けつじょ]も深刻[しんこく]な問題である。戦乱[せんらん]から逃[に]げた人々には難民[なんみん]条約[じょうやく]による保護[ほご]があるが、気候変動の被害者[ひがいしゃ]は現在[げんざい]の法的[ほうてき]な定義[ていぎ]には含[ふく]まれていない。国境を越えた気候移民[きこういみん]は、受[う]け入[い]れ国[こく]の制度の上[うえ]では「誰[だれ]でもない」存在[そんざい]となり、法的保護[ほうてきほご]の空白[くうはく]の中[なか]に置[お]かれる。この空白を埋[う]める国際的な取[と]り決[き]めの策定[さくてい]が、急務[きゅうむ]とされている。",
      "気候移住は遠[とお]い国の話[はなし]ではない。海面上昇[かいめんじょうしょう]による浸水[しんすい]の危険[きけん]が指摘[してき]される地域では、住宅[じゅうたく]の防災[ぼうさい]強化[きょうか]と並行[へいこう]して、長期的[ちょうきてき]な移住計画[いじゅうけいかく]の検討[けんとう]が始[はじ]まっている。移住は悲劇[ひげき]としてだけ語[かた]られるが、計画的[けいかくてき]に行[おこな]われれば、新しい地域の再生[さいせい]と結[むす]び付[つ]けることも可能[かのう]である。ただし、そのためには、移[うつ]り住[す]む人々の暮らしと文化[ぶんか]を尊重[そんちょう]し、受け入れ側[がわ]の地域と共[とも]に新しい社会を築[きず]く視点[してん]が不可欠[ふかけつ]である。気候変動への適応[てきおう]とは、土地を守ることと、人を守ることの両方[りょうほう]を含[ふく]むものなのだ。"
    ],
    translation: [
      "Climate change is not just a problem of rising temperatures. Rising sea levels, droughts, floods, and repeated abnormal weather are destroying the very foundations of people's lives. As a result, a phenomenon is occurring around the world in which people who have lost their livelihoods leave their homelands in search of survival. This movement, forced by climate change, is called climate migration, and its scale is forecast to expand further over the coming decades.",
      "The difficulty of this problem lies in the fact that the decision to migrate is not made simply. Attachment to the land, ties with family and community, and lack of economic leeway keep people in their homelands. In fact, in most cases people do not cross borders; they evacuate to another region of the same country, or only once to a nearby town. In other words, climate migration is not a phenomenon that fits a single mold; it takes various forms, from temporary evacuation to complete relocation.",
      "Furthermore, the absence of an international framework is also a serious problem. People fleeing war have protection under the refugee convention, but victims of climate change are not included in the current legal definition. Climate migrants who cross borders become, under receiving countries' systems, people who are 'nobody,' placed in a legal vacuum of protection. Formulating an international arrangement to fill this vacuum is said to be an urgent task.",
      "Climate migration is not a story of distant countries. In regions where inundation risk from sea-level rise has been flagged, examination of long-term relocation plans has begun alongside strengthening houses against disasters. Migration is spoken of only as tragedy, but if carried out in a planned way, it can also be linked to the rebirth of new regions. However, for that, a perspective is indispensable that respects the lives and culture of those who move and builds a new society together with the receiving region. Adapting to climate change includes both protecting the land and protecting the people."
    ],
    questions: [
      {
        q: "What does 'climate migration' refer to in the passage?",
        choices: ["Tourism in cooler countries", "Seasonal farm work abroad", "People forced to leave their homes as climate change destroys their livelihoods", "Urban-to-rural relocation in Japan"],
        answerIndex: 2,
        explanation: "気候変動によって生計を失った人々が故郷を離れる現象が「気候移住」と呼ばれる."
      },
      {
        q: "Why is the decision to migrate complicated, according to the passage?",
        choices: ["Because flights are expensive", "Because foreign languages are hard", "Because governments forbid leaving", "Because attachment to land, family ties and economic constraints keep people home, and moves are often short-distance"],
        answerIndex: 3,
        explanation: "土地への愛着や経済的な余裕のなさが人々を故郷に留まらせ、多くは同じ国内や近くの町への一時避難に留まる."
      },
      {
        q: "What legal gap is identified regarding climate-displaced people who cross borders?",
        choices: ["They fall outside the refugee treaty's current definition and lack legal protection", "They automatically receive citizenship", "They are banned from all international travel", "They receive more protection than war refugees"],
        answerIndex: 0,
        explanation: "気候変動の被害者は現在の法的な定義には含まれず、法的保護の空白の中に置かれる."
      },
      {
        q: "What stance does the author recommend toward planned relocation?",
        choices: ["Opposing all relocation projects", "Treating it as an opportunity to rebuild new regions while respecting migrants' lives and culture", "Leaving the choice entirely to the market", "Requiring migrants to abandon their traditions"],
        answerIndex: 1,
        explanation: "移り住む人々の暮らしと文化を尊重し、受け入れ側と共に新しい社会を築く視点が不可欠 — planned moves can link to regional renewal."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-97 — Traditional medicine and science
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-97",
    title: "伝統[でんとう]医学[いがく]と科学[かがく]の接点[せってん]",
    titleReading: "でんとういがくとかがくのせってん",
    level: "N2",
    summary: "Traditional medicine and modern science — the value hidden in long practice, why history alone proves nothing, the verification process, and the need for scientific courage.",
    estMinutes: 6,
    tags: ["health", "science", "culture"],
    body: [
      "漢方[かんぽう]をはじめとする伝統医学[でんとういがく]は、長[なが]い歴史[れきし]を持[も]つ実践[じっせん]の積[つ]み重[かさ]ねである。何百年[なんびゃくねん]にもわたって観察[かんさつ]と試行錯誤[しこうさくご]を通[つう]じて受け継[つ]がれてきた薬[くすり]や療法[りょうほう]の中[なか]には、現代医学[げんだいいがく]から見[み]ても興味深[きょうみぶか]い知恵[ちえ]が含[ふく]まれている。実際[じっさい]、いくつかの伝統的[でんとうてき]な薬用[やくよう]植物[しょくぶつ]から、現在[げんざい]広[ひろ]く使[つか]われる医薬品[いやくひん]の成分[せいぶん]が発見[はっけん]されている。伝統医学を単[たん]なる時代遅[じだいおく]れの迷信[めいしん]として片[かた]付[づ]けるのは、早計[そうけい]であろう。",
      "しかし、長い歴史があるからといって、それだけで有効性[ゆうこうせい]が証明[しょうめい]されるわけではない。「昔[むかし]から使われている」は、科学的[かがくてき]な根拠[こんきょ]とは別[べつ]の事実[じじつ]である。ある療法が効[き]いたと感[かん]じるのは、薬の成分の作用[さよう]かもしれないし、病気[びょうき]の自然治癒[しぜんちゆ]かもしれないし、信[しん]じることによる心[こころ]の影響（プラセボ効果[こうか]）かもしれない。だからこそ、伝統医学の有効性と安全性[あんぜんせい]を確[たし]かめるには、比較[ひかく]対象[たいしょう]を設[もう]けた科学的な試験[しけん]が必要[ひつよう]になる。偶然[ぐうぜん]と効果を見分[みわ]けるのは、人間の直感[ちょっかん]では難[むずか]しいのである。",
      "近年[きんねん]、伝統医学の成分を現代の研究[けんきゅう]方法[ほうほう]で検証[けんしょう]する動[うご]きが進[すす]んでいる。有効成分を特定[とくてい]し、その作用の仕組[しく]みを解明[かいめい]し、副作用[ふくさよう]や他[ほか]の薬との危険[きけん]な組[く]み合[あ]わせを調[しら]べる——このプロセスを経[へ]たものだけが、現代医療[げんだいいりょう]の中[なか]で正式[せいしき]な治療[ちりょう]として位置付[いちづ]けられる。同時[どうじ]に、伝統医学側[がわ]からも、診断[しんだん]と治療を体[からだ]全体[ぜんたい]のバランスとして捉[とら]える考[かんが]え方など、現代医学が見落[みお]としがちな視点が指摘されている。両者[りょうしゃ]の対話は、一方[いっぽう]が他方[たほう]を吸収[きゅうしゅう]するのではなく、互[たが]いの長所[ちょうしょ]を生[い]かす形[かたち]で進[すす]むべきだろう。",
      "患者[かんじゃ]にとって最[もっと]も大切[たいせつ]なのは、選択肢[せんたくし]が多[おお]いことではなく、安全で根拠のある治療を受けられることである。伝統医学が現代社会で生[い]き残[のこ]る道[みち]は、科学的検証を恐[おそ]れないことにある。検証を恐れない姿勢[しせい]こそが、伝統の中[なか]の真[しん]の宝[たから]を取[と]り出[だ]し、根拠のないものから患者を守る。歴史と科学、この二[ふた]つの眼[め]を持[も]つこと——それが、医学[いがく]の未来[みらい]を考[かんが]える上[うえ]で欠[か]かせないのである。"
    ],
    translation: [
      "Traditional medicine, exemplified by Chinese-style herbal medicine, is an accumulation of practice with a long history. Among the medicines and therapies passed down through observation and trial and error over hundreds of years, there is wisdom that appears interesting even from the standpoint of modern medicine. In fact, from several traditional medicinal plants, ingredients of medicines now in wide use have been discovered. Dismissing traditional medicine as mere outdated superstition would be premature.",
      "However, having a long history does not by itself prove effectiveness. 'It has been used since old times' is a fact separate from scientific grounds. That a therapy seemed to work may be due to the action of a drug's ingredients, to the natural healing of the disease, or to the mental influence of believing (the placebo effect). That is precisely why, to verify the effectiveness and safety of traditional medicine, scientific trials with comparison groups are necessary. Distinguishing chance from effect is difficult by human intuition alone.",
      "In recent years, movements to verify the ingredients of traditional medicine by modern research methods have been advancing. Identifying active ingredients, elucidating their mechanisms of action, investigating side effects and dangerous combinations with other drugs — only what has passed through this process is positioned as formal treatment within modern medicine. At the same time, from the traditional medicine side, too, viewpoints that modern medicine tends to overlook are pointed out, such as the idea of grasping diagnosis and treatment as the balance of the body as a whole. The dialogue between the two should proceed not by one absorbing the other but in a form that draws on the strengths of each.",
      "What matters most to patients is not having many options but receiving safe treatment with grounds. The path by which traditional medicine survives in modern society lies in not fearing scientific verification. It is precisely an attitude unafraid of verification that draws out the true treasure within tradition and protects patients from the groundless. Holding both eyes — history and science — that is what is indispensable when thinking about the future of medicine."
    ],
    questions: [
      {
        q: "What positive point does the author make about traditional medicine?",
        choices: ["It has been fully verified by modern science", "Some modern drugs were discovered from traditional medicinal plants", "It is always cheaper than modern drugs", "It needs no testing"],
        answerIndex: 1,
        explanation: "いくつかの伝統的な薬用植物から、現在広く使われる医薬品の成分が発見されている — dismissing it as superstition would be premature."
      },
      {
        q: "Why does the author say long history alone cannot prove effectiveness?",
        choices: ["Because felt improvement may come from the drug, natural recovery, or the placebo effect", "Because ancient people recorded nothing", "Because diseases change over centuries", "Because no one uses traditional medicine today"],
        answerIndex: 0,
        explanation: "薬の作用かもしれないし、自然治癒やプラセボ効果かもしれない — controlled comparison is needed to separate chance from effect."
      },
      {
        q: "What does the modern verification process involve?",
        choices: ["Only checking historical texts", "Asking patients for testimonials", "Identifying active ingredients, clarifying mechanisms and checking side effects and interactions", "Selling the medicine before testing"],
        answerIndex: 2,
        explanation: "有効成分を特定し、作用の仕組みを解明し、副作用や危険な組み合わせを調べる — this process earns a place in modern care."
      },
      {
        q: "What does the author say traditional medicine must not fear?",
        choices: ["Modern hospitals", "Herbal ingredients", "International patents", "Scientific verification"],
        answerIndex: 3,
        explanation: "科学的検証を恐れないことにある。検証こそが真の宝を取り出し、患者を守る — verification protects tradition's real value."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-98 — Long-distance trains
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-98",
    title: "長距離[ちょうきょり]列車[れっしゃ]の復権[ふっけん]",
    titleReading: "ちょうきょりれっしゃのふっけん",
    level: "N2",
    summary: "The decline and revival of long-distance night trains — why they lost to planes and buses, the unique value of rail journeys, and whether they can be a transport of the future.",
    estMinutes: 5,
    tags: ["travel", "transport", "society"],
    body: [
      "高速道路[こうそくどうろ]と飛行機[ひこうき]の発達[はったつ]により、長距離[ちょうきょり]を走[はし]る夜行[やこう]列車[れっしゃ]は一時[いちじ]減少[げんしょう]の一途[いっと]をたどった。時間[じかん]では飛行機に、運賃[うんちん]ではバスに勝[まさ]てない夜行列車は、「時代遅[じだいおく]れの交通手段[こうつうしゅだん]」と見[み]なされ、路線[ろせん]は次々[つぎつぎ]と廃止[はいし]されてきた。しかし近年[きんねん]、状況[じょうきょう]に変化[へんか]の兆[きざ]しが見[み]える。航空[こうくう]運賃の高騰[こうとう]、航空機[こうくうき]による二酸化[にさんか]炭素[たんそ]排出[はいしゅつ]への批評[ひひょう]、そして「移動[いどう]の時間そのものを楽[たの]しむ」という新しい旅行観[りょこうかん]——これらが重[かさ]なり、夜行列車は再[ふたた]び注目[ちゅうもく]を集[あつ]めている。",
      "鉄道旅[てつどうたび]の魅力[みりょく]は、単[たん]に目的地[もくてきち]へ運[はこ]ばれることではない。窓[まど]の外[そと]を流[なが]れる景色[けしき]、車内[しゃない]での出会[であ]い、駅[えき]ごとの名物[めいぶつ]——列車[れっしゃ]は移動そのものを「旅[たび]」に変[か]える乗[の]り物[もの]である。寝台[しんだい]列車で一夜[いちや]を過[す]ごし、朝[あさ]、目的[もくてき]地[ち]に着[つ]く。この時間の贅沢[ぜいたく]は、飛行機では得[え]がたい。海外[かいがい]では、デザイン性[せい]の高[たか]い新しい寝台列車が導入[どうにゅう]され、旅の手段[しゅだん]としての価値[かち]を改[あらた]めて証明[しょうめい]する動[うご]きが広[ひろ]がっている。",
      "日本[にほん]でも、観光[かんこう]を中心[ちゅうしん]とした長距離列車の開発[かいはつ]が続[つづ]いている。豪華[ごうか]な設備[せつび]を備[そな]えた列車は数[すう]か月後[げつご]まで予約[よやく]で埋[う]まるほど人気[にんき]である。ただし、こうした列車は価格が高[たか]く、誰[だれ]でも利用[りよう]できるものではない。一般的[いっぱんてき]な夜行列車が減少した原因[げんいん]——鉄道会社[てつどうがいしゃ]にとって収益性[しゅうえきせい]が低[ひく]いという構造[こうぞう]——は、実[じつ]は解決[かいけつ]されていない。乗客[じょうきゃく]の減[へ]った路線を維持[いじ]するには、運行[うんこう]の効率化[こうりつか]や地域[ちいき]との連携[れんけい]など、経営[けいえい]的[てき]な知恵[ちえ]が求[もと]められる。",
      "長距離列車の復権は、懐古趣味[かいこしゅみ]ではない。それは、移動の快適[かいてき]さと環境負荷[かんきょうふか]の低[ひく]さ、そして地域経済[ちいきけいざい]への波及効果[はきゅうこうか]を考[かんが]えると、未来[みらい]の交通の一つの答[こた]えになり得[う]る。スピードだけが価値ではない時代に、私たちはどう移動したいのか。この問いに対[たい]する応[こた]えとして、レールの上を走る夜行の灯[ひ]が、今後[こんご]も消[き]えずに済[す]むことを望[のぞ]みたい。"
    ],
    translation: [
      "With the development of expressways and airplanes, long-distance overnight trains followed a path of steady decline for a time. Night trains, which could not beat planes on time or buses on price, were regarded as 'outdated means of transport,' and their routes were abolished one after another. In recent years, however, signs of change are visible in the situation. Soaring airfares, criticism of carbon emissions from aircraft, and a new view of travel that 'enjoys the travel time itself' — these have overlapped, and night trains are once again attracting attention.",
      "The charm of rail travel is not merely being carried to a destination. The scenery flowing past the window, encounters inside the carriage, local specialties at each station — the train is a vehicle that turns movement itself into a 'journey.' Spending one night on a sleeping car and arriving at the destination in the morning. This luxury of time is hard to obtain by plane. Overseas, new sleeper trains of high design quality have been introduced, and movements are spreading that re-prove the value of rail as a means of travel.",
      "In Japan too, development of long-distance trains centered on tourism continues. Trains with luxurious facilities are so popular that they are booked out months in advance. However, such trains are expensive and not available to everyone. The cause of the decline of ordinary night trains — the structure of low profitability for railway companies — has, in fact, not been solved. Maintaining routes with fewer passengers requires business wisdom, such as making operations more efficient and cooperating with local communities.",
      "The revival of long-distance trains is not nostalgia. Considering the comfort of the journey, its low environmental burden, and its ripple effects on regional economies, it can be one answer for the transport of the future. In an age when speed alone is not the only value, how do we wish to travel? As an answer to that question, I would like to hope that the lights of night trains running along the rails will not have to go out."
    ],
    questions: [
      {
        q: "Why did night trains decline in the past?",
        choices: ["Passengers disliked sleeping on trains", "Governments banned overnight travel", "Railway accidents increased", "Planes beat them on time and buses beat them on price"],
        answerIndex: 3,
        explanation: "時間では飛行機に、運賃ではバスに勝てず、時代遅れの交通手段と見なされ路線は廃止されてきた."
      },
      {
        q: "What makes rail travel attractive beyond reaching a destination?",
        choices: ["It is always the fastest option", "Tickets are always the cheapest", "The journey itself — scenery, encounters and station specialties — becomes part of the trip", "Stations never change"],
        answerIndex: 2,
        explanation: "窓の外を流れる景色、車内での出会い、駅ごとの名物 — 列車は移動そのものを旅に変える."
      },
      {
        q: "What unresolved problem is mentioned about Japanese long-distance trains?",
        choices: ["Trains cannot run at night", "Ticket prices are set by law", "Railway companies still find such lines unprofitable, so ordinary night trains keep shrinking", "Stations lack platforms"],
        answerIndex: 2,
        explanation: "収益性が低いという構造は実は解決されていない — luxury trains thrive but ordinary night trains remain hard to sustain."
      },
      {
        q: "How does the author frame the return of long-distance trains?",
        choices: ["As a forward-looking option valued for comfort, low environmental load and regional benefits", "As pure nostalgia for the past", "As a temporary fashion", "As a replacement for all flights"],
        answerIndex: 0,
        explanation: "懐古趣味ではなく、快適さと環境負荷の低さ、地域経済への波及効果を考えると未来の交通の一つの答えになり得る."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-99 — Youth entrepreneurship
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-99",
    title: "若者[わかもの]の起業[きぎょう]と挑戦[ちょうせん]",
    titleReading: "わかもののきぎょうとちょうせん",
    level: "N2",
    summary: "Youth entrepreneurship — what the internet changed, the strengths and weaknesses of young founders, the harsh treatment of failure, and what society should build for challengers.",
    estMinutes: 6,
    tags: ["economy", "youth", "society"],
    body: [
      "「まず就職[しゅうしょく]してから考[かんが]える」という言葉[ことば]が若者[わかもの]の常識[じょうしき]であった時代[じだい]、起業[きぎょう]はごく一部[いちぶ]の人[ひと]の特別[とくべつ]な選択[せんたく]だった。しかし近年[きんねん]、大学[だいがく]を卒業[そつぎょう]せず、あるいは卒業して間[ま]もなく会社[かいしゃ]を起[お]こす若者が増[ふ]えている。インターネットの普及[ふきゅう]により、個人[こじん]でも世界中[せかいじゅう]の顧客[こきゃく]に届[とど]くサービスを作[つく]れるようになったことが大[おお]きい。資金[しきん]や事務所[じむしょ]を大[おお]きく構[かま]えなくても、アイデアと技術[ぎじゅつ]さえあれば事業[じぎょう]を始[はじ]められる時代になったのである。",
      "若[わか]い起業家[きぎょうか]の強[つよ]みは、既存[きそん]の常識に縛[しば]られない点[てん]にあると言[い]われる。業界[ぎょうかい]の「当然[とうぜん]」とされてきた慣行[かんこう]を疑[うたが]い、技術で置[お]き換[か]える発想[はっそう]は、経験[けいけん]年数[ねんすう]では生[う]まれない。また、失敗[しっぱい]しても時間的[じかんてき]な回復[かいふく]余地[よち]がある若いうちの挑戦[ちょうせん]は、人生[じんせい]全体[ぜんたい]で見[み]ればリスクが低[ひく]いという指摘[してき]もある。実際、失敗した起業の経験が、次[つぎ]の事業の成功[せいこう]に結[むす]びついた例[れい]も少なくない。社会の中[なか]にも、転[ころ]んでも起[お]き上[あ]がる起業家を支[ささ]える投資[とうし]家[か]たちが育[は]ちつつある。",
      "しかし、華[はな]やかな成功例の裏側[うちがわ]では、厳[きび]しい現実[げんじつ]も横[よこ]たわ[たわ]っている。起業した企業の大半[たいはん]は数年[すうねん]以内[いない]に姿[すがた]を消[き]す。資金[しきん]繰[ぐ]りの破綻[はたん]、人材[じんざい]の不足[ぶそく]、経営[けいえい]経験の欠如[けつじょ]——若さゆえ[ゆえ]の弱点[じゃくてん]も多[おお]い。さらに、日本では起業に失敗した人への社会的[しゃかいてき]な目[め]が厳しいと言[い]われ、一度[いちど]の失敗が再[さい]挑戦[ちょうせん]をためらう理由[りゆう]になることも少なくない。挑戦を奨励[しょうれい]しながら失敗を許[ゆる]さない環境では、本当[ほんとう]の意味[いみ]での挑戦は生まれない。",
      "社会が若者の起業を支えるとは、単に資金を提供[ていきょう]することではない。失敗を恥[はじ]としない文化[ぶんか]、学[まな]び直[なお]しと再挑戦を支える制度[せいど]、そして成功者[せいこうしゃ]だけでなく挑戦者[ちょうせんしゃ]全[ぜん]体[たい]を尊重[そんちょう]する空気[くうき]——こうした基盤[きばん]の上[うえ]にこそ、新しい事業は育つ。若い世代の挑戦は、彼[かれ]ら自身[じしん]の問題ではなく、社会全体が新[あら]たな成長[せいちょう]の種[たね]として受け止[うけと]めるべきものなのである。"
    ],
    translation: [
      "In an era when the words 'get a job first, then think about it' were the common sense of the young, starting a company was a special choice for a very few. In recent years, however, the number of young people who start companies without graduating from university, or soon after graduating, is growing. What matters greatly is that the spread of the internet has made it possible for individuals to build services that reach customers around the world. We have entered an era in which, without assembling large funds or offices, one can start a business with nothing but an idea and skill.",
      "The strength of young entrepreneurs, it is said, lies in not being bound by existing common sense. The thinking that questions an industry's established 'of course' practices and replaces them with technology is not born from years of experience. There is also the observation that challenges taken while young, with room to recover in time even if they fail, are low in risk when viewed across a whole life. In fact, there are not a few examples where the experience of a failed venture led to the success of the next business. In society, too, investors who support entrepreneurs who get back up after falling are gradually growing.",
      "However, behind the glamorous success stories lies harsh reality as well. The majority of founded companies disappear within a few years. Cash flow failure, shortage of talent, lack of management experience — the weaknesses of youth are many. Moreover, in Japan it is said that the social gaze on those who failed at business is severe, and a single failure often becomes a reason to hesitate before trying again. In an environment that encourages challenge but does not forgive failure, challenge in the true sense is never born.",
      "For society to support young people's entrepreneurship is not simply providing funds. A culture that does not treat failure as shame, systems that support relearning and retrying, and an atmosphere that respects challengers as a whole, not only the successful — it is precisely on such foundations that new ventures grow. The challenges of the young generation are not their problem alone; they are something society as a whole ought to receive as seeds of new growth."
    ],
    questions: [
      {
        q: "What change has made youth entrepreneurship easier?",
        choices: ["The internet lets individuals reach customers worldwide without large funds or offices", "Universities now pay students to start companies", "Banks offer interest-free loans to minors", "Corporate jobs became more attractive"],
        answerIndex: 0,
        explanation: "インターネットの普及により、資金や事務所を大きく構えなくても世界中の顧客に届くサービスを作れるようになった."
      },
      {
        q: "What strength do young founders have, according to the passage?",
        choices: ["They have more management experience", "They question industry conventions and can replace them with technology", "They obey tradition faithfully", "They avoid all risk"],
        answerIndex: 1,
        explanation: "既存の常識に縛られない点…業界の慣行を疑い、技術で置き換える発想は経験年数では生まれない."
      },
      {
        q: "What social factor discourages retrying after failure in Japan?",
        choices: ["Laws banning second companies", "Banks refusing all loans forever", "Universities rejecting dropouts", "A harsh social gaze toward failed entrepreneurs"],
        answerIndex: 3,
        explanation: "起業に失敗した人への社会的な目が厳しく、一度の失敗が再挑戦をためらう理由になることも少なくない."
      },
      {
        q: "What does the author say society should provide beyond money?",
        choices: ["Free offices in every city", "Guaranteed success for startups", "A culture that does not treat failure as shame, plus systems for relearning and retrying", "Higher taxes on young founders"],
        answerIndex: 2,
        explanation: "失敗を恥としない文化、学び直しと再挑戦を支える制度、挑戦者全体を尊重する空気 — the base on which new ventures grow."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n2-100 — Privacy in the digital age
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n2-100",
    title: "デジタル[でじたる]時代[じだい]のプライバシー",
    titleReading: "デジタルじだいのぷらいばしー",
    level: "N2",
    summary: "Privacy in the digital age — how our actions are recorded, the risks of data combination and leaks, the limits of consent systems, and conscious judgment as a defense.",
    estMinutes: 5,
    tags: ["technology", "society", "privacy"],
    body: [
      "スマートフォン一[ひと]つで買[か]い物[もの]も支払[しはら]いもできる現代[げんだい]、私[わたし]たちの行動[こうどう]は絶[ぜっ]えず記録[きろく]されている。どのサイト[さいと]を見[み]たか、どこを歩[ある]いたか、何[なに]を検索[けんさく]したか——これらのデータ[でーた]は、多[おお]くの場合[ばあい]、私たちの気付[きづ]かないところで企業[きぎょう]に収集[しゅうしゅう]されている。便利[べんり]なサービスは無償[むしょう]に見[み]えるが、その代価[だいか]として個人情報[こじんじょうほう]を差[さ]し出[だ]しているのである。「無償」の本当[ほんとう]の値段[ねだん]を考[かんが]えることが、デジタル時代を生[い]きる第一歩[だいいっぽ]と言[い]える。",
      "収集されたデータは、個人が特定[とくてい]できる形[かたち]で売[う]り買[か]いされたり、ターゲット広告[こうこく]に使[つか]われたりする。さらに深刻[しんこく]なのは、その利用[りよう]範囲[はんい]が本人[ほんにん]の想像を超[こ]えて広がることである。買[か]い物の記録から健康状態[けんこうじょうたい]を推測[すいそく]される、位置[いち]情報から生活習慣[せいかつしゅうかん]を分析[ぶんせき]される——たとえ氏名[しめい]が削除[さくじょ]されていても、複数[ふくすう]のデータを組[く]み合[あ]わせれば個人を特定できることが研究で示[しめ]されている。一度[いちど]流出[りゅうしゅつ]したデータは消[け]せない。この事実は、紙[かみ]の時代には存在[そんざい]しなかったリスクである。",
      "対策[たいさく]として、各国[かっこく]では個人情報の取得[しゅとく]と利用に明確[めいかく]な同意[どうい]を求[もと]める法律[ほうりつ]が整[ととの]えられてきた。企業側にも、収集したデータの管理責任[かんりせきにん]と、流出時[りゅうしゅつじ]の報告[ほうこく]義務[ぎむ]が課[か]されている。しかし、法律の整備[せいび]だけでは十分[じゅうぶん]ではない。利用規約[りようきやく]を最後[さいご]まで読[よ]む人[ひと]はごく少[すく]なく、同意という仕組[しく]み自体[じたい]が形骸化[けいがいか]しているという批評[ひひょう]もある。技術[ぎじゅつ]の進歩[しんぽ]の速[はや]さに、制度[せいど]が追[お]い付[つ]けない構造的[こうぞうてき]な問題は解消[かいしょう]されていない。",
      "デジタル時代のプライバシーを守[まも]るとは、情報[じょうほう]を一切[いっさい]提供[ていきょう]しないことではない。それは現実的[げんじつてき]ではないし、サービスの利便性[りべんせい]を失[うしな]うことでもある。大切[たいせつ]なのは、自分[じぶん]の情報が何[なに]に使われているかを知[し]り、提供するかどうかを意識的[いしきてき]に判断[はんだん]することである。そして社会全体としては、データを扱[あつか]う企業への監視[かんし]と、個人[こじん]が自衛[じえい]できる知識[ちしき]の教育[きょういく]の両方[りょうほう]を進[すす]める必要[ひつよう]がある。プライバシーは過去[かこ]の時代遅れの概念[がいねん]ではなく、デジタル時代にこそ改[あらた]めて定義[ていぎ]し直[なお]すべき権利[けんり]なのだ。"
    ],
    translation: [
      "In an age when a single smartphone lets us shop and make payments, our actions are being recorded without pause. Which sites we looked at, where we walked, what we searched for — these data are, in most cases, collected by companies in places we never notice. Convenient services look free of charge, but in exchange for their price we are handing over personal information. Thinking about the true cost of 'free' can be called the first step of living in the digital age.",
      "Collected data is bought and sold in forms that can identify individuals, or used for targeted advertising. What is more serious is that the scope of its use spreads beyond the person's own imagination. One's health condition is inferred from shopping records, one's lifestyle analyzed from location data — research has shown that even if names are deleted, individuals can be identified by combining multiple datasets. Data that has leaked once cannot be erased. This fact is a risk that did not exist in the age of paper.",
      "As countermeasures, laws requiring clear consent for the acquisition and use of personal information have been put in place in various countries. Companies, too, are charged with responsibility for managing collected data and the duty to report leaks. However, developing laws alone is not enough. Hardly anyone reads terms of service to the end, and there is criticism that the consent mechanism itself has become a hollow formality. The structural problem — institutions unable to keep up with the speed of technological progress — has not been resolved.",
      "Protecting privacy in the digital age does not mean providing no information whatsoever. That is unrealistic, and it would also mean losing the convenience of services. What matters is knowing what one's information is used for and judging consciously whether to provide it. And society as a whole needs to advance both oversight of companies handling data and education giving individuals the knowledge to defend themselves. Privacy is not an outdated concept of the past; it is a right that should be redefined precisely in the digital age."
    ],
    questions: [
      {
        q: "What does the passage say 'free' digital services actually cost?",
        choices: ["Nothing at all", "Only small subscription fees", "Our personal information handed over as the price of convenience", "Extra electricity bills"],
        answerIndex: 2,
        explanation: "「無償」の本当の値段を考える…代価として個人情報を差し出している — data is the hidden price."
      },
      {
        q: "What can happen even when names are deleted from data?",
        choices: ["Individuals can still be identified by combining multiple datasets", "The data becomes permanently useless", "Companies must pay fines automatically", "All records expire in 24 hours"],
        answerIndex: 0,
        explanation: "氏名が削除されていても、複数のデータを組み合わせれば個人を特定できることが研究で示されている."
      },
      {
        q: "What criticism is made of the consent system?",
        choices: ["Consent forms are too short", "Few people read terms fully, so consent has become a hollow formality", "Consent is forbidden by law", "Consent is requested only once a year"],
        answerIndex: 1,
        explanation: "利用規約を最後まで読む人はごく少なく、同意という仕組み自体が形骸化しているという批評."
      },
      {
        q: "What approach does the author recommend for individuals?",
        choices: ["Avoiding all internet services", "Sharing all data openly", "Relying only on government oversight", "Knowing how one's data is used and deciding consciously whether to provide it"],
        answerIndex: 3,
        explanation: "自分の情報が何に使われているかを知り、提供するかどうかを意識的に判断する — informed, conscious choice."
      }
    ]
  }
];
