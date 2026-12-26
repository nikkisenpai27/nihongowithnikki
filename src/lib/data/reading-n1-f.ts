import type { ReadingPassage } from "@/lib/types";

// N1 reading passages set F (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN1F: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n1-51 — Information overload and the erosion of judgment
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-51",
    title: "情報[じょうほう]過剰[かじょう]の時代[じだい]",
    titleReading: "じょうほうかじょうのじだい",
    level: "N1",
    summary: "An editorial arguing that the deluge of information quietly erodes the faculty of judgment, and that deliberate silence and slowness are what preserve the capacity to think for oneself.",
    estMinutes: 7,
    tags: ["society", "media", "critical essay"],
    body: [
      "朝[あさ]から晩[ばん]まで、我々[われわれ]の生活[せいかつ]は情報[じょうほう]の洪水[こうずい]に晒[さら]されている。端末[たんまつ]を開[ひら]けば、目[め]の前[まえ]に次々[つぎつぎ]と流[なが]れ込[こ]む記事[きじ]や映像[えいぞう]が、我々が自[みずか]ら考[かんが]えるより先[さき]に、結論[けつろん]の形[かたち]を差[さ]し出[だ]してくる。論[ろん]じるまでもなく、情報そのものは決[けっ]して悪[わる]くない。悪[わる]いのは、それを吟味[ぎんみ]し、選別[せんべつ]する余裕[よゆう]を与[あた]えられないまま、次[つぎ]の流[なが]れに押[お]し流[なが]されてしまう我々の側[がわ]の状態[じょうたい]である。かつては自分[じぶん]の頭[あたま]で考[かんが]えて結論を引[ひ]き出[だ]すのに必要[ひつよう]だった時間[じかん]が今[いま]では奪[うば]われ、その空[あ]きに流[なが]れ込むのは、他人[たにん]が用意[ようい]した結論の引用[いんよう]にほかならない。",
      "情報過剰[じょうほうかじょう]がもたらす最大[さいだい]の害[がい]は、知識[ちしき]の欠如[けつじょ]ではなく、判断力[はんだんりょく]の疲弊[ひへい]にある。いかに慎重[しんちょう]な人[ひと]をもってしても、一日[いちにち]に触[ふ]れる情報の量[りょう]をすべて吟味することはできない。それにもかかわらず、速[はや]さだけが価値[かち]を与[あた]える仕組[しくみ]のなかで、我々は浅[あさ]い確認[かくにん]を深[ふか]い理解[りかい]と入[い]れ替[か]えている。誤[あやま]った情報に接[せっ]すれば、それを反証[はんしょう]し、訂正[ていせい]する手間[てま]が必[かなら]ず発生[はっせい]する。この手間を嫌[きら]う心理[しんり]が積[つみ]重[かさ]なるとき、社会[しゃかい]は無自覚[むじかく]のうちに、何[なに]を信[しん]じ、何を疑[うたが]うかという選択[せんたく]そのものを放棄[ほうき]してゆく。そこでは、注意深[ちゅういぶか]さは臆病[おくびょう]と呼[よ]ばれ、迅速[じんそく]さが美徳[びとく]とされるのである。",
      "では、どうすればよいのか。答[こた]えの一[ひと]つは、意図的[いとてき]な沈黙[ちんもく]と遅[おく]さを、生活のなかに仕[し]掛[かけ]として組み込[こ]むことである。あらゆる利便性[りべんせい]をもってしても、他人の判断を自分の判断に変[か]えることはできない。考えるという営[いとな]みには、空白[くうはく]と没入[ぼつにゅう]が欠[かか]せないからである。情報過剰の時代ならではの贅沢[ぜいたく]とは、選[えら]び抜[ぬ]いた少数[しょうすう]の情報だけを、じっくりと噛[か]み締[し]める時間を確保[かくほ]することに他[ほか]ならない。洗[あら]い流[なが]された空白のなかでこそ、初[はじ]めて自分の言葉[ことば]が生[う]まれる。情報の洪水に溺[おぼ]れるか、それとも堤[つつみ]を築[きず]くか。その選択を、我々は決して他人に委[ゆだ]ねられないのである。"
    ],
    translation: [
      "From morning to night, our lives are exposed to a flood of information. The moment we open a device, articles and images streaming in one after another present us with the shape of a conclusion before we have thought for ourselves. It goes without saying that information itself is by no means evil. What is wrong is our own condition, in which, without being given the leisure to scrutinize and sift it, we are swept away by the next current. The time once needed to think things through with one's own head and draw conclusions has been taken from us, and what flows into the vacated space is nothing other than citations of conclusions prepared by others.",
      "The greatest harm that information overload inflicts lies not in a lack of knowledge but in the exhaustion of judgment. No matter how careful a person may be, one cannot possibly scrutinize every piece of information encountered in a day. Nevertheless, within a system where only speed confers value, we swap shallow confirmation for deep understanding. When we encounter false information, the labor of refuting and correcting it inevitably arises. As this aversion to labor accumulates, society abandons, without realizing it, the very act of choosing what to believe and what to doubt. There, attentiveness is called cowardice and swiftness is held up as a virtue.",
      "What, then, should be done? One answer is to build deliberate silence and slowness into daily life as a mechanism. Even with every convenience at our disposal, no one can turn another's judgment into one's own, for the activity of thinking cannot dispense with blank space and absorption. The luxury unique to an age of information overload is none other than securing the time to chew slowly over a few carefully selected items of information. Only within a blank space washed clean can one's own words be born for the first time. Will we drown in the flood of information, or build a dike? That choice can never be delegated to anyone else."
    ],
    questions: [
      {
        q: "What does the author identify as the greatest harm of information overload?",
        choices: ["A lack of reliable knowledge among the public", "The exhaustion of the faculty of judgment", "The speed at which false news spreads", "The disappearance of printed media"],
        answerIndex: 1,
        explanation: "Paragraph two states the greatest harm is not knowledge's absence but the exhaustion of judgment: 「知識の欠如ではなく、判断力の疲弊にある」."
      },
      {
        q: "What happens when the aversion to the labor of correcting false information accumulates, according to paragraph two?",
        choices: ["False information becomes easier to detect", "Speed comes to be seen as a defect rather than a virtue", "People grow more trusting of official sources", "Society quietly abandons the act of choosing what to believe and what to doubt"],
        answerIndex: 3,
        explanation: "The paragraph says that as the dislike of the labor (手間を嫌う心理が積み重なるとき) piles up, 「何を信じ、何を疑うかという選択そのものを放棄してゆく」."
      },
      {
        q: "What does the author propose as 'the luxury unique to the age of information overload'?",
        choices: ["Securing time to slowly absorb a few carefully chosen pieces of information", "Accessing more sources than anyone else", "Learning to read at ever greater speed", "Delegating judgment to reliable experts"],
        answerIndex: 0,
        explanation: "Paragraph three defines it as 「選び抜いた少数の情報だけを、じっくりと噛み締める時間を確保すること」."
      },
      {
        q: "Why can the choice of 'drowning or building a dike' not be delegated to others, according to the final paragraph?",
        choices: ["Because dikes require public funding", "Because other people's judgments are usually false", "Because thinking requires the blank space and absorption that only one's own effort can provide", "Because experts refuse to take responsibility"],
        answerIndex: 2,
        explanation: "The paragraph argues 「考えるという営みには、空白と没入が欠かせない」, so no one can convert another's judgment into one's own."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-52 — The philosophy of translation
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-52",
    title: "翻訳[ほんやく]という行為[こうい]の哲学[てつがく]",
    titleReading: "ほんやくというこういのてつがく",
    level: "N1",
    summary: "A critical essay presenting translation as a creative betrayal: perfect equivalence is impossible, and it is precisely the gap between languages that generates new expression and thought.",
    estMinutes: 7,
    tags: ["language", "philosophy", "translation"],
    body: [
      "翻訳[ほんやく]とは、原文[げんぶん]を別[べつ]の言語[げんご]へ移[うつ]し置[おき]する営[いとな]みである、と言[い]うなら、誰[だれ]もが頷[うなず]くであろう。しかし、その「移し置き」は果[は]たして可能[かのう]なのだろうか。言語とは、それを用[もち]いる共同体[きょうどうたい]の歴史[れきし]と感覚[かんかく]が凝[こ]り固[かた]まったものに他[ほか]ならない。原語[げんご]にのみ宿[やど]る響[ひび]き、二[ふた]つの意味[いみ]が張[は]り詰[つ]める張力[ちょうりょく]といったものは、たとえ優[すぐ]れた技能[ぎのう]をもってしても、完全[かんぜん]には運[はこ]べない。だからこそ、翻訳は常に忠実[ちゅうじつ]さと創造[そうぞう]との間[あいだ]で揺[ゆ]れ動[うご]く営みであり、いずれか一方[いっぽう]だけを採[と]ることは許[ゆる]されないのである。",
      "したがって、翻訳は本質[ほんしつ]的[てき]に一種[いっしゅ]の裏切[うらぎ]りを含[ふく]まざるを得[え]ない。原文の細部[さいぶ]を削[けず]り、譲歩[じょうほ]し、時[とき]には補[おぎな]わねばならないからである。この事実[じじつ]を嘆[なげ]く翻訳論[ろん]は少[すく]なくないが、逆[ぎゃく]に見[み]れば、裏切りの跡[あと]こそが、翻訳ならではの創造性[そうぞうせい]の源[みなもと]なのである。優れた翻訳は、原語と訳語[やくご]との間[あいだ]に横[よこ]たわる溝[みぞ]を隠[かく]すのではなく、その溝を通[とお]して読者[どくしゃ]に異[こと]なる世界[せかい]の気配[けはい]を伝[つた]える。訳[やく]せないものに直面[ちょくめん]したとき、翻訳者[ほんやくしゃ]は自[みずか]らの言語の貧[まず]しさを突[つ]き付[つ]けられる。この苦[くる]しみから逃[に]げず、むしろ言語そのものを鍛[きた]え直[なお]そうとする姿勢[しせい]が、受容[じゅよう]言語の側[がわ]に新しい語彙[ごい]と表現[ひょうげん]をもたらしてきたことは、歴史が証[しょう]明[めい]している。",
      "かくして、翻訳は原文の支配[しはい]下[か]にあると同時[どうじ]に、そこから抜[ぬ]け出[だ]ることによってのみ成立[せいりつ]するという逆説[ぎゃくせつ]を内包[ないほう]している。原文が死[し]んだ文字[もじ]のまま留[とど]まっているとき、翻訳はそれに息[いき]を吹[ふ]き込[こ]み、別の時代[じだい]へ、別の土地[とち]へと旅立[たびだ]たせる。しかし、その旅の途中[とちゅう]で失[うしな]われるものがあることも、また確[たし]かである。翻訳とは、失うことを承知[しょうち]の上[うえ]で、最[もっとも]も大切[たいせつ]なものだけを運[はこ]ぼうとする、誠実[せいじつ]な諦[あきら]めの技術[ぎじゅつ]であると言[い]うことができよう。完全な等価[とうか]を求[もと]めるのは無駄[むだ]な営みというべきであって、我々がなすべきは、翻訳によって自分の言語の外[そと]にある考[かんが]え方[かた]に触[ふ]れ、それを己[おのれ]の言葉[ことば]へと変換[へんか]する作業[さぎょう]を通して、思考[しこう]そのものを更新[こうしん]し続けることではないだろうか。"
    ],
    translation: [
      "To say that translation is the act of carrying the original text over into another language would satisfy everyone. But is such a transfer really possible? A language is nothing other than the history and sensibility of the community that uses it, congealed into form. The resonances that lodge only in the source language, the tension where two meanings strain against each other — even consummate skill cannot carry these across in full. Hence translation is an act that constantly wavers between fidelity and creation, and it is not permitted to choose one of them alone.",
      "Translation therefore cannot help containing a kind of betrayal, for details of the original must be trimmed, conceded, and at times supplemented. Many theories of translation lament this fact, but seen the other way around, the traces of that betrayal are the very wellspring of a creativity unique to translation. A fine translation does not conceal the gulf lying between source and target; through that gulf it conveys to the reader the atmosphere of a different world. Confronted with what cannot be translated, the translator is thrust face to face with the poverty of one's own language. History proves that the posture of refusing to flee that suffering and instead reforging the language itself is what has brought new vocabulary and expression to the receiving tongue.",
      "Translation thus harbors a paradox: it stands under the sway of the original, yet it only comes into being by escaping that sway. When the original remains dead letters, translation breathes life into it and sends it journeying to another age, another land. Yet it is equally true that things are lost along that journey. Translation, one might say, is the honest resignation of an art that, knowing what it will lose, tries to carry across only what matters most. To demand perfect equivalence is a futile endeavor; what we ought to do is to keep renewing thought itself through the labor of touching ideas that lie outside our own language and converting them into our own words."
    ],
    questions: [
      {
        q: "Why does the author claim perfect transfer of the original text is impossible?",
        choices: ["Languages are merely arbitrary codes with no history", "A language congeals the history and sensibility of its community, so resonances proper to the source cannot be carried fully", "Translators lack formal training", "Original texts are always deliberately ambiguous"],
        answerIndex: 1,
        explanation: "Paragraph one argues a language is 「共同体の歴史と感覚が凝り固まったものに他ならない」, so its unique resonances (原語にのみ宿る響き) cannot be transported completely."
      },
      {
        q: "What does the author call the wellspring of creativity unique to translation?",
        choices: ["Faithful adherence to grammar rules", "The translator's anonymity", "The traces of the 'betrayal' — trimming, conceding, and supplementing the original", "A preference for archaic vocabulary"],
        answerIndex: 2,
        explanation: "Paragraph two states 「裏切りの跡こそが、翻訳ならではの創造性の源なのである」."
      },
      {
        q: "What paradox does paragraph three identify in translation?",
        choices: ["It is creative and destructive at random", "It stands under the original's sway yet only succeeds by escaping that sway", "It preserves everything while adding nothing", "It serves readers but ignores authors"],
        answerIndex: 1,
        explanation: "The paragraph describes translation as 「原文の支配下にあると同時に、そこから抜け出ることによってのみ成立するという逆説」."
      },
      {
        q: "What attitude toward the impossibility of perfect equivalence does the author finally recommend?",
        choices: ["Insisting on literal word-for-word accuracy", "Abandoning the translation of poetry altogether", "Knowing what will be lost, carrying across only what matters most, and renewing one's thought through translation", "Leaving translation entirely to machines"],
        answerIndex: 2,
        explanation: "Translation is called 「失うことを承知の上で、最も大切なものだけを運ぼうとする、誠実な諦めの技術」, and perfect equivalence is rejected as futile."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-53 — Urban anonymity and human freedom
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-53",
    title: "大都会[だとかい]の匿名性[とくめいせい]と人間[にんげん]の自由[じゆう]",
    titleReading: "だとかいのとくめいせいとにんげんのじゆう",
    level: "N1",
    summary: "An essay weighing how urban anonymity liberates the individual from communal surveillance while exacting the price of loneliness and thinned human bonds.",
    estMinutes: 8,
    tags: ["society", "urban life", "modernity"],
    body: [
      "田舎[いなか]に暮[く]らす人々[ひとびと]は、互[たが]いに顔[かお]を知[し]り尽[つ]くした関係[かんけい]のなかで生[い]きている。誰[だれ]が今[いま]どこで何[なに]をしているかは、村[むら]の空気[くうき]そのものとして共有[きょうゆう]され、それが暗黙[あんもく]の規範[きはん]として働[はたら]く。他方[たほう]、大都会[だとかい]では、擦[す]れ違[ちが]う人々の大半[たいはん]は名前[なまえ]すら知[し]らぬまま、一生[いっしょう]に一度[いちど]きりの交差[こうさ]を果[は]たして消[き]えてゆく。この匿名[とくめい]の海[うみ]のなかでは、行動[こうどう]は誰[だれ]の視線[しせん]にも捉[とら]えられない。言[い]い換[か]えれば、都会人[とかいじん]は共同体の監視[かんし]から逃[のが]れ、素[すが]顔[お]を露[あらわ]にせずに済[す]む自由[じゆう]を手[て]にしているのである。",
      "しかし、この自由は無償[むしょう]ではない。恒常的[こうじょうてき]に他人の目[め]から逃[のが]れられるということは、同時[どうじ]に、助[たす]けを求[もと]めたいときに頼[たよ]るべき顔が周[まわ]りに存在[そんざい]しないということを意味[いみ]する。擦れ違いの連続[れんぞく]のなかで育[そだ]つのは、煩[わずら]わしい人間関係[にんげんかんけい]から解放[かいほう]された喜[よろこ]びであると同時に、誰[だれ]にも属[ぞく]しない孤独[こどく]である。都会の匿名性とは、見知[みし]らぬ他人を安全[あんぜん]に通行[つうこう]させる仕組[しくみ]であるが、その仕組が巧妙[こうみょう]であればあるほど、人と人との繋[つな]がりは細[ほそ]く、脆[もろ]くなってゆく。挨拶[あいさつ]すら省[しょう]略[りゃく]された擦れ違いの連鎖[れんさ]のなかで、我々は他者の気配[けはい]そのものを遠[とお]いものと感[かん]じるように慣[な]らされてしまう。",
      "とは言[い]え、匿名性を一方的[いっぽうてき]に断罪[だんざい]することもまた正当[せいとう]ではあるまい。名字[みょうじ]と顔と過去[かこ]が結[むす]び付[つ]いた世界でしか生きられない人間は、共同体の規範から逸脱[いつだつ]する自由を持[も]たない。都会ならではの自由とは、無名[むめい]のうちに新[あたら]しい自分を試[ため]す自由であり、出自[しゅつじ]を問[と]われずに人と出会[であ]う自由である。問題[もんだい]は、その自由を保障[ほしょう]する仕組みが、他者への無関心[むかんしん]を美徳のように見[み]せる点[てん]にある。見知らぬ他人のためにどんな小[ちい]さな親切[しんせつ]も惜[お]しまない、そうした都市[とし]の文化が育[はぐく]まれるとき、匿名の海は孤独の海ではなく、はじめて人間の集[しゅう]まりとして呼吸[こきゅう]を始[はじ]めるのである。"
    ],
    translation: [
      "In the countryside, people live within relationships in which they know each other's faces thoroughly. Who is now doing what and where is shared as the very air of the village, and it works as an implicit norm. In the great city, by contrast, most of the strangers one passes remain unknown even by name, performing a single crossing of paths that will never be repeated before vanishing. In this sea of anonymity, one's actions are caught by no one's gaze. In other words, city dwellers have gained the freedom to escape the community's surveillance and to pass without exposing their bare face.",
      "Yet this freedom is not without cost. To be perpetually free of others' eyes means, at the same time, that when you need help there are no familiar faces around to rely upon. What grows out of the endless chain of passing strangers is joy of liberation from bothersome human ties, and at the same time a loneliness that belongs to no one. Urban anonymity is a device for letting unknown strangers pass each other safely, but the more skillful that device becomes, the thinner and more fragile the bonds between people grow. Within chains of passing without even a greeting, we are trained to feel even the presence of others as something distant.",
      "Even so, condemning anonymity one-sidedly would hardly be justified. A human who can live only in a world where names, faces, and histories are bound together has no freedom to deviate from communal norms. The freedom unique to the great city is the freedom to try on a new self while nameless, and the freedom to meet people without one's origins being questioned. The problem lies in the fact that the mechanism guaranteeing that freedom makes indifference to others look like a virtue. When a city culture takes root in which no small kindness for an unknown stranger is begrudged, the sea of anonymity at last begins to breathe as a gathering of human beings."
    ],
    questions: [
      {
        q: "How is the village's knowledge of its members characterized in paragraph one?",
        choices: ["As oppressive government propaganda", "As shared air that functions as an implicit norm", "As irrelevant to daily behavior", "As a modern invention"],
        answerIndex: 1,
        explanation: "The paragraph says knowledge of everyone's doings is 「村の空気そのものとして共有され、暗黙の規範として働く」."
      },
      {
        q: "What is the 'cost' of urban freedom from surveillance, according to paragraph two?",
        choices: ["Higher rents and living expenses", "Loss of employment opportunities", "No familiar faces to rely on when help is needed, and a loneliness that belongs to no one", "Constant danger from strangers"],
        answerIndex: 2,
        explanation: "Paragraph two: freedom from others' eyes means 「助けを求めたいときに頼るべき顔が周りに存在しない」 and a loneliness 「誰にも属しない」."
      },
      {
        q: "What does the author call 'the freedom unique to the great city'?",
        choices: ["The freedom to try on a new self anonymously and to meet others without being questioned about one's origins", "The freedom to disobey laws", "The freedom from all labor", "The freedom to ignore communal norms entirely"],
        answerIndex: 0,
        explanation: "Paragraph three defines it as 「無名のうちに新しい自分を試す自由」「出自を問われずに人と出会う自由」."
      },
      {
        q: "Under what condition does the sea of anonymity begin to breathe as a human gathering?",
        choices: ["When surveillance is abolished entirely", "When greeting strangers becomes mandatory", "When everyone returns to the countryside", "When a city culture takes root in which kindness to unknown strangers is not begrudged"],
        answerIndex: 3,
        explanation: "The final sentence: 「見知らぬ他人のためにどんな小さな親切も惜しまない、そうした都市の文化が育まれるとき」 the sea of anonymity begins to breathe as a human gathering."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-54 — The future of print media
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-54",
    title: "紙[かみ]は死[し]なず——活字[かつじ]文化[ぶんか]の未来[みらい]",
    titleReading: "かみはしなずかつじぶんかのみらい",
    level: "N1",
    summary: "An editorial arguing that print will not die: paper's materiality, fixed pages, and handwritten traces sustain a deep reading that screens cannot reproduce.",
    estMinutes: 8,
    tags: ["media", "culture", "technology"],
    body: [
      "電子書籍[でんししょせき]の普及[ふきゅう]を前[まえ]に、紙[かみ]媒体[ばいたい]の衰退[すいたい]を宣言[せんげん]する論[ろん]は少[すく]なくない。確[たし]かに、大量[たいりょう]の情報を即時[そくじ]に検索[けんさく]できる電子端末[でんしたんまつ]の利便性[りべんせい]は、紙には真似[まね]できない。山間[さんかん]部[ぶ]の学校[がっこう]に一冊[いっさつ]の本[ほん]を届[とど]けるのに、物理的[ぶつりてき]な運搬[うんぱん]という膨大[ぼうだい]な手間[てま]が必要[ひつよう]だった時代[じだい]は、事実[じじつ]として終[お]わった。しかし、その利便性をもってしても、紙の本が担[にな]ってきた役割[やくわり]をすべて代替[だいたい]できたとは言[い]い難[がた]い。電子化[でんしか]が照[て]らしているのは、紙の効率[こうりつ]の低[ひく]さであって、紙の存在[そんざい]理由[りゆう]ではないからである。",
      "紙の本は、手[て]に取[と]ったときの質感[しっかん]と重[おも]み、ページをめくる触感[しょっかん]によって、読書[どくしょ]を身体[しんたい]的[てき]な経験[けいけん]に変[か]える。ページ番号[ばんごう]と行間[ぎょうかん]という固定[こてい]された地図[ちず]の上[うえ]を往復[おうふく]し、前[まえ]のページへ戻[もど]って読み直[なお]すという動作[どうさ]の反復[はんぷく]は、深[ふか]い読[よ]みを生[う]む思考の停滞[ていたい]を許[ゆる]す。情報の流[なが]れが速[はや]すぎる画面[がめん]では立[た]ち止[ど]まることが難[むずか]しいのに対[たい]し、紙は読者に立ち止まることを積極的[せっきょくてき]に促[うなが]す。さらに言[い]えば、余白[よはく]への書[か]き込みは、読者の思考の履歴[りれき]そのものを、その一冊に刻[きざ]み込む。印刷[いんさつ]された文字と読者の肉筆[にくひつ]とを同[おな]じ平面[へいめん]に共存[きょうぞん]させ、一冊の本をその読者だけの記憶装置[きおくそうち]へと変える——紙ならではのこの性質[せいしつ]は、端末上[じょう]の注釈[ちゅうしゃく]機能[きのう]には再現[さいげん]できない。",
      "もちろん、紙の本が所有[しょゆう]の対象[たいしょう]であり続[つづ]けたことは、見落[みお]としてはならない。書き込みや黄[き]ばみをまとった一冊は、そのまま家族[かぞく]の記憶となり、世代[せだい]から世代へ引[ひ]き継[つ]がれてきた。電子[でんし]ファイルは端末の故障[こしょう]と共[とも]に消[き]えることがあるが、紙は電力[でんりょく]を要[よう]せず、数十年[すうじゅうねん]を経[へ]てなお読める。いずれにせよ、活字文化の未来[みらい]は、紙か電子かという二者択一[にしゃたくいつ]の問題[もんだい]ではなく、両者[りょうしゃ]がそれぞれの長所[ちょうしょ]を深[ふか]め合[あ]う関係[かんけい]として構想[こうそう]されるべきであろう。情報の検索と流通[りゅうつう]を電子に委[ゆだ]ね、じっくりと読み込み、書き込み、語り継[かたりつ]ぐ営みを紙に任[まか]せる。そうした役割分担[やくわりぶんたん]こそが、紙を葬[ほう]るのではなく、紙の本質[ほんしつ]を生[い]かす道[みち]に他[ほか]ならない。"
    ],
    translation: [
      "With the spread of e-books, few voices fail to proclaim the decline of print media. True, the convenience of electronic terminals, which can search vast amounts of information instantly, is beyond paper's imitation. The era in which enormous physical labor of transport was needed to deliver a single book to a school deep in the mountains has, as fact, ended. Yet even with all that convenience, it is hard to say that paper's role has been fully replaced, for what digitization illuminates is the inefficiency of paper, not the reason for its existence.",
      "The printed book, through the texture and weight felt in the hand and the touch of turning pages, turns reading into a bodily experience. The repeated motion of moving back and forth over the fixed map of page numbers and lines, returning to earlier pages to reread, permits the stagnation of thought that produces deep reading. Whereas on a screen whose flow is too fast it is difficult to stop, paper actively urges the reader to stop. Moreover, marginalia inscribe the history of a reader's thought into that single volume itself — printed text and the reader's handwriting coexisting on the same plane, making the book a memory device belonging to that reader alone. This quality unique to paper cannot be reproduced by a terminal's annotation function.",
      "Of course, we must not overlook that the printed book has continued to be an object of possession. A single volume bearing marginalia and yellowed stains becomes, as it is, a family's memory, handed down from generation to generation. Electronic files can vanish with a broken device, while paper needs no electricity and remains legible after decades. In any case, the future of print culture should be conceived not as an either-or problem of paper versus digital but as a relationship in which each deepens the other's strengths. Entrust the searching and circulation of information to the electronic, and the labor of reading closely, writing in, and passing down to paper. Such a division of roles is nothing other than the path that keeps paper's essence alive rather than burying paper."
    ],
    questions: [
      {
        q: "Why does the author say digitization has not fully replaced paper's role?",
        choices: ["Because paper is cheaper than devices", "Because digitization exposes paper's inefficiency, not its reason for existence", "Because e-books are unavailable in rural areas", "Because older readers refuse technology"],
        answerIndex: 1,
        explanation: "Paragraph one closes: 「電子化が照らしているのは、紙の効率の低さであって、紙の存在理由ではないからである」."
      },
      {
        q: "What does deep reading require that screens tend to obstruct, according to paragraph two?",
        choices: ["Faster scrolling", "Annotated editions", "The stagnation of thought permitted by paper's fixed map and the repeated motion of returning and rereading", "Silent reading rooms"],
        answerIndex: 2,
        explanation: "The paragraph links the 反復 of rereading over a 固定された地図 to 「深い読みを生む思考の停滞を許す」, which fast screens obstruct."
      },
      {
        q: "What is described as 'a memory device belonging to that reader alone'?",
        choices: ["A single volume with printed text and the reader's handwriting on the same plane", "A terminal's cloud backup", "A library card catalog", "A digital archive"],
        answerIndex: 0,
        explanation: "Paragraph two: marginalia make 「一冊の本をその読者だけの記憶装置へと変える」, a quality unique to paper."
      },
      {
        q: "What division of roles does the author propose for the future of print culture?",
        choices: ["Paper for searching, digital for close reading", "Print exclusively for children, digital for adults", "Abolishing print entirely", "Entrust searching and circulation to digital; entrust close reading, marginalia, and transmission to paper"],
        answerIndex: 3,
        explanation: "The final paragraph proposes 「検索と流通を電子に委ね、じっくりと読み込み、書き込み、語り継ぐ営みを紙に任せる」."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-55 — The aesthetics of imperfection
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-55",
    title: "不完全[ふかんぜん]さの美学[びがく]",
    titleReading: "ふかんぜんさのびがく",
    level: "N1",
    summary: "An essay on how kintsugi and the irregularities of handmade things disclose time and humanity, defending imperfection against the tyranny of flawlessness.",
    estMinutes: 7,
    tags: ["aesthetics", "craft", "culture"],
    body: [
      "近代[きんだい]の工業[こうぎょう]が生[う]み出[だ]した製品[せいひん]は、規格[きかく]に合致[がっち]することを最[さい]上[じょう]の価値[かち]とした。寸法[すんぽう]も色[いろ]も均一[きんいつ]で、どこに置[お]いても同[おな]じ顔[かお]を見[み]せる。それに対[たい]して、手作[てづく]りの器[うつわ]には、釉[うわ]薬[ぐすり]のかかり具合[ぐあい]による焼[や]きむらや、微妙[びみょう]な歪[ゆが]みがつきものである。かつてそうした不安定[ふあんてい]さは、職人[しょくにん]の技[わざ]の未熟[みじゅく]さを示[しめ]すものと見[み]なされがちだったが、よく考[かんが]えてみれば、それは人間の手の仕事[しごと]であることを証[しょう]明[めい]する何[なに]かに他[ほか]ならない。機械[きかい]にできない歪みがあるということは、そこに機械に存在[そんざい]しない時間[じかん]と身体[しんたい]が介入[かいにゅう]しているということである。",
      "この感覚[かんかく]を極[きわ]めたのが、破損[はそん]した器を漆[うるし]で継[つ]ぎ、金[きん]で装飾[そうしょく]する金継ぎ[きんつぎ]である。欠[か]けたり割[わ]れたりしたことは隠[かく]されることなく、逆[ぎゃく]に金属[きんぞく]の輪郭[りんかく]によって際立[きわだ]って見える。欠陥[けっかん]を補[おぎな]いながら同時[どうじ]にそれを記録[きろく]するというこの技法[ぎほう]は、傷跡[きずあと]を過去[かこ]の汚点[おてん]として抹消[まっしょう]するのではなく、器の生涯[しょうがい]の一部[いちぶ]として称[たた]える。ここには、完全[かんぜん]無欠[むけつ]の状態[じょうたい]だけを価値と見なす発想[はっそう]への静[しず]かな反逆[はんぎゃく]がある。器は使[つか]われるうちに傷[きず]つき、古[ふる]くなり、やがては壊[こわ]れる。その移[うつ]ろいごとに味[あじ]わいを深[ふか]める、という発想こそ、日本[にほん]の美意識[びいしき]の核心[かくしん]をなしている。",
      "不完全さの美学は、人間の営[いとな]みがすべて未完[みかん]であるという事実[じじつ]の、最[もっとも]も深[ふか]いところからの承認[しょうにん]である。完璧[かんぺき]を求[もと]め続[つづ]ける社会[しゃかい]は、失敗[しっぱい]を恥[はじ]として隠す社会でもあるが、欠けを生[い]かす社会は、失敗ごとに学び、修復[しゅうふく]の過程[かてい]そのものを物語[ものがたり]として語[かた]ることができる。完全なものは時間の外[そと]にあり、変化[へんか]しないが、不完全なものは変化し、変化の履歴[りれき]を身[み]にまとう。言[い]うなら、金継ぎの器は、壊れたことを隠さないからこそ、壊れた後[あと]も生き続[つづ]けるのである。無数[むすう]の規格品[きかくひん]が生産[せいさん]され、消費[しょうひ]され、廃棄[はいき]される時代にあって、手の跡[あと]と傷とを抱[かか]えて生き続ける物の在[あ]り方[かた]は、我々が何[なに]を大切にすべきかを、静かに問[と]いかけている。"
    ],
    translation: [
      "The products that modern industry created took conformity to specification as the highest value. Dimensions and colors are uniform; wherever placed, they show the same face. Handmade vessels, by contrast, inevitably carry uneven firing from the way the glaze took and subtle warping. Such instability was once readily regarded as a sign of the artisan's immature skill, but on closer thought it is nothing other than something that proves the work was done by human hands. That there are warpings a machine cannot make means that a time and a body the machine does not possess have intervened there.",
      "The sense carried to its extreme is kintsugi, mending a broken vessel with lacquer and adorning it with gold. The chipping and cracking are not hidden; on the contrary, they stand out framed in metal. This technique, which repairs the defect while at the same time recording it, does not erase the scar as a past stain but celebrates it as part of the vessel's life. Within it lies a quiet rebellion against the idea that only a flawless state has value. A vessel is used, scarred, aged, and at last broken. The idea that it deepens its flavor with each of these shifts forms the core of Japanese sensibility toward beauty.",
      "The aesthetic of imperfection is a recognition, from the deepest place, of the fact that all human endeavor is unfinished. A society that endlessly demands perfection is also a society that hides failure as shame, whereas a society that makes use of chips and cracks can learn from each failure and tell the process of repair itself as a story. The perfect stands outside time and does not change; the imperfect changes and wears its history upon itself. To put it plainly, a kintsugi vessel continues to live after being broken precisely because it does not hide that it broke. In an age when countless standard products are produced, consumed, and discarded, the way of being of things that keep living while bearing handprints and scars quietly asks us what we ought to treasure."
    ],
    questions: [
      {
        q: "What does the author say machine-made uniformity cannot include?",
        choices: ["Precise measurements", "The intervention of human time and body", "International standards", "Decorative patterns"],
        answerIndex: 1,
        explanation: "Paragraph one ends: 「機械に存在しない時間と身体が介入している」, which the machine's uniformity excludes."
      },
      {
        q: "How does kintsugi treat a vessel's damage?",
        choices: ["It hides cracks under new glaze", "It discards broken vessels and replaces them", "It repairs the defect while recording it, letting scars stand out in gold", "It blames the artisan for carelessness"],
        answerIndex: 2,
        explanation: "Paragraph two: kintsugi 「欠陥を補いながら同時にそれを記録する」 and lets the scars 「金属の輪郭によって際立って見える」."
      },
      {
        q: "What contrast between the perfect and the imperfect does paragraph three draw?",
        choices: ["The perfect is cheaper to produce", "The perfect stands outside time, while the imperfect changes and wears its history", "The perfect is more emotional than the imperfect", "The imperfect is always more valuable economically"],
        answerIndex: 1,
        explanation: "The paragraph contrasts: 「完全なものは時間の外にあり、変化しないが、不完全なものは変化し、変化の履歴を身にまとう」."
      },
      {
        q: "Why does the kintsugi vessel 'continue to live after being broken'?",
        choices: ["Because lacquer is stronger than ceramic", "Because museums collect such pieces", "Because gold prevents further damage", "Because it does not hide that it broke — the acceptance itself lets it live on"],
        answerIndex: 3,
        explanation: "The paragraph states 「壊れたことを隠さないからこそ、壊れた後も生き続けるのである」."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-56 — AI and creativity
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-56",
    title: "人工知能[じんこうちのう]は創造[そうぞう]するか",
    titleReading: "じんこうちのうはそうぞうするか",
    level: "N1",
    summary: "A critical essay questioning whether AI output counts as creation, and relocating creativity in the responsibility and attitude of the human who judges and rewrites the machine's proposals.",
    estMinutes: 8,
    tags: ["technology", "philosophy", "AI"],
    body: [
      "人工知能[じんこうちのう]が膨大[ぼうだい]なデータを学習[がくしゅう]し、精緻[せいち]な文章[ぶんしょう]や画像[がぞう]を生[う]み出[だ]すようになった今[いま]、「創造[そうぞう]とは何[なに]か」という問[と]いが改[あらた]めて突[つ]きつけられている。既存[きそん]の作品[さくひん]を参照[さんしょう]し、そのパターンを組み替[くみか]えて新しいものを出力[しゅつりょく]する——これを創造と呼[よ]ぶべきかどうかは、実[じつ]は古[ふる]くからの論点[ろんてん]である。人間の創造も、決[けっ]して無[む]からの発[はっ]想[そう]ではない。先人[せんじん]の作品を読み、模倣[もほう]し、失敗[しっぱい]を重[かさ]ねた経験[けいけん]の蓄積[ちくせき]の上[うえ]に、はじめて「新[あたら]しい」ものは立[た]ち現[あらわ]れる。そう見[み]れば、機械[きかい]の学習と人間の学習との差[さ]は、種類[しゅるい]の違[ちが]いというより程度[ていど]の違[ちが]いであるかのようにも思[おも]える。",
      "しかし、両者[りょうしゃ]には決定的[けっていてき]な差がある。機械は、自[みずか]らが何[なに]を為[な]しているかについての自覚[じかく]を持[も]たず、その出力に責任[せきにん]を負[ふ]う主体[しゅたい]がそこにいないことである。創造には、約束[やくそく]を破[やぶ]る勇気[ゆうき]、受[う]け身[み]では得[え]られない苦[くる]しみの経験、そして何[なに]より、その行為[こうい]に自分の名前を刻[きざ]む意志[いし]が要[い]る。機械の提案[ていあん]がいかに精緻であろうとも、それを採用[さいよう]し、修正[しゅうせい]し、責任を引[ひ]き受[う]けるのは人間である。ならば、人工知能の台頭[とうとう]は創造性[そうぞうせい]を駆[く]逐[ちく]するのではなく、創造の条件[じょうけん]を露[あらわ]にする鏡[かがみ]である、と言[い]うことができよう。誰[だれ]でもが流[なが]すことができる文章を量[りょう]産[さん]する時代にあって、価値を持つのは、機械には生成[せいせい]できない、自らの経験と責任に裏[うら]付[づ]けられた言葉だけである。",
      "むしろ我々は、人工知能の出力を目[め]の前[まえ]にして、これまで「創造的[そうぞうてき]」と呼[よ]んできたものの生[なま]ぬるさに気付[きづ]かずにはおかないだろう。型[かた]にはまった表現[ひょうげん]を繰[く]り返[かえ]していただけの仕事は、機械に取[と]って代[か]わられる日[ひ]が来[く]る。それは嘆[なげ]くべきことではなく、むしろ人間の側[がわ]に、表現の水準[すいじゅん]を引[ひ]き上[あ]げる調整[ちょうせい]を余儀[よぎ]なくされる契機[けいき]である。道具[どうぐ]が歴史[れきし]を変[か]えてきたように、この道具もまた、使[つか]う者の側を変える。重要[じゅうよう]なのは、機械に敵対[てきたい]するのでも、無条件[むじょうけん]に委[ゆだ]ねるのでもない中間[ちゅうかん]の態度[たいど]、すなわち、機械の出力を出発点[しゅっぱつてん]としながらも、それを自分の経験で検証[けんしょう]し、責任を持[も]って書き換[か]えるという作法[さほう]である。創造性とは、道具の性能[せいのう]ではなく、こうした態度の名前である、とまで言[い]ってよいのではないか。"
    ],
    translation: [
      "Now that artificial intelligence learns from vast quantities of data and produces refined prose and images, the question 'what is creation?' has been thrust upon us anew. To consult existing works, recombine their patterns, and output something new — whether this deserves the name of creation is, in fact, an old point of dispute. Human creation, too, is by no means an inspiration from nothing. Only on the accumulated experience of reading predecessors' works, imitating them, and piling up failures does the 'new' first make its appearance. Seen that way, the difference between machine learning and human learning can almost seem a difference of degree rather than of kind.",
      "Yet there is a decisive difference between the two: the machine has no awareness of what it is doing, and no subject bearing responsibility for its output exists there. Creation demands the courage to break promises, the experience of suffering that passivity cannot yield, and above all the will to carve one's own name into the act. However refined the machine's proposal may be, it is a human being who adopts it, revises it, and takes on the responsibility. One may therefore say that the rise of AI does not drive out creativity but is a mirror that exposes the conditions of creation. In an age when anyone can mass-produce serviceable prose, what retains value is only language backed by one's own experience and responsibility, which the machine cannot generate.",
      "Rather, facing the output of AI, we cannot help noticing the blandness of what we have hitherto called 'creative.' Work that merely repeated formulaic expression will one day be superseded by machines. That is not to be lamented; rather it is an occasion that compels the human side to adjust, raising the standard of expression. As tools have changed history, this tool too will change the side that uses it. What matters is an attitude in between neither opposing the machine nor surrendering to it unconditionally — namely, taking the machine's output as a starting point while verifying it through one's own experience and rewriting it responsibly. One might go so far as to say that creativity is not the name of a tool's performance but the name of such an attitude."
    ],
    questions: [
      {
        q: "Why does the author say the difference between human and machine creation may seem one of degree?",
        choices: ["Because machines copy human brains directly", "Because human creation also builds on imitation, failure, and accumulated experience rather than arising from nothing", "Because both use the same software", "Because machines are trained only on human failures"],
        answerIndex: 1,
        explanation: "Paragraph one: human creation is 「無からの発想ではない」 and rests on 「模倣し、失敗を重ねた経験の蓄積」."
      },
      {
        q: "What is identified as the decisive difference between the two?",
        choices: ["The cost of electricity", "The beauty of the results", "The speed of output", "The machine's lack of awareness of, and lack of a responsible subject for, what it produces"],
        answerIndex: 3,
        explanation: "Paragraph two names 「自覚を持たず、責任を負う主体がそこにいないこと」 as the 決定的な差."
      },
      {
        q: "How is the rise of AI characterized in relation to creativity?",
        choices: ["As a mirror exposing the conditions of creation, not as the expulsion of creativity", "As the end of all human writing", "As proof that imitation was never part of art", "As a temporary fashion"],
        answerIndex: 0,
        explanation: "Paragraph two: 「人工知能の台頭は創造性を駆逐するのではなく、創造の条件を露にする鏡である」."
      },
      {
        q: "What attitude toward machine output does the author finally recommend?",
        choices: ["Unconditional trust in machine output", "Taking it as a starting point while verifying it through one's own experience and rewriting it responsibly", "Complete rejection of AI tools", "Delegating both drafting and responsibility to machines"],
        answerIndex: 1,
        explanation: "Paragraph three recommends the middle attitude: 「出力を出発点としながらも、それを自分の経験で検証し、責任を持って書き換える作法」."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-57 — Memory in the digital age
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-57",
    title: "デジタル時代[じだい]の記憶[きおく]の行方[ゆくえ]",
    titleReading: "でじたるじだいのきおくのゆくえ",
    level: "N1",
    summary: "An essay on outsourcing memory to devices: recorded images fix the past while living recollection fades, and the right to forget may be what keeps memory human.",
    estMinutes: 7,
    tags: ["technology", "memory", "society"],
    body: [
      "写真[しゃしん]を撮[と]り、音声[おんせい]を録音[ろくおん]し、文章[ぶんしょう]を保存[ほぞん]する。かつては脳[のう]のうちに留[とど]めておくしかなかった記憶[きおく]を、我々[われわれ]は今[いま]、外部[がいぶ]の装置[そうち]へ次々[つぎつぎ]と委[ゆだ]ねている。この変化[へんか]を単[たん]なる便利[べんり]さの問題[もんだい]として片付[かたづ]けるのは早計[そうけい]であろう。記憶を機械[きかい]に預[あず]けるということは、忘[わす]れるという行為[こうい]が生活[せいかつ]から徐々[じょじょ]に締[し]め出[だ]されてゆくということに他[ほか]ならない。そして忘れることが減[へ]れば、記憶のあり方[かた]もまた変[か]わらざるを得[え]ないのである。",
      "記憶が写真や録音の形[かたち]で完全[かんぜん]に残[のこ]る社会[しゃかい]では、回想[かいそう]という営[いとな]みが変[へん]質[しつ]する。人間の記憶は、思[おも]い出[だ]されるたびに編集[へんしゅう]され、現在[げんざい]の自分[じぶん]に合[あ]わせて都合[つごう]よく歪[ゆが]められる生[なま]もの[もの]である。それゆえ、人[ひと]は過去[かこ]を語[かた]るとき、常に少[すこ]し嘘[うそ]を混[ま]ぜてしまうのだが、その歪みこそが、語りの温[あたた]かみを形作[かたちづく]っていた。これに対[たい]して、記録された映像[えいぞう]は変[か]わらない。再現[さいげん]されるたびに同[おな]じ影[かげ]を落[おと]とし、語り手[て]の現在を映[うつ]さない。記録が記憶を代表[だいひょう]するようになれば、我々は過去について語ることそのものを、かつてよりずっと稀[まれ]にしか行[おこな]わなくなるかもしれない。",
      "忘却[ぼうきゃく]を完全に排除[はいじょ]できるとしたら、それは幸福[こうふく]なのか。確[たし]かに、失[うしな]いたくない記憶が散逸[さんいつ]する恐[おそ]れは減る。しかし、忘れることによってのみ可能[かのう]になる営みがある。赦[ゆる]すこと、新[あたら]しく始[はじ]めること、そして過去に縛[しば]られずに未来[みらい]を構想[こうそう]することである。完全に記録された過去は、いつでも取[と]り出[だ]され、争[あらそ]いの材料[ざいりょう]として突[つ]きつけられる。記憶の完全保持[ほじ]とは、実[じつ]は過去からの絶[ぜつ]えざる請求[せいきゅう]に他ならない。手紙[てがみ]を焼[や]き、日記[にっき]を処分[しょぶん]するという行為が、かつて人々[ひとびと]の自由を守[まも]っていたことを思[おも]えば、デジタル時代の記憶技術[ぎじゅつ]がもたらすのは、単なる利便[りべん]ではなく、忘れる権利[けんり]をめぐる新[しん]たな倫理[りんり]の問[と]いなのだ、と言[い]うべきであろう。"
    ],
    translation: [
      "We photograph, record voices, and save texts. Memories that once had no choice but to remain within the brain we now hand over, one after another, to external devices. To dismiss this change as a mere matter of convenience would be premature. To entrust memory to machines is nothing other than the act of forgetting being gradually shut out of daily life. And if forgetting decreases, the very shape of memory cannot help changing as well.",
      "In a society where memory remains completely as photographs and recordings, the activity of recollection changes its nature. Human memory is a living thing, edited each time it is recalled and conveniently warped to fit the present self. Therefore, when people tell of the past they always mix in a little falsehood, and it is precisely that distortion which shaped the warmth of the telling. Recorded images, by contrast, do not change. Each time they are replayed they cast the same shadow and do not reflect the narrator's present. If records come to stand in for memory, we may come to speak about the past far more rarely than before.",
      "If forgetting could be excluded entirely, would that be happiness? To be sure, the fear of losing precious memories to dispersal would diminish. Yet there are endeavors that become possible only through forgetting: forgiving, beginning anew, and conceiving a future unbound by the past. A past recorded in full can be taken out at any time and thrust forward as material for dispute. The complete retention of memory is, in truth, nothing other than a ceaseless demand from the past. If we recall that burning letters and disposing of diaries once guarded people's freedom, we should say that what the memory technologies of the digital age bring is not mere convenience but a new ethical question concerning the right to forget."
    ],
    questions: [
      {
        q: "Why is dismissing memory outsourcing as mere convenience 'premature'?",
        choices: ["Because devices are too expensive", "Because forgetting itself is gradually shut out of life, changing the very shape of memory", "Because photo quality keeps declining", "Because brains work faster than machines"],
        answerIndex: 1,
        explanation: "Paragraph one: 「忘れるという行為が生活から徐々に締め出されてゆく」, and then 「記憶のあり方もまた変わらざるを得ない」."
      },
      {
        q: "What contrast does paragraph two draw between human memory and records?",
        choices: ["Human memory is accurate; records are unreliable", "Records are warmer than memory", "Human memory is edited and warped toward the present self, while records replay the same image and never reflect the narrator's present", "Records cannot be shared with others"],
        answerIndex: 2,
        explanation: "The paragraph contrasts living memory 「思い出されるたびに編集され…歪められる」 with recorded images that 「変わらない」「語り手の現在を映さない」."
      },
      {
        q: "What does the author identify as possible 'only through forgetting'?",
        choices: ["Forgiving, beginning anew, and conceiving a future unbound by the past", "Learning languages faster", "Storing more photographs", "Winning legal disputes"],
        answerIndex: 0,
        explanation: "Paragraph three: 「忘れることによってのみ可能になる営みがある。赦すこと、新しく始めること、そして…未来を構想することである」."
      },
      {
        q: "What is 'the complete retention of memory' said to be, in truth?",
        choices: ["A guarantee of happiness", "A technical impossibility", "A form of artistic creation", "A ceaseless demand from the past"],
        answerIndex: 3,
        explanation: "The paragraph states 「記憶の完全保持とは、実は過去からの絶えざる請求に他ならない」."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-58 — Language extinction
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-58",
    title: "消[しょう]えゆく言語[げんご]と失[うしな]われる世界[せかい]",
    titleReading: "しょうゆくげんごとうしなわれるせかい",
    level: "N1",
    summary: "A feature essay on language death: each lost tongue erases a unique way of classifying the world, and true preservation demands social conditions that keep producing speakers, not dictionaries alone.",
    estMinutes: 8,
    tags: ["language", "culture", "diversity"],
    body: [
      "世界[せかい]で話[はな]されている言語[げんご]の数[かず]は、二十[にじゅう]世紀[せいき]末[まつ]の推定[すいてい]では六千[ろくせん]余[よ]と言[い]われたが、その大半[たいはん]は、今世紀[こんせい]のうちに消滅[しょうめつ]する運命[うんめい]にあるとされる。言語の死[し]は、生物[せいぶつ]の絶滅[ぜつめつ]とは異[こと]なり、音[おん]韻[いん]と語彙[ごい]と文法[ぶんぽう]を備[そな]えた体系[たいけい]が、話[はな]し手[て]がいなくなることによって一瞬[いっしゅん]にして失[うしな]われる現象[げんしょう]である。そして失われるのは、単[たん]なる伝達[でんたつ]の道具[どうぐ]ではない。それぞれの言語は、世界を切り分[わ]ける独自[どくじ]の分類[ぶんるい]を宿[やど]している。ある言語では雨[あめ]、霧[きり]、露[つゆ]が別々[べつべつ]の語[ご]として細[こま]かに名付[なづ]けられ、ある言語では親族[しんぞく]関係[かんけい]が我々の常識[じょうしき]では追[お]い付[つ]けない精度[せいど]で区分[くぶん]されている。言語が死[し]ねば、そうした世界観[せかいかん]そのものが沈黙[ちんもく]するのである。",
      "言語が消[き]える直接[ちょくせつ]の原因[げんいん]は、戦争[せんそう]でも疫病[えきびょう]でもなく、もっと静[しず]かなものだ。都市[とし]への移住[いじゅう]、共通語[きょうつうご]による学校教育[がっこうきょういく]、そして進学[しんがく]や就職[しゅうしょく]に有利[ゆうり]な言語へ親[おや]たちが乗[の]り換[か]える判断[はんだん]である。悪意[あくい]も搾取[さくしゅ]もない、一人[ひとり]ひとりの合理的[ごうりてき]な選択[せんたく]が積[つみ]重[かさ]なって、次世代[じせだい]への継承[けいしょう]を断[た]ち切[き]ってゆく。これを非難[ひなん]することはできない。母語[ぼご]を失[うしな]うことを嘆[なげ]くかたわら、親は子[こ]の明日[あした]を思[おも]って共通語を教[おし]える。問題[もんだい]は、その犠牲[ぎせい]が誰[だれ]によっても計算[けいさん]されないまま、膨大[ぼうだい]な数[かず]の世界観が無数[むすう]の小[ちい]さな沈黙として積[つ]み重なってゆく点[てん]にある。",
      "では、失われた言語は蘇[よみが]るのか。過去[かこ]の記述[きじゅつ]が充実[じゅうじつ]していれば、復活[ふっかつ]の種[たね]は残[のこ]る。実際[じっさい]、熱心[ねっしん]な記録[きろく]のおかげで話し手を失ったはずの言語が、後[のち]の世代によって学び直[なお]された例[れい]もある。しかし、辞書[じしょ]と文法書[ぶんぽうしょ]が残っても、その言語で歌[うた]い、冗談[じょうだん]を言[い]い、恋[こい]をし、怒[おこ]る共同体[きょうどうたい]が自動的[じどうてき]に復元[ふくげん]されるわけではない。言語は、それを使[つか]う人がいてこそ生きている。保全[ほぜん]とは、資料[しりょう]を冷凍保存[れいとうほぞん]することではなく、話し手を生[う]み出[だ]し続[つづ]ける社会条件[しゃかいじょうけん]を守[まも]ることである。多様性[たようせい]の価値[かち]を口[くち]にしながら、実際[じっさい]には便宜[べんぎ]だけを追[お]う我々の生活のあり方[かた]こそ、問[と]い直[なお]されるべきなのである。"
    ],
    translation: [
      "The number of languages spoken in the world was estimated at over six thousand at the end of the twentieth century, yet most are said to be destined to vanish within this century. The death of a language, unlike the extinction of a species, is the phenomenon whereby a system endowed with phonology, vocabulary, and grammar is lost in an instant because its speakers are gone. And what is lost is not a mere instrument of transmission. Each language harbors its own classification for dividing up the world. In one language rain, mist, and dew are finely named as separate words; in another, kinship is categorized with a precision our common sense cannot keep up with. When a language dies, that worldview itself falls silent.",
      "The direct cause of a language's disappearance is neither war nor epidemic but something far quieter: migration to the cities, schooling through the common language, and parents' decision to switch to whichever language is advantageous for advancement and employment. Not one of these choices is blameworthy: while lamenting the loss of the mother tongue, parents teach their children the common language out of concern for their tomorrow. The problem is that this sacrifice is calculated by no one, while an immense number of worldviews pile up as countless small silences.",
      "Can a lost language, then, be revived? If past documentation is thorough, seeds of revival remain. In fact, thanks to devoted recording, there are languages that had lost their speakers yet were relearned by later generations. But even if dictionaries and grammars remain, the community that sings, jokes, loves, and rages in that language is not automatically reconstructed. A language lives only where there are people who use it. Preservation is not freezing materials in cold storage; it is protecting the social conditions that keep producing speakers. It is our way of living — proclaiming the value of diversity while in practice pursuing convenience alone — that ought to be called into question."
    ],
    questions: [
      {
        q: "How does the death of a language differ from the extinction of a species, according to paragraph one?",
        choices: ["It happens gradually over centuries", "A whole system of phonology, vocabulary, and grammar is lost at once with its speakers", "It can always be reversed", "It never involves loss of vocabulary"],
        answerIndex: 1,
        explanation: "Paragraph one: 「音韻と語彙と文法を備えた体系が、話し手がいなくなることによって一瞬にして失われる現象」."
      },
      {
        q: "What does the author identify as the direct cause of language loss?",
        choices: ["War and epidemic disease", "Government bans", "Quiet, individually rational choices such as migration, schooling, and switching to advantageous languages", "Declining literacy"],
        answerIndex: 2,
        explanation: "Paragraph two: 「直接の原因は…もっと静かなものだ。都市への移住、共通語による学校教育、そして…乗り換える判断である」."
      },
      {
        q: "What is said about reviving a documented dead language?",
        choices: ["Seeds of revival remain, but the living community is not automatically reconstructed — a language lives only with users", "Documentation guarantees full revival of the singing, loving community", "Revival is impossible in principle", "Only governments can revive languages"],
        answerIndex: 0,
        explanation: "Paragraph three: 「復活の種は残る」が「共同体が自動的に復元されるわけではない。言語は、それを使う人がいてこそ生きている」."
      },
      {
        q: "How does the author define true preservation?",
        choices: ["Freezing materials in cold storage", "Compiling larger dictionaries", "Protecting the social conditions that keep producing speakers", "Making the language official"],
        answerIndex: 2,
        explanation: "The paragraph states 「保全とは…話し手を生み出し続ける社会条件を守ることである」."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-59 — Work and the story of the self
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-59",
    title: "労働[ろうどう]と自己[じこ]の物語[ものがたり]",
    titleReading: "ろうどうとじこのものがたり",
    level: "N1",
    summary: "An essay on how tightly modern identity binds to occupation, what collapses at retirement, and the need to weave several stories so the self does not break with a single job.",
    estMinutes: 7,
    tags: ["society", "work", "identity"],
    body: [
      "初[はじ]めて対面[たいめん]する人[ひと]と名刺[めいし]を交[こう]わすとき、我々[われわれ]は通常[つうじょう]、氏名[しめい]と会社[かいしゃ]名[めい]と肩書[かたが]きを交換[こうかん]する。つまり、現代[げんだい]社会[しゃかい]において「自分[じぶん]は誰[だれ]か」を示[しめ]す最[もっとも]も手[て]っとり早[ばや]い答[こた]えは、職業[しょくぎょう]である。働[はたら]くことが自己[じこ]の物語[ものがたり]の中心[ちゅうしん]に置[お]かれること自体[じたい]は、働くことを通[とお]して他者[たしゃ]に必要[ひつよう]とされ、社会に参与[さんよ]するという人間の深[ふか]い欲求[よっきゅう]の表[ひょう]れでもある。職場[しょくば]には、家[いえ]では語[かた]れない悩[なや]みを打[う]ち明[あ]ける相手[あいて]がおり、修得[しゅうとく]した技[ぎ]術[じゅつ]は、自分が世界に貢献[こうけん]しているという確[たし]かな実感[じっかん]を与[あた]えてくれる。",
      "しかし、その物語があまりにも一本[いっぽん]勝負[しょうぶ]であるとき、悲[ひ]劇[げき]が起[お]きる。定年[ていねん]退職[たいしょく]を迎[むか]えた瞬間[しゅんかん]、肩書きは剥[は]がれ落[お]ち、「自分は何者[なにもの]か」という問[と]いに白紙[はくし]が突[つ]き付[つ]けられる。会社名が自分の名前の代[だい]わりを果[はた]たしてきた人にとって、退職とは単[たん]なる時間[じかん]の変化ではなく、自己の空洞化[くうどうか]である。また、失業[しつぎょう]や病気[びょうき]で働けなくなったとき、「働いていない自分」を無価値[むかち]と見[み]なす内[ない]面[めん]の声[こえ]に、本人[ほんじん]自身[じしん]が苛[さい]なまされる。働くことは対価[たいか]を得[え]る手段[しゅだん]である以上[いじょう]、いつでも失[うしな]われ得[う]る。それにもかかわらず、我々は自己の全体[ぜんたい]を、その失われやすい器[うつわ]に注[そそ]ぎ込[こ]んでしまう。これは、近代[きんだい]が労働を人間性[にんげんせい]の証[あかし]として神聖[しんせい]化[か]してきたことの、意図[いず]せぬ帰結[きけつ]と言[い]うべきであろう。",
      "自己の物語を一つの職業だけに託[たく]さないためには、働くことの外[そと]にも、自分が何者であるかを語れる文脈[ぶんみゃく]を確保[かくほ]しておく必要[ひつよう]がある。趣味[しゅみ]や地域[ちいき]の活動[かつどう]、家族や友[とも]人[じん]との関係は、決[けっ]して労働の余[よ]興[きょく]ではない。本業のかたわら地域の史[し]料[りょう]を調[しら]べ、無名[むめい]の過去を書[か]き残[のこ]す人[ひと]がいるように、複数[ふくすう]の物語を並行[へいこう]して生きることは、現代においてこそ可能なのである。重要なのは、その多[た]様[よう]な物語のどれか一つが破[やぶ]れても、自己の全体が崩壊[ほうかい]しないような構造[こうぞう]を、日[ひ]頃[ごろ]から編[あみ]んでおくことである。働くことは尊[とうと]い。だからこそ、その尊さを、たった一つの肩書きに預[あず]けず、自分の言葉で語り直[なお]す自由を、我々は取[と]り戻[もど]さねばならない。"
    ],
    translation: [
      "When exchanging business cards with someone met face to face for the first time, we usually exchange name, company, and title. In modern society, then, the handiest answer to 'who am I' is one's occupation. That work occupies the center of the story of the self is also an expression of the deep human desire to be needed by others and to participate in society through work. At the workplace there are people to whom one can confess worries that cannot be told at home, and the skills one has acquired give a solid sense of contributing to the world.",
      "Yet when that story is an all-or-nothing single match, tragedy ensues. The instant one reaches mandatory retirement, the title peels away, and a blank page is thrust before the question 'what am I?' For a person whose company name has played the role of their own name, retirement is not a mere change of schedule but the hollowing of the self. Moreover, when illness or unemployment makes work impossible, the person is tormented by an inner voice that deems the 'self who no longer works' valueless. Since work is a means of gaining compensation, it can be lost at any time. Despite this, we pour the whole of ourselves into that easily lost vessel. This should be called the unintended consequence of modernity's sanctification of labor as proof of humanity.",
      "To avoid entrusting the story of the self to a single occupation, we need, outside of work, contexts in which we can tell what we are. Hobbies, local activities, and ties with family and friends are by no means an afterpiece to labor. Just as there are people who, alongside their main job, research local documents and leave records of an anonymous past, living several stories in parallel is possible precisely in the present age. What matters is to weave, in ordinary days, a structure in which the whole of the self does not collapse even if any one of those diverse stories breaks. Work is worthy of respect. Precisely for that reason, we must win back the freedom to retell that worth in our own words without leaving it in the keeping of a single title."
    ],
    questions: [
      {
        q: "What does the exchange of name, company, and title reveal about modern identity?",
        choices: ["Identity no longer matters", "Titles are disappearing from society", "Companies determine private life", "Occupation is the handiest answer to 'who am I'"],
        answerIndex: 3,
        explanation: "Paragraph one concludes: 「『自分は誰か』を示す最も手っとり早い答えは、職業である」."
      },
      {
        q: "How is retirement described for those whose identity rested wholly on work?",
        choices: ["A welcome rest after long labor", "A return to family life", "A hollowing of the self as the title peels away and the question 'what am I?' meets a blank page", "An economic non-event"],
        answerIndex: 2,
        explanation: "Paragraph two: 「肩書きは剥がれ落ち」 「退職とは単なる時間の変化ではなく、自己の空洞化である」."
      },
      {
        q: "What does the author identify as the unintended consequence of modernity's sanctification of labor?",
        choices: ["Pouring the whole self into an easily lost vessel, so that losing work feels like losing oneself", "Higher productivity", "The decline of religion", "The rise of remote work"],
        answerIndex: 0,
        explanation: "Paragraph two ends: 「自己の全体を、その失われやすい器に注ぎ込んでしまう」 — the 意図せぬ帰結 of sanctified labor."
      },
      {
        q: "What is recommended in the final paragraph?",
        choices: ["Retiring as early as possible", "Avoiding all attachments outside work", "Weaving several parallel stories so the self does not collapse if one breaks, and retelling work's worth in one's own words", "Refusing promotion"],
        answerIndex: 2,
        explanation: "Paragraph three urges 「複数の物語を並行して生きる」 and 「自分の言葉で語り直す自由を…取り戻さねばならない」."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-60 — The ethics of convenience
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-60",
    title: "利便性[りべんせい]の倫理[りんり]",
    titleReading: "りべんせいのりんり",
    level: "N1",
    summary: "An essay on the hidden bill of convenience: costs pushed onto unseen labor, the environment, and future generations, and the minimal ethics of keeping that ledger visible.",
    estMinutes: 7,
    tags: ["society", "ethics", "technology"],
    body: [
      "クリック一[ひと]つで商品[しょうひん]が翌日[よくじつ]には届[とど]き、紙[かみ]コップを捨[す]てれば誰[だれ]も文句[もんく]を言[い]わない。利便性[りべんせい]の追求[ついきゅう]は、近代[きんだい]技術[ぎじゅつ]が実現[じつげん]したもっとも輝[かがや]かしい成果[せいか]の一つ[ひとつ]である。しかし、便利[べんり]さの裏[うら]には必[かなら]ず計算[けいさん]があり、その帳簿[ちょうぼ]の多[おお]くの項目[こうもく]は、我々の目の届かない場所[ばしょ]に記[き]入[にゅう]されている。コンビニの弁当[べんとう]が安[やす]く買[か]える背後[はいご]には、深夜[しんや]に働[はたら]く店員[てんいん]の不規則[ふきそく]な生活[せいかつ]があり、無料[むりょう]で配[はい]達[たつ]される商品の背後には、段ボール[だんボール]とプラスチックの山[やま]が埋立[うめたて]地[ち]へと流[なが]れ込[こ]んでいる。利便性とは、単[たん]なる快適[かいてき]さではなく、見えない者[もの]たちへの負担[ふたん]の転嫁[てんか]を伴[ともな]う構造[こうぞう]なのである。",
      "問題[もんだい]は、この転嫁が善意[ぜんい]なき犯罪[はんざい]のように見[み]えないことにある。買[か]い物[もの]客[きゃく]は誰も悪[わる]くない。ただ「安くて速[はや]い」を選[えら]んだだけであり、その選択[せんたく]の帰結[きけつ]は、市場[しじょう]の仕組[しくみ]の向[む]こう側[がわ]に遠[とお]ざかっている。経済学[けいざいがく]はこれを外部[がいぶ]費用[ひよう]と呼[よ]ぶが、要[よう]するに、支払[しはら]いを請求[せいきゅう]されないまま受[う]け取[と]っている便益[べんえき]のことである。未来[みらい]世代[せだい]は投票[とうひょう]権[けん]を持たず、遠[とお]い国[くに]の労働者[ろうどうしゃ]は声[こえ]が届[とど]かない。まさにその沈黙[ちんもく]によって、利便性の帳簿は赤字[あかじ]を隠[かく]し続[つづ]けることができるのである。便利さとて無償[むしょう]ではない。支払いの瞬間[しゅんかん]が後[あと]へずれた、それだけの話[はなし]である。",
      "だからと言[い]って、利便性を捨[す]てることを求[もと]めるのは非現実的[ひげんじつてき]だろう。暮[く]らしを便利にする技術は、弱[よわ]い者[もの]をも支[ささ]えてきた。問[と]われるべきは、便利さの帳簿を誰も読[よ]まないままにしておく、我々の側の無関心[むかんしん]である。使[つか]い捨[す]ての容器[ようき]には処理[しょり]の費用が上[の]乗[の]せされ、深夜労働[ろうどう]には割増[わりまし]賃金[ちんぎん]が支払われる——そのように、見えない負担をあえて数字[すうじ]として可視化[かしか]する制度[せいど]こそ、利便性の倫理の第一歩[だいいっぽ]である。さらに言えば、便利な選択肢[せんたくし]ばかりが肥大[ひだい]化[か]する市場のなかで、あえて手[て]間[ま]のかかる選択をし続けることは、小[ちい]さな抵抗[ていこう]でありながら、市場そのものに「別[べつ]の需要[じゅよう]がある」ことを知[し]らせる信号[しんごう]となる。利便性は、それを支払う意思[いし]とともにのみ、人間の自由を広[ひろ]げる道具[どうぐ]であり得[う]る。その意思を持ち続けることが、便利な時代に生きる者への、最[さい]小[しょう]限[げん]の倫理的[りんりてき]要請[ようせい]に他[ほか]ならない。"
    ],
    translation: [
      "A single click brings the goods the next day; throw away a paper cup and no one objects. The pursuit of convenience is one of the most brilliant achievements realized by modern technology. Yet behind convenience there is always an account, and many of its entries are recorded in places our eyes cannot reach. Behind a cheaply bought convenience-store lunch lies the irregular life of staff working late at night; behind goods delivered free of charge, mountains of cardboard and plastic flow into landfill sites. Convenience is not mere comfort; it is a structure accompanied by the shifting of burdens onto those who remain unseen.",
      "The problem is that this shifting never looks like a crime without good will. No shopper is at fault: they merely chose 'cheap and fast,' and the consequences of that choice recede to the far side of the market's mechanism. Economics calls this external cost — in short, benefits received without ever being billed. Future generations hold no votes, and workers in distant countries cannot make themselves heard. It is precisely through that silence that the ledger of convenience can keep its deficits hidden. Convenience, too, is not free of charge; the moment of payment has merely been postponed.",
      "That said, demanding the abandonment of convenience would be unrealistic. The technologies that ease daily life have also supported the weak. What must be questioned is our own indifference, which leaves the ledger of convenience unread. Systems that deliberately render invisible burdens as figures — disposal costs added to disposable containers, premium wages paid for late-night labor — are the first step of the ethics of convenience. Furthermore, within a market swollen with convenient options alone, continuing to choose the laborious option is, small though the resistance may be, a signal telling the market itself that 'other demands exist.' Convenience can be an instrument that widens human freedom only together with the will to pay for it. To keep holding that will is nothing other than the minimal ethical demand on those who live in an age of convenience."
    ],
    questions: [
      {
        q: "What does the author say is always behind convenience?",
        choices: ["Nothing at all", "An account whose entries are recorded where our eyes cannot reach", "Government subsidies", "Good luck"],
        answerIndex: 1,
        explanation: "Paragraph one: 「便利さの裏には必ず計算があり、その帳簿の多くの項目は、我々の目の届かない場所に記入されている」."
      },
      {
        q: "Why does the shifting of burdens go unnoticed, according to paragraph two?",
        choices: ["Because the costs are negligible", "Because it is deliberately concealed by shops", "Because laws forbid disclosure", "Because the consequences recede beyond the market mechanism, and those affected — like future generations — cannot speak"],
        answerIndex: 3,
        explanation: "Paragraph two: 「帰結は…市場の仕組の向こう側に遠ざかって」おり、「未来世代は投票権を持たず、遠い国の労働者は声が届かない」."
      },
      {
        q: "What is proposed as 'the first step of the ethics of convenience'?",
        choices: ["Banning convenience stores", "Systems that render invisible burdens visible as figures, such as disposal costs and premium wages", "Returning to pre-modern life", "Personal fasting from shopping"],
        answerIndex: 1,
        explanation: "Paragraph three: 「見えない負担をあえて数字として可視化する制度こそ、利便性の倫理の第一歩である」."
      },
      {
        q: "What does choosing the laborious option in a market of convenient options accomplish, per the author?",
        choices: ["It signals to the market that other demands exist", "Nothing but wasted effort", "It restores pre-modern values instantly", "It guarantees cheaper prices"],
        answerIndex: 0,
        explanation: "Paragraph three: 「あえて手間のかかる選択をし続けることは…市場そのものに『別の需要がある』ことを知らせる信号となる」."
      }
    ]
  }
];
