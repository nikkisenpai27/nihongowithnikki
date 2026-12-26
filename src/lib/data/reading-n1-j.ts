import type { ReadingPassage } from "@/lib/types";

// N1 reading passages set J (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN1J: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n1-91 — Maps and the sense of place
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-91",
    title: "地図[ちず]と「場所[ばしょ]の感覚[かんかく]」の再生[さいせい]",
    titleReading: "ちずとばしょのかんかくのさいせい",
    level: "N1",
    summary: "How navigation apps erode the bodily formation of cognitive maps, why 'arriving' differs from 'knowing' a place, and how the sense of place can be recovered by occasionally walking without a map.",
    estMinutes: 7,
    tags: ["maps", "place", "technology", "urban life"],
    body: [
      "スマートフォンに搭載[とうさい]されたナビゲーションの利便[りべん]性[せい]は、もはや論を俟[ま]たない。行く先々で現在地と目的地[もくてきち]との位置関係が即座[そくざ]に把握[はあく]され、道[みち]に迷[まよ]うという経験[けいけん]そのものがめっきり稀[まれ]になりつつある。しかし、この便益の陰[かげ]で失[うしな]われつつあるものを見過[みす]ごすわけにはいかない。すなわち、自[みずか]らの身体[しんたい]を基準[きじゅん]として周囲[しゅうい]の空間[くうかん]を眺[なが]め、選[えら]び、誤[あやま]り、歩幅[ほあば]で測[はか]りながら頭[あたま]のうちに築[きず]き上[あ]げる「認知[にんち]地図[ちず]」の形成[けいせい]である。もとより地図とは、世界[せかい]への一人称[いちにんしょう]的[てき]な理解[りかい]が結晶[けっしょう]したものである。",
      "都市[とし]を歩[ある]いて地図[ちず]を脳裏[のうり]に刻[きざ]む営[いとな]みは、単[たん]なる情報[じょうほう]の蓄積[ちくせき]ではない。方向[ほうこう]づけの誤[あやま]りから引[ひ]き返[かえ]す経験[けいけん]、土地[とち]の人[ひと]に道[みち]を尋[たず]ねる対話[たいわ]、日[ひ]が暮[く]れかけた通[とお]りで加速[かそく]する足[あし] — こうした偶然[ぐうぜん]と失敗[しっぱい]が織[お]り込[こ]まれてこそ、場所[ばしょ]は単[たん]なる座標[ざひょう]から「わが居場所[いばしょ]」へと転化[てんか]する。さらには、身体[しんたい]が移動[いどう]の時間を経験[けいけん]することで、距離[きょり]はメートルから「一駅[いっえき]」「坂[さか]二[ふた]つ」といった生[い]きた尺度[しゃくど]へと置[お]き換[か]わる。つまり場所の感覚とは、情報[じょうほう]の取得[しゅとく]ではなく、関係[かんけい]の累積[るいせき]なのである。",
      "対[たい]して、音声[おんせい]誘導[ゆうどう]に身[み]を委[ゆだ]ねた移動[いどう]において、我々[われわれ]は指示[しじ]の系列[けいれつ]に服従[ふくじゅう]するだけで、空間[くうかん]の構造[こうぞう]そのものを学[まな]ぶ機会[きかい]を喪失[そうしつ]している。目的地[もくてきち]に「到達[とうたつ]」はするが、その土地[とち]を「知[し]る」ことにはならない。到達[とうたつ]と知[し]ることの乖離[かいり]は、現代[げんだい]の地理[ちり]感覚を貧[ひん]困[こん]化[か]させている。しかも、クラウド上[じょう]の地図[ちず]は通信[つうしん]環境[かんきょう]とサーバの稼働[かどう]に依存[いぞん]する。災害[さいがい]時にこそその脆弱[ぜいじゃく]性[せい]は露呈[ろてい]するのであって、平時[へいじ]の利便性[りべんせい]がそのまま危機[きき]時[じ]の安全[あんぜん]を保証[ほしょう]するわけではない。",
      "したがって、地図[ちず]アプリの利便性[りべんせい]をすべて否定[ひてい]するつもりはない。問題[もんだい]は、それに全面的[ぜんめんてき]に依存[いぞん]する使[つか]い方[かた]が、場所[ばしょ]についての自己[じこ]の判断[はんだん]を外部[がいぶ]に委譲[いじょう]してしまう点[てん]にある。ときには地図[ちず]を閉[と]じ、迷[まよ]いながら街[まち]を歩[ある]いてみること。その手探[てさぐ]りの時間[じかん]こそが、点[てん]の集合[しゅうごう]にすぎない都市[とし]を、記憶[きおく]と感情[かんじょう]に根[ね]ざした場所[ばしょ]へと変[か]えていくのである。場所の感覚の再生[さいせい]は、新[あたら]しい技術[ぎじゅつ]の導入[どうにゅう]によってではなく、あえて技術[ぎじゅつ]を退[しりぞ]ける練習[れんしゅう]によって始[はじ]まる。"
    ],
    translation: [
      "The convenience of navigation built into smartphones needs no further argument. At every destination the relation between one's current location and the goal is grasped instantly, and it would be no exaggeration to say that the very experience of getting lost is becoming rare. Yet we cannot overlook what is being lost beneath this benefit: the formation of a 'cognitive map' built up in the head as one looks at, chooses among, misreads, and measures the surrounding space with one's own body as the standard. A map was, after all, the crystallization of a first-person understanding of the world.",
      "The work of walking a city and engraving a map into one's mind is not mere accumulation of information. Only when chance and failure are woven in — turning back after a mistake in orientation, asking a local for directions, quickening one's pace along a street as dusk falls — does a place transform from a mere coordinate into 'my own place.' Furthermore, as the body experiences the time of movement, distance is replaced by living measures such as 'one station' or 'two slopes.' In short, the sense of place is not the acquisition of information but an accumulation of relationships.",
      "By contrast, in movement entrusted to voice guidance, we merely obey a series of instructions and lose the chance to learn the structure of the space itself. We 'arrive' at the destination, but that does not amount to 'knowing' the land. This gap between arriving and knowing impoverishes the modern sense of geography. Moreover, cloud maps depend on communication networks and server operation; it is precisely in disasters that this vulnerability comes to light, and the convenience of ordinary times guarantees nothing about safety in a crisis.",
      "I therefore do not intend to deny the convenience of map apps. The problem lies in the way of using them with total dependence, which hands over one's own judgment about a place to the outside. Sometimes one should close the map and walk the city while getting lost. That fumbling time is precisely what turns a city that is no more than a set of points into a place rooted in memory and feeling. The recovery of the sense of place begins not by introducing new technology but by the practice of deliberately stepping back from it."
    ],
    questions: [
      {
        q: "According to the passage, what is being lost beneath the convenience of navigation apps?",
        choices: ["The ability to read printed road maps quickly", "The habit of asking strangers for directions", "The formation of a cognitive map built by looking, choosing, erring, and measuring space with one's own body", "The chance to travel to unfamiliar places at all"],
        answerIndex: 2,
        explanation: "The first paragraph identifies what vanishes beneath the convenience as 認知地図の形成 — the cognitive map formed by viewing, choosing, erring, and measuring space with one's own body as the standard."
      },
      {
        q: "What does the author mean by the gap between 'arriving' and 'knowing'?",
        choices: ["Voice guidance delivers people to coordinates without letting them learn the structure of the place or build relations with it", "Navigation apps make travel slower than studying a map beforehand", "Knowing a place requires living there for many years, which visitors cannot do", "Arriving by car prevents people from enjoying local food"],
        answerIndex: 0,
        explanation: "Paragraph three contrasts 到達 and 知ること: following instructions one arrives, but the structure of the space itself is never learned, so the land is not 'known' (到達と知ることの乖離)."
      },
      {
        q: "Why does the author mention reliance on servers and communication networks?",
        choices: ["Because map apps are too expensive for ordinary users", "Because the convenience of ordinary times guarantees nothing about safety in a crisis, when the system's vulnerability appears", "Because servers store personal location data that should be protected", "Because older phones cannot run the latest applications"],
        answerIndex: 1,
        explanation: "Paragraph three states that vulnerability 露呈 precisely in disasters, and that 平時の利便性がそのまま危機時の安全を保証するわけではない — everyday convenience is no guarantee of crisis-time safety."
      },
      {
        q: "What practice does the author propose for recovering the sense of place?",
        choices: ["Replacing all navigation apps with printed municipal maps", "Studying the history of city planning before visiting a district", "Using voice guidance only during disasters", "Closing the map at times and walking the city while getting lost"],
        answerIndex: 3,
        explanation: "The final paragraph proposes ときには地図を閉じ、迷いながら街を歩いてみる — deliberately closing the map and fumbling through the city as the practice that begins the sense of place's recovery."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-92 — Robots and elder care
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-92",
    title: "介護[かいご]ロボットと高齢[こうれい]者[しゃ]ケアの本質[ほんしつ]",
    titleReading: "かいごろぼっととこうれいしゃけあのほんしつ",
    level: "N1",
    summary: "A critical essay on care robots: technology's real contribution to reducing physical burden, why care's relational essence — sharing shame and dignity — resists mechanization, and how devices should complement rather than substitute for reform.",
    estMinutes: 8,
    tags: ["aging society", "care", "technology", "ethics"],
    body: [
      "少子[しょうし]化[か]と高齢[こうれい]化[か]が進行[しんこう]する日本[にほん]において、介護[かいご]労働[ろうどう]の人手不足[ひとでぶそく]は構造[こうぞう]的[てき]な問題[もんだい]と化[か]している。この文脈[ぶんらく]で、介護[かいご]ロボットの導入[どうにゅう]はしばしば痛[いた]みを伴[ともな]わない解決策[かいけつさく]として歓迎[かんげい]されてきた。移乗[いじょう]を補助[ほじょ]する機械[きかい]、見守[みまも]りセンサー、対話型[たいわがた]の伴走[ばんそう]ロボット — 確[たし]かに、肉体的[にくたいてき]負担[ふたん]の軽減[けいげん]という意味[いみ]で、テクノロジーの貢献[こうけん]は看過[かんか]できない。問題[もんだい]は、機械[きかい]が担[にな]える範囲[はんい]を正[ただ]しく見定[みさだ]めないまま、導入[どうにゅう]そのものを解決[かいけつ]と呼[よ]んで満足[まんぞく]する態度[たいど]である。",
      "しかし、介護[かいご]の本質[ほんしつ]が身体的[しんたいてき]作業[さぎょう]の代行[だいこう]にあるとみなすのは、早計[そうけい]というほかない。介護[かいご]とは、他者[たしゃ]の身体[しんたい]に触[ふ]れることを通[とお]じて、その人[ひと]の尊厳[そんげん]と歴史[れきし]とを受[う]け止[ど]める関係的[かんけいてき]実践[じっせん]である。失禁[しっきん]という恥辱[ちじょく]を共[とも]に引[ひ]き受[う]ける営[いとな]みのなかでこそ信頼[しんらい]は形成[けいせい]され、言葉[ことば]にならない訴[うった]えは皮膚[ひふ]の感覚[かんかく]を通[とお]じて読[よ]み取[と]られる。機械[きかい]は負担[ふたん]を軽減[けいげん]できるが、恥[はじ]を「共[とも]に」引[ひ]き受[う]ける主体[しゅたい]にはなれない。ここに、介護[かいご]の機械化[きかいか]が突[つ]き当[あ]たる限界[げんかい]が横[よこ]たわっている。",
      "さらには憂慮[ゆうりょ]すべきは、ロボット導入[どうにゅう]が「介護[かいご]とは何[なに]か」という問[と]いを未解決[みかいけつ]のまま先送[さきおく]りしながら、制度[せいど]の改革[かいかく]を遅[おく]らせるという逆説[ぎゃくせつ]である。低賃金[ていちんきん]の労働[ろうどう]条件[じょうけん]が放置[ほうち]されたまま、装置[そうち]への投資[とうし]だけが先行[せんこう]すれば、介護[かいご]はますます「モノの処理[しょり]」へと押[お]し込[こ]められるだろう。人手不足[ひとでぶそく]を口実[こうじつ]にした技術[ぎじゅつ]への依存[いぞん]は、むしろ問題[もんだい]の構造[こうぞう]を温存[おんぞん]しかねない。技術[ぎじゅつ]は土台[どだい]の改革[かいかく]を代替[だいたい]するものではなく、土台[どだい]の改革[かいかく]と引[ひ]き換[か]えに初[はじ]めて活用[かつよう]の途[みち]を開[ひら]くのである。",
      "もちろん、技術[ぎじゅつ]そのものを敵視[てきし]する態度[たいど]もまた短視的[たんしてき]である。要介護[ようかいご]者[しゃ]の自立[じりつ]を支[ささ]える歩行[ほこう]支援[しえん]機器[きき]が、本人[ほんにん]の尊厳[そんげん]を守[まも]る実例[じつれい]は少[すく]なくない。要[かなめ]は、技術[ぎじゅつ]を「労働力[ろうどうりょく]の代替[だいたい]」としてではなく、関係[かんけい]を補完[ほかん]する道具[どうぐ]として位置[いち]づけることである。介護[かいご]する者[もの]とされる者[もの]が対等[たいとう]に顔[かお]を合[あ]わせる時間[じかん]を、機械[きかい]は取[と]り戻[もど]すためにこそ使[つか]われるべきだ。そうでなければ、人手不足[ひとでぶそく]の解消[かいしょう]は、触[ふ]れ合[あ]いの解消[かいしょう]という別[べつ]の不足[ふそく]をもたらすだけである。"
    ],
    translation: [
      "In Japan, where a declining birthrate and an aging population proceed together, the shortage of care labor has become a structural problem. In this context the introduction of care robots has often been welcomed as a painless solution: machines to assist transfers, monitoring sensors, conversational companion robots. To be sure, technology's contribution in reducing physical burden is not to be overlooked. The problem is the attitude of calling the introduction itself a solution without correctly discerning what machines can bear.",
      "But it is hasty to see the essence of care as the delegation of bodily tasks. Care is a relational practice that, through touching another's body, receives that person's dignity and history. Trust is formed precisely in the work of sharing the shame of incontinence together, and wordless appeals are read through the sense of the skin. Machines can reduce the burden, but they cannot become the subject that receives the shame 'together.' Here lies the limit at which the mechanization of care runs aground.",
      "What is more worrying is the paradox whereby robot introduction postpones the unresolved question 'what is care?' while slowing institutional reform. If low-wage working conditions are left untouched while only investment in devices advances, care will be pressed further into the 'processing of things.' Dependence on technology, with the labor shortage as a pretext, may instead preserve the structure of the problem. Technology does not substitute for reform of the base; only in exchange for that reform does it first open a path of use.",
      "Of course, an attitude that treats technology itself as an enemy is also short-sighted. There are many real cases where walking-support devices supporting the independence of those requiring care protect their dignity. The point is to position technology not as a 'substitute for labor' but as a tool that complements relationships. Machines should be used precisely to recover the time in which caregiver and cared-for face each other as equals. Otherwise, resolving the labor shortage will only bring another shortage — the loss of human contact."
    ],
    questions: [
      {
        q: "What does the author identify as the problem in the welcome given to care robots?",
        choices: ["Robots are still too expensive for ordinary care facilities", "People call the introduction itself a solution without correctly discerning what machines can and cannot bear", "Elderly people universally refuse to interact with machines", "Robots increase the paperwork burden on care workers"],
        answerIndex: 1,
        explanation: "Paragraph one ends by naming the problem: 導入そのものを解決と呼んで満足する態度 — calling the introduction itself a solution without correctly seeing what machines can bear."
      },
      {
        q: "According to the passage, why can machines not replace the core of care?",
        choices: ["Because machines cannot move patients without injuring them", "Because care recipients prefer human conversation to sensor alerts", "Because robots require constant supervision by staff", "Because trust is formed in sharing shame such as incontinence together, which machines cannot do as subjects"],
        answerIndex: 3,
        explanation: "Paragraph two argues that trust forms in the work of sharing shame together (恥辱を共に引き受ける営み), and that machines cannot become the subject that receives the shame 'together' (共に引き受ける主体にはなれない)."
      },
      {
        q: "What paradox does the author see in robot introduction?",
        choices: ["While investment in devices advances, unresolved questions about care and institutional reform — including low wages — are postponed, pressing care toward the mere 'processing of things'", "Robots reduce labor costs but raise electricity costs even more", "Families buy robots but leave them unused in closets", "Robots extend life spans, thereby increasing the total burden of care"],
        answerIndex: 0,
        explanation: "Paragraph three presents the paradox: the question is 先送り while 投資だけが先行, so care is pressed into モノの処理 and the problem's structure is preserved (温存しかねない)."
      },
      {
        q: "How does the author say technology should be positioned in elder care?",
        choices: ["As a full substitute for human labor in bathing and feeding", "As a monitoring system that reports emergencies to family members", "As a tool that complements relationships, used to recover time in which caregiver and cared-for meet as equals", "As an experimental field for engineering research"],
        answerIndex: 2,
        explanation: "The final paragraph states technology should be 関係を補完する道具として位置づける — a tool complementing relations, used to recover time for equal face-to-face contact."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-93 — Architecture of memory
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-93",
    title: "記憶[きおく]の建築[けんちく] — 街[まち]に宿[やど]る時間[じかん]",
    titleReading: "きおくのけんちくまちにやどるじかん",
    level: "N1",
    summary: "On buildings as vessels that store time: demolition as unarticulated loss, collective memory and its material cues, the danger of frozen preservation, and renovation as the work of handing memory across generations.",
    estMinutes: 7,
    tags: ["architecture", "memory", "urban life"],
    body: [
      "建物[たてもの]が取[と]り壊[こわ]される瞬間[しゅんかん]には、いつも奇妙[きみょう]な静[しず]けさが立[た]ち込[こ]める。それは単[たん]に粉塵[ふんじん]の問題[もんだい]ではない。人々[ひとびと]は、その場所[ばしょ]に宿[やど]っていた記憶[きおく]の担[にな]い手[て]が消[き]えることへの、いまだ言語化[げんごか]されていない喪失感[そうしつかん]を直感[ちょっかん]しているのである。建築[けんちく]とは、空間[くうかん]を区切[くぎ]る技術[ぎじゅつ]であると同時[どうじ]に、時間[じかん]を蓄[た]える技術[ぎじゅつ]でもあった。擦[す]り減[へ]った石段[いしだん]、扉[とびら]の取[と]っ手[て]の湿[しめ]り、階段[かいだん]の傾[かたむ]きには、そこで生[い]きた人々[ひとびと]の動作[どうさ]と感情[かんじょう]が物理的[ぶつりてき]に刻[きざ]み込[こ]まれている。",
      "集合的[しゅうごうてき]記憶[きおく]という概念[がいねん]を広[ひろ]めた社会学者[しゃかいがくしゃ]は、記憶[きおく]が個人[こじん]の内[うち]に独存[どくぞん]するものではなく、集団[しゅうだん]の枠組[わくぐ]みのうちに再構成[さいこうせい]されると論[ろん]じた。ならば、記憶[きおく]の枠組[わくぐ]みを支[ささ]える物的[ぶってき]環境[かんきょう]の重要性[じゅうようせい]は言[い]うまでもない。商店街[しょうてんがら]のアーケード、銭湯[せんとう]の番台[ばんだい]、下駄[げた]箱[ばこ]の匂[にお]い — これらは保存[ほぞん]された文書[ぶんしょ]よりも雄弁[ゆうべん]に、ある時代[じだい]の日常[にちじょう]を後世[こうせい]に伝[つた]える。都市[とし]が建物[たてもの]を取[と]り壊[こわ]すとき、失[うしな]われるのは不動産[ふどうさん]としての価値[かち]だけではない。記憶[きおく]を呼[よ]び覚[ざま]す手[て]がかりのネットワークが断[た]ち切[き]られるのだ。",
      "もっとも、保存[ほぞん]礼賛[れいさん]に堕落[だらく]するのもまた危険[きけん]である。凍結[とうけつ]された建物[たてもの]は記憶[きおく]の標本[ひょうほん]と化[か]し、生[い]きた使用[しよう]から切[き]り離[はな]された瞬間[しゅんかん]に死[し]んでしまう。記憶[きおく]の建築[けんちく]とは、過去[かこ]を封印[ふういん]する建築[けんちく]ではなく、過去[かこ]と現在[げんざい]の対話[たいわ]を物理的[ぶつりてき]に可能[かのう]にする建築[けんちく]のはずである。古[ふる]い校舎[こうしゃ]の廊下[ろうか]に新[あたら]しい図書室[としょしつ]を差[さ]し込[こ]むように、改修[かいしゅう]は記憶[きおく]を継[つ]ぐ営[いとな]みとして設計[せっけい]されなければならない。保存[ほぞん]とは、姿[すがた]を残[のこ]すことではなく、使[つか]い手[て]の世代[せだい]を渡[わた]って記憶[きおく]の更新[こうしん]を可能[かのう]にする制度[せいど]なのだ。",
      "言[い]うなれば、都市[とし]の記憶[きおく]とは建物[たてもの]の集合[しゅうごう]ではなく、建物[たてもの]のあいだを往復[おうふく]する人々[ひとびと]の解釈[かいしゃく]の運動[うんどう]である。それゆえ、記憶[きおく]を守[まも]る最良[さいりょう]の方法[ほうほう]は、特定[とくてい]の建造物[けんぞうぶつ]を永久[えいきゅう]に保全[ほぜん]することではなく、場所[ばしょ]と世代[せだい]のあいだに解釈[かいしゃく]を引[ひ]き継[つ]ぐ回路[かいろ]を作[つく]り続[つづ]けることにある。一瞬[いっしゅん]の爆破[ばくは]がいかに多[おお]くを奪[うば]うかを知[し]るとき、私[わたし]たちは緩慢[かんまん]な消去[しょうきょ] — 無関心[むかんしん]と均[きん]質[しつ]化[か]による消去[しょうきょ] — に対[たい]しても同[おな]じ警戒[けいかい]を向[む]けるべきだろう。"
    ],
    translation: [
      "At the moment a building is demolished there always settles a strange stillness. It is not merely a matter of dust. People intuit an as-yet-unarticulated sense of loss at the disappearance of the bearer of memory that dwelt in that place. Architecture was a technology of delimiting space and, at the same time, a technology of storing time. In worn stone steps, the dampness of door handles, and the tilt of stairs, the movements and feelings of the people who lived there are physically engraved.",
      "The sociologist who spread the concept of collective memory argued that memory does not exist in isolation within the individual but is reconstituted within the framework of a group. The importance, then, of the material environment that supports that framework goes without saying. Shopping-street arcades, the attendant's platform of a public bath, the smell of a shoe cabinet — these convey the everyday of a certain era to later generations more eloquently than preserved documents. When a city tears down a building, what is lost is not only the value of real estate; the network of cues that awakens memory is severed.",
      "That said, lapsing into the worship of preservation is also dangerous. A frozen building becomes a specimen of memory and dies the moment it is cut off from living use. The architecture of memory should be not an architecture sealing the past but an architecture that physically makes dialogue between past and present possible. As one inserts a new library into the corridor of an old school building, renovation must be designed as the work of inheriting memory. Preservation is not about keeping a facade; it is an institution that lets memory renew itself across generations of users.",
      "If one may put it thus, the memory of a city is not a collection of buildings but the movement of interpretation made by people going back and forth among them. Therefore the best way to guard memory is not to preserve particular structures forever but to keep building circuits that hand interpretation down between places and generations. When we know how much a moment of blasting takes away, we should direct the same vigilance toward slow erasure — erasure by indifference and homogenization."
    ],
    questions: [
      {
        q: "How does the author interpret the strange stillness at a building's demolition?",
        choices: ["As the noise of machinery suddenly stopping", "As relief that a dangerous structure is finally gone", "As respect for the workers performing a difficult job", "As an unarticulated sense of loss at the disappearance of the bearer of memory that dwelt there"],
        answerIndex: 3,
        explanation: "Paragraph one reads the stillness as an intuitive 言語化されていない喪失感 — an unarticulated loss at the vanishing of the bearer of memory lodged in the place."
      },
      {
        q: "Why is the material environment important for collective memory, as the passage argues?",
        choices: ["Because old buildings are cheaper to maintain than new ones", "Because memory is reconstituted within group frameworks, and the physical environment supplies the cues — arcades, bathhouses, smells — that awaken it", "Because documents and archives decay faster than buildings", "Because tourists prefer photographing old streets"],
        answerIndex: 1,
        explanation: "Paragraph two links collective memory's reconstitution within group frameworks (集団の枠組みのうちに再構成) to the material environment whose cues — arcades, bathhouse platforms, smells — awaken memory more eloquently than documents."
      },
      {
        q: "Why does the author warn against the worship of preservation?",
        choices: ["Preservation costs exceed the tourism revenue it generates", "Residents object to restrictions placed on preserved districts", "A frozen building becomes a specimen of memory that dies once cut off from living use; preservation should instead let memory renew itself across generations of users", "Preserved buildings block needed housing development"],
        answerIndex: 2,
        explanation: "Paragraph three warns that a frozen building becomes 記憶の標本 and dies when severed from living use; preservation is redefined as an institution letting memory renew across generations of users."
      },
      {
        q: "According to the author, what is the best way to guard the memory of a city?",
        choices: ["Continually building circuits that hand interpretation down between places and generations, while staying vigilant also against slow erasure by indifference and homogenization", "Digitally scanning every facade before demolition", "Permanently freezing the most famous structures", "Replacing old districts with museums dedicated to them"],
        answerIndex: 0,
        explanation: "The final paragraph says the best method is 解釈を引き継ぐ回路を作り続けること, and that the same vigilance owed to blasting must also be directed at 緩慢な消去 — erasure by indifference and homogenization."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-94 — Uncertainty and decision-making
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-94",
    title: "不確実[ふかくじつ]性[せい]の下[した]での意思[いし]決定[けってい]",
    titleReading: "ふかくじつせいのしたでのいしけってい",
    level: "N1",
    summary: "An essay on decision-making under uncertainty: why more data brings only apparent reassurance, the need for meta-level judgment about tools and reversibility, and maturity as enduring ambiguity while accepting responsibility.",
    estMinutes: 8,
    tags: ["decision-making", "risk", "organizations"],
    body: [
      "「データを集[あつ]め、分析[ぶんせき]し、確信[かくしん]が得[え]られてから決断[けつだん]する」— この手順[てじゅん]を不文律[ふぶんりつ]とする組織[そしき]は少[すく]なくない。しかし、不完全[ふかんぜん]な情報[じょうほう]の下[した]での意思決定[いしけってい]こそが常態[じょうたい]である以上[いじょう]、確信[かくしん]の獲得[かくとく]を決断[けつだん]の前提[ぜんてい]とする態度[たいど]は、決断不能[けつだんふのう]という最悪[さいあく]の帰結[きけつ]を招[まね]く。不確実性[ふかくじつせい]の下[した]では、追加分[ついかぶん]のデータは見掛[みか]け上[じょう]の安心[あんしん]を与[あた]えるだけで、本質的[ほんしつてき]な無知[むち]を変[か]えはしない。遅延[ちえん]は安全[あんぜん]の購入[こうにゅう]に見[み]えて、実際[じっさい]には機会[きかい]の損失[そんしつ]と決断力[けつだんりょく]の萎縮[いしゅく]を買[か]い込[こ]んでいるのである。",
      "それならば、どのように決[き]めるべきか。実務家[じつむか]が直観[ちょっかん]と呼[よ]ぶものは、経験[けいけん]の蓄積[ちくせき]が生[う]んだ認知的[にんちてき]な節約[せつやく]術[じゅつ]として一定[いってい]の効力[こうりょく]を持[も]つが、過信[かしん]は禁物[きんもの]である。要[かなめ]は、どの領域[りょういき]でどの道具[どうぐ]を使[つか]うかという判断[はんだん] — いわば決定[けってい]についての決定[けってい] — を組織[そしき]が意識的[いしきてき]に訓練[くんれん]することである。可逆的[かぎゃくてき]な決定[けってい]なら速[はや]く、不可逆[ふかぎゃく]なら慎重[しんちょう]に、という区分[くぶん]はその一例[いちれい]だろう。そして、結果[けっか]がどう出[で]たかとは別[べつ]に、手続[てつづ]きそのものを評価[ひょうか]の対象[たいしょう]とする規律[きりつ]を共有[きょうゆう]することだ。",
      "さらに見落[みお]とされがちなのは、決断後[けつだんご]の物語[ものがたり]の後付[あとづ]けである。人[ひと]は結果[けっか]が良[よ]ければ過程[かてい]を賢明[けんめい]だったと記憶[きおく]し、悪[わる]ければ誤[あやま]りだったと裁[さば]く。しかしこの態度[たいど]は、不確実性[ふかくじつせい]の下[した]では結果[けっか]と過程[かてい]を区別[くべつ]して評価[ひょうか]すべきという基本的[きほんてき]な規律[きりつ]を覆[くつがえ]す。プロセスを正当[せいとう]に評価[ひょうか]する文化[ぶんか]がなければ、人々[ひとびと]は安全[あんぜん]な無決断[むけつだん]へと退避[たいひ]し、組織[そしき]は前例[ぜんれい]のない問題[もんだい]への応答[おうとう]能力[のうりょく]を失[うしな]っていく。後[あと]知恵[じえ]に裁[さば]かれる恐怖[きょうふ]は、決断[けつだん]の萎縮[いしゅく]という形[かたち]で組織[そしき]に利子[りし]をつけて返[かえ]ってくる。",
      "不確実性[ふかくじつせい]は除去[じょきょ]すべきノイズではなく、人間[にんげん]の状況[じょうきょう]の構成[こうせい]要素[ようそ]である。ならば成熟[せいじゅく]とは、曖昧[あいまい]さに耐[た]える力[ちから] — 根拠[こんきょ]の少[すく]なさを認[みと]めながらも、なお責任[せきにん]を引[ひ]き受[う]けて動[うご]く力[ちから] — を組織[そしき]の常態[じょうたい]とすることにほかならない。完全[かんぜん]な情報[じょうほう]という神話[しんわ]を捨[す]てるとき、初[はじ]めて決断[けつだん]は自由[じゆう]になるのである。決断[けつだん]の自由[じゆう]とは、誤[あやま]りの可能性[かのうせい]を帯[お]びた行為[こうい]を、なお自[みずか]らのものとして引[ひ]き受[う]ける倫理[りんり]である。"
    ],
    translation: [
      "'Gather data, analyze, decide once conviction is obtained' — many organizations treat this procedure as unwritten law. But since decision-making under incomplete information is the normal state, an attitude that makes the acquisition of conviction a precondition of decision invites the worst outcome, indecision. Under uncertainty, additional data grants only apparent reassurance and does not change essential ignorance. Delay looks like the purchase of safety, but in fact it buys lost opportunities and the withering of decisiveness.",
      "How, then, should one decide? What practitioners call intuition has a certain efficacy as a cognitive economy born of accumulated experience, but overconfidence in it is forbidden. The point is for organizations to consciously train the judgment of which tool to use in which domain — a decision about decisions, so to speak. Reversible decisions should be made fast, irreversible ones carefully: that distinction is one example. And, apart from how the outcome turned out, it means sharing the discipline that makes the procedure itself the object of evaluation.",
      "What is more often overlooked is the retrofitted narrative after the decision. People remember a process as wise when the result is good and condemn it as erroneous when the result is bad. Yet this attitude overturns the basic discipline that under uncertainty results and processes must be evaluated separately. Without a culture that justly evaluates process, people retreat into safe indecision, and the organization loses its capacity to respond to unprecedented problems. The fear of being judged by hindsight returns to the organization, with interest, in the form of withered decisions.",
      "Uncertainty is not noise to be removed but a constitutive element of the human condition. Maturity, then, means making it organizational normality to endure ambiguity — the capacity to acknowledge thin grounds and still act while accepting responsibility. When one discards the myth of complete information, decision first becomes free. The freedom of decision is an ethic of accepting as one's own an act that carries the possibility of error."
    ],
    questions: [
      {
        q: "What does the passage say about gathering additional data under uncertainty?",
        choices: ["It always clarifies the probabilities needed for rational choice", "It grants only apparent reassurance while leaving essential ignorance unchanged, and delay buys lost opportunities and withered decisiveness", "It is the single most reliable way to avoid catastrophic error", "It should be forbidden until the organization agrees on goals"],
        answerIndex: 1,
        explanation: "Paragraph one states 追加分のデータは見掛け上の安心を与えるだけで、本質的な無知を変えはしない, and that delay actually buys 機会の損失と決断力の萎縮."
      },
      {
        q: "What does the author propose organizations consciously train?",
        choices: ["Intuition, as the most trustworthy instrument of experienced leaders", "Statistical literacy for every employee", "Meta-level judgment — which tool to use in which domain — together with distinctions such as fast reversible decisions versus careful irreversible ones, and evaluation of procedure apart from outcome", "Meditation techniques for calm decision-making"],
        answerIndex: 2,
        explanation: "Paragraph two centers on 決定についての決定 (a decision about decisions): the reversible/irreversible distinction, and the discipline of evaluating the procedure itself apart from results."
      },
      {
        q: "What consequence follows when people are judged solely by outcomes?",
        choices: ["People retreat into safe indecision, and the organization loses its capacity to respond to unprecedented problems", "Employees volunteer for harder assignments to prove themselves", "Organizations abandon data collection altogether", "Decision-making becomes faster and more democratic"],
        answerIndex: 0,
        explanation: "Paragraph three says outcome-based judgment overturns the discipline of evaluating process separately, so people 退避 into 無決断 and the organization loses its 応答能力 to unprecedented problems."
      },
      {
        q: "How does the author define maturity in the face of uncertainty?",
        choices: ["Assembling perfect information before any commitment", "Outsourcing hard choices to external consultants", "Treating uncertainty as noise to be filtered out by statistics", "Making it organizational normality to endure ambiguity — acknowledging thin grounds yet acting while accepting responsibility"],
        answerIndex: 3,
        explanation: "The final paragraph defines maturity as making the capacity to endure ambiguity and still act while accepting responsibility (曖昧さに耐える力) the 常態 of the organization."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-95 — Summer festivals and community belonging
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-95",
    title: "夏祭[なつまつ]りと共同体[きょうどうたい]の帰属[きぞく]",
    titleReading: "なつまつりときょうどうたいのきぞく",
    level: "N1",
    summary: "How the summer festival functions as a workshop of community solidarity, what tensions and inequalities it mirrors, why subsidy-maintained festivals hollow out, and how belonging survives as a yearly renewed promise.",
    estMinutes: 7,
    tags: ["festivals", "community", "tradition"],
    body: [
      "夏祭[なつまつ]りを単[たん]なる一過性[いっかせい]の娯楽[ごらく]と見[み]なす見方[みかた]は、あまりに素朴[そぼく]である。神輿[みこし]が担[かつ]がれる数日前[すうじつまえ]から、町内[ちょうない]では力量[りきょう]の差[さ]こそあれ、人々[ひとびと]が次々[つぎつぎ]と役割[やくわり]を引[ひ]き受[う]ける。山車[だし]を曳[ひ]く者[もの]、囃子[はやし]を鳴[な]らす者[もの]、子[こ]どもを追[お]う者[もの]、夜更[よふ]けまで片付[かたづ]けに残[のこ]る者[もの]。日常[にちじょう]では顔見知[かおみし]りにすぎなかった隣人[りんじん]たちが、序列[じょれつ]と役割[やくわり]を一時的[いちじてき]に組織[そしき]するこの数日間[すうじつかん]、共同体[きょうどうたい]は「関係[かんけい]」としてしか存在[そんざい]しないものを、身体[しんたい]で確[たし]かめるのである。祭[まつ]りは結束[けっそく]の祝賀[しゅくが]である前[まえ]に、結束[けっそく]の製作現場[せいさくげんば]なのだ。",
      "社会学[しゃかいがく]の古典[こてん]は、祭[まつ]りを社会[しゃかい]の結束[けっそく]を再生産[さいせいさん]する儀礼[ぎれい]として説明[せつめい]してきた。だが、この説明[せつめい]は祭[まつ]りが抱[かか]える緊張[きんちょう]を看過[かんか]する。役割[やくわり]の配分[はいぶん]は往々[おうおう]にして固定的[こていてき]で、女性[じょせい]や若者[わかもの]が縁[えん]の下[した]の力持[ちからも]ちにとどめ置[お]かれることは少[すく]なくない。祭[まつ]りが帰属感[きぞくかん]を高[たか]めると同時[どうじ]に、その共同体[きょうどうたい]が内包[ないほう]する不平等[ふびょうどう]をも反照[はんしょう]している事実[じじつ]は、見届[みとど]けられるべきである。ゆえに祭[まつ]りは、結束[けっそく]の祝賀[しゅくが]であると同時[どうじ]に、結束[けっそく]の代価[だいか]が問[と]われる場[ば]でもある。共同体[きょうどうたい]の体温[たいおん]を測[はか]るには、祭[まつ]りほど正直[しょうじき]な計器[けいき]はないのである。",
      "近年[きんねん]は、担[にな]い手[て]の高齢化[こうれいか]と人口[じんこう]の減退[げんたい]が重[かさ]なり、祭[まつ]りの継続[けいぞく]そのものが危機[きき]に瀕[ひん]している。商店街[しょうてんがら]の退潮[たいちょう]とともに資金[しきん]と人手[ひとで]が細[ほそ]り、規模[きぼ]の縮小[しゅくしょう]や中止[ちゅうし]が相次[あいつ]ぐ。行政[ぎょうせい]の補助金[ほじょきん]で外形[がいけい]だけを維持[いじ]する祭[まつ]りは、帰属感[きぞくかん]を生[う]む土壌[どじょう]を失[うしな]って空疎化[くうそか]する。逆[ぎゃく]に、移住者[いじゅうしゃ]や子育[こそだ]て世代[せだい]が運営[うんえい]に参画[さんかく]して祭[まつ]りを作[つく]り替[か]える町[まち]では、古[ふる]い作法[さほう]と新[あたら]しい需要[じゅよう]が緊張[きんちょう]を保[たも]ちながら共存[きょうぞん]している。祭[まつ]りの存続[そんぞく]とは、過去[かこ]の様式[ようしき]を守[まも]ることではなく、帰属[きぞく]の作[つく]り方[かた]を次世代[じせだい]に翻訳[ほんやく]する営[いとな]みにほかならない。",
      "太鼓[たいこ]の音[おと]が遠[とお]ざかる夏[なつ]の終[お]わりに残[のこ]るのは、疲労[ひろう]と少[すこ]しばかりの孤独[こどく]である。しかし、翌年[よくねん]また集[つど]まろうという暗黙[あんもく]の了解[りょうかい]こそが、共同体[きょうどうたい]の実体[じったい]にほかならない。祭[まつ]りは終[お]わるからこそ、次[つぎ]の集[つど]いを先取[さきど]りする。一年[いちねん]を周期[しゅうき]とするこの約束[やくそく]の更新[こうしん]が、帰属[きぞく]という抽象物[ちゅうしょうぶつ]を、汗[あせ]と片付[かたづ]けという具体的[ぐたいてき]な行為[こうい]に接地[せっち]させるのである。祭[まつ]りの形[かたち]は変[か]わっても、この約束[やくそく]の更新[こうしん]が絶[た]えない限[かぎ]り、共同体[きょうどうたい]は滅[ほろ]びない。"
    ],
    translation: [
      "To regard the summer festival as mere transient entertainment is far too naive. From days before the portable shrine is carried, people in the neighborhood, with differences of skill, take on roles one after another: those who pull the float, those who play the hayashi music, those who chase children, those who stay to clean up until late in the night. For these few days in which neighbors who were no more than familiar faces are temporarily organized into ranks and roles, the community confirms with the body something that exists only as 'relations.' The festival is, before being a celebration of solidarity, the workshop where solidarity is made.",
      "The classics of sociology explained the festival as a rite reproducing the cohesion of society. But this explanation overlooks the tensions the festival harbors. The allocation of roles is often fixed, and women and the young are not rarely kept as unsung supporters. One should face the fact that the festival, while raising the sense of belonging, also mirrors the inequalities the community contains. The festival is therefore at once a celebration of cohesion and the place where the price of cohesion is questioned. To take the temperature of a community, no instrument is more honest than its festival.",
      "In recent years, the aging of the festival's bearers and the decline of population have combined, and the continuation of festivals themselves is in crisis. With the ebb of shopping streets, funds and hands thin out, and reductions and cancellations follow one another. A festival maintained in outward form by government subsidies loses the soil that generates belonging and grows hollow. Conversely, in towns where newcomers and the child-rearing generation join the management and remake the festival, old forms and new needs coexist while keeping their tension. The survival of the festival means not preserving the forms of the past but translating the way of making belonging for the next generation.",
      "What remains at summer's end, as the drums recede, is fatigue and a small loneliness. Yet the tacit understanding that we shall gather again next year is precisely the substance of the community. Because the festival ends, it anticipates the next gathering. The renewal of this promise on a yearly cycle grounds belonging — an abstraction — in the concrete act of sweat and cleaning up. Even if the festival's form changes, so long as this renewal of the promise does not cease, the community does not perish."
    ],
    questions: [
      {
        q: "What does the author say the festival is 'before being a celebration of solidarity'?",
        choices: ["A commercial opportunity for local shops", "A tourist attraction that advertises the town", "The workshop where solidarity is made, as neighbors take on roles and confirm the community with their bodies", "A religious obligation inherited from ancestors"],
        answerIndex: 2,
        explanation: "Paragraph one concludes 祭りは結束の祝賀である前に、結束の製作現場なのだ — before celebration, the festival is the site where cohesion is actually made through bodily roles."
      },
      {
        q: "What does the classical sociological explanation of festivals overlook, according to the author?",
        choices: ["Their economic impact on surrounding businesses", "Their origin in agricultural rituals", "The difference between urban and rural festivals", "The tensions and inequalities the festival mirrors, such as fixed role allocation that leaves women and the young as unsung supporters"],
        answerIndex: 3,
        explanation: "Paragraph two states the classic explanation 看過する the festival's tensions: fixed role allocation keeps women and the young as 縁の下の力持ち, mirroring the community's inequalities."
      },
      {
        q: "Why do festivals maintained by subsidies grow hollow, in the author's view?",
        choices: ["Because subsidies make tickets too cheap", "Because they lose the soil of participation that generates belonging, keeping only the outward form", "Because local governments ban loud music at night", "Because young people move to cities for work and cannot return"],
        answerIndex: 1,
        explanation: "Paragraph three explains that subsidy-maintained festivals lose 帰属感を生む土壌 and become 空疎化 — hollow shells of outward form (外形だけを維持する)."
      },
      {
        q: "What does the author identify as the substance of the community?",
        choices: ["The tacit yearly promise to gather again, renewed through concrete acts like sweat and cleaning up, which grounds belonging in the body", "The legal registration of neighborhood associations", "The amount of subsidy a town receives", "The number of participants recorded each year"],
        answerIndex: 0,
        explanation: "The final paragraph calls the tacit promise of gathering again next year the community's 実体, renewed yearly to ground belonging in sweat and cleaning up."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-96 — Soundscapes of cities
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-96",
    title: "都市[とし]の音[おと]風景[ふうけい]を設計[せっけい]する",
    titleReading: "としのおとふうけいをせっけいする",
    level: "N1",
    summary: "An argument for treating sound as a first-class urban resource: how sound structures the city, why uniform silencing erases character, how context decides noise versus atmosphere, and auditory design as a public good.",
    estMinutes: 8,
    tags: ["soundscapes", "urban design", "senses"],
    body: [
      "視覚[しかく]中心[ちゅうしん]の都市論[としろん]が支配[しはい]するなかで、音[おと]は第二級[だいにきゅう]の情報[じょうほう]として扱[あつ]われてきた。しかし耳[みみ]を澄[す]ませば、都市[とし]は色[いろ]と同様[どうよう]に音[おと]によって構造化[こうぞうか]されている。坂[さか]の上[うえ]で遠[とお]くの踏切[ふみきり]音[おと]が細[ほそ]く聞[き]こえる住宅地[じゅうたくち]、高架[こうか]下[した]で反響[はんきょう]が折[お]り重[かさ]なる商業地[しょうぎょうち] — 音[おと]の届[とど]き方[かた]そのものが、都市[とし]の地形[ちけい]と用途[ようと]を告[つ]げている。「音風景[おとふうけい]」という視座[しざ]を提唱[ていしょう]した研究者[けんきゅうしゃ]たちは、環境[かんきょう]を音[おと]の側面[そくめん]から記述[きじゅつ]する営[いとな]みを確立[かくりつ]したが、その射程[しゃてい]は記述[きじゅつ]にとどまらない。音[おと]は、空間[くうかん]における帰属感[きぞくかん]を条件[じょうけん]づける資源[しげん]なのである。",
      "問題[もんだい]は、現代[げんだい]都市[とし]の音[おと]環境[かんきょう]が静粛[せいしゅく]さと多様性[たようせい]の双方[そうほう]を失[うしな]いつつあることだ。騒音[そうおん]規制[きせい]は必要[ひつよう]な知恵[ちえ]だが、一律[いちりつ]の静音化[せいおんか]は街[まち]の個性[こせい]まで消[け]し去[さ]る。深夜[しんや]の平和[へいわ]を守[まも]る規制[きせい]が、昼間[ひるま]の職人[しょくにん]の槌[つち]音[おと]や市場[いちば]の呼[よ]び声[ごえ]まで一掃[いっそう]したとき、街[まち]は便利[べんり]で無菌的[むきんてき]な、そして聞[き]き分[わ]けのつかない空間[くうかん]になる。静[しず]かさと無個性[むこせい]は別物[べつもの]である。持続[じぞく]可能[かのう]な音[おと]環境[かんきょう]とは、不快[ふかい]音[おん]を削[けず]るだけでなく、鐘[かね]の音[ね]、水[みず]の音[おと]、人[ひと]の呼[よ]び声[ごえ]といった意味[いみ]のある音[おと]を、設計的[せっけいてき]に残[のこ]すことにある。",
      "興味深[きょうみぶか]いのは、住民[じゅうみん]が「うるさい」と訴[うった]える音[おと]と「情緒[じょうちょ]」として愛[め]でる音[おと]が、物理的[ぶつりてき]には同[おな]じ強度[きょうど]でありうる点[てん]である。近接[きんせつ]する線路[せんろ]の音[おと]は苦痛[くつう]でありながら、遠[とお]くの祭囃子[まつはやし]は懐[なつ]かしさを誘[さそ]う。つまり音[おと]の受容[じゅよう]は、デシベルではなく、その音[おと]が帰属[きぞく]の文脈[ぶんらく]に埋[う]め込[こ]まれているかどうかで決[き]まる。音[おと]環境[かんきょう]の改善[かいぜん]は、減算[げんざん]ではなく文脈[ぶんらく]の回復[かいふく]という創作的[そうさくてき]な作業[さぎょう]なのである。音[おと]は測定値[そくていち]であると同時[どうじ]に、意味[いみ]の担[にな]い手[て]なのだ。",
      "ゆえに都市計画[としけいかく]は、視覚[しかく]の図面[ずめん]に加[くわ]えて聴覚[ちょうかく]の設計[せっけい]を対等[たいとう]に扱[あつ]うべきである。広場[ひろば]には水[みず]の音[おと]が生[う]まれる構成[こうせい]、商店街[しょうてんがら]には人[ひと]の声[こえ]が自然[しぜん]に響[ひび]く動線[どうせん]、夜[よる]には静謐[せいひつ]が保[たも]たれる段階[だんかい] — 音[おと]の計画[けいかく]は、逃[のが]れようのない騒音[そうおん]との闘争[とうそう]ではなく、街[まち]ごとの聴覚[ちょうかく]の署名[しょめい]を育[はぐく]む作業[さぎょう]として再編[さいへん]されなければならない。そこで初[はじ]めて、都市[とし]は見[み]る風景[ふうけい]と同[おな]じ重[おも]みで、聞[き]く風景[ふうけい]を住民[じゅうみん]に返[かえ]すだろう。聞[き]こえることの自由[じゆう]は、見[み]えることの自由[じゆう]と並[なら]んで、都市[とし]の基本[きほん]的[てき]な公共財[こうきょうざい]なのである。"
    ],
    translation: [
      "While city studies centered on vision have prevailed, sound has been treated as second-class information. Yet if one lends one's ears, the city is structured by sound as much as by color. In a residential district where a distant crossing bell is heard faintly at the top of a slope, in a commercial district under an elevated track where echoes fold over one another — the way sound reaches us announces the terrain and uses of the city. Researchers who advocated the perspective of 'soundscape' established the work of describing the environment from its sonic side, but the reach of that work does not stop at description. Sound is a resource that conditions the sense of belonging in a space.",
      "The problem is that the sonic environment of the modern city is losing both quietness and diversity. Noise regulation is necessary wisdom, but uniform silencing erases the individuality of a street as well. When regulation protecting the peace of night sweeps away, too, the daytime hammering of craftsmen and the calls of the market, the street becomes a convenient, sterile space whose sounds can no longer be told apart. Quietness and characterlessness are different things. A sustainable sonic environment consists not merely in shaving off unpleasant sounds but in deliberately preserving meaningful ones — the bell, the water, the human call.",
      "It is intriguing that the sound residents denounce as 'noisy' and the sound they cherish as 'atmosphere' can be physically of the same intensity. The sound of a nearby rail line is agony, while the distant festival music invites nostalgia. In other words, the reception of sound is decided not by decibels but by whether that sound is embedded in the context of belonging. Improving the sonic environment is not subtraction but a creative work of restoring context. Sound is at once a measured value and a bearer of meaning.",
      "Hence urban planning should treat the design of hearing as equal to visual drawings. A configuration that gives plazas the sound of water, circulation lines along which human voices naturally resound in shopping streets, gradations that guard tranquility at night — sonic planning must be reorganized not as a struggle against inescapable noise but as the work of nurturing each street's auditory signature. Only then will the city return the heard landscape to its residents with the same weight as the seen one. The freedom of hearing, side by side with the freedom of seeing, is a fundamental public good of the city."
    ],
    questions: [
      {
        q: "What does the author say the way sound reaches us announces?",
        choices: ["The terrain and uses of the city, which sound structures as much as color does", "The wealth of the neighborhoods people pass through", "The historical age of each building", "The time of day with scientific precision"],
        answerIndex: 0,
        explanation: "Paragraph one states the city is 構造化 by sound as much as by color, and that 音の届き方そのものが地形と用途を告げている."
      },
      {
        q: "What problem does uniform silencing create?",
        choices: ["It raises the cost of enforcing noise regulations", "It drives nightlife into residential districts", "It erases the individuality of streets along with noise, producing a convenient, sterile space whose sounds can no longer be told apart", "It makes residents more sensitive to distant trains"],
        answerIndex: 2,
        explanation: "Paragraph two: 一律の静音化は街の個性まで消し去る — uniform silencing yields a convenient, sterile space whose sounds cannot be told apart; 静かさと無個性は別物である."
      },
      {
        q: "What, according to the passage, actually decides whether a sound is received as noise or atmosphere?",
        choices: ["Its measured decibel level", "Whether the sound is embedded in the context of belonging", "The age of the listener", "Whether it occurs indoors or outdoors"],
        answerIndex: 1,
        explanation: "Paragraph three: reception is decided not by decibels but by whether the sound is 帰属の文脈に埋め込まれているかどうか — embedded in the context of belonging."
      },
      {
        q: "What does the author propose for urban planning?",
        choices: ["Extending quiet hours to all twenty-four hours of the day", "Removing all bells and water features from public squares", "Leaving sound entirely to market forces", "Treating the design of hearing as equal to visual planning — nurturing each street's auditory signature, since the freedom of hearing is a fundamental public good"],
        answerIndex: 3,
        explanation: "The final paragraph calls for 聴覚の設計を対等に扱う — sonic planning as nurturing each street's 聴覚の署名, with hearing freedom as a 公共財."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-97 — Letters to future generations
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-97",
    title: "未来[みらい]世代[せだい]への手紙[てがみ]は何[なに]を語[かた]るか",
    titleReading: "みらいせだいへのてがみはなにをかたるか",
    level: "N1",
    summary: "What messages to future generations really involve: designing the whole apparatus of communication, the ethical asymmetry of responsibility to the unborn, and letter-writing as an intervention in the present.",
    estMinutes: 7,
    tags: ["future generations", "ethics", "communication"],
    body: [
      "未来[みらい]の人々[ひとびと]に向[む]けてメッセージを残[のこ]す試[こころ]みは、古[ふる]くて新[あたら]しい営[いとな]みである。長期[ちょうき]にわたって危険[きけん]な物質[ぶっしつ]を保管[ほかん]する施設[しせつ]に設[もう]けられる警告[けいこく]標識[ひょうしき]は、その典型[てんけい]だろう。設計者[せっけいしゃ]たちは、数千年後[すうぜんねんご]の言語[げんご]も神話[しんわ]も予測[よそく]できないことに苦[くる]しみ、幼児[ようじ]にも通[つう]じる図像[ずぞう]、それを守[まも]り伝[つた]える社会[しゃかい]の制度[せいど]、さらには「不吉[ふきつ]な場所[ばしょ]」という伝承[でんしょう]そのものまで視野[しや]に収[おさ]める。この試[こころ]みが示[しめ]すのは、通信[つうしん]とは文書[ぶんしょ]の送信[そうしん]ではなく、受[う]け手[て]の社会[しゃかい]を含[ふく]めた装置[そうち]全体[ぜんたい]の設計[せっけい]だという認識[にんしき]である。",
      "未来世代[みらいせだい]への責任[せきにん]という語[かた]りは、倫理学的[りんりがくてき]に厄介[やっかい]である。まだ存在[そんざい]しない人々[ひとびと]は、現在[げんざい]の誰[だれ]とも契約[けいやく]を結[むす]べず、自[みずか]らの権利[けんり]を主張[しゅちょう]することもできない。それでも私[わたし]たちが責任[せきにん]を負[お]うべきなのは、彼[かれ]らの存在[そんざい]そのものが現在[げんざい]の選択[せんたく]に依存[いぞん]し、その生活[せいかつ]条件[じょうけん]を現在[げんざい]が無慈悲[むじひい]なほどに固定[こてい]するからだ。未来[みらい]への手紙[てがみ]とは、この非対称[ひたいしょう]な関係[かんけい]を、抽象的[ちゅうしょうてき]な義務[ぎむ]としてではなく、手渡[てわた]される物[もの]として具体化[ぐたいか]する修辞[しゅうじ]である。",
      "たしかに、未来[みらい]は予測[よそく]できない。手紙[てがみ]の受[う]け手[て]は、書[か]き手[て]の想定[そうてい]を裏切[うらぎ]るかもしれない。しかし手紙[てがみ]の価値[かち]は、予測[よそく]を的中[てきちゅう]させることにはない。書[か]く行為[こうい]そのものが、現在[げんざい]の人々[ひとびと]に時間[じかん]の視座[しざ]を強制[きょうせい]する。十年後[じゅうねんご]の自分[じぶん]を思[おも]うとき、人[ひと]は浪費[ろうひ]を慎[つつし]む。千年後[せんねんご]の他者[たしゃ]を思[おも]うとき、人[ひと]は制度[せいど]を造[つく]り替[か]える気概[きがい]を得[え]る。手紙[てがみ]とは、未来[みらい]を招待[しょうたい]するための、現在[げんざい]への介入[かいにゅう]なのである。",
      "だから、未来世代[みらいせだい]への手紙[てがみ]に求[もと]められるのは罪[つみ]の告白[こくはく]でも取[と]り決[き]めでもなく、正直[しょうじき]な記録[きろく]と、選択[せんたく]の理由[りゆう]である。何[なに]を知[し]り、何[なに]をなし得[え]て、何[なに]を先送[さきおく]りしたのか。後[あと]の世代[せだい]は私[わたし]たちの遺物[いぶつ]から、私[わたし]たちが見[み]ていた視界[しかい]を読[よ]み取[と]り、私[わたし]たちとは異[こと]なる仕方[しかた]で世界[せかい]を組[く]み直[なお]すだろう。手紙[てがみ]は答[こた]えを求[もと]めない。ただ、後[あと]の読者[どくしゃ]が「彼[かれ]らもまた迷[まよ]いながら決[き]めていた」と思[おも]えるだけの誠実[せいじつ]さを、現在[げんざい]に要求[ようきゅう]するのである。"
    ],
    translation: [
      "The attempt to leave messages for people of the future is an endeavor at once old and new. The warning markers set up at facilities that will store dangerous materials over the long term are a typical case. The designers, agonizing that neither the language nor the myths of several thousand years hence can be predicted, took into their field of view figures intelligible even to a small child, the institutions of the society that would guard and transmit them, even the legend of 'an ill-omened place' itself. What this attempt shows is the recognition that communication is not the sending of documents but the design of the whole apparatus, including the receiver's society.",
      "The phrase 'responsibility to future generations' is ethically awkward. People who do not yet exist can contract with no one in the present and cannot assert their own rights. Even so, we must bear responsibility because their very existence depends on present choices and the present fixes their conditions of life with a merciless thoroughness. A letter to the future is a rhetoric that concretizes this asymmetric relation not as an abstract duty but as an object handed over.",
      "It is true the future cannot be predicted. The letter's recipient may betray the writer's assumptions. But the value of the letter does not lie in the accuracy of prediction. The act of writing itself forces upon people of the present a temporal perspective. Thinking of oneself in ten years, one curbs waste; thinking of the other in a thousand years, one acquires the spirit to remake institutions. The letter is an intervention in the present for the sake of inviting the future.",
      "Therefore what is asked of a letter to future generations is neither confession of guilt nor binding agreement, but honest record and the reasons for one's choices. What did we know, what were we able to accomplish, what did we postpone? Later generations will read from our remains the field of vision we had, and will reassemble the world in ways unlike ours. The letter seeks no reply. It demands of the present only that sincerity which lets later readers think, 'they too decided while wavering.'"
    ],
    questions: [
      {
        q: "What does the example of warning markers for long-term dangerous-material facilities show?",
        choices: ["That pictograms are superior to written language", "That communication means designing the whole apparatus, including the receiver's society, not merely sending documents", "That such facilities should be relocated underground", "That future societies will inevitably misread our messages"],
        answerIndex: 1,
        explanation: "Paragraph one concludes 通信とは文書の送信ではなく、受け手の社会を含めた装置全体の設計だという認識 — communication as whole-apparatus design including the receiver's society."
      },
      {
        q: "Why does the author hold that we must bear responsibility toward future generations?",
        choices: ["Because their very existence depends on present choices, and the present fixes their conditions of life with merciless thoroughness, though they can contract with no one", "Because international law explicitly requires it", "Because future people will be able to sue current generations", "Because it is a traditional custom in many cultures"],
        answerIndex: 0,
        explanation: "Paragraph two: the unborn can 契約を結べず and assert no rights, yet we bear responsibility because their existence depends on and their 生活条件 are fixed by present choices."
      },
      {
        q: "Where does the author locate the value of writing letters to the future?",
        choices: ["In the accuracy of the predictions they contain", "In the emotional comfort they give the writer", "In the diplomatic agreements they can secure", "In forcing a temporal perspective on the present — an intervention now, inviting the future"],
        answerIndex: 3,
        explanation: "Paragraph three: the value lies not in 的中させること but in the act of writing forcing 時間の視座 — the letter is 現在への介入."
      },
      {
        q: "What is asked of a letter to future generations, per the author?",
        choices: ["A confession of guilt and a binding contract", "Technological blueprints for survival", "Honest records and the reasons for choices, with the sincerity that lets later readers see the writers too decided while wavering", "Encouragement to abandon the present world"],
        answerIndex: 2,
        explanation: "The final paragraph asks not for 告白 nor 取り決め but 正直な記録と選択の理由, and a sincerity letting readers think 彼らもまた迷いながら決めていた."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-98 — The slow food movement
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-98",
    title: "スローフード運動[うんどう]と速[はや]さの政治[せいじ]",
    titleReading: "すろーふーどうんどうとはやさのせいじ",
    level: "N1",
    summary: "A critical reading of the Slow Food movement: from protest to a program of relations, the link between speed, efficiency and progress, its political concern for the time-poor, and the freedom to choose one's tempo.",
    estMinutes: 8,
    tags: ["slow food", "food", "globalization"],
    body: [
      "スローフードという運動[うんどう]は、歴史的[れきしてき]地区[ちく]への大規模[だいきぼ]チェーンの出店[しゅってん]への抗議[こうぎ]から始[はじ]まった。この運動[うんどう]の起点[きてん]が否定[ひてい]の激情[げきじょう]にあったことを忘[わす]れてはならない。しかし、反対[はんたい]から始[はじ]まった運動[うんどう]は、やがて肯定[こうてい]の綱領[こうりょう]を獲得[かくとく]した。地域[ちいき]の伝統的[でんとうてき]食材[しょくざい]の台帳[だいちょう]を作[つく]り、味覚[みかく]を教育課程[きょういくかてい]に据[す]え、生産者[せいさんしゃ]と消費者[しょうひしゃ]の直接[ちょくせつ]の関係[かんけい]を築[きず]くこと — 速[はや]さの拒否[きょひ]は、あくまで手段[しゅだん]にすぎず、運動[うんどう]の核心[かくしん]は食[しょく]をめぐる関係[かんけい]の再建[さいけん]にあったのである。",
      "スローフードを「退行的[たいこうてき]な郷愁[きょうしゅう]」として退[しりぞ]ける批判[ひはん]には一理[いちり]ある。しかし、同[おな]じ批判[ひはん]は、速[はや]さを進歩[しんぽ]と同一視[どういつし]する対極[たいきょく]の神話[しんわ]に向[む]き合[あ]うことを避[さ]けている。食[しょく]のグローバル化[か]は味[あじ]の選択肢[せんたくし]を広[ひろ]げた一方[いっぽう]で、品種[ひんしゅ]の単一化[たんいつか]と生産地[せいさんち]の疲弊[ひへい]をもたらした。均質化[きんしつか]が効率[こうりつ]の別名[べつめい]であるとすれば、速度[そくど]への問[と]いは、進歩[しんぽ]への問[と]いにほかならない。スローとは、単[たん]に時間[じかん]をかけることではなく、何[なに]を守[まも]り、何[なに]を捨[す]てるかの選別[せんべつ]なのだ。",
      "また、スローは裕福[ゆうふく]な者[もの]の贅沢[ぜいたく]だという冷笑[れいしょう]にも、妥当[だとう]する部分[ぶぶん]はある。確[たし]かに、手間[てま]のかかる食[しょく]は時間[じかん]と金[かね]を要[よう]する。しかし運動[うんどう]の実践[じっせん]は、むしろ時間[じかん]の貧困[ひんこん]にある人々[ひとびと]の食[しょく]を守[まも]る政治性[せいじせい]を帯[お]びてきた。学校給食[がっこうきゅうしょく]の改善[かいぜん]、生産者[せいさんしゃ]への公正[こうせい]な価格[かかく]、都市[とし]の菜園[さいえん] — これらは、速[はや]さの強制[きょうせい]が貧[ひん]しい者[もの]に最[もっとも]も重[おも]くかかるという認識[にんしき]に立脚[りっきゃく]している。スローフードが党派性[とうはせい]を帯[お]びるのは、当然[とうぜん]の帰結[きけつ]なのである。",
      "結局[けっきょく]、スローフードが提示[ていじ]するのは食卓[しょくたく]の美学[びがく]ではなく、速度[そくど]の政治[せいじ]である。何[なに]をどの速[はや]さで消費[しょうひ]するかは、誰[だれ]の時間[じかん]をいくらで買[か]うかという問[と]いと不可分[ふかぶん]である。速[はや]い食[しょく]を否定[ひてい]するのではない。速[はや]さと遅[おそ]さを選[えら]び取[と]れる自由[じゆう]を、生産者[せいさんしゃ]にも消費者[しょうひしゃ]にも取[と]り戻[もど]すこと — それが、一口[ひとくち]の食事[しょくじ]に込[こ]められた、この運動[うんどう]の急進性[きゅうしんせい]である。"
    ],
    translation: [
      "The Slow Food movement began as a protest against the opening of a huge chain in a historic district. One must not forget that the starting point of the movement was the indignation of negation. Yet the movement that began in opposition went on to acquire a program of affirmation: compiling a registry of traditional local ingredients, seating taste in the curriculum, building direct relations between producers and consumers. The rejection of speed was only a means; the core of the movement lay in rebuilding the relations surrounding food.",
      "There is some justice in the criticism that dismisses Slow Food as regressive nostalgia. But the same criticism avoids confronting the opposite myth that identifies speed with progress. The globalization of food widened the choices of taste while bringing the uniformization of varieties and the exhaustion of producing regions. If homogenization is another name for efficiency, then the question posed to speed is none other than the question posed to progress. 'Slow' is not simply taking time; it is the triage of what to guard and what to discard.",
      "There is also some ground for the sneer that 'slow' is the luxury of the wealthy. Indeed, laborious food costs time and money. But the practice of the movement has rather carried a political character of guarding the food of people in time-poverty. Improvement of school lunches, fair prices for producers, urban gardens — these rest on the recognition that the compulsion of speed falls most heavily on the poor. That Slow Food carries partisanship is a natural consequence.",
      "In the end, what Slow Food offers is not the aesthetics of the table but the politics of speed. At what speed one consumes what is inseparable from the question of whose time one buys, and at what price. The point is not to deny fast food. It is to recover, for producers as for consumers, the freedom to choose between fast and slow — that is the radicalism this movement packs into a single mouthful of food."
    ],
    questions: [
      {
        q: "What does the author identify as the core of the Slow Food movement?",
        choices: ["The rejection of all restaurants that serve food quickly", "The defense of regional cooking styles against tourism", "Rebuilding the relations surrounding food — registries of local ingredients, taste education, direct producer-consumer ties — for which the rejection of speed was only a means", "The promotion of vegetarian diets worldwide"],
        answerIndex: 2,
        explanation: "Paragraph one: 速さの拒否はあくまで手段にすぎず、運動の核心は食をめぐる関係の再建にあった — the rejection of speed was means, the core was rebuilding relations around food."
      },
      {
        q: "How does the author connect the question of speed to progress?",
        choices: ["Homogenization is another name for efficiency, so questioning speed is none other than questioning progress", "Faster production has made food safer than ever", "Slow regions always outperform fast ones economically", "Speed and progress are unrelated in food production"],
        answerIndex: 0,
        explanation: "Paragraph two: 均質化が効率の別名であるとすれば、速度への問いは進歩への問いにほかならない — since homogenization is another name for efficiency, questioning speed is questioning progress."
      },
      {
        q: "On what does the political character of the movement rest?",
        choices: ["On subsidies paid to organic farmers", "On the recognition that the compulsion of speed falls most heavily on the poor, hence school lunches, fair prices, and urban gardens", "On the marketing power of famous chefs", "On nostalgia for pre-industrial village life"],
        answerIndex: 1,
        explanation: "Paragraph three grounds its 政治性 in the recognition that 速さの強制が貧しい者に最も重くかかる, expressed through lunch reform, fair prices, and gardens."
      },
      {
        q: "What radicalism does the author find in the movement?",
        choices: ["Abolishing supermarkets in city centers", "Mandating slow eating by law", "Rejecting globalization entirely", "Recovering, for producers and consumers alike, the freedom to choose between fast and slow"],
        answerIndex: 3,
        explanation: "The final paragraph defines the movement's 急進性 as recovering for both producers and consumers the freedom to choose between speed and slowness."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-99 — The ethics of attention
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-99",
    title: "注意[ちゅうい]の倫理[りんり] — 視線[しせん]は誰[だれ]のものか",
    titleReading: "ちゅういのりんりしせんはだれのものか",
    level: "N1",
    summary: "Why attention is an ethical resource: the auction of the gaze, fragmentation as erosion of moral engagement, the limits of digital fasting, and participatory use that reclaims ownership of one's attention.",
    estMinutes: 7,
    tags: ["attention", "technology", "ethics"],
    body: [
      "注意[ちゅうい]を経済[けいざい]の単位[たんい]とする産業[さんぎょう]が確立[かくりつ]した今[いま]、私[わたし]たちの視線[しせん]は日々[ひび]、競売[きょうばい]にかけられている。通知[つうち]、推薦[すいせん]、無限[むげん]に続[つづ]く列[れつ] — いずれも、注意[ちゅうい]を捕捉[ほそく]し滞留[たいりゅう]させるために設計[せっけい]された機構[きこう]である。ここで重要[じゅうよう]なのは、この状況[じょうきょう]が単[たん]なる不便[ふべん]ではなく倫理的[りんりてき]な問題[もんだい]を孕[はら]むことだ。注意[ちゅうい]は有限[ゆうげん]の資源[しげん]であり、それをどこに配分[はいぶん]するかは、人生[じんせい]の何[なに]を優先[ゆうせん]するかという選択[せんたく]にほかならない。それにもかかわらず、注意[ちゅうい]の配分[はいぶん]を自動化[じどうか]された機構[きこう]に明[あ]け渡[わた]すことは、選択[せんたく]の責任[せきにん]を匿名[とくめい]の装置[そうち]へ移譲[いじょう]することを意味[いみ]する。",
      "倫理学[りんりがく]は古[ふる]くから、注意[ちゅうい]を道徳[どうとく]の基層[きそう]とみなしてきた。他者[たしゃ]の苦痛[くつう]に気[き]づかないことは、意図的[いとてき]な加害[かがい]とは異[こと]なるにせよ、無関心[むかんしん]という仕方[しかた]での関与[かんよ]である。愛[あい]や敬意[けいい]といった構[かま]えは、すべて一定[いってい]の注意[ちゅうい]の持[も]ち方[かた]を前提[ぜんてい]とする。ならば、注意[ちゅうい]を断片化[だんぺんか]して滞留時間[たいりゅうじかん]だけを最大化[さいだいか]する技術[ぎじゅつ]は、道徳的[どうとくてき]関与[かんよ]の素材[そざい]そのものを奪[うば]っていることになる。これは過激[かげき]な主張[しゅちょう]ではない。安全[あんぜん]上[じょう]の整備[せいび]を怠[おこた]る企業[きぎょう]を批判[ひはん]できるなら、注意[ちゅうい]の基盤[きばん]を希薄化[きはくか]する設計[せっけい]も批判[ひはん]されてしかるべきである。",
      "もっとも、注意[ちゅうい]の倫理[りんり]は断食[だんじき]の倫理[りんり]ではない。デジタル機器[きき]を一切[いっさい]断[た]つことを美徳[びとく]とする風潮[ふうちょう]は、注意[ちゅうい]の問題[もんだい]を個人[こじん]の意志力[いしりょく]に還元[かんげん]してしまいがちだ。しかし、注意[ちゅうい]は生態系的[せいたいけいてき]なものであり、環境[かんきょう]の設計[せっけい]と社会[しゃかい]の制度[せいど]の産物[さんぶつ]である。就業時間外[しゅうぎょうじかんがい]の通知[つうち]を禁[きん]じる労働規制[ろうどうきせい]、子[こ]どもの視聴環境[しちょうかんきょう]、公共空間[こうきょうくうかん]における広告[こうこく]の制限[せいげん] — 個人[こじん]の「気[き]づき」を待[ま]つのではなく、注意[ちゅうい]の配分[はいぶん]を支[ささ]える構造[こうぞう]を改[あらた]めることが、政治的[せいじてき]な課題[かだい]として浮上[ふじょう]する。注意[ちゅうい]は、錬金術[れんきんじゅつ]のように個人[こじん]の内[うち]から生[う]み出[だ]されるのではない。",
      "結局[けっきょく]、問[と]われるのは注意[ちゅうい]の量[りょう]ではなく質[しつ]である。深[ふか]く、長[なが]く、どこに向[む]けるか。注意[ちゅうい]の倫理[りんり]とは、自分[じぶん]の視線[しせん]が誰[だれ]によって、どの仕組[しく]みで、何[なに]のために誘導[ゆうどう]されているかを常時[じょうじ]吟味[ぎんみ]する熟慮[じゅくりょ]の習慣[しゅうかん]にほかならない。それは装置[そうち]との断絶[だんぜつ]ではなく、参加的[さんかてき]な使用[しよう]である。機械[きかい]の設計者[せっけいしゃ]が注意[ちゅうい]を資源[しげん]と呼[よ]ぶなら、私[わたし]たちはその資源[しげん]の所有権[しょゆうけん]と用法[ようほう]を、意識的[いしきてき]に取[と]り戻[もど]すほかはない。"
    ],
    translation: [
      "Now that an industry using attention as its economic unit is established, our gaze is put up for auction daily: notifications, recommendations, endlessly scrolling columns — all mechanisms designed to capture attention and make it linger. What matters here is that this situation harbors not mere inconvenience but an ethical problem. Attention is a finite resource, and how to allocate it is nothing other than the choice of what in life to prioritize. Nevertheless, surrendering the allocation of attention to automated mechanisms means transferring the responsibility of choice to an anonymous apparatus.",
      "Ethics has long regarded attention as the base layer of morality. Not noticing another's suffering, while different from intentional harm, is involvement in the mode of indifference. Postures such as love and respect all presuppose a certain way of holding one's attention. Hence the technology that fragments attention to maximize dwell time alone is stealing away the very material of moral engagement. This is not an extreme claim. If we can criticize a firm that neglects safety maintenance, then designs that thin out the basis of attention deserve criticism as well.",
      "That said, the ethics of attention is not an ethics of fasting. The trend that makes a virtue of cutting off digital devices entirely tends to reduce the problem of attention to individual willpower. But attention is ecological, the product of environmental design and social institutions. Labor rules banning after-hours notifications, children's viewing environments, restrictions on advertising in public space — rather than waiting for individual 'awakening,' revising the structures that support the allocation of attention surfaces as a political task. Attention is not generated from within the individual like alchemy.",
      "In the end, what is questioned is not the quantity of attention but its quality. Deeply, for how long, toward what? The ethics of attention is precisely the habit of deliberation that constantly examines by whom, through what mechanisms, and for what purpose one's gaze is being guided. It is not a rupture with devices but participatory use. If the designers of machines call attention a resource, we have no choice but to consciously reclaim the ownership and use of that resource."
    ],
    questions: [
      {
        q: "Why is the auctioning of attention an ethical, not merely practical, problem?",
        choices: ["Because attention fluctuates with the weather", "Because attention is a finite resource whose allocation equals choosing life priorities, yet surrendering it to automated mechanisms transfers responsibility to an anonymous apparatus", "Because notifications increase electricity use", "Because advertising has existed for centuries"],
        answerIndex: 1,
        explanation: "Paragraph one: attention's allocation is 選択 of what to prioritize in life, so surrendering it to automated mechanisms transfers 選択の責任 to an anonymous apparatus — an ethical issue."
      },
      {
        q: "Why does the author criticize technology that fragments attention to maximize dwell time?",
        choices: ["It makes devices overheat and batteries drain", "It encourages people to shop impulsively", "It steals away the very material of moral engagement, since love and respect presuppose a certain way of holding attention", "It lowers the quality of journalism online"],
        answerIndex: 2,
        explanation: "Paragraph two: such technology 道徳的関与の素材そのものを奪っている, because postures like love and respect presuppose a certain way of holding attention."
      },
      {
        q: "Why is the ethics of attention not an ethics of fasting?",
        choices: ["Attention is ecological — the product of environmental design and institutions — so structures supporting its allocation must be reformed, not just individual willpower", "Fasting is dangerous to physical health", "Digital devices are indispensable for work", "Rural residents lack alternatives to screens"],
        answerIndex: 0,
        explanation: "Paragraph three: reducing the issue to individual willpower misses that attention is 生態系的, a product of design and institutions; structural reform is the political task."
      },
      {
        q: "What does the author present as the ethics of attention?",
        choices: ["Deleting all social media accounts at once", "Banning advertising from public space entirely", "Measuring daily screen time with apps", "A habit of deliberation that constantly examines by whom, through what mechanisms, and for what purpose one's gaze is guided — participatory use that reclaims ownership of the resource"],
        answerIndex: 3,
        explanation: "The final paragraph defines it as 常時吟味する熟慮の習慣 over how one's gaze is guided — participatory use reclaiming the resource's ownership and use."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-100 — Walking as a way of thinking
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-100",
    title: "歩[ある]くことと考[かんが]えること",
    titleReading: "あるくこととかんがえること",
    level: "N1",
    summary: "An essay on walking as a mode of thought: rhythm and liberated consciousness, environmental input as mental grafting, the harm of efficiency-minded movement, and the city as public design for walking thought.",
    estMinutes: 8,
    tags: ["walking", "thinking", "urban design"],
    body: [
      "考[かんが]えるために歩[ある]く — この習慣[しゅうかん]を哲学者[てつがくしゃ]や詩人[しじん]たちが共有[きょうゆう]してきたのは、偶然[ぐうぜん]ではない。座位[ざい]の思考[しこう]が机[つくえ]の上[うえ]で完結[かんけつ]する体系[たいけい]を目指[めざ]すのに対[たい]し、歩行[ほこう]は身体[しんたい]を一定[いってい]の律動[りつどう]に置[お]きながら意識[いしき]を解放[かいほう]する。規則的[きそくてき]な足取[あしど]りが意識[いしき]の下部[かぶ]を占拠[せんきょ]するため、意識[いしき]は自[みずか]らの内言[ないげん]に手[て]を貸[か]す余裕[よゆう]を得[え]る。思考[しこう]が歩調[ほちょう]に乗[の]るというとき、それは単[たん]なる比喩[ひゆ]ではなく、運動[うんどう]と内省[ないせい]のあいだの実証的[じっしょうてき]な連関[れんかん]を指[さ]している。",
      "さらに、歩[ある]くことは環境[かんきょう]からの入力[にゅうりょく]を断[た]たない。閉[と]じた部屋[へや]の思考[しこう]と違[ちが]って、歩[ある]く思考[しこう]は風[かぜ]、匂[にお]い、通行人[つうこうにん]の断片[だんぺん]を絶[た]えず混入[こんにゅう]させる。この混入[こんにゅう]は集中[しゅうちゅう]の妨[さまた]げというより、発想[はっそう]の接[つ]ぎ木[き]である。行[ゆ]き詰[づ]まった課題[かだい]が、風景[ふうけい]の転換[てんかん]とともに組[く]み替[か]わるという経験[けいけん]は、多[おお]くの人[ひと]に共通[きょうつう]するだろう。問題[もんだい]は、それを抱[かか]えた頭[あたま]の内側[うちがわ]だけでなく、問題[もんだい]の置[お]かれた文脈[ぶんらく]ごと動[うご]かされるのである。",
      "近年[きんねん]は移動時間[いどうじかん]の「有効[ゆうこう]活用[かつよう]」が称賛[しょうさん]され、歩行[ほこう]すら情報[じょうほう]の摂取[せっしゅ]に従属[じゅうぞく]させられがちである。耳[みみ]に音声[おんせい]を流[なが]し、手[て]に画面[がめん]を握[にぎ]って歩[ある]く歩行者[ほこうしゃ]は、移動[いどう]しながら座[すわ]っているに等[ひと]しい。歩行[ほこう]の思考的[しこうてき]価値[かち]は、無目的性[むもくてきせい]と、目的地[もくてきち]以外[いがい]のものへの開[ひら]かれに宿[やど]るから、効率[こうりつ]の追求[ついきゅう]はその核心[かくしん]を削[けず]り取[と]る。歩[ある]くことを速[はや]くする技術[ぎじゅつ]は、歩[ある]くことを豊[ゆた]かにするとは限[かぎ]らないのである。",
      "もちろん、歩行[ほこう]は万能薬[ばんのうやく]ではない。疲労[ひろう]は判断[はんだん]を鈍[にぶ]らせ、歩[あゆ]みにくい街[まち]は思考[しこう]以前[いぜん]の苦痛[くつう]を課[か]す。歩行[ほこう]の思考[しこう]を支[ささ]えるのは、舗装[ほそう]と緑[みどり]、曲[ま]がり道[みち]と立[た]ち止[ど]まれる縁石[えんし]といった、都市[とし]の細部[さいぶ]の設計[せっけい]である。したがって、「歩[ある]いて考[かんが]えられる街[まち]」は個人[こじん]の心[こころ]がけの問題[もんだい]ではなく、公共[こうきょう]の設計[せっけい]の成果[せいか]として主張[しゅちょう]されるべきだ。思想[しそう]の揺[ゆ]り籠[かご]となる通[とお]りを守[まも]ることは、文化政策[ぶんかせいさく]なのである。"
    ],
    translation: [
      "To walk in order to think — that philosophers and poets have shared this habit is no accident. Whereas seated thinking aims at a system completed on the desk, walking liberates consciousness while placing the body in a fixed rhythm. Because the regular tread occupies the lower strata of consciousness, consciousness gains the margin to lend a hand to its own inner speech. When one says thought rides on one's pace, that is not a mere metaphor; it points to an empirical link between movement and introspection.",
      "Moreover, walking does not shut off input from the environment. Unlike thinking in a closed room, walking thought admits, without pause, the wind, smells, and fragments of passersby. This admixture is less an obstacle to concentration than a grafting of ideas. The experience of a stalled problem being recombined together with the change of scenery is common to many. The problem is moved not only inside the head that holds it but together with the context in which it is placed.",
      "In recent years the 'effective use' of transit time is praised, and even walking tends to be subordinated to the intake of information. The pedestrian who streams speech into the ears and grips a screen while walking is, while moving, equivalent to sitting. Since the thinking value of walking resides in purposelessness and openness to what lies outside the destination, the pursuit of efficiency planes away its core. Technology that makes walking faster does not necessarily make it richer.",
      "Of course, walking is not a panacea. Fatigue dulls judgment, and a hard-to-walk city imposes pain prior to thought. What supports walking thought is the design of urban details: paving and greenery, bent lanes, curbs where one may pause. Therefore 'a city where one can walk and think' should be argued for as the achievement of public design, not as a matter of private resolution. To guard the streets that are the cradle of thought is cultural policy."
    ],
    questions: [
      {
        q: "What does the author mean by saying thought 'rides on one's pace'?",
        choices: ["Fast walkers always make better decisions", "Walking should be timed with a metronome", "It is a poetic image with no factual basis", "Not a metaphor but an empirical link between the body's fixed rhythm, which frees consciousness for inner speech, and introspection"],
        answerIndex: 3,
        explanation: "Paragraph one: 思考が歩調に乗る is 単なる比喩ではなく実証的な連関 — an empirical link between the body's rhythm occupying consciousness's lower strata and freed inner speech."
      },
      {
        q: "How does the author characterize the admixture of environmental input while walking?",
        choices: ["As an obstacle that must be minimized for deep work", "As less a hindrance to concentration than a grafting of ideas — a stalled problem may be recombined together with the change of scenery and context", "As evidence that outdoor thought is always superior", "As a danger to pedestrians in traffic"],
        answerIndex: 1,
        explanation: "Paragraph two calls the admixture 集中の妨げというより発想の接ぎ木, and says the problem moves 文脈ごと with the change of scenery."
      },
      {
        q: "What is wrong with pursuing efficiency in walking, according to the passage?",
        choices: ["It increases the number of pedestrian accidents", "It makes cities too crowded", "It planes away purposelessness and openness to what lies outside the destination, which are the core of walking's thinking value; faster walking is not necessarily richer walking", "It eliminates opportunities for exercise"],
        answerIndex: 2,
        explanation: "Paragraph three: walking's thinking value resides in 無目的性と目的地以外のものへの開かれ, so the pursuit of efficiency 削り取る its core; faster is not richer."
      },
      {
        q: "What status does the author claim for 'a city where one can walk and think'?",
        choices: ["A matter of private resolution and personal discipline", "A luxury only wealthy districts can afford", "An achievement of public design — paving, greenery, bent lanes, pauseable curbs — and thus cultural policy", "An obsolete ideal in the age of remote work"],
        answerIndex: 0,
        explanation: "The final paragraph asserts it is 公共の設計の成果として主張されるべき, not a matter of individual 心がけ, and that guarding such streets is 文化政策."
      }
    ]
  }
];
