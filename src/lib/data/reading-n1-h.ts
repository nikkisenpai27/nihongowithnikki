import type { ReadingPassage } from "@/lib/types";

// N1 reading passages set H (extended pack).
// Furigana notation: a [reading] immediately following a run of kanji
// attaches to that whole run. Kana and punctuation have no brackets.
// titleReading is full kana with NO brackets.

export const readingN1H: ReadingPassage[] = [
  // ───────────────────────────────────────────────────────────
  // r-n1-71 — Handwriting and identity
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-71",
    title: "筆跡[ひっせき]に刻[きざ]まれた自己[じこ] ― 手書[てが]き文化[ぶんか]の行方[ゆくえ]",
    titleReading: "ひっせきにきざまれたじこてがきぶんかのゆくえ",
    level: "N1",
    summary: "An essay arguing that handwriting preserves the bodily trace and momentary mind of the writer, examining what typing removes, why handwriting persists in ceremonial and educational contexts, and why it may shine in an efficiency-dominated age.",
    estMinutes: 7,
    tags: ["culture", "identity", "technology"],
    body: [
      "文字[もじ]を手[て]で書[か]くという行為[こうい]は、単[たん]なる情報[じょうほう]の伝達[でんたつ]手段[しゅだん]にとどまらない。書[か]かれた文字[もじ]には、筆[ふで]の運[はこ]び、力[ちから]の強弱[きょうじゃく]、そして書[か]き手[て]のその瞬間[しゅんかん]の心[こころ]の状態[じょうたい]までもが刻[きざ]み込[こ]まれる。いわば、手[て]書[が]きの文字[もじ]は身体[しんたい]の延長[えんちょう]として自己[じこ]の痕跡[こんせき]を残[のこ]す行為[こうい]なのである。石[せき]材[ざい]に彫[ほ]られた碑文[ひぶん]や古[こ]文書[もんじょ]の筆跡[ひっせき]が、単[たん]なる記録[きろく]を超[こ]えて当人[とうにん]の存在[そんざい]そのものを伝[つた]えるように、手[て]による文字[もじ]には機械[きかい]には再現[さいげん]できない固有[こゆう]性[せい]が宿[やど]っている。この固有[こゆう]性[せい]こそ、書[か]き手[て]のアイデンティティが文字[もじ]の形[かたち]を借[か]りて現[あら]われたものと言[い]ってよい。",
      "これに対[たい]し、キーボードによる入力[にゅうりょく]が普及[ふきゅう]した現代[げんだい]では、文字[もじ]は画一[かくいつ]的[てき]なフォントとして出力[しゅつりょく]される。誰[だれ]が打[う]っても同[おな]じ形[かたち]に整[ととの]えられるという事実[じじつ]は、効率[こうりつ]という観点[かんてん]からは歓迎[かんげい]すべき進歩[しんぽ]であろう。しかし、その裏返[うらがえ]しとして、文字[もじ]から個[こ]の痕跡[こんせき]が消[き]え去[さ]ったことも見過[みす]ごせない。手[て]書[が]きのメモや添削[てんそく]された原稿[げんこう]にあった、恥[は]ずかしさや迷[まよ]い、書[か]き直[なお]しの跡[あと]といった「消[け]しゴムの人間[にんげん]味[み]」は、デジタルの完璧[かんぺき]な文字面[もじづら]からは消[き]え去[さ]ってしまった。情報[じょうほう]の正確[せいかく]性[せい]は高[たか]まったが、そこに込[こ]められた生[せい]の温度[おんど]は薄[うす]れた、と評[ひょう]する論者[ろんしゃ]は少[すく]なくない。",
      "もっとも、手[て]書[が]き文化[ぶんか]が直[ただ]ちに消滅[しょうめつ]すると断[だん]じるのは早計[そうけい]であろう。年賀状[ねんがじょう]や手紙[てがみ]、卒業[そつぎょう]アルバムへの寄[き]せ書[が]きなど、儀礼[ぎれい]性[せい]の強[つよ]い文脈[ぶんらく]では、手[て]で書[か]くという行為[こうい]自体[じたい]がメッセージとして機能[きのう]し続[つづ]けている。あえて時間[じかん]と労力[ろうりょく]を投[とう]じて文字[もじ]を綴[つづ]ることには、受[う]け手[て]への敬意[けいい]や、書[か]き手[て]の誠意[せいい]が体現[たいげん]されるからである。また、幼[よう]児[じ]期[き]に文字[もじ]を手[て]で書[か]く経験[けいけん]が脳[のう]の発達[はったつ]や読解[どっかい]能力[のうりょく]に寄与[きよ]するという研究[けんきゅう]成果[せいか]も報[ほう]告[こく]されており、教育[きょういく]の現場[げんば]における書写[しょしゃ]の意義[いぎ]は依然[いぜん]として高[たか]い。",
      "こうして考[かんが]えると、手[て]書[が]きの行方[ゆくえ]は、技術[ぎじゅつ]の進歩[しんぽ]と人間[にんげん]の欲求[よっきゅう]とのせめぎ合[あ]いのうちに決[き]まっていくはずである。速度[そくど]と量[りょう]を求[もと]める場面[ばめん]ではタイピングが優[ゆう]位[い]に立[た]つだろうが、自己[じこ]を表現[ひょうげん]し、相手[あいて]との関係[かんけい]を丁寧[ていねい]に作[つく]り上[あ]げる場面[ばめん]では、手[て]のひらから流[なが]れ出[だ]す文字[もじ]に替[か]え難[がた]い価値[かち]がある。書[か]くことによって自分[じぶん]という存在[そんざい]を確[たし]かめる——その営[えい]みは、効率[こうりつ]の論理[ろんり]が支配[しはい]する時代[じだい]だからこそ、かえって輝[かがや]きを増[ま]すのではないか。手[て]書[が]きの文字[もじ]が背[せい]負[お]うのは、自己[じこ]の証明[しょうめい]という、ささやかながらも替[か]えがたい役割[やくわり]なのである。"
    ],
    translation: [
      "The act of writing characters by hand is not merely a means of transmitting information. Into written characters are carved the movement of the brush, the varying strength of pressure, and even the state of the writer's mind at that instant. In other words, writing by hand is an act that leaves the trace of the self as an extension of the body. Just as inscriptions carved in stone or the handwriting of old documents convey the very existence of their authors beyond mere records, hand-written characters harbor a uniqueness that machines cannot reproduce. That uniqueness may well be called the writer's identity made visible in the form of characters.",
      "By contrast, in the present age, when keyboard input has become widespread, characters are output as uniform fonts. The fact that anyone typing produces the same standardized shapes is, from the standpoint of efficiency, a progress to be welcomed. However, as its flip side, we cannot overlook the fact that the trace of the individual has vanished from characters. The 'humanity of the eraser' — the embarrassment, hesitation, and traces of rewriting once found in handwritten memos and marked-up manuscripts — has disappeared from the flawless surface of digital text. Not a few commentators observe that while accuracy of information has risen, the warmth of living presence once embedded there has faded.",
      "That said, it would be hasty to conclude that handwriting culture will immediately disappear. In contexts with strong ceremonial character — New Year's cards, letters, messages written together in graduation albums — the act of writing by hand continues to function as a message in itself, because deliberately investing time and labor in composing characters embodies respect for the recipient and the writer's sincerity. Moreover, research findings have been reported that the experience of writing characters by hand in early childhood contributes to brain development and reading comprehension, so the significance of handwriting practice in education remains high.",
      "Considering this, the future of handwriting should be decided within the tug-of-war between technological progress and human desire. In situations that demand speed and volume, typing will hold the advantage, but in situations where one expresses the self and carefully builds a relationship with another, characters flowing from the palm retain a value hard to replace. That activity of confirming one's own existence through writing may, precisely because we live in an era governed by the logic of efficiency, shine all the more brightly. What handwritten characters bear on their shoulders is the modest yet irreplaceable role of proving the self."
    ],
    questions: [
      {
        q: "What, according to the passage, makes handwritten characters more than a mere record?",
        choices: ["Their standardized, machine-readable shape", "Their low cost of production", "The traces of the writer's body and momentary state of mind embedded in them", "Their durability over many centuries"],
        answerIndex: 2,
        explanation: "The first paragraph states that the movement of the brush, pressure, and even the writer's momentary state of mind are carved into handwritten characters (筆の運び、力の強弱、そしてその瞬間の心の状態までもが刻み込まれる)."
      },
      {
        q: "What does the author describe as the 'flip side' of the spread of typing?",
        choices: ["The disappearance of individual traces such as hesitation and corrections from characters", "The rising cost of producing documents", "The loss of accuracy in information", "The decline of ceremonial occasions"],
        answerIndex: 0,
        explanation: "Paragraph two calls the vanishing of the individual's trace from characters the flip side (裏返し) of typing's spread — the 'humanity of the eraser' has gone from the flawless digital surface."
      },
      {
        q: "Why does handwriting persist in ceremonial contexts, according to paragraph three?",
        choices: ["Because it is cheaper than printing", "Because the law requires handwritten documents", "Because it is faster than typing", "Because the act itself embodies respect and sincerity toward the recipient"],
        answerIndex: 3,
        explanation: "Paragraph three explains that in ceremonial contexts (年賀状、手紙、寄せ書き) writing by hand functions as a message in itself, embodying the recipient's honor and the writer's sincerity (敬意や誠意が体現される)."
      },
      {
        q: "What is the author's final assessment of handwriting's future?",
        choices: ["It will vanish as education digitizes", "It may shine all the more in an era dominated by efficiency, bearing the irreplaceable role of proving the self", "It will survive only in museums", "It will be replaced entirely by generated fonts"],
        answerIndex: 1,
        explanation: "The final paragraph argues that confirming one's existence through writing may shine all the more precisely because efficiency's logic governs the age, and handwriting bears the modest but irreplaceable role of proving the self (自己の証明という役割)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-72 — Automation and the meaning of work
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-72",
    title: "自動化[じどうか]が問[と]い直[なお]す「仕事[しごと]」の意味[いみ]",
    titleReading: "じどうかがといなおすしごとのいみ",
    level: "N1",
    summary: "A critical essay on automation: beyond the technical question of what machines can do lies the philosophical question of what work has meant, why job loss wounds social recognition, and how society must redefine value outside the labor market.",
    estMinutes: 8,
    tags: ["society", "technology", "labor"],
    body: [
      "技術[ぎじゅつ]革新[かくしん]が雇用[こよう]を奪[うば]うという懸念[けねん]は、産業[さんぎょう]革命[かくめい]以降[いこう]、繰[く]り返[かえ]し唱[とな]えられてきた。しかし、これまでの自動化[じどうか]が主[おも]に筋肉[きんにく]の代替[だいたい]であったのに対[たい]し、人工[じんこう]知能[ちのう]の登場[とうじょう]は、判断[はんだん]や創意[そうい]工夫[くふう]といった認知[にんち]的[てき]な労働[ろうどう]までも代替[だいたい]の射程[しゃてい]に入[い]れつつある。単純[たんじゅん]作業[さぎょう]の消滅[しょうめつ]は歓迎[かんげい]すべきであっても、そこから先[さき]、人間[にんげん]に残[のこ]される領域[りょういき]をめぐる議論[ぎろん]は簡単[かんたん]に収[おさ]まりそうにない。問題[もんだい]の核心[かくしん]は、機械[きかい]が何[なに]をできるかという技術[ぎじゅつ]的[てき]な問[と]いではなく、人間[にんげん]にとって仕事[しごと]がいかなる意味[いみ]を持[も]ってきたかという哲学[てつがく]的[てき]な問[と]いにある。",
      "仕事[しごと]は、所得[しょとく]を得[え]る手段[しゅだん]であるにとどまらず、日々[ひび]の生活[せいかつ]に規律[きりつ]と骨格[こっかく]を与[あた]え、他者[たしゃ]との関係[かんけい]の中[なか]で自己[じこ]の位置[いち]を確[たし]かめる装置[そうち]として機能[きのう]してきた。職業[しょくぎょう]を名[な]乗[の]ることは、しばしば自己[じこ]紹介[しょうかい]の出発点[しゅっぱつてん]となる。この事実[じじつ]は、労働[ろうどう]が単[たん]なる対価[たいか]の交換[こうかん]を超[こ]えた、社会的[しゃかいてき]な承認[しょうにん]の回路[かいろ]であることを示[しめ]している。だからこそ、雇用[こよう]の喪失[そうしつ]がもたらすのは経済[けいざい]的[てき]な打撃[だげき]だけではなく、「必要[ひつよう]とされていない」という自己[じこ]認識[にんしき]の揺[ゆ]らぎなのである。",
      "もっとも、仕事[しごと]からの解放[かいほう]を純粋[じゅんすい]な祝福[しゅくふく]として受[う]け止[と]める見方[みかた]も成立[せいりつ]する。労働[ろうどう]時間[じかん]の短縮[たんしゅく]は、それ自体[じたい]、人間[にんげん]が自己[じこ]実現[じつげん]や地域[ちいき]社会[しゃかい]への参加[さんか]に充[あ]てられる余暇[よか]を広[ひろ]げるはずである。実際[じっさい]、機械[きかい]に単純[たんじゅん]な労働[ろうどう]を任[ま]せ、人間[にんげん]は創造[そうぞう]的[てき]な営[いとな]みに専念[せんねん]する、という未来[みらい]像[ぞう]は自動化[じどうか]論[ろん]の古典[こてん]的[てき]な構想[こうそう]であった。だが、この楽観[らっかん]には二[ふた]つの留保[りゅうほ]が付[つ]く。第一[だいいち]に、機会[きかい]の便益[べんえき]が社会[しゃかい]全体[ぜんたい]に均[きん]等[とう]に分配[ぶんぱい]される保証[ほしょう]はどこにもない。第二[だいに]に、余暇[よか]を豊[ゆた]かに使[つか]いこなす能力[のうりょく]は、それ自体[じたい]が教育[きょういく]と文化的[ぶんかてき]資源[しげん]を前提[ぜんてい]とするのである。",
      "したがって、自動化[じどうか]時代[じだい]に問[と]われているのは、仕事[しごと]の有無[うむ]に価値[かち]を結[けっ]び付[つ]ける社会[しゃかい]の枠組[わくぐみ]そのものと言[い]えよう。労働[ろうどう]市場[しじょう]の外[そと]にある育[いく]児[じ]や介護[かいご]、地域[ちいき]の共同体[きょうどうたい]への寄与[きよ]といった活動[かつどう]が、いまだ「仕事[しごと]」として十分[じゅうぶん]に承認[しょうにん]されていないのは、価値[かち]の測定[そくてい]が市場[しじょう]価格[かかく]に一任[いちにん]されてきた結果[けっか]である。機械[きかい]が人間[にんげん]の労働[ろうどう]を肩代[かたが]わりしていくとき、私[わた]したちは逆[ぎゃく]に、「人間[にんげん]にしかできないこと」を社会[しゃかい]がどう支[ささ]え、どう評価[ひょうか]するかを再定義[さいていぎ]しなければならなくなる。それこそが、技術[ぎじゅつ]論[ろん]の前提[ぜんてい]となる、より根[ね]の深[ふか]い課題[かだい]である。"
    ],
    translation: [
      "Concerns that technological innovation destroys employment have been voiced repeatedly since the Industrial Revolution. However, whereas automation up to now chiefly substituted for muscle, the advent of artificial intelligence is beginning to bring cognitive labor — judgment and ingenuity included — within the range of substitution. The disappearance of simple tasks may be welcome, but beyond that, debate over the domain left to human beings shows little sign of settling easily. The core of the problem lies not in the technical question of what machines can do, but in the philosophical question of what meaning work has held for human beings.",
      "Work is not merely a means of obtaining income; it has functioned as a device that gives rhythm and structure to daily life and lets one confirm one's position within relations with others. Naming one's occupation often serves as the starting point of self-introduction. This fact shows that labor is a circuit of social recognition that goes beyond a simple exchange for compensation. That is why the loss of employment inflicts not only an economic blow but a tremor in one's self-understanding of 'not being needed.'",
      "That said, there is also a defensible view that welcomes liberation from work as a pure blessing. A shorter working week should, in itself, expand the leisure that people can devote to self-realization and participation in local communities. Indeed, the classical vision of automation was a future in which machines take over simple labor while human beings devote themselves to creative pursuits. But this optimism carries two reservations. First, there is no guarantee whatsoever that the benefits of technology will be distributed evenly across society. Second, the capacity to make rich use of leisure is itself premised on education and cultural resources.",
      "Hence what the age of automation calls into question may well be the very framework of a society that ties human worth to the presence or absence of employment. Activities outside the labor market — childrearing, caregiving, contribution to local communities — have yet to be fully recognized as 'work,' because the measurement of value has been left entirely to market prices. As machines increasingly shoulder human labor, we will instead be compelled to redefine how society supports and appraises what only human beings can do. That is the deeper agenda underlying any discussion of technology."
    ],
    questions: [
      {
        q: "What does the author identify as the core of the automation debate?",
        choices: ["A philosophical question about the meaning work has held for human beings", "The processing speed of artificial intelligence", "The cost of worker retraining programs", "The reliability of industrial robots"],
        answerIndex: 0,
        explanation: "Paragraph one states the core lies not in what machines can do but in the philosophical question of what meaning work has held for humans (哲学的な問いにある)."
      },
      {
        q: "Why does job loss wound more than the wallet, according to paragraph two?",
        choices: ["Because wages fund children's education", "Because firms relocate abroad", "Because machines lack empathy", "Because work is a circuit of social recognition, and its loss shakes one's sense of being needed"],
        answerIndex: 3,
        explanation: "Paragraph two calls labor a circuit of social recognition beyond mere compensation, so job loss brings not only economic damage but a tremor in the self-understanding of 'not being needed' (自己認識の揺らぎ)."
      },
      {
        q: "What two reservations does the author attach to optimistic automation visions?",
        choices: ["Robots cannot create art, and humans dislike leisure", "Benefits may be unevenly distributed, and rich use of leisure presupposes education and cultural resources", "Unemployment always rises, and birthrates fall", "Energy costs rise, and privacy erodes"],
        answerIndex: 1,
        explanation: "Paragraph three adds two reservations: no guarantee the benefits of technology are distributed evenly, and the capacity to use leisure well presupposes education and cultural resources (二つの留保)."
      },
      {
        q: "According to the final paragraph, what must society redefine?",
        choices: ["Corporate tax rates", "Mandatory retirement ages", "How society supports and appraises what only humans can do, including unpaid care and community work", "The technical definition of artificial intelligence"],
        answerIndex: 2,
        explanation: "The conclusion argues that as machines shoulder labor, society must redefine how it supports and evaluates what only humans can do, noting unpaid childrearing and caregiving are not yet recognized as 'work.'"
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-73 — Ephemerality in Japanese aesthetics
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-73",
    title: "移[うつ]ろうものの美[び] ― 無常[むじょう]観[かん]と日本[にほん]の美学[びがく]",
    titleReading: "うつろうもののびむじょうかんとにほんのびがく",
    level: "N1",
    summary: "An aesthetic essay on Japanese impermanence: cherry blossoms, the Buddhist view of transience fused with native nature worship, the affirmation of recurrence, and the fresh value of a sensibility that treasures what can be lost.",
    estMinutes: 7,
    tags: ["aesthetics", "culture", "impermanence"],
    body: [
      "日本[にほん]の人々[ひとびと]が桜[さくら]をことのほか愛[あい]してきた理由[りゆう]は、その華[はな]やかさだけにあるのではない。満開[まんかい]の花[はな]が数日[すうじつ]のうちに散[ち]り果[は]てるという、その儚[はかな]さこそが愛[あい]でられる核心[かくしん]だと古[いにしえ]から考[かんが]えられてきた。『方丈記[ほうじょうき]』の冒頭[ぼうとう]が「流[なが]るる流[なが]るる水[みず]」に始[はじ]まるように、移[うつ]り行[ゆ]くものへの眼差[まなざ]しは中世[ちゅうせい]の文学[ぶんがく]以来[いらい]、日本[にほん]の感性[かんせい]を貫[つらぬ]く底流[ていりゅう]であり続[つづ]けてきた。美[び]しいものの消滅[しょうめつ]を惜[お]しむ心[こころ]は、単[たん]なる感傷[かんしょう]ではなく、永遠[えいえん]でないものこそが美[び]しい、という逆[ぎゃく]説[せつ]的[てき]な美学[びがく]の自覚[じかく]なのである。",
      "この美学[びがく]を支[ささ]えるのは、仏教[ぶっきょう]由来[ゆらい]の無常[むじょう]観[かん]が、日本[にほん]在来[ざいらい]の自然[しぜん]崇拝[すうはい]と混[ま]じり合[あ]った独自[どくじ]の感性[かんせい]であろう。万物[ばんぶつ]は流転[るてん]するという思想[しそう]は、絶頂[ぜっちょう]にあるものこそ速[はや]く衰[おとろ]えるという歴史[れきし]観[かん]とも結[むす]び付[つ]いた。その結果[けっか]、日本[にほん]の芸術[げいじゅつ]では、完成[かんせい]された均整[きんせい]よりも、わずかに欠[か]け落[お]ちたもの、朽[く]ちかけたものに深[ふか]い趣[おもむき]を見[み]いだす方向[ほうこう]へと感覚[かんかく]が洗[あら]われた。不完全[ふかんぜん]と非対称[ひたいしょう]が、むしろ摂[せつ]理[り]に通[つう]じる息吹[いぶき]として尊[とうと]ばれるのは、西欧[せいおう]の古典[こてん]美学[びがく]が理想[りそう]を求[もと]めたのとは対照的[たいしょうてき]である。",
      "興味深[きょうみぶ]かいのは、この無常[むじょう]の美学[びがく]が、永遠[えいえん]の否定[ひてい]にとどまらず、繰[く]り返[かえ]しの肯定[こうてい]へと展開[てんかい]した点[てん]である。桜[さくら]は散[ち]るからこそ、来年[らいねん]もまた咲[さ]く約束[やくそく]として鑑賞[かんしょう]される。四季[しき]の行事[ぎょうじ]が暦[こよみ]の上[うえ]で反復[はんぷく]されるように、消[き]えゆくものの美[び]は、次[つぎ]の再生[さいせい]を予感[よかん]させることで単[たん]なる喪失[そうしつ]の痛[いた]みを免[まぬか]れている。一期[いちご]一会[いちえ]という茶道[さどう]の理念[りねん]もまた、この一度[いちど]きりの出会[であ]いを深[ふか]く味[あじ]わうことによって、反復[はんぷく]される日常[にちじょう]の中[なか]に非日常[ひにちじょう]の輝[かがや]きを取[と]り込[こ]む工夫[くふう]であったと言[い]えよう。",
      "もっとも、現代[げんだい]においてこの美学[びがく]を援用[えんよう]するには慎重[しんちょう]さが要[い]る。「散[ち]り際[ぎわ]こそ美[び]しい」という論理[ろんり]は、時[とき]に、敗北[はいぼく]や終[お]わりの正当化[せいとうか]として消費[しょうひ]される危険[きけん]を孕んでいるからである。それでも、すべてがデータとして永[とこしえ]に保存[ほぞん]され、検索[けんさく]可能[かのう]な時代[じだい]にあって、無常[むじょう]の感性[かんせい]は逆[ぎゃく]説[せつ]的[てき]に新[あらた]しい効能[こうのう]を帯[お]びてくる。失[うしな]われ得[う]るからこそ貴[とうと]い、という感覚[かんかく]は、保存[ほぞん]と複製[ふくせい]の技術[ぎじゅつ]が勝[しょう]ち誇[ほこ]る現代[げんだい]こそ、磨[みが]き直[なお]されるべき遺産[いさん]なのではないか。"
    ],
    translation: [
      "The reason the Japanese people have cherished the cherry blossom so dearly does not lie solely in its brilliance. Since ancient times it has been thought that the very core of that love is the transience with which blossoms in full bloom scatter and fall within a few days. As the preface of the Hojoki begins with the words 'the flowing waters, ever flowing,' the gaze toward things that pass has continued as the undercurrent of Japanese sensibility since medieval literature. The heart that grieves the vanishing of the beautiful is not mere sentimentality but the self-awareness of a paradoxical aesthetics: precisely what is not eternal is beautiful.",
      "What supports this aesthetics is presumably a distinctive sensibility in which the Buddhist view of impermanence mingled with Japan's native worship of nature. The idea that all things flow and change also bound itself to a view of history in which what stands at its zenith decays fastest. As a result, in Japanese art, perception was refined toward finding deep charm in the slightly incomplete, the half-decayed, rather than in perfected symmetry. That imperfection and asymmetry are honored as breathing signs consonant with the laws of nature stands in pointed contrast to classical Western aesthetics, which sought the ideal.",
      "What is striking is that this aesthetics of impermanence developed not into a denial of eternity but into an affirmation of recurrence. Cherry blossoms are appreciated precisely because they scatter — as a promise that they will bloom again the next year. Just as seasonal observances recur on the calendar, the beauty of vanishing things escapes being mere pain of loss by foreshadowing the next rebirth. The tea-ceremony ideal of ichigo ichie — 'one time, one meeting' — may likewise be called a device for capturing the radiance of the extraordinary within repeating daily life, by savoring deeply an encounter that occurs only once.",
      "That said, invoking this aesthetics in the present requires caution, for the logic that 'the moment of falling is beautiful' at times harbors the danger of being consumed as a justification of defeat and endings. Even so, in an age when everything is preserved eternally as data and made searchable, the sensibility of impermanence takes on, paradoxically, a fresh utility. The feeling that things are precious because they can be lost is, perhaps, a heritage to be polished anew precisely in an era where the technologies of preservation and copying triumph."
    ],
    questions: [
      {
        q: "Why have the Japanese cherished cherry blossoms, according to the opening paragraph?",
        choices: ["Only for their brilliant colors", "Because their swift scattering embodies the view that what is not eternal is beautiful", "Because they bloom longer than any other flower", "Because they symbolize economic prosperity"],
        answerIndex: 1,
        explanation: "Paragraph one states the core of the love is the transience of blossoms scattering within days, tied to the paradoxical aesthetics that precisely what is not eternal is beautiful (永遠でないものこそが美しい)."
      },
      {
        q: "How does Japanese art differ from classical Western aesthetics, per paragraph two?",
        choices: ["It seeks perfected symmetry and ideal form", "It rejects all Buddhist influence", "It finds deep charm in imperfection and decay, honoring asymmetry", "It aims at monumental permanence"],
        answerIndex: 2,
        explanation: "Paragraph two says Japanese art refined perception toward finding deep charm in the slightly incomplete and half-decayed, honoring imperfection and asymmetry — in contrast to classical Western aesthetics seeking the ideal."
      },
      {
        q: "What role does recurrence play in the aesthetics of impermanence?",
        choices: ["It turns the pain of loss into anticipation of rebirth, as with yearly blossoms and seasonal rites", "It abolishes seasonal observances altogether", "It denies the tea ceremony's ideals", "It replaces one-time encounters with mechanical repetition"],
        answerIndex: 0,
        explanation: "Paragraph three explains that vanishing beauty escapes being mere pain of loss by foreshadowing rebirth — blossoms scatter as a promise to bloom again, like calendrical rites (次の再生を予感させる)."
      },
      {
        q: "What fresh utility does the author claim impermanence has today?",
        choices: ["It justifies corporate failure", "It accelerates data preservation", "It replaces copying technology", "In an age of eternal, searchable data, the sense that things are precious because losable should be polished anew"],
        answerIndex: 3,
        explanation: "The final paragraph argues that in an age of eternal preservation and copying, the sensibility that things are precious because they can be lost paradoxically gains fresh value and should be polished anew (磨き直されるべき遺産)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-74 — Photography and truth
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-74",
    title: "「写真[しゃしん]は嘘[うそ]をつかない」という神話[しんわ]",
    titleReading: "しゃしんはうそをつかないというしんわ",
    level: "N1",
    summary: "An essay dismantling the myth that 'the camera does not lie': photography as framed narration, the decisive change brought by digital manipulation and generative AI, and the call for a literacy that verifies provenance rather than trusting images alone.",
    estMinutes: 8,
    tags: ["media", "technology", "epistemology"],
    body: [
      "写真[しゃしん]が発明[はつめい]された十九[じゅうきゅう]世紀[せいき]において、機械[きかい]の眼[め]が現実[げんじつ]を無[む]主[しゅ]観[かん]に記録[きろく]するという想像[そうぞう]は、人々[ひとびと]の信頼[しんらい]を一[いっ]気[き]に獲得[かくとく]した。絵画[かいが]が画家[がか]の手[て]を経[へ]るのに対[たい]し、写真[しゃしん]は光[ひかり]そのものが感光[かんこう]材[ざい]に刻[きざ]む痕跡[こんせき]である——この考[かんが]え方[かた]が、「写真[しゃしん]は嘘[うそ]をつかない」という標語[ひょうご]を生[う]んだ。以後[いご]、法廷[ほうてい]や報道[ほうどう]、科学[かがく]の現場[げんば]において、写真[しゃしん]は事実[じじつ]の証明[しょうめい]と同義[どうぎ]に扱[あつ]かわれてきたのである。",
      "しかし、この神話[しんわ]は早[はや]くから疑問視[ぎもんし]されてきた。写真[しゃしん]は無数[むすう]の現実[げんじつ]の中[なか]から、フレームという枠[わく]で世界[せかい]を切[き]り取[と]る行為[こうい]であり、いつ、どこで、何[なに]を、どの角度[かくど]から撮[と]るかという選択[せんたく]そのものが写[うつ]し手[て]の意図[いと]を刻[きざ]み込[こ]む。戦争[せんそう]報道[ほうどう]における構図[こうず]の操作[そうさ]や、集団[しゅうだん]写真[しゃしん]の合成[ごうせい]といった事例[じれい]は、十九[じゅうきゅう]世紀[せいき]から既[すで]に存在[そんざい]した。写[うつ]るものを選[えら]び、写[うつ]さないものを外[はず]す——この編集[へんしゅう]の段階[だんかい]で、写真[しゃしん]はすでに「語[かた]り」を始[はじ]めているのである。",
      "デジタル化[か]は、この問題[もんだい]を決定的[けっていてき]に変[か]えた。アナログの合成[ごうせい]には高度[こうど]な技術[ぎじゅつ]と痕跡[こんせき]が残[のこ]ったが、今日[こんにち]の画像[がぞう]処理[しょり]や生成[せいせい]AIは、現実[げんじつ]に存在[そんざい]しない光景[こうけい]を、いともたやすく「撮影[さつえい]されたもの」として出力[しゅつりょく]する。さらに深[ふか]い問題[もんだい]は、改竄[かいざん]の検出[けんしゅつ]が技術[ぎじゅつ]的[てき]ないたちごっこに終始[しゅうし]する点[てん]である。証拠[しょうこ]能力[のうりょく]を機械[きかい]に依[よ]拠[きょ]して確保[かくほ]しようとする発想[はっそう]は、機械[きかい]自体[じたい]が嘘[うそ]を生[う]み得[う]る時代[じだい]には原理[げんり]的[てき]な限界[げんかい]に突[つ]き当[あ]たる。",
      "では、写真[しゃしん]への信頼[しんらい]はすべて捨[す]て去[さ]るべきだろうか。そうではなかろう。写真[しゃしん]が「証拠[しょうこ]」であるのは、画像[がぞう]の内容[ないよう]だけではなく、その画像[がぞう]を支[ささ]える撮影[さつえい]の文脈[ぶんらく]——誰[だれ]が、どの現場[げんば]で、どのような手順[てじゅん]を経[へ]て得[え]たか——まで込[こ]められた全体[ぜんたい]なのである。とすれば、必要[ひつよう]なのは、画像[がぞう]単体[たんたい]への盲信[もうしん]を退[しりぞ]け、出所[でどころ]と過程[かてい]を確[かく]かめるリテラシーを社会[しゃかい]に定着[ていちゃく]させることである。写真[しゃしん]は嘘[うそ]をつかないのではない。嘘[うそ]をつくのは、文脈[ぶんらく]を切[き]り離[はな]して画像[がぞう]を引用[いんよう]する人間[にんげん]の側[がわ]なのである。"
    ],
    translation: [
      "In the nineteenth century, when photography was invented, the image of the machine eye recording reality without subjective coloring won people's trust at a stroke. Whereas a painting passes through the painter's hand, a photograph is the trace that light itself carves into the sensitive material — this way of thinking gave birth to the slogan 'the camera does not lie.' Thereafter, in courts, in journalism, and in scientific practice, the photograph was treated as synonymous with the proof of fact.",
      "This myth, however, was called into question from an early date. A photograph is an act of cutting the world out with a frame from among countless realities, and the choices of when, where, what, and from what angle to shoot engrave the photographer's intent into the image. Instances such as the manipulation of composition in war reportage and the compositing of group photographs existed already in the nineteenth century. In selecting what appears and excluding what does not, the photograph has already begun to 'narrate.'",
      "Digitization transformed this problem decisively. Analog compositing demanded advanced skill and left traces, but today's image processing and generative AI output scenes that never existed in reality as 'photographed' material with consummate ease. The deeper problem is that the detection of falsification ends up as a technical game of cat and mouse. The very idea of securing evidentiary power by entrusting it to machines runs, in an age when machines themselves can fabricate falsehoods, into a principled limit.",
      "Should we then discard all trust in photographs? Surely not. A photograph serves as 'evidence' not merely because of its pictorial content, but as a whole that includes the context of its making — who took it, at what scene, and through what procedures. If so, what is needed is for society to settle into a literacy that rejects blind faith in the image alone and verifies its provenance and process. It is not that photographs lie. It is human beings, severing the context as they quote an image, who lie."
    ],
    questions: [
      {
        q: "What gave photography its early reputation for truthfulness?",
        choices: ["Its low cost compared to painting", "Legal regulation of images", "The belief that light itself records reality without human subjectivity", "The sheer rarity of photographs"],
        answerIndex: 2,
        explanation: "Paragraph one explains that the idea of a photograph as the trace light itself carves into the sensitive material — recording reality without subjective coloring — produced the slogan 'the camera does not lie.'"
      },
      {
        q: "What does the author mean by saying a photograph 'has already begun to narrate'?",
        choices: ["Framing and selection already encode the photographer's intent before any manipulation", "Photographs always contain written captions", "Only war photographs tell stories", "Narration begins in the darkroom"],
        answerIndex: 0,
        explanation: "Paragraph two states that choosing when, where, what, and from what angle to shoot engraves the photographer's intent, so at the editing stage of selecting and excluding, the photograph already begins to 'narrate' (語りを始めている)."
      },
      {
        q: "What is the 'deeper problem' identified in paragraph three?",
        choices: ["Analog compositing was too expensive", "Falsification detection becomes a technical cat-and-mouse, so machine-based verification hits a principled limit", "Cameras will soon disappear", "Photographs are too numerous to store"],
        answerIndex: 1,
        explanation: "Paragraph three says detection of falsification ends in a technical game of cat and mouse (いたちごっこ), so the idea of securing evidentiary power by machines reaches a principled limit when machines themselves can fabricate falsehoods."
      },
      {
        q: "According to the conclusion, where does the lie reside?",
        choices: ["In the camera lens", "In the light itself", "In the sensitive material", "In human beings who quote images severed from their context"],
        answerIndex: 3,
        explanation: "The final paragraph states photographs do not lie; it is humans who sever the context as they quote an image (文脈を切り離して画像を引用する人間の側) who lie."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-75 — Commuting culture
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-75",
    title: "通勤[つうきん]という名[な]の儀式[ぎしき]",
    titleReading: "つうきんというなのぎしき",
    level: "N1",
    summary: "A cultural analysis of commuting as an intermediate zone and tacit social pact, the challenge posed by telework, and the possibility that commuting may shift from obligation to chosen movement — a dialogue with the city.",
    estMinutes: 7,
    tags: ["society", "cities", "work"],
    body: [
      "都市[とし]に暮[く]らす人々[ひとびと]の一日[いちにち]は、多[おお]くの場合[ばあい]、通勤[つうきん]という移動[いどう]から始[はじ]まる。満員[まんいん]電車[でんしゃ]の中[なか]で身[み]じろぎもせず過[す]ごす時間[じかん]は、快適[かいてき]さとは無縁[むえん]であるにもかかわらず、数[すう]十[じゅう]年[ねん]にわたり国民[こくみん]の生活[せいかつ]を規定[きてい]してきた。注目[ちゅうもく]すべきは、この時間[じかん]が単[たん]なる移動[いどう]の費用[ひよう]と見[み]なされてきたわけではない点[てん]である。家[いえ]という私的[してき]空間[くうかん]と職場[しょくば]という公的[こうてき]空間[くうかん]の間[あいだ]に挟[はさ]まれた通勤[つうきん]は、心理[しんり]学[がく]的[てき]には中間[ちゅうかん]領域[りょういき]、いわば敷居[しきい]の上[うえ]の時間[じかん]なのである。",
      "この中間[ちゅうかん]性[せい]ゆえに、通勤[つうきん]電車[でんしゃ]の車内[しゃない]では独特[どくとく]の礼法[らいほう]が機能[きのう]してきた。通話[つうわ]を慎[つつし]み、混雑[こんざつ]の中[なか]で互[たが]いに身[み]を細[ほそ]め合[あ]い、必要[ひつよう]以上[いじょう]の他者[たしゃ]関[かん]与[よ]を避[さ]ける。誰[だれ]からも強制[きょうせい]されないのに守[まも]られるこの作法[さほう]は、見[み]知[し]らぬ他者[たしゃ]と密接[みっせつ]に隣[とな]り合[あ]いながら平穏[へいおん]を保[たも]つため、都市[とし]民[みん]が獲得[かくとく]した默契[もっけい]と言[い]える。通勤[つうきん]文化[ぶんか]を論[ろん]じるとは、個[こ]の集合[しゅうごう]である都市[とし]が、どのように匿名[とくめい]性[せい]の中[なか]の秩序[ちつじょ]を編[あ]み上[あ]げてきたかを検証[けんしょう]することにほかならない。",
      "テレワークの普及[ふきゅう]は、この儀式[ぎしき]を一度[いちど]きり止[や]める契機[けいき]となったかのように見[み]えた。通勤[つうきん]時間[じかん]の削減[さくげん]は生産[せいさん]性[せい]向上[こうじょう]として歓迎[かんげい]され、満員[まんいん]電車[でんしゃ]の解消[かいしょう]は都市[とし]計画[けいかく]の夢[ゆめ]の実現[じつげん]かと思[おも]われた。しかし、制限[せいげん]の緩和[かんわ]後[ご]も、多[おお]くの組織[そしき]が出勤[しゅっきん]を部分的[ぶぶんてき]に復活[ふっかつ]させたのはなぜか。物理[ぶつり]的[てき]な効率[こうりつ]だけでは測[はか]れないもの——偶然[ぐうぜん]の対話[たいわ]が生[う]む発想[はっそう]、組織[そしき]への帰属[きぞく]意識[いしき]、そして「出[で]かけること」それ自体[じたい]の満足[まんぞく]——が、通勤[つうきん]という儀式[ぎしき]の中[なか]に語[かた]られてきたからであろう。",
      "通勤[つうきん]が全面的[ぜんめんてき]に消[き]える未来[みらい]は、当面[とうめん]、来[こ]なさそうである。ただし、その形[かたち]は変[か]わりつつある。オフィスへの出勤[しゅっきん]を週[しゅう]のうち数日[すうじつ]に絞[しぼ]る働[はたら]き方[かた]が定着[ていちゃく]しつつある今[いま]、通勤[つうきん]は義務[ぎむ]から選択[せんたく]へと性質[せいしつ]を移[うつ]しつつある。義務[ぎむ]としての通勤[つうきん]が減[へ]るなら、残[のこ]るのは自[じ]発[はつ]的[てき]に選[えら]ばれた移動[いどう]であり、それは徒歩[とほ]や自転車[じてんしゃ]という身体的[しんたいてき]な手段[しゅだん]への回帰[かいき]をも促[うなが]すかもしれない。移動[いどう]の手段[しゅだん]を選[えら]ぶ自由[じゆう]が広[ひろ]がるとき、通勤[つうきん]は苦役[くえき]から、都市[とし]との対話[たいわ]の時間[じかん]へと転化[てんか]する可能性[かのうせい]を秘[ひ]めているのである。"
    ],
    translation: [
      "The day of those who live in cities usually begins with the movement called commuting. The time spent motionless in packed trains, though far from comfortable, has defined the lives of the nation for decades. What deserves attention is that this time has not been regarded merely as the cost of movement. Sandwiched between the private space of home and the public space of the workplace, commuting is, psychologically, an intermediate zone — time spent, as it were, on the threshold.",
      "Precisely because it is an intermediate zone, a distinctive etiquette has functioned inside the commuting train. Passengers restrain phone calls, fold themselves together amid the crush, and avoid interference with others beyond what is necessary. This code, observed though enforced by no one, may be called a tacit pact won by city dwellers so that they may keep the peace while pressed shoulder to shoulder with strangers. To discuss commuting culture is nothing other than to examine how a city, an aggregate of individuals, has woven order within anonymity.",
      "The spread of telework seemed poised to halt this ritual once and for all. The reduction of commuting time was welcomed as a gain in productivity, and the elimination of packed trains seemed to realize urban planning's dream. Yet even after restrictions eased, many organizations partially revived attendance. The reason is presumably that things not measurable by physical efficiency — the ideas born of chance conversation, the sense of belonging to an organization, and the satisfaction of 'going out' itself — had been narrated within the ritual of commuting.",
      "A future in which commuting disappears entirely seems, for the present, unlikely to arrive. Its form, however, is changing. Now that work styles confining office attendance to a few days a week are taking root, commuting is shifting in character from obligation to choice. If obligatory commuting dwindles, what remains is movement voluntarily chosen, which may even encourage a return to bodily means such as walking and cycling. When freedom to choose the means of movement widens, commuting harbors the possibility of being transformed from a penalty into a time of dialogue with the city."
    ],
    questions: [
      {
        q: "How is commuting characterized psychologically in the passage?",
        choices: ["As pure leisure", "As an intermediate zone between private and public space — time on the threshold", "As unpaid overtime", "As a form of exercise"],
        answerIndex: 1,
        explanation: "Paragraph one describes commuting, sandwiched between home's private space and the workplace's public space, as a psychological intermediate zone — time on the threshold (敷居の上の時間)."
      },
      {
        q: "What does the author call the unspoken code of train behavior?",
        choices: ["Government regulation", "A relic of village society", "A marketing invention", "A tacit pact city dwellers won to keep peace amid anonymity"],
        answerIndex: 3,
        explanation: "Paragraph two calls the unenforced etiquette of restraint a tacit pact (默契) won by city dwellers to keep the peace while pressed close to strangers."
      },
      {
        q: "Why did many organizations partially restore office attendance after restrictions eased?",
        choices: ["Because benefits not measurable by efficiency — chance conversation, belonging, the pleasure of going out — had lived within the commuting ritual", "Because telework was banned by law", "To justify rising office rents", "Because trains had become too empty"],
        answerIndex: 0,
        explanation: "Paragraph three attributes the partial revival of attendance to things unmeasurable by physical efficiency — ideas from chance talk, belonging, and the satisfaction of going out — narrated within the commuting ritual."
      },
      {
        q: "What transformation of commuting does the final paragraph envision?",
        choices: ["Total abolition of commuting", "Commuting becoming compulsory again", "Commuting shifting from obligation to choice, potentially becoming a dialogue with the city", "Commuting moving underground"],
        answerIndex: 2,
        explanation: "The final paragraph says commuting is shifting from obligation to choice as multi-day office attendance takes root, and may transform from a penalty into a time of dialogue with the city (都市との対話の時間へと転化)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-76 — Deep reading vs skimming
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-76",
    title: "熟読[じゅくどく]と流[なが]し読[よみ] ― 読書[どくしょ]の深[ふか]さをめぐって",
    titleReading: "じゅくどくとながしよみどくしょのふかさをめぐって",
    level: "N1",
    summary: "An essay on deep reading versus skimming: the reconstruction of arguments that only slow reading trains, the risk of nostalgia in its praise, and the deliberate countermeasure of reclaiming long, concentrated reading.",
    estMinutes: 8,
    tags: ["education", "media", "cognition"],
    body: [
      "画面[がめん]上[じょう]の文字[もじ]を素早[すばや]く走[はし]らせ、関[かん]連[れん]語[ご]で次[つぎ]の情報[じょうほう]へ跳[と]ぶ——この読[よ]み方[かた]が日常[にちじょう]になった今[いま]、私[わた]したちは読[よ]むという行為[こうい]の性質[せいしつ]そのものを問[と]い直[なお]す必要[ひつよう]に迫[せま]られている。流[なが]し読[よみ]は、大量[たいりょう]の情報[じょうほう]から必要[ひつよう]な断片[だんぺん]をすくい上[あ]げる点[てん]で明[めい]らかに有用[ゆうよう]であり、それ自体[じたい]を否定[ひてい]する理由[りゆう]はない。問題[もんだい]は、この様式[ようしき]が唯[ゆい]一[いつ]の読[よ]み方[かた]として標準[ひょうじゅん]化[か]したとき、失[うしな]われるものの存在[そんざい]である。",
      "熟読[じゅくどく]には、テキストの流[なが]れに身[み]を任[まか]せ、論理[ろんり]の接続[せつぞく]や修辞[しゅうじ]の機能[きのう]を一[いっ]歩[ほ]一[ほ]歩[ほ]検証[けんしょう]するという、時間[じかん]を要[よう]する操作[そうさ]が伴[ともな]う。しかし、この遅[おく]さこそが、理解[りかい]を「情報[じょうほう]の獲得[かくとく]」から「思考[しこう]の組[くみ]立[た]て」へと変[か]えるのである。長文[ちょうぶん]を最後[さいご]まで読[よ]み通[とお]す経験[けいけん]は、途中[とちゅう]で放棄[ほうき]したくなる誘惑[ゆうわく]に抗[こう]する訓練[くんれん]であり、他人[たにん]の論考[ろんこう]の構造[こうぞう]を頭[あたま]の中[なか]で再構築[さいこうちく]する作業[さぎょう]でもある。流[なが]し読[よみ]では身[み]に付[つ]かない、この再構築[さいこうちく]の力[ちから]こそ、複雑[ふくざつ]な主張[しゅちょう]を検討[けんとう]する土台[どだい]になると指摘[してき]する論者[ろんしゃ]は多[おお]い。",
      "一方[いっぽう]、熟読[じゅくどく]礼賛[れいさん]が懐古[かいこ]趣味[しゅみ]に陥[おちい]る危険[きけん]もあることも認[みと]めねばならない。読[よ]み方[かた]は目的[もくてき]によって選[えら]ぶべきものであり、辞書[じしょ]的[てき]な確認[かくにん]や速報[そくほう]の把握[はあく]に熟読[じゅくどく]を求[もと]めるのは不毛[ふもう]だろう。真[しん]に問[と]われるべきは、読[よ]み方[かた]の選択肢[せんたくし]が、技術[ぎじゅつ]と市場[しじょう]の圧力[あつりょく]によって一方[いっぽう]へ偏[かたよ]っていないかという点[てん]である。注視[ちゅうし]が求[もと]められるのは、推薦[すいせん]アルゴリズムが短文[たんぶん]を供給[きょうきゅう]し続[つづ]ける環境[かんきょう]で、長[ちょう]時間[じかん]の集中[しゅうちゅう]という能力[のうりょく]が「使[つか]われなくなる」ことによって萎[な]えていくという、用[よう]不[ふ]用[よう]の原理[げんり]である。",
      "したがって、私[わた]したちに求[もと]められているのは、読[よ]み方[かた]の階層[かいそう]を自覚[じかく]することであろう。調[しら]べる読[よ]み、流[なが]す読[よ]み、沈[しず]み込[こ]む読[よ]み——それぞれが別[べつ]の能力[のうりょく]を鍛[きた]え、別[べつ]の報酬[ほうしゅう]を返[かえ]す。問題[もんだい]は、後者[こうしゃ]を選[えら]ぶ経験[けいけん]が生活[せいかつ]から消[き]えかけていることにある。難[むずか]しい本[ほん]を机[つくえ]に向[む]かって読[よ]む時間[じかん]を、あえて日課[にっか]にする。それは旧[きゅう]式[しき]な美徳[びとく]の復古[ふっこ]ではなく、技術[ぎじゅつ]環境[かんきょう]が偏重[へんちょう]する読[よ]み方[かた]への、意[い]図[と]的[てき]な対抗[たいこう]手段[しゅだん]と言[い]うべきである。"
    ],
    translation: [
      "Skimming one's eyes swiftly across on-screen text, leaping to the next piece of information via related words — now that this mode of reading has become the norm, we are pressed to re-examine the very nature of reading as an act. Skimming is manifestly useful for scooping up necessary fragments from a mass of information, and there is no reason to condemn it in itself. The problem lies in what is lost when this style becomes standardized as the only way of reading.",
      "Deep reading entails a time-consuming operation: abandoning oneself to the flow of the text and verifying, step by step, how its logic coheres and its rhetoric functions. Yet it is precisely this slowness that turns understanding from the acquisition of information into the assembly of thought. The experience of reading a long text through to the end is a training in resisting the temptation to abandon it midway, and at the same time an operation of reconstructing the structure of another's argument within one's own head. Many commentators point out that this power of reconstruction, unattainable through skimming, forms the groundwork for weighing complex claims.",
      "On the other hand, we must admit that praise of deep reading risks lapsing into nostalgia. Modes of reading should be chosen according to purpose, and demanding deep reading for dictionary-like checks or the grasping of breaking news would be barren. What should truly be questioned is whether the menu of reading styles has been skewed to one side by technological and market pressures. What demands vigilance is the use-it-or-lose-it principle whereby, in an environment where recommendation algorithms keep supplying short texts, the capacity for long hours of concentration withers from disuse.",
      "Hence what is asked of us is to be conscious of the strata of reading. Reading to look things up, reading to skim, reading to sink deep — each forges a different faculty and returns a different reward. The trouble is that experience of the last is vanishing from daily life. To make, deliberately, a daily habit of the hours spent facing a desk with a difficult book is not a restoration of old-fashioned virtue; it should rather be called a deliberate countermeasure against the styles of reading that our technological environment overweights."
    ],
    questions: [
      {
        q: "What is the author's stance on skimming itself?",
        choices: ["It is useful for extracting fragments from mass information and should not be condemned in itself", "It is always inferior to deep reading", "It should be banned in schools", "It is the only realistic reading mode"],
        answerIndex: 0,
        explanation: "Paragraph one grants skimming is manifestly useful for scooping needed fragments from mass information and denies any reason to condemn it in itself (それ自体を否定する理由はない)."
      },
      {
        q: "What does deep reading accomplish beyond gaining information?",
        choices: ["Faster news consumption", "Larger vocabulary", "It turns understanding into the assembly of thought by rebuilding others' arguments in one's head", "Better handwriting"],
        answerIndex: 2,
        explanation: "Paragraph two says deep reading's slowness converts understanding from information acquisition into the assembly of thought, and that reconstructing another's argument mentally grounds the weighing of complex claims (思考の組み立て)."
      },
      {
        q: "What risk does the author see in praising deep reading?",
        choices: ["It raises book prices", "It can lapse into nostalgia; reading modes should be chosen by purpose", "It damages eyesight", "It discourages algorithms from improving"],
        answerIndex: 1,
        explanation: "Paragraph three warns that praise of deep reading risks lapsing into nostalgic taste (懐古趣味に陥る), since reading modes should be chosen according to purpose."
      },
      {
        q: "What is the 'use-it-or-lose-it' principle cited in paragraph three?",
        choices: ["Libraries discard unread books", "Reading skills improve only in paid jobs", "Algorithms learn user habits", "The capacity for long concentration withers in environments that keep supplying short texts"],
        answerIndex: 3,
        explanation: "Paragraph three describes the principle that in environments where recommendation algorithms supply short texts, the capacity for hours-long concentration withers from disuse (用不用の原理)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-77 — Aging and technology
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-77",
    title: "高齢[こうれい]化[か]社会[しゃかい]と技術[ぎじゅつ] ― 支援[しえん]のあり方[かた]を考[かんが]える",
    titleReading: "こうれいかしゃかいとぎじゅつしえんのありかたをかんがえる",
    level: "N1",
    summary: "An essay on aging and technology: why support must preserve the user's initiative, how device habituation becomes a new axis of inequality, and the conditions under which technology can complement human dignity.",
    estMinutes: 7,
    tags: ["society", "technology", "aging"],
    body: [
      "人口[じんこう]の高齢[こうれい]化[か]が加速[かそく]する日本[にほん]において、技術[ぎじゅつ]は老[お]いとどう向[む]き合[あ]うべきかという問[と]いが、政策[せいさく]と倫理[りんり]の双方[そうほう]に突[つ]き付[つ]けられている。介護[かいご]ロボットや見守[みまも]りセンサー、音声[おんせい]操作[そうさ]の家電[かでん]——開発[かいはつ]の現場[げんば]では、労働[ろうどう]力[りょく]不足[ぶそく]を補[ほ]う装置[そうち]としての期待[きたい]が高[たか]まる一方[いっぽう]だ。しかし、高齢[こうれい]者[しゃ]を「支援[しえん]の対象[たいしょう]」として画[かく]一[いつ]的[てき]に扱[あつ]かう発想[はっそう]は、彼[かれ]ら[ら]の多様[たよう]な生[せい]を平面[へいめん]化[か]する危険[きけん]を常[つね]に孕[はら]んでいる。",
      "まず、技術[ぎじゅつ]導入[どうにゅう]の目的[もくてき]を、不便[ふべん]の解消[かいしょう]だけに置[お]いてよいかという問[と]いがある。高齢[こうれい]者[しゃ]の中[なか]には、身[み]の回[まわ]りの世話[せわ]を全部[ぜんぶ]機械[きかい]に任[まか]せること自体[じたい]を、尊厳[そんげん]の侵食[しんしょく]と感[かん]じる人[ひと]も少[すく]なくない。自立[じりつ]とは、何[なに]も人間[にんげん]の力[ちから]を借[か]りないことではない。他者[たしゃ]の介助[かいじょ]を適切[てきせつ]に受[う]け入[い]れ、それでも自分[じぶん]で決[き]め、自分[じぶん]で行[おこな]えることを保[たも]つことである。したがって、優[ゆう]れた支援[しえん]技術[ぎじゅつ]とは、使用者[しようしゃ]が「助[たす]けられている」と感[かん]じる程度[ていど]を可変[かへん]にできる装置[そうち]、すなわち主導権[しゅどうけん]を手[て]放[はな]さない設計[せっけい]の技術[ぎじゅつ]であろう。",
      "次[つぎ]に、デジタル機器[きき]の操作[そうさ]を巡[めぐ]る不[ふ]均[きん]等[とう]に注目[ちゅうもく]したい。行政[ぎょうせい]手続[てつづ]きや銀行[ぎんこう]取引[とりひき]のオンライン化[か]は、若[わか]い世代[せだい]には利便[りべん]であっても、慣[な]れない端末[たんまつ]を前[まえ]に立[た]ち尽[つ]くす高齢[こうれい]者[しゃ]にとっては参入[さんにゅう]の障壁[しょうへき]となる。技術[ぎじゅつ]の便益[べんえき]は、使[つか]い方[かた]を学[まな]ぶ時間[じかん]と経済[けいざい]的[てき]余裕[よゆう]を持[も]つ者[もの]にまず届[とど]き、その外[そと]に置[お]き去[ざ]りにされた者[もの]の不利[ふり]は静[しず]かに蓄積[ちくせき]される。世代[せだい]間[かん]格差[かくさ]は、所得[しょとく]の差[さ]だけではなく、「機器[きき]への習熟[しゅうじゅく]度[ど]」という新[しん]たな軸[じく]でも測[はか]られる時代[じだい]になったのである。",
      "それでも、悲観[ひかん]すべき結論[けつろん]を急[いそ]ぐ必要[ひつよう]はない。技術[ぎじゅつ]の適用[てきよう]範囲[はんい]を決[き]めるのは、最終[さいしゅう]的[てき]には社会[しゃかい]の側[がわ]の設計[せっけい]だからである。高齢[こうれい]者[しゃ]自身[じしん]を開発[かいはつ]の初期[しょき]から参画[さんかく]させ、障害[しょうがい]の有無[うむ]を問[と]わず使[つか]える標準[ひょうじゅん]装備[そうび]として対面[たいめん]支援[しえん]を併設[へいせつ]する——こうした方策[ほうさく]は、既[すで]に実践[じっせん]可能[かのう]である。老[お]いとは喪失[そうしつ]の過程[かてい]であると同時[どうじ]に、経験[けいけん]の蓄積[ちくせき]の過程[かてい]でもある。技術[ぎじゅつ]がこの後者[こうしゃ]に光[ひかり]を当[あ]て、喪失[そうしつ]を和[わ]らげるに留[とど]まるのであれば、それは人間[にんげん]の尊厳[そんげん]に敵[てき]するどころか、その最[もっとも]も良[よ]い補完[ほかん]となるだろう。"
    ],
    translation: [
      "In Japan, where population aging is accelerating, the question of how technology should face old age is being thrust upon both policy and ethics. In the field, expectations are rising for care robots, monitoring sensors, and voice-operated appliances as devices to offset labor shortages. Yet the habit of treating the elderly uniformly as 'objects of support' always harbors the danger of flattening their diverse lives.",
      "First, there is the question of whether the aim of introducing technology may be placed solely on the elimination of inconvenience. Not a few elderly people feel that leaving every daily task to machines is itself an erosion of dignity. Independence does not mean refusing all human help. It means accepting assistance appropriately while still keeping what one decides and does oneself. An excellent support technology, therefore, would be a device that lets the user vary the degree to which one feels 'helped' — in other words, a technology designed never to surrender initiative.",
      "Next, attention must be paid to the inequality surrounding the operation of digital devices. The move of administrative procedures and banking online is a convenience to younger generations, but to the elderly who stand helpless before an unfamiliar terminal it becomes a barrier to entry. The benefits of technology reach first those with the time to learn and the financial slack, and the disadvantage of those left outside quietly accumulates. Intergenerational disparity has come to be measured not only by differences in income but by a new axis: the degree of habituation to devices.",
      "Even so, there is no need to rush to a pessimistic conclusion, for it is society's side that ultimately decides the range of technology's application. Involving the elderly themselves in development from the earliest stage, and installing face-to-face support alongside standard equipment usable regardless of disability — such measures are already practicable. Old age is a process of loss, but at the same time a process of accumulated experience. If technology casts light on the latter and contents itself with softening the former, far from opposing human dignity it will become its finest complement."
    ],
    questions: [
      {
        q: "What danger does the author see in treating the elderly as 'objects of support'?",
        choices: ["It raises insurance costs", "It flattens their diverse lives", "It slows technological research", "It embarrasses their families"],
        answerIndex: 1,
        explanation: "Paragraph one warns that uniformly treating the elderly as 'objects of support' harbors the constant danger of flattening their diverse lives (多様な生を平面化する危険)."
      },
      {
        q: "How is true independence defined in paragraph two?",
        choices: ["Refusing all help from others", "Living completely without machines", "Accepting help appropriately while keeping what one decides and does oneself", "Outsourcing decisions to artificial intelligence"],
        answerIndex: 2,
        explanation: "Paragraph two defines independence as appropriately accepting others' assistance while still keeping what one decides and does oneself (他者の介助を適切に受け入れ、それでも自分で決め、自分で行えることを保つこと)."
      },
      {
        q: "What new axis of inequality is identified in paragraph three?",
        choices: ["Degree of habituation to devices, alongside income", "Place of residence", "Number of children", "Level of formal education"],
        answerIndex: 0,
        explanation: "Paragraph three states generational disparity is now measured not only by income differences but by a new axis — the degree of habituation to devices (機器への習熟度という新たな軸)."
      },
      {
        q: "Under what condition would technology complement human dignity, per the conclusion?",
        choices: ["If it replaces all human caregivers", "If it maximizes productivity", "If it monitors the elderly constantly", "If it casts light on accumulated experience and contents itself with softening loss"],
        answerIndex: 3,
        explanation: "The conclusion argues that if technology illuminates old age's accumulation of experience and confines itself to softening loss, it becomes dignity's finest complement rather than its enemy (最も良い補完となる)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-78 — Live performance in a recorded world
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-78",
    title: "録音[ろくおん]された音[おと]と生[なま]の音[おと]の間[あいだ]",
    titleReading: "ろくおんされたおとなまのおとのあいだ",
    level: "N1",
    summary: "An essay on recorded versus live music: how recordings internalized the standard of perfection, why live performance's unrepeatable eventhood becomes a scarce good, and why the two styles must be appraised by their distinct roles.",
    estMinutes: 8,
    tags: ["music", "culture", "technology"],
    body: [
      "録音[ろくおん]技術[ぎじゅつ]の成熟[せいじゅく]は、音楽[おんがく]体験[たいけん]の地形[ちけい]を根[ね]こそぎ変[か]えた。かつて音楽[おんがく]は、奏[かな]でる者[もの]と聴[き]く者[もの]が同[おな]じ場所[ばしょ]に居[い]る間[あいだ]しか存在[そんざい]しなかった。演奏[えんそう]は一[いっ]回[かい]きりの出来事[できごと]であり、その再現[さいげん]は不可能[ふかのう]だった。ところが録音[ろくおん]は、演奏[えんそう]を物品[ぶっぴん]に封[ふう]じ込[こ]め、時間[じかん]と場所[ばしょ]を超[こ]えて反復[はんぷく]可能[かのう]にした。この転換[てんかん]がもたらした豊[ゆた]かさは計[はか]り知[し]れない。まったく出会[であ]わないはずの時[じ]代[だい]や国[くに]の音[おと]が、誰[だれ]の耳[みみ]にも届[とど]くようになったのである。",
      "しかし、この便益[べんえき]には代価[だいか]が伴[ともな]った。反復[はんぷく]可能[かのう]な録音[ろくおん]は、聴[き]き手[て]の耳[みみ]を「完璧[かんぺき]な再現[さいげん]」に慣[な]れさせ、一度[いちど]の誤[あやま]りも許[ゆる]されない演奏[えんそう]という基準[きじゅん]を内面化[ないめんか]させた。生[なま]の演奏[えんそう]に宿[やど]る微妙[びみょう]な揺[ゆ]らぎ——速度[そくど]の緩[ゆる]急[きゅう]、音[ね]色[いろ]の温度[おんど]、演奏者[えんそうしゃ]の呼吸[こきゅう]——は、録音[ろくおん]の基準[きじゅん]からはノイズとして傍観[ぼうかん]される。逆説[ぎゃくせつ]的[てき]なことに、完璧[かんぺき]な録音[ろくおん]を何度[なんど]も聴[き]いた耳[みみ]ほど、生[なま]の不完全[ふかんぜん]さに不満[ふまん]を覚[おぼ]えやすくなるのである。",
      "にもかかわらず、ライブの現場[げんば]は消[き]えず、むしろチケットの高騰[こうとう]という形[かたち]で、その価値[かち]の再評価[さいひょうか]が進[す]んでいる。一度[いちど]きりの場[ば]に集[つど]う人々[ひとびと]の呼吸[こきゅう]が、演奏[えんそう]そのものを微妙[びみょう]に押[お]し引[ひ]きする——この相互作用[そうごさよう]は録音[ろくおん]では再現[さいげん]できない。聴衆[ちょうしゅう]にとってライブとは、完璧[かんぺき]さの追求[ついきゅう]ではなく、「今[いま]ここでしか起[お]きないこと」への立[りっ]ち会[あ]いである。記録[きろく]が無限[むげん]に増[ふ]える時代[じだい]だからこそ、反復[はんぷく]不能[ふのう]な出来事[できごと]に参加[さんか]する体験[たいけん]が、希少[きしょう]な財[ざい]として振[ふ]る舞[まい]うようになったのである。",
      "録音[ろくおん]とライブは、対立[たいりつ]する概念[がいねん]ではなく、互[たが]いの意義[いぎ]を照[て]らし合[あ]わせる二[ふた]つの様式[ようしき]と考[かんが]えるべきであろう。録音[ろくおん]は音[おと]を史料[しりょう]として保存[ほぞん]し、学[まな]びと参照[さんしょう]の基盤[きばん]を与[あた]える。ライブは音[おと]を出来事[できごと]として体験[たいけん]させ、記録[きろく]では伝[つた]わらない身体[しんたい]性[せい]を伝[つた]える。録音[ろくおん]の完璧[かんぺき]さを基準[きじゅん]にライブを裁[さば]くことも、ライブの熱量[ねつりょう]を基準[きじゅん]に録音[ろくおん]を凡庸視[ぼんようし]することも、ともに様式[ようしき]の混同[こんどう]である。それぞれが果[はた]たす役割[やくわり]を区別[くべつ]して評価[ひょうか]する眼[がん]こそ、録音[ろくおん]時代[じだい]の聴覚[ちょうかく]文化[ぶんか]が要求[ようきゅう]するリテラシーなのである。"
    ],
    translation: [
      "The maturing of recording technology transformed the topography of musical experience at a stroke. Once, music existed only while player and listener occupied the same place. Performance was a once-only event, impossible to reproduce. Recording, however, sealed performance inside an object and made it repeatable across time and place. The richness this change brought is immeasurable: the sounds of ages and lands one would never otherwise encounter became audible to anyone.",
      "Yet this benefit carried a price. The repeatable recording accustomed listeners' ears to 'perfect reproduction' and internalized a standard of performance in which not a single slip is forgiven. The subtle fluctuation inherent in live performance — the tempo's ebb and flow, the warmth of tone, the performer's breathing — is observed as mere noise by that standard. Paradoxically, the more one has heard flawless recordings, the more readily one feels dissatisfied with the imperfection of the live.",
      "Nevertheless, the live scene has not vanished; rather, its value is being reappraised in the form of soaring ticket prices. The breathing of the crowd gathered in a once-only space subtly presses and slackens the performance itself — an interplay recordings cannot reproduce. For the audience, a live show is not the pursuit of perfection but the witnessing of 'what happens only here and now.' Precisely because records multiply without bound, participation in an unrepeatable event has come to behave like a scarce good.",
      "Recording and the live should be considered not as opposing concepts but as two styles that illuminate each other's significance. Recording preserves sound as historical material and provides the groundwork of study and reference; the live lets one experience sound as an event and conveys a corporeality records cannot transmit. To judge the live by the perfection of recordings, or to scorn recordings by the heat of the live, are both confusions of style. The eye to appraise each by the role it plays is the literacy demanded of auditory culture in the age of the recording."
    ],
    questions: [
      {
        q: "What 'richness' did recording bring, according to paragraph one?",
        choices: ["Cheaper musical instruments", "Universal musical training", "Sounds of distant ages and lands became audible to anyone", "Longer concert seasons"],
        answerIndex: 2,
        explanation: "Paragraph one concludes that thanks to recording, sounds of ages and lands one would never encounter became audible to anyone (誰の耳にも届くようになった)."
      },
      {
        q: "How did recordings change listeners' ears?",
        choices: ["They internalized a standard of flawless reproduction, treating live fluctuation as noise", "They sharpened ears for improvisation", "They ended music criticism", "They reduced concert attendance to zero"],
        answerIndex: 0,
        explanation: "Paragraph two says repeatable recordings accustomed ears to perfect reproduction and internalized the standard of a performance forgiving no slip, under which live fluctuation is observed as noise (ノイズとして傍観される)."
      },
      {
        q: "What does the author say a live show fundamentally is for its audience?",
        choices: ["A cheaper form of listening", "Witnessing what happens only here and now, not a pursuit of perfection", "A chance to buy merchandise", "A rehearsal for recordings"],
        answerIndex: 1,
        explanation: "Paragraph three defines the live for the audience not as the pursuit of perfection but as witnessing 'what happens only here and now' (今ここでしか起きないことへの立ち会い)."
      },
      {
        q: "What confusion of styles does the final paragraph warn against?",
        choices: ["Mixing musical genres at festivals", "Playing recordings at concerts", "Recording performances without consent", "Judging the live by recorded perfection, or recordings by live heat"],
        answerIndex: 3,
        explanation: "The final paragraph calls both judging the live by recording's perfection and scorning recordings by live heat confusions of style (様式の混同), demanding appraisal by each style's role."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-79 — The value of boredom
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-79",
    title: "退屈[たいくつ]という贈[おく]り物[もの]を取[と]り戻[もど]す",
    titleReading: "たいくつというおくりものをとりもどす",
    level: "N1",
    summary: "An essay defending boredom: its extermination by devices, its role as the occasion for inner resources and improvisation, the caution that boredom alone guarantees nothing, and why blank gaps are the minimal hygiene of the self.",
    estMinutes: 7,
    tags: ["psychology", "society", "technology"],
    body: [
      "現代[げんだい]の生活[せいかつ]から、退屈[たいくつ]はほとんど駆逐[かくちく]されたと言[い]ってよい。列[れつ]に並[なら]ぶ数分[すうふん]、電車[でんしゃ]を待[ま]つ数分[すうふん]、隙[すき]あらば画面[がめん]を引[ひ]き出[だ]し、心[こころ]が空[あ]く瞬間[しゅんかん]を即座[そくざ]に埋[う]める装置[そうち]が常[つね]に手[て]の届[とど]く距離[きょり]にある。この便利[べんり]さは疑[うたが]いない。しかし、退屈[たいくつ]の駆逐[かくちく]が私[わた]したちの内面[ないめん]から何[なに]を削[けず]り取[と]ったのかについて、立[りっ]ち止[ど]まって考[かんが]える機会[きかい]は、その駆逐[かくちく]によってこそ消[き]え果[は]てたのである。",
      "退屈[たいくつ]とは、刺激[しげき]の欠乏[けつぼう]に対[たい]して心[こころ]が示[しめ]す不快[ふかい]な反応[はんのう]である。しかし、この不快[ふかい]さに耐[た]え得[う]る時間[じかん]こそ、心[こころ]が自分[じぶん]の内側[うちがわ]の資源[しげん]に目[め]を向[む]ける唯一[ゆいいつ]の機会[きかい]でもあった。子[こ]どもが「何[なに]もない」と言[い]って転[ね]がりながら、やがて遊[あそ]びの規則[きそく]を即興[そっきょう]で編[あ]み出[だ]すように、大人[おとな]の発想[はっそう]もまた、与[あた]えられた刺激[しげき]が途[と]切[ぎ]れた地点[ちてん]から始[はじ]まる。退屈[たいくつ]を即座[そくざ]に解消[かいしょう]する習慣[しゅうかん]は、この即興[そっきょう]の筋肉[きんにく]を、使[つか]う機会[きかい]ごと失[うしな]わせていく。",
      "もっとも、退屈[たいくつ]礼賛[れいさん]には留意[りゅうい]が要[よう]する。退屈[たいくつ]それ自体[じたい]が創造[そうぞう]性[せい]を保証[ほしょう]するわけではなく、それを材[ざい]料[りょう]に変[か]えるための素養[そよう]——知識[ちしき]、語彙[ごい]、問[もん]いの作[つく]り方[かた]——がなくては、長[ちょう]時間[じかん]の空[むな]しさは焦[あせ]りに変[か]わるだけである。その上[うえ]でなお、退屈[たいくつ]に身[み]を任[まか]せるためには、刺激[しげき]への欲求[よっきゅう]を一時的[いちじてき]に差[さ]し置[お]く意志[いし]が必要[ひつよう]になる。この意志[いし]は、自然[しぜん]には生[う]まれない。音[おと]のない車内[しゃない]で手[て]を膝[ひざ]の上[うえ]に置[お]いて座[すわ]る、というような小[ちい]さな実践[じっせん]を通[つう]じて初[はつ]めて鍛[きた]えられるのである。",
      "退屈[たいくつ]を贈[おく]り物[もの]と呼[よ]ぶ理由[りゆう]は、それが自分[じぶん]の内側[うちがわ]を覗[のぞ]く唯一[ゆいいつ]の窓[まど]だからである。常[つね]に何[なに]かを見[み]て、聴[き]き、反応[はんのう]していれば、自分[じぶん]の頭[あたま]が何[なに]を欲[ほっ]しているのかを確[かく]かめる暇[ひま]はない。退屈[たいくつ]の瞬間[しゅんかん]、初[はじ]めて願望[がんぼう]が雑音[ざつおん]の中[なか]から浮[う]かび上[あ]がる。完璧[かんぺき]に退屈[たいくつ]を駆逐[かくちく]した社会[しゃかい]は、皮肉[ひにく]にも、自分[じぶん]を最[もっとも]も深[ふか]く退屈[たいくつ]させるもの——自分[じぶん]の願望[がんぼう]と向[む]き合[あ]うこと——をも駆逐[かくちく]した社会[しゃかい]にほかならない。だからこそ、わずかな隙間[すきま]をあえて空白[くうはく]のまま残[のこ]すことは、贅沢[ぜいたく]ではなく、自己[じこ]を保[たも]つための最小[さいしょう]限[げん]の衛生[えいせい]なのである。"
    ],
    translation: [
      "It may fairly be said that boredom has been all but exterminated from modern life. The few minutes in a queue, the few minutes waiting for a train — whenever a gap opens, a device that instantly fills the heart's empty moments always lies within reach. This convenience is beyond doubt. Yet the very extermination of boredom is what extinguished our occasions to stand still and consider what that extermination carved out of our inner lives.",
      "Boredom is the unpleasant response the mind shows to a deficit of stimulation. Yet the time that can endure this unpleasantness was also the one occasion for the mind to turn toward the resources inside itself. Just as a child saying 'there's nothing to do' rolls about and then improvises the rules of a game, the ideas of adults, too, begin at the point where given stimulation runs out. The habit of resolving boredom on the spot makes the muscle of this improvisation lose its occasions for use.",
      "That said, extolling boredom requires care. Boredom itself guarantees nothing about creativity; without the equipment to turn it into material — knowledge, vocabulary, ways of forming questions — long emptiness merely turns to anguish. Even so, to give oneself over to boredom demands the will to suspend, for a while, the craving for stimulation. This will is not born naturally. It is forged only through small practices, such as sitting with hands on one's knees inside a quiet train.",
      "Boredom deserves to be called a gift because it is the sole window through which one peers into one's own interior. So long as one is always seeing, hearing, and reacting, there is no leisure to ascertain what one's own head truly desires. Only in the moment of boredom do one's wishes surface from the static. A society that has perfectly exterminated boredom is, ironically, a society that has also exterminated the thing that bores it most deeply — facing its own desires. Hence to leave a small gap deliberately blank is not luxury but the minimal hygiene of keeping a self intact."
    ],
    questions: [
      {
        q: "What irony is pointed out in paragraph one?",
        choices: ["Devices are too expensive", "The extermination of boredom also extinguished our chances to reflect on what it removed", "Queues have vanished entirely", "Trains run faster than before"],
        answerIndex: 1,
        explanation: "Paragraph one ends that the occasion to stand still and consider what boredom's extermination carved out of our inner lives perished precisely through that extermination (その駆逐によってこそ消え果てた)."
      },
      {
        q: "What positive role does boredom play, per paragraph two?",
        choices: ["It improves eyesight", "It fills empty schedules", "It is the occasion for the mind to turn to its inner resources and improvise", "It cures insomnia"],
        answerIndex: 2,
        explanation: "Paragraph two says the time that endures boredom was the sole occasion for the mind to turn to inner resources, and adult ideas begin where given stimulation runs out (内側の資源に目を向ける唯一の機会)."
      },
      {
        q: "What caution does the author attach to praising boredom?",
        choices: ["Boredom alone guarantees nothing; without knowledge and habits of questioning it turns to anguish", "Boredom is illegal in public", "Boredom harms memory permanently", "Boredom is rare in cities"],
        answerIndex: 0,
        explanation: "Paragraph three cautions that boredom itself guarantees nothing about creativity; without knowledge, vocabulary, and ways of forming questions, long emptiness merely becomes anguish (焦りに変わるだけ)."
      },
      {
        q: "Why is leaving a small blank gap called 'minimal hygiene of the self'?",
        choices: ["It cleans digital devices", "It reduces screen-time notifications", "It is required by employers", "Because a perfectly boredom-free society also exterminates facing one's own desires, so blank gaps keep the self intact"],
        answerIndex: 3,
        explanation: "The final paragraph argues a society that perfectly exterminates boredom also exterminates facing its own deepest boredom — its desires — hence deliberately leaving blank gaps is the minimal hygiene keeping a self intact (自己を保つための最小限の衛生)."
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // r-n1-80 — Cities after the pandemic
  // ───────────────────────────────────────────────────────────
  {
    id: "r-n1-80",
    title: "パンデミック後[ご]の都市[とし] ― 集中[しゅうちゅう]の論理[ろんり]を問[と]い直[なお]す",
    titleReading: "パンデミックごのとししゅうちゅうのろんりをといなおす",
    level: "N1",
    summary: "An essay on cities after the pandemic: the questioned logic of concentration, the distinction between proximity-dependent and space-independent urban benefits, polycentral living zones, and the political will needed for the shift.",
    estMinutes: 8,
    tags: ["cities", "society", "planning"],
    body: [
      "近代[きんだい]都市[とし]は、人[ひと]と機能[きのう]を一[いっ]点[てん]に集中[しゅうちゅう]させることで成立[せいりつ]してきた。企業[きぎょう]の本社[ほんしゃ]、行政[ぎょうせい]機関[きかん]、大学[だいがく]、劇場[げきじょう]が一[いっ]箇[か]所[しょ]に集積[しゅうせき]すればするほど、付加価値[ふかかち]が生[う]まれ、地価[ちか]と賃金[ちんぎん]が上昇[じょうしょう]し、さらに人[ひと]を引[ひ]き付[つ]ける——この循環[じゅんかん]が、都市[とし]の論理[ろんり]であった。しかし、感染症[かんせんしょう]の流行[りゅうこう]は、この集中[しゅうちゅう]の論理[ろんり]に、物理[ぶつり]的[てき]な近接[きんせつ]が必要[ひつよう]とされてきた前提[ぜんてい]そのものに疑問符[ぎもんふ]を打[う]ち込[こ]んだ。オフィスに出[で]向[むか]わずに済[す]む業務[ぎょうむ]の範囲[はんい]が、実際[じっさい]には想定[そうてい]より遥[はる]かに広[ひろ]かったのである。",
      "一[いっ]見[けん]、都心[としん]の人口[じんこう]流出[りゅうしゅつ]は都市[とし]の没落[ぼつらく]の序章[じょしょう]に見[み]えるかもしれない。しかし、歴史[れきし]を振[ふ]り返[かえ]れば、大[だい]疫病[えきびょう]や戦災[せんさい]の後[ご]、都市[とし]は形[かたち]を変[か]えながらも再生[さいせい]してきた。集中[しゅうちゅう]の効用[こうよう]のうち、物理[ぶつり]的[てき]な近接[きんせつ]に依存[いぞん]する部分[ぶぶん]と、情報網[じょうほうもう]や信頼[しんらい]関係[かんけい]といった、空間[くうかん]非[ひ]依存[いぞん]の部分[ぶぶん]とを区別[くべつ]すれば、都心[としん]への一[いっ]極[きょく]集中[しゅうちゅう]の必要[ひつよう]性[せい]は、後者[こうしゃ]ほど薄[うす]いことが分[わ]かる。残[のこ]るべきは、偶然[ぐうぜん]の交差[こうさ]が創造性[そうぞうせい]を生[う]む場[ば]——劇場[げきじょう]、研究室[けんきゅうしつ]、飲食店[いんしょくてん]——であり、削減[さくげん]すべきは、日々[ひび]の定型[ていがた]業務[ぎょうむ]のためのオフィス面積[めんせき]かもしれない。",
      "こうした再編[さいへん]の核[かく]となり得[う]るのが、暮[く]らしの拠点[きょてん]から移動[いどう]圏[けん]内[ない]に医療[いりょう]、教育[きょういく]、購買[こうばい]、余暇[よか]が揃[そろ]うという、小[こ]規模[きぼ]な生活[せいかつ]圏[けん]の構想[こうそう]である。大規模[だいきぼ]なインフラへの依存[いぞん]を減[へ]らし、災害[さいがい]時[じ]の脆弱性[ぜいじゃくせい]も和[わ]らげるこの構想[こうそう]は、一[いっ]見[けん]、大都市[だいとし]の解体[かいたい]を示唆[しさ]するかに見[み]える。しかし実際[じっさい]には逆[ぎゃく]で、都心[としん]から周辺[しゅうへん]の街[まち]へと多核化[たかくか]する都市[とし]は、農村[のうそん]や山間部[さんかんぶ]との結節点[けつせつてん]として新[しん]たな役割[やくわり]を担[にな]うことになる。都市[とし]と地方[ちほう]の二項対立[にこうたいりつ]そのものが、緩[ゆる]やかに溶[と]け始[はじ]めるのである。",
      "もちろん、この転換[てんかん]が自動的[じどうてき]に実現[じつげん]するわけではない。地方[ちほう]の医療[いりょう]や教育資源[きょういくしげん]の不足[ぶそく]は長年[ちょうねん]の課題[かだい]であり、多核化[たかくか]は投資[とうし]なき理想論[りそうろん]に留[とど]まりかねない。問[と]われているのは、都市計画[としけいかく]を、不動産[ふどうさん]の収益性[しゅうえきせい]だけでなく、住民[じゅうみん]の一日[いちにち]の移動距離[いどうきょり]や交流[こうりゅう]の質[しつ]という指標[しひょう]で評価[ひょうか]し直[なお]す政治的[せいじてき]な意志[いし]である。パンデミックは、集中[しゅうちゅう]の論理[ろんり]が唯一[ゆいいつ]でないことを露呈[ろてい]させた。この機会[きかい]を活用[かつよう]するか否[いな]かは、私[わた]したちが都市[とし]を「効率[こうりつ]の器[うつわ]」として見[み]続[つづ]けるか、暮[く]らしの編成[へんせい]そのものの器[うつわ]として見[み]直[なお]すかという、世界観[せかいかん]の選択[せんたく]に係[かか]っている。"
    ],
    translation: [
      "The modern city has stood upon concentrating people and functions at a single point. The more corporate headquarters, government organs, universities, and theaters cluster in one place, the more added value is born, land prices and wages rise, and more people are drawn in — such was the logic of the city. The epidemic, however, drove a question mark into the very premise of that logic of concentration: that physical proximity is necessary. The range of work that could be done without going to the office proved far wider than had been assumed.",
      "At first glance, the outflow of population from city centers may look like the prologue to urban decline. Yet history shows that after great epidemics and war damage, cities regenerated while changing their form. If we distinguish, within the benefits of concentration, the part dependent on physical proximity from the part independent of space — information networks and relations of trust — we see that the necessity of concentrating at the center is slighter for the latter. What should remain are the places where chance crossings beget creativity — theaters, laboratories, restaurants — and what may be pared down is the floor space of offices for routine daily work.",
      "Capable of anchoring such a reorganization is the conception of small living zones in which medical care, education, shopping, and leisure lie within reach of one's dwelling. By lessening dependence on large-scale infrastructure and softening vulnerability in disasters, this conception may at first sight seem to prescribe the dismemberment of great cities. In fact the reverse: a city polycentrally diffusing from center to surrounding districts will assume a new role as a junction with villages and mountain regions. The binary opposition of city and province itself begins gently to dissolve.",
      "Of course, this shift will not happen automatically. The shortage of medical and educational resources in the provinces is a long-standing problem, and polycentralization may remain an idealism without investment. What is being asked of us is the political will to re-evaluate urban planning not merely by the profitability of real estate but by indices such as residents' daily distance of movement and the quality of their exchanges. The pandemic laid bare that the logic of concentration is not the only one. Whether we use this occasion hinges on a choice of worldview: whether we go on seeing the city as a vessel of efficiency, or see it anew as the vessel of the very arrangement of our lives."
    ],
    questions: [
      {
        q: "What did the pandemic call into question, per paragraph one?",
        choices: ["The necessity of land ownership", "The value of theaters", "The premise that physical proximity is necessary for urban functions", "The safety of public transport"],
        answerIndex: 2,
        explanation: "Paragraph one says the epidemic drove a question mark into the very premise that physical proximity is necessary (物理的な近接が必要とされてきた前提そのものに疑問符)."
      },
      {
        q: "How does the author view city-center population outflow?",
        choices: ["As proof of irreversible decline", "As no simple prologue of decline; cities regenerate by changing form, and center-concentration is needed less for space-independent benefits", "As a marketing story", "As irrelevant to urban planning"],
        answerIndex: 1,
        explanation: "Paragraph two contrasts the outflow with history's urban regeneration, distinguishing proximity-dependent from space-independent benefits and noting the latter needs center-concentration less (後者ほど薄い)."
      },
      {
        q: "What is the 'small living zone' conception described in paragraph three?",
        choices: ["A plan to expand highways", "A remote-work mandate", "A scheme to shrink green space", "A life zone where medical care, education, shopping, and leisure lie within reach of home, reducing reliance on large infrastructure"],
        answerIndex: 3,
        explanation: "Paragraph three describes small living zones where medical care, education, shopping, and leisure lie within reach of one's dwelling, lessening dependence on large infrastructure and softening disaster vulnerability."
      },
      {
        q: "According to the conclusion, what ultimately decides whether this shift happens?",
        choices: ["Political will to re-evaluate planning by movement distance and quality of exchange, not only real-estate profit", "Central bank policy", "Tourist demand", "Construction technology"],
        answerIndex: 0,
        explanation: "The final paragraph says what is asked is the political will to re-evaluate urban planning by residents' daily movement distance and the quality of exchanges, not merely real-estate profitability (政治的な意志である)."
      }
    ]
  }
];
