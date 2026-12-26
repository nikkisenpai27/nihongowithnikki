import type { ReadingPassage } from "@/lib/types";

// N1 reading passages set I (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN1I: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n1-81 — Handwriting and identity
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-81",
    title: "「字[じ]は人[ひと]なり」の規範[きはん] ― 筆跡[ひっせき]と自己[じこ]の証明[しょうめい]",
    titleReading: "じはひとなりのきはんひっせきとじこのしょうめい",
    level: "N1",
    summary: "An essay on the saying 'the hand mirrors the person': why science cannot confirm graphology, how the signature still embodies responsibility, and why scarcity deepens rather than dilutes handwriting's meaning.",
    estMinutes: 7,
    tags: ["culture", "identity"],
    body: [
      "「字[じ]は人[ひと]なり」という古[ふる]い言葉[ことば]は、筆跡[ひっせき]が人格[じんかく]を映[うつ]す鏡[かがみ]であるという素朴[そぼく]な信頼[しんらい]を表[あらわ]している。書[か]かれた文字[もじ]には書[か]き手[て]の個性[こせい]が自然[しぜん]に滲[にじ]み出[だ]る、という考[かんが]え方[かた]である。もっとも、筆跡[ひっせき]と性格[せいかく]の因果[いんが]関係[かんけい]を科学的[かがくてき]に裏付[うらづ]ける試[こころ]みは、これまでのところ決定的[けっていてき]な根拠[こんきょ]を示[しめ]せていない。筆跡[ひっせき]鑑定[かんてい]が有効[ゆうこう]なのは、あくまで「この文字[もじ]は同一[どういつ]人物[じんぶつ]によって書[か]かれたものか」という同一性[どういつせい]の確認[かくにん]であって、その人物[じんぶつ]の内面[ないめん]を深[ふか]く読[よ]み取[と]る手段[しゅだん]ではない。だが、科学[かがく]がためらうからといって、筆跡[ひっせき]に込[こ]められた文化的[ぶんかてき]な意味[いみ]が消[き]えるわけではない。むしろ、署名[しょめい]や書道[しょどう]という形[かたち]で、筆跡[ひっせき]は人格[じんかく]の証明[しょうめい]として社会[しゃかい]の中[なか]に生[い]き続[つづ]けている。",
      "署名[しょめい]の文化[ぶんか]を考[かんが]えると、この構造[こうぞう]ははっきりする。契約[けいやく]文書[ぶんしょ]の末尾[まつび]に自分[じぶん]の名[な]を手[て]で書[か]くことは、法的[ほうてき]には本人[ほんにん]確認[かくにん]の要件[ようけん]の一[ひと]つに過[す]ぎないかもしれない。しかし、そこには「この行為[こうい]は私[わたし]の意志[いし]によるものである」という責任[せきにん]の引[ひ]き受[う]けが刻[きざ]まれている。印刷[いんさつ]された名前[なまえ]では代[か]えられないのは、意図的[いとてき]に相手[あいて]に向[む]かって書[か]かれるという点[てん]である。電子[でんし]署名[しょめい]が普及[ふきゅう]した今日[こんにち]でも、重要[じゅうよう]な場面[ばめん]では自筆[じひつ]の署名[しょめい]が求[もと]められることがある。それは合理[ごうり]主義[しゅぎ]から見[み]れば非効率[ひこうりつ]なこだわりに違[ちが]いないが、人間[にんげん]は自分[じぶん]の名[な]が機械的[きかいてき]な印[しるし]ではなく、身体[しんたい]の動[うご]きを伴[ともな]った軌跡[きせき]として残[のこ]ることに、便宜[べんぎ]以上[いじょう]の意味[いみ]を見[み]いだしてきたのである。",
      "一方[いっぽう]、手[て]で書[か]く機会[きかい]そのものが減[へ]った現実[げんじつ]は否定[ひてい]できない。日常[にちじょう]の記録[きろく]はキーボードや音声[おんせい]入力[にゅうりょく]に移[うつ]り、長[なが]い文章[ぶんしょう]を連続[れんぞく]して書[か]く経験[けいけん]は学校[がっこう]教育[きょういく]でも薄[う]れつつある。すると、筆跡[ひっせき]はいっそう「特別[とくべつ]な時[とき]にだけ現[あらわ]れるもの」になる。手紙[てがみ]、賞状[しょうじょう]、差[さ]し入[い]れに添[そ]える短[みじか]いメモ——限[かぎ]られた場面[ばめん]に現[あらわ]れる手[て]書[が]きの文字[もじ]は、だからこそ書[か]き手[て]の存在[そんざい]を鮮[あざ]やかに印象[いんしょう]づける。使[つか]い慣[な]れぬ筆致[ひっち]の不器用[ぶきよう]さが、むしろ誠実[せいじつ]さの証拠[しょうこ]として受[う]け取[と]られる皮肉[ひにく]もある。書[か]くことの希少化[きしょうか]は、筆跡[ひっせき]の持[も]つ意味[いみ]を薄[うす]めるどころか、濃[こ]くする方向[ほうこう]に働[はたら]いているようだ。",
      "そうすると、「字[じ]は人[ひと]なり」という言葉[ことば]は、科学[かがく]の検証[けんしょう]を待[ま]つ仮説[かせつ]ではなく、一[ひと]つの規範[きはん]として読[よ]むべきものかもしれない。筆跡[ひっせき]が人格[じんかく]を映[うつ]すかどうかはともかく、筆跡[ひっせき]を人格[じんかく]の表現[ひょうげん]として扱[あつか]う社会[しゃかい]は、書[か]き手[て]に対[たい]して「自分[じぶん]の名[な]と行為[こうい]に責任[せきにん]を持[も]て」という要求[ようきゅう]を暗黙[あんもく]のうちに課[か]している。署名[しょめい]の重[おも]みを感[かん]じ取[と]れる人間[にんげん]を育[そだ]てるには、自分[じぶん]の字[じ]と向[む]き合[あ]う経験[けいけん]が前提[ぜんてい]になる。手[て]書[が]き文化[ぶんか]が縮小[しゅくしょう]しても、この規範[きはん]ごと消[き]えるとは考[かんが]えにくい。むしろ効率[こうりつ]と正確[せいかく]さが支配[しはい]する時代[じだい]だからこそ、手[て]で書[か]かれた名前[なまえ]が担[にな]う「私[わたし]である」という宣言[せんげん]の価値[かち]は、いや増[ま]していくのではないだろうか。"
    ],
    translation: [
      "'The hand mirrors the person' — an old saying — expresses the simple trust that handwriting reflects character. Written characters, it holds, naturally seep with the writer's individuality. However, attempts to confirm scientifically a causal link between handwriting and personality have so far failed to produce decisive evidence. What handwriting analysis can validly do is merely confirm identity — whether this text was written by the same person — not read deeply into that person's inner life. Yet just because science hesitates does not mean the cultural meaning invested in handwriting disappears. Rather, in the forms of signatures and calligraphy, handwriting continues to live within society as proof of personhood.",
      "The culture of the signature makes this structure clear. Writing one's name by hand at the end of a contract may be, legally, only one requirement of identity verification. But engraved there is the acceptance of responsibility: 'this act proceeds from my will.' What a printed name cannot replace is the point that the characters are deliberately written toward another party. Even today, when electronic signatures have spread, important occasions sometimes still demand a signature in one's own hand. From a rationalist standpoint this is surely an inefficient attachment, yet human beings have long found, in the way their names remain as traces accompanied by bodily movement, a meaning beyond mere convenience.",
      "Meanwhile, it cannot be denied that the opportunities to write by hand have themselves dwindled. Everyday records have moved to keyboards and voice input, and even school education is losing the experience of writing long passages continuously. Handwriting thus becomes all the more 'something that appears only on special occasions.' Because of that very scarcity, the handwritten characters appearing in limited settings — letters, certificates, a short note accompanying a small gift — impress the writer's presence vividly. There is even an irony in which the clumsiness of an unaccustomed hand is received as evidence of sincerity. The growing rarity of writing, far from diluting the meaning of handwriting, seems to be working to deepen it.",
      "Viewed this way, the saying 'the hand mirrors the person' should perhaps be read not as a hypothesis awaiting scientific verification but as a norm. Whether handwriting mirrors personality or not is beside the point: a society that treats handwriting as an expression of the person implicitly demands of the writer that they take responsibility for their own name and acts. Cultivating people who can feel the weight of a signature presupposes the experience of confronting one's own characters. Even if handwriting culture shrinks, it is hard to imagine this norm perishing with it. Rather, precisely because efficiency and accuracy govern the age, the value of the declaration 'this is I' that a hand-written name bears may well keep increasing."
    ],
    questions: [
      {
        q: "What does the passage say about the scientific study of handwriting and personality?",
        choices: ["It has proven that handwriting reveals character", "It has found a clear causal link in children", "It has yet to offer decisive evidence, and analysis is valid mainly for confirming identity", "It has shown handwriting analysis to be fraudulent"],
        answerIndex: 2,
        explanation: "The passage states that attempts to confirm the link scientifically 「決定的な根拠を示せていない」 and that 鑑定が有効なのは同一性の確認であって、内面を読み取る手段ではない."
      },
      {
        q: "According to paragraph two, what can a printed name not replace?",
        choices: ["The deliberate act of writing toward the other party, carrying acceptance of responsibility", "The legal validity of the document", "The speed of completing a contract", "The durability of the paper record"],
        answerIndex: 0,
        explanation: "Paragraph two says what printed names cannot replace is that the characters are 意図的に相手に向かって書かれ、責任の引き受けが刻まれている."
      },
      {
        q: "What effect has the growing rarity of handwriting had, according to the author?",
        choices: ["It has emptied handwriting of meaning", "It has made handwriting cheaper", "It has eliminated handwriting from education", "It has deepened the impression handwritten characters make, with clumsiness read as sincerity"],
        answerIndex: 3,
        explanation: "Paragraph three: 希少化は筆跡の意味を薄めるどころか濃くする方向に働いており、不器用さが誠実さの証拠として受け取られる."
      },
      {
        q: "How does the author propose to understand the saying 「字は人なり」?",
        choices: ["As a scientific hypothesis to be tested", "As a norm demanding responsibility for one's name and acts, whose value grows in an efficiency-governed age", "As a warning against forged documents", "As a marketing slogan for calligraphy classes"],
        answerIndex: 1,
        explanation: "The last paragraph proposes reading the saying as 規範 — an implicit demand that the writer take responsibility — and says its value may いや増していく precisely because efficiency governs the age."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-82 — Automation and the meaning of work
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-82",
    title: "自動化[じどうか]が残[のこ]す問[と]い ― 技[わざ]は誰[だれ]のものか",
    titleReading: "じどうかがのこすといわざはだれのものか",
    level: "N1",
    summary: "A critical essay arguing that automation is a transfer of capacity rather than exemption, that skill migrates from operation to judgment, and that distributing the power to give machines meaning is the coming century's core labor question.",
    estMinutes: 8,
    tags: ["technology", "labor"],
    body: [
      "機械[きかい]が人間[にんげん]の労働[ろうどう]を引[ひ]き受[う]けること自体[じたい]は、産業[さんぎょう]史[し]の常道[じょうどう]である。蒸気[じょうき]機関[きかん]からロボットまで、省力化[しょうりょくか]はつねに祝福[しゅくふく]の言葉[ことば]とともに語[かた]られてきた。だが、自動化[じどうか]を単[たん]なる「楽[らく]」の取得[しゅとく]と見[み]なす見方[みかた]は、実[じつ]は狭[せま]い。道具[どうぐ]を使[つか]いこなす技能[ぎのう]は、使[つか]い手[て]の側[がわ]に深[ふか]い知識[ちしき]と判断[はんだん]を育[そだ]ててきたのであり、それを機械[きかい]に渡[わた]すことは、能力[のうりょく]の移動[いどう]であって、単純[たんじゅん]な免除[めんじょ]ではない。釘[くぎ]を真[ま]っ直[す]ぐに打[う]つ、生地[きじ]の状態[じょうたい]を見[み]極[きわ]める、といった一見[いっけん]つまらない熟練[じゅくれん]の中[なか]には、対象[たいしょう]への細[こま]やかな注意[ちゅうい]が張[は]り巡[めぐ]らされており、それが失[うしな]われるとき、人[ひと]は物[もの]に対[たい]する感覚[かんかく]そのものを鈍[にぶ]らせるかもしれない。",
      "もちろん、危険[きけん]な作業[さぎょう]や単調[たんちょう]な繰[く]り返[かえ]しを機械[きかい]に任[ま]せられることの恩恵[おんけい]は計[はか]り知[し]れない。過酷[かこく]な環境[かんきょう]から人間[にんげん]が退[しりぞ]くことは、それ自体[じたい]が正[ただ]しい進歩[しんぽ]である。問題[もんだい]は、退[しりぞ]いた後[あと]に何[なに]が残[のこ]るかである。監視[かんし]と指示[しじ]だけを自分[じぶん]の役割[やくわり]とする労働者[ろうどうしゃ]は、成果[せいか]がうまく出[で]ても、その作[つく]り方[かた]の理解[りかい]を持[も]たない。できることと、なぜそうなるのかを語[かた]れることとの間[あいだ]には、深[ふか]い溝[みぞ]がある。自動化[じどうか]が進[すす]んだ職場[しょくば]ほど、技能[ぎのう]の伝承[でんしょう]が途切[とぎ]れやすいという指摘[してき]は、この溝[みぞ]の存在[そんざい]を裏付[うらづ]けている。技術[ぎじゅつ]は蓄[たくわ]えられるが、技[わざ]は人[ひと]を通[とお]してしか受[う]け渡[わた]されないのである。",
      "では、自動化[じどうか]時代[じだい]の「腕[うで]」とは何[なに]か。第一[だいいち]には、機械[きかい]の外側[そとがわ]で問[と]いを立[た]てる能力[のうりょく]である。何[なに]を作[つく]るべきか、どこまで任[ま]せてよいか、失敗[しっぱい]したとき何[なに]が狂[くる]ったのか——これらは機械[きかい]の学習[がくしゅう]の外[そと]に置[お]かれたままになりやすい。第二[だいに]には、機械[きかい]の出力[しゅつりょく]を吟味[ぎんみ]する目[め]である。均一[きんいつ]な正答[せいとう]が流[なが]れてくる帯[おび]から、わずかな異常[いじょう]を見[み]つける注意力[ちゅういりょく]は、かえって高度[こうど]な訓練[くんれん]を要[よう]する。優[すぐ]れた監督者[かんとくしゃ]は、自[みずか]らがその仕事[しごと]を手[て]で経験[けいけん]したからこそ、異変[いへん]を察知[さっち]できる。つまり、技[わざ]の役割[やくわり]は消[き]えるのではなく、操作[そうさ]の現場[げんば]から判断[はんだん]の位置[いち]へと移動[いどう]するのである。",
      "労働[ろうどう]の意味[いみ]を考[かんが]えるとき、この移動[いどう]は楽観[らっかん]できる面[めん]と憂慮[ゆうりょ]すべき面[めん]の両方[りょうほう]を持[も]つ。意味[いみ]の中心[ちゅうしん]が「なすこと」から「定[さだ]めること」へ移[うつ]れば、より多[おお]くの人[ひと]が設計[せっけい]と評価[ひょうか]に関[かか]われるようになる。その一方[いっぽう]、能力[のうりょく]の格差[かくさ]は広[ひろ]がりやすい。判断[はんだん]を担[にな]うには、かつて手[て]が教[おし]えてくれた知識[ちしき]を、別[べつ]の経路[けいろ]で獲得[かくとく]しなければならないからである。教育[きょういく]がその代替[だいたい]を果[は]たせるかどうかは未知数[みちすう]である。技[わざ]は誰[だれ]のものかという問[と]いには、こう答[こた]えてよいだろう——技[わざ]は機械[きかい]に移[うつ]っても、その意味[いみ]を与[あた]える力[ちから]は、常[つね]に人間[にんげん]の側[がわ]に置[お]かれ続[つづ]ける、と。そしてその力[ちから]をどう分配[ぶんぱい]するかが、次[つぎ]の世紀[せいき]の労働問題[ろうどうもんだい]の核心[かくしん]になるはずである。"
    ],
    translation: [
      "That machines take over human labor is itself the well-worn path of industrial history. From the steam engine to robots, the saving of labor has always been spoken of in words of blessing. Yet to regard automation as the mere acquisition of 'ease' is, in truth, a narrow view. The skill of handling tools has cultivated deep knowledge and judgment on the user's side, and handing it over to machines is a transfer of capacity, not a simple exemption. Within seemingly trivial expertises — driving a nail straight, judging the condition of a fabric — lies a fine-grained attentiveness to the object, and when that is lost, the human sense for things themselves may well grow dull.",
      "Of course, the benefit of entrusting dangerous work and monotonous repetition to machines is immeasurable. For human beings to withdraw from harsh environments is itself correct progress. The question is what remains after the withdrawal. A worker whose role is confined to watching and instructing lacks, even when results come out well, an understanding of how they were made. Between being able to do something and being able to explain why it turns out so lies a deep trench. The observation that the more automation advances, the more easily the transmission of skill is severed, confirms the existence of this trench. Technology can be stored, but skill passes only through human beings.",
      "What, then, is the 'arm' of the automated age? First, the capacity to raise questions outside the machine: what should be made, how far may it be entrusted, what went wrong when failure occurred — these tend to remain outside the machine's learning. Second, the eye that examines the machine's output. The attentiveness that detects a slight anomaly on a belt flowing with uniform correct answers demands, if anything, advanced training. A superb supervisor can sense an abnormality precisely because they once experienced that work by hand. The role of skill, in other words, does not vanish; it migrates from the site of operation to the position of judgment.",
      "When the meaning of labor is considered, this migration holds both an optimistic and a worrying face. If the center of meaning shifts from 'doing' to 'determining,' more people can take part in design and evaluation. On the other hand, disparity of capability tends to widen, since to carry judgment one must acquire, by another route, the knowledge that once the hands used to teach. Whether education can perform that substitution remains unknown. To the question 'whose is the skill?' we may answer thus: even when skill migrates to machines, the power to give it meaning remains permanently on the human side. And how that power is distributed will form the core of labor's problems in the coming century."
    ],
    questions: [
      {
        q: "Why does the author call the view of automation as the mere acquisition of 'ease' narrow?",
        choices: ["Because machines are still unreliable", "Because skill cultivated judgment and knowledge in its user, so handing it over is a transfer of capacity, not a simple exemption", "Because automation costs more than human labor", "Because labor-saving has always failed historically"],
        answerIndex: 1,
        explanation: "Paragraph one: 技能は使い手の側に知識と判断を育ててきたのであり、機械に渡すことは能力の移動であって単純な免除ではない."
      },
      {
        q: "What 'deep trench' exists in highly automated workplaces?",
        choices: ["Between managers and shareholders", "Between urban and rural factories", "Between rich and poor employees", "Between being able to do the work and being able to explain why it turns out so"],
        answerIndex: 3,
        explanation: "Paragraph two: できることと、なぜそうなるのかを語れることとの間には深い溝がある."
      },
      {
        q: "According to paragraph three, what happens to the role of skill under automation?",
        choices: ["It disappears completely", "It becomes illegal", "It moves from the site of operation to the position of judgment — inspecting output and detecting anomalies", "It shifts to customers"],
        answerIndex: 2,
        explanation: "Paragraph three concludes 技の役割は消えるのではなく、操作の現場から判断の位置へと移動する."
      },
      {
        q: "What does the author identify as the core labor problem of the coming century?",
        choices: ["How to distribute the human power to give meaning to what machines do", "How to make machines cheaper", "How to ban automation entirely", "How to raise wages for manual workers"],
        answerIndex: 0,
        explanation: "The final sentence: 技は機械に移っても、その意味を与える力は人間の側に置かれ続け、その力をどう分配するかが次の世紀の労働問題の核心になる."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-83 — Commuting culture
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-83",
    title: "通勤[つうきん]という儀式[ぎしき] ― 移動[いどう]時間[じかん]の再評価[さいひょうか]",
    titleReading: "つうきんというぎしきいどうじかんのさいひょうか",
    level: "N1",
    summary: "An essay re-evaluating commuting as a buffer ritual and boundary line whose loss invades private life, tracing its ties to urban structure, and asking how society should support chosen movement.",
    estMinutes: 7,
    tags: ["society", "culture"],
    body: [
      "満員[まんいん]電車[でんしゃ]への不満[ふまん]は、都市[とし]生活[せいかつ]の定番[ていばん]の話題[わだい]である。押[お]し合[あ]う車内[しゃない]での疲労[ひろう]は健康[けんこう]を害[がい]し、往復[おうふく]に二[に]時間[じかん]を奪[うば]われる労働者[ろうどうしゃ]は少[すく]なくない。この文句[もんく]には正当[せいとう]な根拠[こんきょ]がある。しかし、通勤[つうきん]を純粋[じゅんすい]に損失[そんしつ]としてのみ捉[とら]える見方[みかた]は、いくらか修正[しゅうせい]を要[よう]する。移動[いどう]時間[じかん]は、仕事[しごと]と家庭[かてい]の間[あいだ]に横[よこ]たわる緩衝[かんしょう]地帯[ちたい]でもあったのであり、その心理的[しんりてき]な機能[きのう]は、在宅[ざいたく]勤務[きんむ]が普及[ふきゅう]して初[はじ]めて認識[にんしき]されることになったのである。",
      "職場[しょくば]の扉[とびら]をくぐるまでの時間[じかん]は、役割[やくわり]の切[き]り替[か]えのための予行演習[よこうえんしゅう]として働[はたら]いてきた。電車[でんしゃ]の中[なか]で今日[きょう]の予定[よてい]を組[く]み直[なお]し、着[つ]いたらすぐに戦力[せんりょく]となる——この準備[じゅんび]期間[きかん]が消[き]えれば、仕事[しごと]は寝室[しんしつ]にまで侵入[しんにゅう]する。実際[じっさい]、在宅[ざいたく]勤務[きんむ]の拡大[かくだい]とともに、労働時間[ろうどうじかん]の増加[ぞうか]や休[やす]む場所[ばしょ]の喪失[そうしつ]を訴[うった]える声[こえ]が各国[かっこく]から報告[ほうこく]されてきた。通勤[つうきん]は、いわば境界線[きょうかいせん]を引[ひ]く儀式[ぎしき]であり、その儀式[ぎしき]なくしては、働[はたら]くことと生[い]きることが容易[ようい]に混[ま]ざり合[あ]ってしまうのである。",
      "さらに、通勤[つうきん]は都市[とし]の構造[こうぞう]と深[ふか]く結[むす]びついている。郊外[こうがい]の住宅[じゅうたく]地[ち]と都心[としん]の職場[しょくば]という配置[はいち]は、毎日[まいにち]の大移動[だいいどう]を前提[ぜんてい]に成[なり]立[た]ってきたのであり、通勤者[つうきんしゃ]の減少[げんしょう]は沿線[えんせん]の商店[しょうてん]や不動産[ふどうさん]の価格[かかく]を直撃[ちょくげき]する。朝[あさ]の街[まち]が活気[かっき]を取[と]り戻[もど]すかどうかは、オフィスに出勤[しゅっきん]する人[ひと]の数[かず]に懸[か]かっていると言[い]っても過言[かごん]ではない。他方[たほう]で、毎日[まいにち]の移動[いどう]が不要[ふよう]になれば、住[す]む場所[ばしょ]の選択肢[せんたくし]は広[ひろ]がる。都会[とかい]に出[で]ずとも良[よ]い仕事[しごと]に就[つ]ける可能性[かのうせい]は、地方[ちほう]にとって実[じつ]に大[おお]きな魅力[みりょく]である。",
      "通勤[つうきん]の未来[みらい]は、緩和[かんわ]と淘汰[とうた]の間[あいだ]で揺[ゆ]れ動[うご]くだろう。無駄[むだ]な移動[いどう]を削[けず]ることには賛成[さんせい]できても、移動[いどう]という経験[けいけん]そのものを否定[ひてい]するのは早計[そうけい]である。問題[もんだい]は移動[いどう]の有無[うむ]ではなく、その質[しつ]と量[りょう]を本人[ほんにん]が選[えら]べるかどうかに移[うつ]っている。会社[かいしゃ]が出退勤[しゅったいきん]の形態[けいたい]を固定[こてい]するのか、個人[こじん]が目的[もくてき]に応[おう]じて移動[いどう]を設計[せっけい]するのか——この選択[せんたく]を社会[しゃかい]がどう支[ささ]えるかが、通勤[つうきん]文化[ぶんか]の次[つぎ]の形[かたち]を決[き]める。満員[まんいん]電車[でんしゃ]が完全[かんぜん]に消[き]える日[ひ]は遠[とお]いかもしれない。だが、それが唯一[ゆいいつ]の通勤[つうきん]の形[かたち]ではなくなったこと自体[じたい]、巨大[きょだい]な変化[へんか]である。我々[われわれ]はようやく、通[かよ]うことの意味[いみ]を問[と]い直[なお]す立場[たちば]に立[た]ったのである。"
    ],
    translation: [
      "Complaints about packed trains are a staple topic of urban life. The fatigue of jostling inside the carriage harms health, and many workers lose two hours a day to the round trip. These grievances have ample grounds. Yet the view that treats commuting purely as loss needs some correction. Commuting time was also the buffer zone lying between work and home, and its psychological function came to be recognized only after telework became widespread.",
      "The time before passing through the office door has worked as a rehearsal for switching roles. One reshuffles the day's schedule on the train and becomes combat-ready upon arrival — remove this preparatory period, and work invades even the bedroom. In fact, as telework has expanded, reports have come from many countries of longer working hours and the loss of any place to rest. Commuting is, so to speak, the ritual that draws a boundary line; without it, working and living blend together all too easily.",
      "Moreover, commuting is deeply bound up with the structure of cities. The layout of suburban residential districts and central workplaces has been built on the premise of a great daily migration, so the decline of commuters strikes directly at shops along the rail lines and real-estate prices. It is no exaggeration to say that whether the morning city regains its liveliness hangs on how many people go to the office. On the other hand, if daily movement becomes unnecessary, the options for where to live widen. The possibility of good work without moving to the metropolis is an immense attraction for provincial regions.",
      "The future of commuting will sway between relaxation and weeding-out. Even if one endorses trimming wasteful movement, it would be hasty to deny the experience of movement itself. The question has shifted from whether one commutes to whether the individual can choose its quality and quantity. Whether companies fix the form of coming and going to the office, or individuals design their movement according to purpose — how society supports that choice will decide the next shape of commuting culture. The day packed trains vanish entirely may be distant. But the very fact that they are no longer the only form of commuting is already an enormous change. We have at last come to stand at a position from which the meaning of commuting can be questioned anew."
    ],
    questions: [
      {
        q: "What psychological function of commuting did the spread of telework bring to light?",
        choices: ["It increased commuting speed", "It served as a buffer zone and role-switching ritual between work and home", "It reduced living costs", "It eliminated the need for schedules"],
        answerIndex: 1,
        explanation: "Paragraph one: 移動時間は仕事と家庭の間に横たわる緩衝地帯であり、その心理的機能は在宅勤務の普及で初めて認識された."
      },
      {
        q: "What does the author warn happens once the preparatory ritual of the commute disappears?",
        choices: ["Wages fall", "Trains become emptier", "Work invades private life — longer hours and no place to rest", "Productivity collapses in offices"],
        answerIndex: 2,
        explanation: "Paragraph two: この準備期間が消えれば仕事は寝室にまで侵入し、労働時間の増加や休む場所の喪失が報告されている."
      },
      {
        q: "How are cities affected by the decline of commuters, according to paragraph three?",
        choices: ["Shops along rail lines and real-estate prices are hit directly, and the morning city's liveliness depends on office attendance", "Only tourism suffers", "Suburbs gain nothing", "Provincial regions lose population"],
        answerIndex: 0,
        explanation: "Paragraph three: 通勤者の減少は沿線の商店や不動産価格を直撃し、朝の街の活気は出勤者数に懸かっている."
      },
      {
        q: "What, in the final paragraph, will decide the next shape of commuting culture?",
        choices: ["The speed of new trains", "Whether society supports individuals choosing the quality and quantity of their movement", "The price of gasoline", "Government bans on telework"],
        answerIndex: 3,
        explanation: "The last paragraph: 問題は移動の有無ではなく質と量を本人が選べるかどうかに移っており、社会がどう支えるかが通勤文化の次の形を決める."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-84 — Deep reading vs skimming
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-84",
    title: "流[なが]し読[よ]みの時代[じだい] ― 精読[せいどく]の意味[いみ]",
    titleReading: "ながしよみのじだいせいどくのいみ",
    level: "N1",
    summary: "An essay contrasting skimming as transport of information with close reading as reconstruction of thought, warning of atrophy, and urging a culture that values the struggle of deep reading.",
    estMinutes: 7,
    tags: ["media", "education"],
    body: [
      "画面[がめん]の上[うえ]で文章[ぶんしょう]を素早[すばや]く流[なが]し読[よ]みする技能[ぎのう]は、情報[じょうほう]過多[かた]の時代[じだい]に不可欠[ふかけつ]である。重要[じゅうよう]な箇所[かしょ]だけを掬[すく]い取[と]り、残[のこ]りを捨[す]てる——この能力[のうりょく]なしには、毎日[まいにち]洪水[こうずい]のように押[お]し寄[よ]せる情報[じょうほう]に対処[たいしょ]できない。だからこそ、速読[そくどく]を鍛[きた]えるための手引[てび]きが需要[じゅよう]を保[たも]っているのは当然[とうぜん]とも言[い]える。だが、読[よ]むことの価値[かち]が流[なが]し読[よ]みだけで測定[そくてい]されているとすれば、そこには重大[じゅうだい]な取[と]り違[ちが]えがある。情報[じょうほう]の運搬[うんぱん]と意味[いみ]の構築[こうちく]は、別種[べっしゅ]の営[いとな]みだからである。",
      "精読[せいどく]が育[そだ]てるのは、まず作者[さくしゃ]の論理[ろんり]の骨[ほね]組[ぐ]みを頭[あたま]の中[なか]で組[く]み立[た]て直[なお]す力[ちから]である。接続詞[せつぞくし]の一[ひと]つ一[ひと]つが問[と]いかける——本当[ほんとう]にこの「しかし」は前[まえ]の主張[しゅちょう]と矛盾[むじゅん]しているのか。この種[しゅ]の検討[けんとう]を経[へ]た読者[どくしゃ]は、文[ぶん]の表面[ひょうめん]を滑[すべ]るだけでは気[き]づかない破綻[はたん]や飛躍[ひやく]を見抜[みぬ]くようになる。読[よ]み手[て]は受[う]け手[て]であると同時[どうじ]に、再構成者[さいこうせいしゃ]でもある。文章[ぶんしょう]の深[ふか]い理解[りかい]が、単[たん]に語彙[ごい]を増[ふ]やすことではなく、自分[じぶん]の思考[しこう]の枠[わく]組[ぐ]みそのものを作[つく]り変[か]えることであるとすれば、熟読[じゅくどく]は思考[しこう]の訓練[くんれん]の別名[べつめい]と言[い]ってよい。",
      "これに対[たい]して流[なが]し読[よ]みは、確認[かくにん]の技術[ぎじゅつ]である。既知[きち]の型[かた]に当[あ]てはめて、新[あたら]しい情報[じょうほう]だけを拾[ひろ]う。この二[ふた]つの読[よ]み方[かた]は、本来[ほんらい]は役割[やくわり]を分[わ]け合[あ]うべきものであり、優劣[ゆうれつ]の問題[もんだい]ではない。危[あぶ]ないのは、後者[こうしゃ]だけが鍛[きた]えられ、前者[ぜんしゃ]が萎縮[いしゅく]することである。画面[がめん]での読書[どくしょ]は、隅[すみ]から隅[すみ]まで読[よ]む習慣[しゅうかん]を弱[よわ]めやすいという調査[ちょうさ]結果[けっか]もあり、若[わか]い世代[せだい]ほど精読[せいどく]の経験[けいけん]が乏[とぼ]しいと報[ほう]じられる。読[よ]むことの二層[にそう]構造[こうぞう]の一方[いっぽう]を失[うしな]った社会[しゃかい]は、検索[けんさく]はできても検討[けんとう]のできない人間[にんげん]を量産[りょうさん]するかもしれない。",
      "では、精読[せいどく]を取[と]り戻[もど]すには何[なに]が必要[ひつよう]か。技術[ぎじゅつ]的[てき]な解決策[かいけつさく]には限界[げんかい]がある。通知[つうち]を切[き]っても、注意[ちゅうい]は訓練[くんれん]されなければ戻[もど]らない。結局[けっきょく]のところ、時間[じかん]をかけて苦[くる]しむことに価値[かち]を見[み]出[だ]す文化[ぶんか]を、家庭[かてい]と学校[がっこう]が意識的[いしきてき]に渡[わた]していくしかない。長[なが]い小説[しょうせつ]を読[よ]み終[お]える達成感[たっせいかん]、議論[ぎろん]の筋道[すじみち]を追[お]い切[き]った疲労感[ひろうかん]——これらは安楽[あんらく]な読書[どくしょ]からは得[え]られない報酬[ほうしゅう]である。深[ふか]く読[よ]める人[ひと]は、深[ふか]く考[かんが]える人[ひと]を生[う]む。情報[じょうほう]の海[うみ]に浮[う]かぶだけの時代[じだい]にこそ、沈[しず]むことの練習[れんしゅう]を惜[お]しんではならないのである。"
    ],
    translation: [
      "The skill of skimming text quickly across a screen is indispensable in an age of information overload. Scooping up only the important passages and discarding the rest — without this ability one cannot cope with the information that floods in every day. Hence it is only natural that guides for training fast reading keep finding buyers. But if the value of reading is measured solely by skimming, a serious mix-up has occurred: transporting information and constructing meaning are different kinds of activity.",
      "What close reading cultivates is, first, the power to rebuild the skeleton of the author's logic inside one's head. Each connective poses a question — does this 'however' really contradict the preceding claim? A reader who has gone through this kind of examination comes to spot the breaks and leaps invisible to one who merely glides over the surface. The reader is a receiver and, at the same time, a reconstructor. If deep understanding of a text is not simply an increase of vocabulary but the remodeling of one's own framework of thought, then close reading may be called another name for the training of thought.",
      "Skimming, by contrast, is a technique of confirmation: fitting text into known patterns and picking up only what is new. These two ways of reading should, by rights, divide the labor between them; it is not a matter of superiority. The danger is that only the latter gets trained while the former withers. Survey results suggest that reading on screens tends to weaken the habit of reading from cover to cover, and the younger the generation, the poorer the experience of close reading, it is reported. A society that has lost one layer of the two-layer structure of reading may mass-produce people who can search but cannot deliberate.",
      "What, then, is needed to recover close reading? Technical solutions have limits: even with notifications silenced, attention does not return unless trained. In the end, the only way is for families and schools to hand down, consciously, a culture that finds value in taking time and struggling. The sense of achievement in finishing a long novel, the fatigue of having followed an argument through to its end — these are rewards that comfortable reading cannot yield. Those who can read deeply breed those who can think deeply. In an age of merely floating on the sea of information, we must not begrudge the practice of sinking."
    ],
    questions: [
      {
        q: "Why does the author call measuring reading's value by skimming alone a 'serious mix-up'?",
        choices: ["Because skimming damages the eyes", "Because transporting information and constructing meaning are different kinds of activity", "Because paper books are better than screens", "Because skimming is slower than close reading"],
        answerIndex: 1,
        explanation: "Paragraph one: 情報の運搬と意味の構築は別種の営みだからである."
      },
      {
        q: "What does close reading train, according to paragraph two?",
        choices: ["The speed of turning pages", "The rebuilding of the author's logic in the reader's head, exposing breaks invisible to surface gliding", "Memorization of vocabulary lists", "The art of quick summarizing"],
        answerIndex: 2,
        explanation: "Paragraph two: 精読は作者の論理の骨組みを頭の中で組み立て直す力を育て、表面を滑るだけでは気づかない破綻や飛躍を見抜かせる."
      },
      {
        q: "What danger does the passage identify in screen reading?",
        choices: ["Screens emit harmful light", "Online texts are censored", "Digital archives are unreliable", "Reading on screens weakens the habit of reading fully, so only skimming is trained and close reading withers"],
        answerIndex: 3,
        explanation: "Paragraph three: 画面での読書は隅から隅まで読む習慣を弱めやすく、後者だけが鍛えられ前者が萎縮する危険がある."
      },
      {
        q: "What does the author say is required to recover close reading?",
        choices: ["Families and schools consciously handing down a culture that values the time-consuming struggle of deep reading", "Better reading apps with sound", "Faster internet connections", "Longer school hours alone"],
        answerIndex: 0,
        explanation: "The final paragraph: 時間をかけて苦しむことに価値を見出す文化を家庭と学校が意識的に渡していくしかない."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-85 — Aging and technology
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-85",
    title: "高齢[こうれい]社会[しゃかい]と技術[ぎじゅつ]の設計[せっけい] ― 「例外[れいがい]」を疑[うたが]う",
    titleReading: "こうれいしゃかいとぎじゅつのせっけいれいがいをうたがう",
    level: "N1",
    summary: "An essay criticizing the treatment of elderly users as exceptions, the surveillance-dignity trade-off of care technology, uniform 'elderly specifications,' and calling for design premised on the whole lifespan.",
    estMinutes: 8,
    tags: ["society", "technology"],
    body: [
      "技術[ぎじゅつ]製品[せいひん]の設計[せっけい]において、高齢[こうれい]の利用者[りようしゃ]はしばしば「特別[とくべつ]な配慮[はいりょ]を要[よう]する例外[れいがい]」として扱[あつか]われる。文字[もじ]を大[おお]きくした画面[がめん]、操作[そうさ]を簡単[かんたん]にした機種[きしゅ]、専用[せんよう]の説明書[せつめいしょ]——こうした工夫[くふう]は善意[ぜんい]から生[う]まれたものであり、無意味[むいみ]ではない。だが、この発想[はっそう]には見落[みお]としがある。高齢化[こうれいか]が進[すす]めば、例外[れいがい]はやがて大多数[だいたすう]になる。そのとき「標準[ひょうじゅん]の利用者[りようしゃ]」像[ぞう]そのものを作[つく]り変[か]える必要[ひつよう]があるはずであり、例外[れいがい]向[む]けの改良[かいりょう]だけでは対処[たいしょ]しきれない。",
      "見[み]守[まも]りセンサーや音声[おんせい]操作[そうさ]は、確[たし]かに独居[どっきょ]の高齢者[こうれいしゃ]の安全[あんぜん]に貢献[こうけん]する。しかし、便利[べんり]さの裏[うら]には負[ふ]の側面[そくめん]が控[ひか]えている。常[つね]に観察[かんさつ]されているという感覚[かんかく]は、たとえ善意[ぜんい]の親族[しんぞく]によるものであっても、本人[ほんにん]の自律[じりつ]を損[そこ]なわせる可能性[かのうせい]がある。支援[しえん]と監視[かんし]の境界[きょうかい]は案外[あんがい]細[ほそ]い。技術[ぎじゅつ]の導入[どうにゅう]を「安全[あんぜん]の確保[かくほ]」だけで正当化[せいとうか]するなら、守[まも]られる側[がわ]の尊厳[そんげん]は第二[だいに]の目的[もくてき]になりがちである。問[と]われるべきは、その技術[ぎじゅつ]が本人[ほんにん]の選択[せんたく]の範囲[はんい]を広[ひろ]げているか、それとも狭[せば]めているかである。",
      "さらに言[い]えば、高齢者[こうれいしゃ]向[む]けというくくりは、内部[ないぶ]の多様性[たようせい]を隠[かく]す。健康[けんこう]と病気[びょうき]、都会[とかい]と山村[さんそん]、豊[ゆた]かさと貧[まず]しさ——七十[しちじゅう]代[だい]と九十[きゅうじゅう]代[だい]では必要[ひつよう]な支援[しえん]は別物[べつもの]である。一律[いちりつ]の「高齢者[こうれいしゃ]仕様[しよう]」は、実[じつ]は設計者[せっけいしゃ]の怠慢[たいまん]の言[い]い訳[わけ]にすぎない可能性[かのうせい]がある。真[しん]に求[もと]められるのは、個人[こじん]の状態[じょうたい]と意志[いし]に応[おう]じて設定[せってい]を調整[ちょうせい]できる柔[やわ]らかさである。ここには技術者[ぎじゅつしゃ]が最[もっ]とも苦手[にがて]とする仕事[しごと]——多数派[たすうは]を想定[そうてい]せず、一人[ひとり]一人[ひとり]に向[む]き合[あ]う設計[せっけい]——が横[よこ]たわっている。",
      "高齢化[こうれいか]は既[すで]に特別[とくべつ]な出来事[できごと]ではなく、社会[しゃかい]の地層[ちそう]である。ならば、技術[ぎじゅつ]は「若[わか]い標準[ひょうじゅん]に後付[あとづ]けで手直[てなお]しする」のではなく、初[はじ]めから寿命[じゅみょう]の全体[ぜんたい]を前提[ぜんてい]に設計[せっけい]されるべきである。杖[つえ]を持[も]つことが恥[はじ]ではなかった時代[じだい]のように、老[お]いを隠[かく]す道具[どうぐ]ではなく、人生[じんせい]の道具[どうぐ]として技術[ぎじゅつ]を作[つく]る視点[してん]が要[よう]る。その視点[してん]は、結果[けっか]として誰[だれ]にでも優[やさ]しい製品[せいひん]を生[う]むはずである。例外[れいがい]を疑[うたが]うことは、結局[けっきょく]、自分[じぶん]自身[じしん]の未来[みらい]のための投資[とうし]なのである。"
    ],
    translation: [
      "In the design of technological products, elderly users are often treated as 'exceptions requiring special consideration.' Larger text, simplified operation, dedicated manuals — such devices spring from good will and are not useless. But this way of thinking overlooks something: as the population ages, the exception will one day become the majority. At that point the image of the 'standard user' itself must be rebuilt, and improvements aimed at exceptions alone cannot cope.",
      "Watching sensors and voice operation certainly contribute to the safety of elderly people living alone. Yet behind the convenience crouches a negative side. The feeling of being constantly observed — even when it springs from the good will of family — may impair the person's autonomy. The boundary between support and surveillance is surprisingly thin. If the introduction of technology is justified solely by 'securing safety,' the dignity of the protected tends to become a secondary purpose. What must be asked is whether the technology widens the range of the person's own choices, or narrows it.",
      "Furthermore, the category 'for the elderly' conceals the diversity within. Health and illness, city and mountain village, wealth and poverty — what a person in their seventies needs differs wholly from what one in their nineties needs. A uniform 'elderly specification' may in truth be nothing but an excuse for the designer's negligence. What is genuinely required is the flexibility to adjust settings according to each individual's condition and will. Here lies the work technologists are worst at: designing not for an assumed majority but face to face with each single person.",
      "Aging is no longer a special event; it is a stratum of society. Therefore technology should not be a retrofit to a young standard, but designed from the beginning on the premise of the whole span of life. As in an era when carrying a cane was no shame, we need the viewpoint that makes technology a tool of life rather than a tool for hiding old age. That viewpoint should, as a result, produce products kind to everyone. To doubt the exception is, in the end, an investment in one's own future."
    ],
    questions: [
      {
        q: "What flaw does the author find in treating elderly users as 'exceptions'?",
        choices: ["They refuse to buy products", "As society ages, the exception becomes the majority, so the standard user image itself must be rebuilt rather than adding special versions", "They prefer analog devices", "Laws forbid special designs"],
        answerIndex: 1,
        explanation: "Paragraph one: 高齢化が進めば例外は大多数になり、標準の利用者像そのものを作り変える必要がある."
      },
      {
        q: "What negative side of monitoring technology does paragraph two point out?",
        choices: ["It raises electricity bills", "It breaks easily", "The feeling of constant observation, even from well-meaning family, can impair the person's autonomy and dignity", "It requires internet access"],
        answerIndex: 2,
        explanation: "Paragraph two: 常に観察されている感覚は本人の自律を損なわせる可能性があり、尊厳が第二の目的になりがちだと論じる."
      },
      {
        q: "What is wrong with a uniform 'elderly specification,' according to paragraph three?",
        choices: ["It conceals the diversity within the elderly population and may be an excuse for designers' negligence; flexible per-person adjustment is what is needed", "It is too expensive to manufacture", "It cannot be exported", "Young users also demand it"],
        answerIndex: 0,
        explanation: "Paragraph three: 一律の高齢者仕様は内部の多様性を隠し、設計者の怠慢の言い訳にすぎない可能性があると指摘する."
      },
      {
        q: "What is the author's final proposal for technology in an aging society?",
        choices: ["Banning monitoring sensors", "Higher pensions", "Encouraging the elderly to avoid technology", "Designing from the start with the whole lifespan in mind, producing products kind to everyone"],
        answerIndex: 3,
        explanation: "The final paragraph: 技術は寿命の全体を前提に初めから設計されるべきで、その結果として誰にでも優しい製品を生むはずだ."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-86 — The value of boredom
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-86",
    title: "退屈[たいくつ]という資源[しげん] ― 「暇[ひま]」の効用[こうよう]",
    titleReading: "たいくつというしげんひまのこうよう",
    level: "N1",
    summary: "An essay defending boredom as the hotbed of memory, daydream and inspiration, proposing deliberate blank space rather than total elimination or acceptance, and framing boredom protection as conservation of attention.",
    estMinutes: 7,
    tags: ["mind", "culture"],
    body: [
      "待[ま]ち時間[じかん]の数分[すうふん]さえ手[て]持[も]ち無沙汰[ぶさた]に耐[た]えられないのが、現代[げんだい]の条件[じょうけん]である。電車[でんしゃ]の中[なか]でも並[なら]ぶ列[れつ]の中[なか]でも、人[ひと]の視線[しせん]は小[ちい]さな画面[がめん]に固定[こてい]され、隙間[すきま]という隙間[すきま]は即座[そくざ]に情報[じょうほう]で埋[う]められる。退屈[たいくつ]は避[さ]けるべき苦痛[くつう]、死滅[しめつ]させるべき時間[じかん]として扱[あつか]われ、それを潰[つぶ]す技術[ぎじゅつ]は日々[ひび]刷新[りっしん]されている。一見[いっけん]、これは自由[じゆう]の勝利[しょうり]に見[み]える。いつでも好[す]きな刺激[しげき]を選[えら]べるのだから。だが、間断[かんだん]なく埋[う]められた時間[じかん]の中[なか]で、人[ひと]は本当[ほんとう]に豊[ゆた]かになっているだろうか。",
      "退屈[たいくつ]の効用[こうよう]は、心理学[しんりがく]の分野[ぶんや]でも議論[ぎろん]されてきた。刺激[しげき]から切[き]り離[はな]された時間[じかん]に、脳[のう]は外[そと]の世界[せかい]の処理[しょり]から手[て]を引[ひ]き、記憶[きおく]の整理[せいり]や空想[くうそう]へと向[む]かう。着想[ちゃくそう]が風呂[ふろ]場[ば]や散歩[さんぽ]の途中[とちゅう]に訪[おとず]れるという古典[こてん]的[てき]な経験[けいけん]の背後[はいご]には、この切[き]り替[か]えの仕組[しく]みがある。詰[つ]め込[こ]まれた予定表[よていひょう]は、発想[はっそう]の温床[おんしょう]を削[けず]り取[と]る。新[あたら]しい結[むす]びつきは、既存[きぞん]の事柄[ことがら]が頭[あたま]の中[なか]で自由[じゆう]に遊[あそ]んでいる余白[よはく]から生[う]まれるのであり、常[つね]に新[あたら]しい入力[にゅうりょく]を注[そそ]ぎ込[こ]まれている脳[のう]には、その遊[あそ]び場[ば]が残[のこ]らない。",
      "もっとも、退屈[たいくつ]を無条件[むじょうけん]に称賛[しょうさん]するのは別[べつ]の誤[あやま]りである。長[なが]い無為[むい]は人[ひと]を沈[しず]ませもする。ここで必要[ひつよう]なのは、退屈[たいくつ]を全面的[ぜんめんてき]に排除[はいじょ]するか、全面的[ぜんめんてき]に受[う]け入[い]れるかという二者択一[にしゃたくいつ]ではなく、余白[よはく]を設計[せっけい]する視点[してん]である。使[つか]われていない時間[じかん]を、焦[あせ]りなく過[す]ごせる場[ば]を、あえて用意[ようい]する。通勤[つうきん]の一部[いちぶ]をあえて画面[がめん]から離[はな]して過[す]ごす、週[しゅう]の半日[はんにち]を何[なに]も予定[よてい]しない——程度[ていど]の差[さ]はあれ、こうした余地[よち]を保[たも]つことが、創造[そうぞう]の条件[じょうけん]を人為的[じんいてき]に確保[かくほ]する行為[こうい]にほかならない。",
      "退屈[たいくつ]を資源[しげん]と呼[よ]ぶことには、一見[いっけん]矛盾[むじゅん]がある。資源[しげん]とは通常[つうじょう]、採掘[さいくつ]して利用[りよう]するものだからである。しかし、注意[ちゅうい]という有限[ゆうげん]の資源[しげん]が浪費[ろうひ]されている現状[げんじょう]を考[かんが]えれば、退屈[たいくつ]の保護[ほご]もまた保全[ほぜん]事業[じぎょう]になり得[え]る。何[なに]もしない時間[じかん]を恥[はじ]とする風潮[ふうちょう]を改[あらた]め、それを豊[ゆた]かさの一部[いちぶ]として公認[こうにん]する——そんな価値観[かちかん]の転換[てんかん]が、過剰[かじょう]な充填[じゅうてん]に対[たい]する最[もっ]とも安価[あんか]な処方箋[しょほうせん]かもしれない。空[から]っぽの時間[じかん]に宿[やど]る力[ちから]を再発見[さいはっけん]すること。それは退屈[たいくつ]の名[な]を返[かえ]す行為[こうい]であると同時[どうじ]に、疲弊[ひへい]した注意[ちゅうい]の経済[けいざい]を立[た]て直[なお]す試[こころ]みでもある。"
    ],
    translation: [
      "That even a few minutes of waiting time can no longer be endured empty-handed is the modern condition. On the train, in the queue, the gaze is fixed on a small screen, and every gap is instantly filled with information. Boredom is treated as a pain to be avoided, as time to be exterminated, and the technology to crush it is renewed daily. At first glance this looks like the victory of freedom — one can choose one's favorite stimulation at any moment. But within time filled without interruption, are we truly growing richer?",
      "The utility of boredom has also been debated in psychology. In time cut off from stimulation, the brain withdraws its hands from processing the outer world and turns to organizing memory and daydreaming. Behind the classical experience of ideas arriving in the bath or on a walk lies this mechanism of switching. A packed schedule scrapes away the hotbed of inspiration. New connections are born from the blank space in which existing matters play freely inside the head; a brain ceaselessly fed with new input retains no playground for that play.",
      "That said, to praise boredom unconditionally is a different error. Long idleness can also sink a person. What is needed here is not the either-or of excluding emptiness entirely or accepting it entirely, but the viewpoint of designing blank spaces. To prepare, deliberately, places where unused time can be spent without hurry. To spend part of the commute away from the screen, to schedule nothing for half a day of the week — to whatever degree, keeping such margins is precisely the act of securing, by human intention, the conditions of creation.",
      "Calling boredom a resource seems at first contradictory, since resources are, ordinarily, things mined and used. Yet if we consider that attention, a finite resource, is being squandered, the protection of boredom too can become a work of conservation. To reform the trend that shames empty time, and to certify it publicly as part of wealth — such a change of values may be the cheapest prescription against overfilling. To rediscover the power dwelling in empty time: that is an act of returning the name of boredom, and at the same time an attempt to rebuild the exhausted economy of attention."
    ],
    questions: [
      {
        q: "What does paragraph one present as 'the modern condition'?",
        choices: ["Even a few minutes of emptiness cannot be endured; every gap is instantly filled with information", "People sleep too much", "Work hours are too long", "Cities have too many parks"],
        answerIndex: 0,
        explanation: "Paragraph one: 待ち時間の数分さえ手持ち無沙汰に耐えられず、隙間は即座に情報で埋められるのが現代の条件."
      },
      {
        q: "According to paragraph two, what happens in time cut off from stimulation?",
        choices: ["The brain processes the outer world faster", "Anxiety increases permanently", "Memory fails", "The brain withdraws from processing and turns to organizing memory and daydreaming — the hotbed of ideas"],
        answerIndex: 3,
        explanation: "Paragraph two: 脳は外の世界の処理から手を引き、記憶の整理や空想へ向かい、発想の温床になる."
      },
      {
        q: "What does the author propose in paragraph three?",
        choices: ["Eliminating boredom entirely", "Accepting idleness without any design", "Deliberately designing blank spaces where unused time can be spent without hurry", "Banning smartphones on trains"],
        answerIndex: 2,
        explanation: "Paragraph three: 排除と受容の二者択一ではなく、余白を設計する視点 — 焦りなく過ごせる場をあえて用意すること — が必要."
      },
      {
        q: "Why can boredom be regarded as a 'resource,' and what is the final call?",
        choices: ["It can be mined like oil", "Because attention is finite and squandered, protecting boredom becomes conservation; society should certify empty time as part of wealth", "Because boredom raises intelligence", "Because empty time is profitable for advertisers"],
        answerIndex: 1,
        explanation: "The final paragraph: 注意という有限の資源が浪費されている以上、退屈の保護は保全事業であり、空の時間を豊かさの一部と公認する転換が処方箋."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-87 — Cities after the pandemic
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-87",
    title: "密集[みっしゅう]の再考[さいこう] ― パンデミック後[ご]の都市[とし]",
    titleReading: "みっしゅうのさいこうパンデミックごのとし",
    level: "N1",
    summary: "An essay on how the pandemic converted density into liability, how migration surveys revealed people fled specific forms of density, and how time, space and shared-space redesign point toward resilient concentration.",
    estMinutes: 7,
    tags: ["society", "urban"],
    body: [
      "都市[とし]の力[ちから]は、人[ひと]が密集[みっしゅう]することから生[う]まれる。顔[かお]を合[あ]わせる確率[かくりつ]が高[たか]いからこそ、情報[じょうほう]は速[はや]く巡[めぐ]り、偶然[ぐうぜん]の出会[であ]いが新[あたら]しい仕事[しごと]を生[う]む。この創発[そうはつ]の力学[りきがく]は、どのオンライン会議[かいぎ]も完全[かんぜん]には再現[さいげん]できないものであり、都市[とし]が歴史[れきし]上[じょう]幾度[いくど]も衰退[すいたい]を予言[よげん]されながら生[い]き延[の]びてきた理由[りゆう]である。感染症[かんせんしょう]の流行[りゅうこう]は、この集積[しゅうせき]の強[つよ]みを一瞬[いっしゅん]にして負債[ふさい]へと転換[てんかん]した。触[ふ]れ合[あ]うことが危険[きけん]になるなら、都市[とし]の根幹[こんかん]が問[と]われているも同然[どうぜん]である。",
      "予測[よそく]は当初[とうしょ]、都市[とし]の空洞化[くうどうか]を予感[よかん]した。事務所[じむしょ]を畳[たた]み、遠隔[えんかく]勤務[きんむ]に移行[いこう]する企業[きぎょう]の姿[すがた]が連日[れんじつ]報道[ほうどう]され、都心[としん]の賃貸[ちんたい]市場[しじょう]の冷[ひ]え込[こ]みが伝[つた]えられた。だが、事態[じたい]は単純[たんじゅん]ではなかった。移住[いじゅう]先[さき]で探[さが]すのは、結局[けっきょく]、別[べつ]の都市[とし]であったという調査[ちょうさ]は少[すく]なくない。人[ひと]が離[はな]れたのは「密集[みっしゅう]」そのものではなく、通勤[つうきん]の強制[きょうせい]や、満員[まんいん]の車内[しゃない]という密集[みっしゅう]の特定[とくてい]の形態[けいたい]だったのである。接触[せっしょく]を絶[た]つことと、密度[みつど]の恩恵[おんけい]を保[たも]つこと——都市[とし]の課題[かだい]は、この二[ふた]つを両立[りょうりつ]させる再設計[さいせっけい]に移[うつ]った。",
      "再設計[さいせっけい]の方向性[ほうこうせい]は、既[すで]に幾[いく]つか見[み]えている。一[ひと]つは時間[じかん]の分散[ぶんさん]である。出勤[しゅっきん]時刻[じこく]をずらすだけで、同[おな]じ密度[みつど]でも感染[かんせん]のリスクの分布[ぶんぷ]は変[か]わり、それはそのまま快適[かいてき]さの問題[もんだい]にも響[ひび]く。一[ひと]つは空間[くうかん]の再編[さいへん]である。巨大[きょだい]な事務所[じむしょ]の中心[ちゅうしん]から、街角[まちかど]の小[ちい]さな拠点[きょてん]の網[あみ]へ——通勤[つうきん]の距離[きょり]を短[みじか]くする試[こころ]みは、郊外[こうがい]の賑[にぎ]わいを取[と]り戻[もど]す効果[こうか]も期待[きたい]できる。もう一[ひと]つは、共有[きょうゆう]空間[くうかん]の質[しつ]の見直[みなお]しである。換気[かんき]とゆとりは、かつては贅沢[ぜいたく]とみなされたが、今[いま]や価値[かち]の中心[ちゅうしん]に据[す]えられる。",
      "感染症[かんせんしょう]の教訓[きょうくん]は、密度[みつど]そのものを否定[ひてい]することではない。むしろ、脆[もろ]さの設計[せっけい]への組[く]み込[こ]みである。災害[さいがい]、感染[かんせん]、供給[きょうきゅう]の途絶[とぜつ]——都市[とし]はこれらを繰[く]り返[かえ]し経験[けいけん]しながら、なお密集[みっしゅう]を選[えら]び続[つづ]けてきた。それは、分散[ぶんさん]では買[か]えないものが密集[みっしゅう]にはあるという、長[なが]い実験[じっけん]の帰結[きけつ]である。過剰[かじょう]な自己[じこ]完結[かんけつ]への退行[たいこう]ではなく、脆[もろ]さを直視[ちょくし]しながらの密度[みつど]の選択[せんたく]。パンデミック後[ご]の都市[とし]が目指[めざ]すべきは、壊[こわ]れにくい密集[みっしゅう]、すなわち回復力[かいふくりょく]を備[そな]えた集積[しゅうせき]である。"
    ],
    translation: [
      "The power of cities is born from the density of people. Precisely because the probability of meeting face to face is high, information circulates fast and chance encounters breed new work. No online meeting can fully reproduce this dynamics of emergence — the reason cities have survived repeated prophecies of decline throughout history. The epidemic of infectious disease turned the strength of this agglomeration into a liability in an instant. If touching becomes dangerous, the very foundation of the city is, for all practical purposes, called into question.",
      "Predictions at first foresaw the hollowing-out of cities. The sight of firms closing offices and shifting to remote work was reported day after day, and the chill in central rental markets was told. But matters were not so simple. Not a few surveys find that those who moved away sought, in the end, another city. What people left was not 'density' itself, but specific forms of it — the compulsion of commuting and the density of packed carriages. The task of the city has shifted to a redesign that lets severing contact and keeping the benefits of density coexist.",
      "Some directions of redesign are already visible. One is the dispersion of time: merely staggering departure hours changes the distribution of infection risk at the same density, and this echoes into comfort. One is the reorganization of space: from the giant central office to a web of small neighborhood nodes — attempts to shorten the commute can also be expected to revive the bustle of suburbs. Another is the review of the quality of shared space. Ventilation and room to breathe, once dismissed as luxury, are now set at the center of value.",
      "The lesson of the epidemic is not the negation of density itself. Rather, it is the embedding of fragility into design. Disaster, infection, the interruption of supply — cities have repeatedly experienced these and still chosen density. That is the outcome of a long experiment showing that density holds things dispersion cannot buy. Not a retreat into excessive self-sufficiency, but the choice of density while looking fragility in the eye. What the post-pandemic city should aim for is a resilient concentration — an agglomeration equipped with the power of recovery."
    ],
    questions: [
      {
        q: "Why, according to the passage, can cities not be fully replaced by online tools?",
        choices: ["Because rent is cheaper online", "Because face-to-face density produces rapid information flow and chance encounters — a dynamics online meetings cannot fully reproduce", "Because internet access is uneven", "Because firms dislike remote work"],
        answerIndex: 1,
        explanation: "Paragraph one: 顔を合わせる確率が高いからこそ情報は速く巡り偶然の出会いが仕事を生み、オンライン会議は完全には再現できない."
      },
      {
        q: "What did surveys of those who moved away during the pandemic reveal?",
        choices: ["They returned to villages permanently", "They abandoned work entirely", "They sought, in the end, another city — leaving not density itself but specific forms like forced commuting and packed trains", "They stopped using cities altogether"],
        answerIndex: 2,
        explanation: "Paragraph two: 移住先で探すのは結局別の都市であり、人が離れたのは密集そのものではなく通勤の強制や満員の車内という特定の形態."
      },
      {
        q: "Which of the following is mentioned as a direction of urban redesign?",
        choices: ["Staggering departure hours so the same density carries a different distribution of risk", "Abolishing all offices", "Expanding the central office", "Building more highways"],
        answerIndex: 0,
        explanation: "Paragraph three: 出勤時刻をずらすだけで同じ密度でも感染リスクの分布が変わると述べる（時間の分散）."
      },
      {
        q: "What is the pandemic's lesson for cities, in the author's final view?",
        choices: ["Density must be abandoned", "Self-sufficiency is the goal", "Only small towns should exist", "Fragility should be embedded in design, aiming for resilient concentration with the power of recovery"],
        answerIndex: 3,
        explanation: "The final paragraph: 教訓は密度の否定ではなく脆さの設計への組み込みであり、目指すべきは回復力を備えた集積."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-88 — Privacy as luxury
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-88",
    title: "贅沢[ぜいたく]となったプライバシー ― 守[まも]る費用[ひよう]の格差[かくさ]",
    titleReading: "ぜいたくとなったプライバシーまもるひようのかくさ",
    level: "N1",
    summary: "An essay arguing that protecting privacy now costs money and education, creating disparity in who is watched, and that regulation by default plus effortless protective design must replace market conscience.",
    estMinutes: 8,
    tags: ["society", "ethics"],
    body: [
      "無償[むしょう]のサービスに個人情報[こじんじょうほう]を差[さ]し出[だ]すことが日常[にちじょう]になった今[いま]、プライバシーは誰[だれ]にとっても当[あ]たり前[まえ]の権利[けんり]であるという認識[にんしき]は、実態[じったい]とずれ始[はじ]めている。利用規約[りようきやく]は長文[ちょうぶん]で、専門家[せんもんか]でなければ正確[せいかく]な内容[ないよう]を掴[つか]むのは困難[こんなん]である。同意[どうい]のボタンを押[お]すことは、ほとんど形式[けいしき]的[てき]な儀式[ぎしき]と化[か]している。情報[じょうほう]を渡[わた]さないという選択肢[せんたくし]は、原理的[げんりてき]には残[のこ]されている。しかし、それを選[えら]ぶには、代替[だいたい]手段[しゅだん]を探[さが]し、設定[せってい]を読[よ]み込[こ]み、便宜[べんぎ]を自[みずか]ら犠牲[ぎせい]にする労力[ろうりょく]と知識[ちしき]が要[よう]る。つまり、プライバシーを守[まも]る能力[のうりょく]には、すでに費用[ひよう]が掛[か]かるようになっている。",
      "費用[ひよう]には二種[にしゅ]ある。一[ひと]つは金銭[きんせん]である。広告[こうこく]なしの有料版[ゆうりょうばん]、暗号化[あんごうか]された通信[つうしん]、支払[しはら]いの分離[ぶんり]——これらは購買力[こうばいりょく]のある者[もの]だけが利用[りよう]できる。一[ひと]つは教養[きょうよう]である。自分[じぶん]のデータがどこでどう扱[あつか]われるかを理解[りかい]し、危険[きけん]を見分[みわ]ける力[ちから]は、教育[きょういく]と経験[けいけん]の積[つ]み重[かさ]ねでしか得[え]られない。この二[ふた]つの障壁[しょうへき]は重[かさ]なり合[あ]い、プライバシーの質[しつ]に経済格差[けいざいかくさ]の影[かげ]を落[お]とす。所得[しょとく]の低[ひく]い層[そう]ほど監視[かんし]に晒[さら]されやすいという構造[こうぞう]は、もはや陰謀論[いんぼうろん]ではなく、確認[かくにん]された事実[じじつ]として論[ろん]じられている。",
      "ここで求[もと]められる解決[かいけつ]は二[ふた]通り[とおり]ある。一[ひと]つは法[ほう]による既定[きてい]の保護[ほご]、すなわち同意[どうい]の質[しつ]を高[たか]める規制[きせい]である。個人[こじん]の努力[どりょく]に頼[たよ]るのではなく、怪[あや]しい既定値[きていち]を禁[きん]じ、例外[れいがい]は明示的[めいじてき]に選[えら]ばせる方式[ほうしき]は、既[すで]に一部[いちぶ]の法域[ほういき]で採用[さいよう]されている。一[ひと]つは技術[ぎじゅつ]の側[がわ]の配慮[はいりょ]、すなわち守[まも]るための操作[そうさ]を特別[とくべつ]な知識[ちしき]なしに可能[かのう]にする設計[せっけい]である。保護[ほご]が標準[ひょうじゅん]であり、晒[さら]されることが例外[れいがい]である社会[しゃかい]——その転換[てんかん]は、市場[しじょう]の自発的[じはつてき]な良心[りょうしん]だけでは訪[おとず]れなかった。公権力[こうけんりょく]の介入[かいにゅう]が必要[ひつよう]とされるのは、このためである。",
      "二十[にじゅう]世紀[せいき]の自由主義[じゆうしゅぎ]は、私的領域[してきりょういき]を国家[こっか]から守[まも]ることを課題[かだい]とした。二十[にじゅう]一[いっ]世紀[せいき]の課題[かだい]は、同[おな]じ私的領域[してきりょういき]を巨大[きょだい]な企業[きぎょう]の資本[しほん]から守[まも]ることにある。敵[てき]の形[かたち]が変[か]わっても、守[まも]るべきものの性質[せいしつ]は変[か]わらない。自分[じぶん]の生[せい]について、誰[だれ]がどの範囲[はんい]まで知[し]りうるかを決[き]める権利[けんり]は、人格[じんかく]の核心[かくしん]に触[ふ]れる。それが購買力[こうばいりょく]と教養[きょうよう]の保証[ほしょう]付[つ]きでしか行使[こうし]できないなら、自由[じゆう]は名[な]ばかりである。プライバシーの贅沢品化[ぜいたくひんか]は、そして、個人[こじん]の問題[もんだい]として片付[かたづ]けるべきものではない。社会[しゃかい]の設計[せっけい]の問題[もんだい]として、正面[しょうめん]から引[ひ]き受[う]けるべき課題[かだい]なのである。"
    ],
    translation: [
      "Now that surrendering personal information to free services has become a daily routine, the belief that privacy is an entitlement for everyone is drifting away from reality. Terms of use run to great length, and unless one is a specialist it is difficult to grasp their exact content. Pressing the consent button has turned into a virtually formal ceremony. The option of not handing over information does remain in principle. But choosing it requires the labor and knowledge to seek alternatives, read the settings, and sacrifice convenience of one's own accord. In short, the ability to protect privacy has already come at a cost.",
      "The cost is of two kinds. One is money: the paid version without advertising, encrypted communication, separated payments — these are available only to those with purchasing power. The other is education: the capacity to understand how one's data is treated and to discern danger can be gained only by the accumulation of schooling and experience. These two barriers overlap, casting the shadow of economic disparity over the quality of privacy. The structure whereby the lower the income, the more exposed one is to surveillance is no longer conspiracy theory; it is argued as an established fact.",
      "Two lines of solution are called for. One is protection by default under law — regulation that raises the quality of consent. Rather than relying on individual effort, a scheme that bans suspicious defaults and makes exceptions be chosen explicitly has already been adopted in some jurisdictions. The other is consideration on the side of technology — design that makes protective operation possible without special knowledge. A society in which protection is the standard and exposure the exception did not arrive through the spontaneous conscience of the market. Public power must intervene for this reason.",
      "Twentieth-century liberalism set itself the task of defending the private sphere from the state. The task of the twenty-first is to defend the same private sphere from the capital of enormous corporations. Though the enemy has changed shape, the nature of what must be defended has not. The right to decide who may know what range of one's life touches the core of personality. If it can be exercised only with the guarantee of purchasing power and education, freedom is freedom in name only. The conversion of privacy into a luxury is not a matter to be dismissed as a private problem. It is a task to be shouldered head-on as a problem of social design."
    ],
    questions: [
      {
        q: "Why has refusing to hand over data become costly, per paragraph one?",
        choices: ["Because it demands the labor and knowledge to find alternatives, read settings, and sacrifice convenience oneself", "Because data is valuable to sell", "Because laws forbid refusal", "Because companies charge exit fees"],
        answerIndex: 0,
        explanation: "Paragraph one: 代替手段を探し、設定を読み込み、便宜を犠牲にする労力と知識が要る — つまりプライバシーを守る能力には費用が掛かる."
      },
      {
        q: "What are the two kinds of 'cost' of privacy named in paragraph two?",
        choices: ["Time and patience", "Money (paid, encrypted services) and education (understanding and discernment), which overlap into economic disparity", "Speed and storage", "Legal fees and taxes"],
        answerIndex: 1,
        explanation: "Paragraph two: 金銭（有料版・暗号化通信）と教養（データの扱いを理解し危険を見分ける力）の二つの障壁が格差の影を落とす."
      },
      {
        q: "What two solutions does paragraph three propose?",
        choices: ["Banning the internet and taxing platforms", "Letting users migrate abroad or buy VPNs", "Regulation raising the quality of consent (banning suspicious defaults) and design that makes protection possible without special knowledge", "Public shaming and boycotts"],
        answerIndex: 2,
        explanation: "Paragraph three: 怪しい既定値を禁じ例外を明示的に選ばせる規制と、特別な知識なしに保護を可能にする設計の二通り."
      },
      {
        q: "What is the author's concluding claim?",
        choices: ["Privacy is obsolete in the digital age", "Individuals alone must protect themselves", "Corporations will self-regulate soon", "Privacy's conversion into a luxury must be faced as a problem of social design, not left as a private matter"],
        answerIndex: 3,
        explanation: "The final paragraph: プライバシーの贅沢品化は個人の問題として片付けず、社会の設計の問題として正面から引き受けるべき課題."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-89 — Nostalgia industry
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-89",
    title: "懐[なつ]かしさの産業[さんぎょう] ― 過去[かこ]は誰[だれ]のものか",
    titleReading: "なつかしさのさんぎょうかこはだれのものか",
    level: "N1",
    summary: "An essay on the nostalgia industry's selection and idealization of the past, the mutual correction of seller and consumer memory, the danger of consuming instead of disputing the past, and the line between shared asset and priced commodity.",
    estMinutes: 7,
    tags: ["culture", "media"],
    body: [
      "昭和[しょうわ]の駄菓子[だがし]、絶版[ぜっぱん]となった文庫[ぶんこ]の復刻[ふっこく]、往年[おうねん]の歌[うた]の再録[さいろく]——懐[なつ]かしさは今[いま]や確固[かっこ]たる産業[さんぎょう]である。企業[きぎょう]が過去[かこ]を掘[ほ]り起[お]こす動機[どうき]は単純[たんじゅん]で、既知[きち]の商品[しょうひん]は未知[みち]のものより売[う]れる確率[かくりつ]が高[たか]いからだ。新規[しんき]の企画[きかく]には開発[かいはつ]の負担[ふたん]と失敗[しっぱい]の危険[きけん]が伴[ともな]うが、かつての成功[せいこう]の再生産[さいせいさん]には、予測[よそく]可能[かのう]な需要[じゅよう]が待[ま]っている。危険[きけん]を冒[おか]すより、記憶[きおく]にあった物[もの]を売[う]る方[ほう]が安全[あんぜん]である。ノスタルジー商法[しょうほう]の隆盛[りゅうせい]は、冒険[ぼうけん]の衰退[すいたい]と紙一重[かみひとえ]に隣[とな]り合[あ]っている。",
      "しかし、売[う]れる懐[なつ]かしさには、選別[せんべつ]が働[はたら]いている。再生産[さいせいさん]されるのは、記憶[きおく]の中[なか]で良好[りょうこう]に保存[ほぞん]された部分[ぶぶん]だけである。苦[にが]かった食物[しょくもつ]の味[あじ]は均[なら]され、面倒[めんどう]だった待[ま]ち時間[じかん]は削[けず]られ、当時[とうじ]の不満[ふまん]は跡形[あとかた]もなく消[き]えている。つまり、商品化[しょうひんか]される過去[かこ]とは、補正[ほせい]の積[つ]み重[かさ]ねによって理想化[りそうか]された過去[かこ]であり、実在[じつざい]した過去[かこ]ではない。買[か]う者[もの]は、厳密[げんみつ]には昔[むかし]を買[か]っているのではなく、昔[むかし]を売[う]っている物語[ものがたり]を買[か]っている。この補正[ほせい]の技[わざ]は、消費者[しょうひしゃ]の側[がわ]の記憶[きおく]と見事[みごと]に噛[か]み合[あ]う。どちらも同[おな]じ風船[ふうせん]を膨[ふく]らませているからだ。",
      "この相互[そうご]補正[ほせい]には、恐[おそ]るべき安定性[あんていせい]がある。企業[きぎょう]は過去[かこ]の理想[りそう]像[ぞう]を売[う]り、消費者[しょうひしゃ]はそれを自分[じぶん]の記憶[きおく]の証拠[しょうこ]として受[う]け取[と]り、需要[じゅよう]と供給[きょうきゅう]が指[さ]し示[しめ]す過去[かこ]は年々[ねんねん]鮮明[せんめい]になる。だが、そこには重大[じゅうだい]な転倒[てんとう]が潜[ひそ]む。過去[かこ]に学[まな]ぶことは、現在[げんざい]の視点[してん]がいかに一時的[いちじてき]であったかを知[し]ることによって可能[かのう]になる。理想化[りそうか]された過去[かこ]を消費[しょうひ]し続[つづ]ける社会[しゃかい]は、過去[かこ]との論争[ろんそう]をやめ、代[か]わりに追憶[ついおく]のテーマパークに入場[にゅうじょう]する。批判[ひはん]の対象[たいしょう]であるはずの歴史[れきし]が、慰[なぐさ]めの材料[ざいりょう]に変[か]わってしまうのである。",
      "とはいえ、ノスタルジーを断罪[だんざい]するだけでも済[す]まない事情[じじょう]がある。急速[きゅうそく]に変化[へんか]する社会[しゃかい]では、過去[かこ]への接続[せつぞく]が自己[じこ]の連続性[れんぞくせい]の保証[ほしょう]を担[にな]う。引[ひ]っ越[こ]しと転職[てんしょく]を繰[く]り返[かえ]す人生[じんせい]において、変[か]わらない物[もの]はアイデンティティの錨[いかり]になる。消費[しょうひ]という形[かたち]を通[とお]してであれ、人々[ひとびと]が過去[かこ]と手[て]を結[むす]ぶ需要[じゅよう]は、暴力[ぼうりょく]ではなく救[すく]いでもあり得[う]る。問題[もんだい]は、その接続[せつぞく]を独占[どくせん]し、標準化[ひょうじゅんか]する産業[さんぎょう]の力[ちから]にある。過去[かこ]は共有[きょうゆう]の資産[しさん]であるはずだ。それを誰[だれ]かの棚[たな]に仕舞[しま]わせ、値段[ねだん]を付[つ]けて売[う]らせるかどうか——この線引[せんび]きこそ、懐[なつ]かしさを消費[しょうひ]する時代[じだい]の試金石[しきんせき]なのである。"
    ],
    translation: [
      "Shōwa-era penny candies, reprints of out-of-print paperbacks, reissues of songs of yesteryear — nostalgia is now a firmly established industry. The motive for enterprises to excavate the past is simple: known goods sell at higher probability than the unknown. New projects carry the burden of development and the risk of failure, whereas the reproduction of past success has predictable demand waiting. Selling what lies in memory is safer than braving risk. The prosperity of the nostalgia trade borders on the decline of adventure.",
      "Yet a selection is at work in what nostalgia sells. What is reproduced is only the part of memory preserved in good condition. The bitterness of old food is averaged out, troublesome waiting is trimmed, and the dissatisfactions of the day have vanished without trace. The past that is commodified, in other words, is a past idealized through the accumulation of correction — not the past that actually existed. What buyers purchase, strictly speaking, is not the old days but the story that sells the old days. This craft of correction dovetails beautifully with consumers' memory — because both are inflating the same balloon.",
      "This mutual correction has a frightening stability. Firms sell the ideal image of the past, consumers receive it as evidence of their own memory, and the past indicated by demand and supply grows more vivid year by year. But a grave inversion is hidden there. Learning from the past becomes possible by knowing how provisional the viewpoints of the past were. A society that keeps consuming an idealized past ceases its dispute with the past and, instead, buys admission to a theme park of remembrance. History, which should be an object of critique, changes into material for consolation.",
      "That said, it will not do merely to condemn nostalgia. In a rapidly changing society, connection to the past bears the guarantee of the continuity of the self. In lives of repeated moving and job changes, unchanging things become the anchor of identity. The demand for people to join hands with the past — even through the form of consumption — can be a salvation as well as a violence. The problem lies in the power of the industry that monopolizes and standardizes that connection. The past should be a shared asset. Whether it is to be tidied into someone's shelf, priced, and sold — this line-drawing is the touchstone of the age that consumes nostalgia."
    ],
    questions: [
      {
        q: "Why do companies excavate the past, according to paragraph one?",
        choices: ["Because laws require reissues", "Because known goods sell at higher probability, so reproduction of past success carries predictable demand and less risk than new ventures", "Because creators lack ideas", "Because old products are cheaper to ship"],
        answerIndex: 1,
        explanation: "Paragraph one: 既知の商品は未知のものより売れる確率が高く、再生産には予測可能な需要が待っているから."
      },
      {
        q: "What 'correction' does the market apply to the past, per paragraph two?",
        choices: ["It restores original prices", "It adds modern warnings", "It idealizes it — bad tastes averaged out, waits trimmed, dissatisfactions erased — so the commodified past never actually existed", "It archives everything faithfully"],
        answerIndex: 2,
        explanation: "Paragraph two: 商品化される過去は補正の積み重ねで理想化された過去であり、苦味は均され不満は跡形もなく消えている."
      },
      {
        q: "What 'grave inversion' does paragraph three find in the mutual correction?",
        choices: ["Society ceases its dispute with the past and consumes an idealized version, turning history from an object of critique into material for consolation", "Firms no longer profit", "Consumers stop buying", "History books are rewritten by the state"],
        answerIndex: 0,
        explanation: "Paragraph three: 過去に学ぶ代わりに理想化された過去を消費し続け、歴史が慰めの材料に変わるという転倒."
      },
      {
        q: "Why can nostalgia not simply be condemned, in the final paragraph?",
        choices: ["Because nostalgia is always harmless", "Because old products are nutritious", "Because tourism depends on it", "Because connection to the past secures the continuity of the self in a changing society; the problem is the industry that monopolizes and standardizes that connection"],
        answerIndex: 3,
        explanation: "The final paragraph: 過去への接続は自己の連続性の保証を担い、問題はその接続を独占し標準化する産業の力にある."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-90 — Craftsmanship in mass production
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-90",
    title: "大量生産[たいりょうせいさん]と職人[しょくにん]の技[わざ] ― 規格[きかく]の内側[うちがわ]で",
    titleReading: "たいりょうせいさんとしょくにんのわざきかくのうちがわで",
    level: "N1",
    summary: "An essay on how mass production raises the value of those who handle exceptions, why tacit craft resists documentation, the thinning root of apprenticeship, and a future of conscious division between machine and hand.",
    estMinutes: 8,
    tags: ["culture", "industry"],
    body: [
      "大量生産[たいりょうせいさん]の発明[はつめい]以来[いらい]、製造業[せいぞうぎょう]の歴史[れきし]は規格[きかく]との闘[たたか]いであったと言[い]っても過言[かごん]ではない。寸法[すんぽう]の誤差[ごさ]を縮[ちぢ]め、仕上[しあ]がりをそろえることによって、初[はじ]めて製品[せいひん]は安[やす]く、どこでも同[おな]じ品質[ひんしつ]で手[て]に入[い]るようになった。均一性[きんいつせい]は近代[きんだい]の勝利[しょうり]であり、それを否定[ひてい]する者[もの]はほとんどいない。だが、この勝利[しょうり]の影[かげ]で、規格[きかく]から外[はず]れた事態[じたい]に対処[たいしょ]する力[ちから]はどうなったか。機械[きかい]は正常[せいじょう]な範囲[はんい]では完璧[かんぺき]であり、異常[いじょう]の処理[しょり]には結局[けっきょく]、人[ひと]の手[て]が要[よう]る。生産[せいさん]の現場[げんば]では、規格[きかく]と例外[れいがい]の間[あいだ]に立[た]つ職人[しょくにん]の役割[やくわり]は、むしろ重要性[じゅうようせい]を増[ま]している。",
      "職人[しょくにん]の技[わざ]の特徴[とくちょう]は、言葉[ことば]にしにくいところにある。材料[ざいりょう]の「様子[ようす]」を見[み]る、手[て]の感触[かんしょく]で締[し]め具[ぐ]合[あい]を判断[はんだん]する——こうした暗黙知[あんもくち]は、文章化[ぶんしょうか]できても、文字[もじ]から再現[さいげん]することは難[むずか]しい。だから技[わざ]の伝達[でんたつ]は、見習[みなら]いが長[なが]い年月[としつき]をかけて師[し]の傍[はた]らで作業[さぎょう]を見[み]、真似[まね]し、失敗[しっぱい]を直[なお]される過程[かてい]に依存[いぞん]してきた。この伝承[でんしょう]の形式[けいしき]は、非効率[ひこうりつ]の極[きわ]みに見[み]える。しかし、大量生産[たいりょうせいさん]の製品[せいひん]の開発[かいはつ]の上流[じょうりゅう]——試作[しさく]と改良[かいりょう]の段階[だんかい]には、この種[しゅ]の感覚[かんかく]が不可欠[ふかけつ]である。量産[りょうさん]は熟練[じゅくれん]の果実[かじつ]であり、その根[ね]は手仕事[てしごと]に張[は]っている。",
      "問題[もんだい]は、この根[ね]が細[ほそ]りつつあることである。賃金[ちんぎん]の安[やす]い海外[かいがい]の量産工場[りょうさんこうじょう]が普及[ふきゅう]するなかで、国内[こくない]の熟練工[じゅくれんこう]の後継者[こうけいしゃ]は減[へ]り続[つづ]け、技[わざ]を担[にな]う世代[せだい]の高齢化[こうれいか]は止[と]まっていない。機械[きかい]の性能[せいのう]が上[あ]がるほど、人[ひと]の技[わざ]の価値[かち]は目[め]立ちにくくなり、若[わか]者[もの]が修業[しゅぎょう]の道[みち]を選[えら]ぶ誘引[ゆういん]は弱[よわ]まる。ここには市場[しじょう]の論理[ろんり]がそのまま働[はたら]いている。ただ、近年[きんねん]は量産品[りょうさんひん]に手仕事[てしごと]の工程[こうてい]を織[お]り込[こ]む製品[せいひん]が評価[ひょうか]を得[え]るなど、技[わざ]の商業的[しょうぎょうてき]な再発見[さいはっけん]も起[お]きている。均一[きんいつ]な品[しな]の海[うみ]に、わずかな個性[こせい]の島[しま]を浮[う]かべる——この需要[じゅよう]は、豊[ゆた]かさの成熟[せいじゅく]が生[う]んだものと言[い]える。",
      "職人[しょくにん]の未来[みらい]は、量産[りょうさん]との競争[きょうそう]ではなく、分業[ぶんぎょう]の設計[せっけい]に宿[やど]るだろう。機械[きかい]に任[ま]せられる部分[ぶぶん]を機械[きかい]へ、人[ひと]にしか扱[あつか]えない部分[ぶぶん]を人[ひと]へ——この線引[せんび]きをどの工場[こうじょう]も意識的[いしきてき]に行[おこな]う時代[じだい]になった。そのとき要[よう]るのは、規格[きかく]を守[まも]ることと、規格[きかく]を疑[うたが]うことの両方[りょうほう]に慣[な]れた人間[にんげん]である。設計者[せっけいしゃ]は現場[げんば]の技[わざ]を知[し]り、職人[しょくにん]は設計[せっけい]の意図[いと]を理解[りかい]する。境界[きょうかい]を行[い]き来[き]する人[ひと]の層[そう]が厚[あつ]くなるとき、均一性[きんいつせい]と個性[こせい]の緊張[きんちょう]は、対立[たいりつ]から産[う]みの苦[くる]しみへと変[か]わるはずである。大量生産[たいりょうせいさん]の時代[じだい]の職人[しょくにん]とは、規格[きかく]の内側[うちがわ]で規格[きかく]に抗[あらが]う者[もの]を指[さ]すのかもしれない。"
    ],
    translation: [
      "Since the invention of mass production, the history of manufacturing could be called a battle with the standard. By shrinking dimensional error and evening the finish, products first became cheap and obtainable anywhere at the same quality. Uniformity is the victory of the modern age, and hardly anyone denies it. But in the shadow of this victory, what became of the power to cope with what falls outside the standard? The machine is perfect within its normal range, yet handling the abnormal requires, in the end, the human hand. On the production floor, the role of the craftsperson who stands between standard and exception has, if anything, grown in importance.",
      "The hallmark of the craftsperson's skill lies where words hardly reach. Reading the 'mood' of a material, judging tightness by the feel of the hand — such tacit knowledge, even if written down, is hard to reproduce from the page. Hence the transmission of skill has depended on the process by which an apprentice spends long years beside the master, watching the work, imitating it, and having failures corrected. This form of inheritance looks like the very acme of inefficiency. Yet upstream of mass production — in prototyping and improvement — this kind of sensibility is indispensable. Mass production is the fruit of expertise, and its root runs deep in handwork.",
      "The problem is that this root is thinning. As mass-production factories with low wages spread abroad, successors to domestic master workers keep decreasing, and the aging of the generations who carry the skill has not stopped. The higher machines perform, the less conspicuous the value of human skill becomes, and the lure of apprenticeship weakens for the young. Here the logic of the market operates as it is. Still, in recent years products that weave handwork processes into mass-produced goods have won repute, and the commercial rediscovery of skill is also under way. Floating islands of individuality on the sea of uniform goods — this demand, we may say, was born of the maturing of wealth.",
      "The future of the craftsperson will reside not in competition with mass production but in the design of the division of labor. To machines the parts machines can take; to human beings the parts only humans can handle — the age has come in which every factory draws this line consciously. What will then be needed are people accustomed both to keeping the standard and to doubting it. Designers who know the skill of the floor, craftspeople who understand the designer's intent. When the layer of people crossing this boundary thickens, the tension between uniformity and individuality should turn from opposition into the travail of birth. The craftsperson of the mass-production age may be one who resists the standard from within the standard."
    ],
    questions: [
      {
        q: "Why does the author claim uniformity's victory has not made craftspeople obsolete?",
        choices: ["Because unions protect them", "Because machines cannot work fast", "Because customers distrust machines", "Because machines are perfect only within the normal range and handling the abnormal still requires the human hand"],
        answerIndex: 3,
        explanation: "Paragraph one: 機械は正常な範囲では完璧だが異常の処理には人の手が要り、規格と例外の間に立つ職人の役割は重要性を増している."
      },
      {
        q: "Why is the transmission of craft difficult, according to paragraph two?",
        choices: ["Tacit knowledge is hard to reproduce from text, so transmission depends on long apprenticeship beside the master", "Masters refuse to teach", "Apprenticeship is illegal", "The tools are too expensive"],
        answerIndex: 0,
        explanation: "Paragraph two: 暗黙知は文字から再現し難く、見習いが師の傍らで見、真似し、直される過程に伝達は依存してきた."
      },
      {
        q: "Where, even in mass production, is the craftsperson's sensibility indispensable?",
        choices: ["In packaging", "In accounting", "Upstream — in prototyping and improvement", "In advertising"],
        answerIndex: 2,
        explanation: "Paragraph two: 量産の開発の上流 — 試作と改良の段階にはこの種の感覚が不可欠である."
      },
      {
        q: "What does the author foresee as the craftsperson's future?",
        choices: ["Total replacement by robots", "The design of division of labor — people who both keep and doubt the standard, resisting it from within", "A return to pre-industrial workshops", "Crafts surviving only in museums"],
        answerIndex: 1,
        explanation: "The final paragraph: 規格を守ることと疑うことの両方に慣れた人間が必要で、職人とは規格の内側で規格に抗う者かもしれない."
      }
    ]
  }
];
