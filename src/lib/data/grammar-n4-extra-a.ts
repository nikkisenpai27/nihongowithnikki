import type { GrammarData } from "@/lib/types";

// Supplementary N4 grammar — part A (25 unique points).
// These complement the 70 points in grammar-n4.ts to help reach the
// official N4 target of 120. Furigana: 漢字[かんじ].

export const grammarN4ExtraA: GrammarData[] = [
  // ───────────────────────── 〜ところだ ─────────────────────────
  {
    id: "gmn4-A-01",
    point: "〜ところだ",
    reading: "〜ところだ",
    level: "N4",
    lesson: 26,
    category: "Time / aspect",
    meaning: "about to do / just did / in the middle of doing",
    structure: "V辞書形 + ところだ (about to)\nVている + ところだ (doing now)\nVた + ところだ (just did)",
    explanation:
      "ところだ indicates a point in time relative to an action. With the dictionary form it means 'about to do'; with ている it means 'in the middle of doing'; with the past form it means 'just finished doing'.",
    formation:
      "V 辞書形 + ところだ (about to do)\nV ている + ところだ (currently doing)\nV た + ところだ (just finished)",
    examples: [
      { jp: "これからご飯[はん]を食[た]べるところです。", en: "I'm about to eat now." },
      { jp: "今[いま]、レポートを書[か]いているところです。", en: "I'm in the middle of writing a report now." },
      { jp: "ただいま帰[かえ]ってきたところです。", en: "I just got home." }
    ],
    notes: "ところだ = point in time. 辞書形 = about to. ている = doing now. た = just did. Often with 今 or これから.",
    related: ["gmn4-A-02", "gmn4-A-03"]
  },
  // ───────────────────────── 〜たばかり ─────────────────────────
  {
    id: "gmn4-A-02",
    point: "〜たばかり",
    reading: "〜たばかり",
    level: "N4",
    lesson: 27,
    category: "Time / aspect",
    meaning: "just finished doing (recently)",
    structure: "V(た形) + ばかり",
    explanation:
      "〜たばかり means 'just did' — an action was completed a short time ago. Unlike 〜たところだ (immediate), たばかり can cover a slightly longer recent period (e.g. 'I just started this job a month ago').",
    formation: "V た + ばかり (just did / recently did)",
    examples: [
      { jp: "私[わたし]は日本[にほん]に来[き]たばかりです。", en: "I just came to Japan (recently)." },
      { jp: "このお茶[ちゃ]は淹[い]れたばかりで、まだ熱[あつ]いです。", en: "This tea was just made, so it's still hot." },
      { jp: "彼[かれ]は結婚[けっこん]したばかりです。", en: "He just got married (recently)." }
    ],
    notes: "たばかり = recently completed (can be minutes or weeks). たところだ = immediately just now (seconds/minutes).",
    related: ["gmn4-A-01", "gmn4-A-03"]
  },
  // ───────────────────────── 〜みたいだ ─────────────────────────
  {
    id: "gmn4-A-03",
    point: "〜みたいだ",
    reading: "〜みたいだ",
    level: "N4",
    lesson: 28,
    category: "Conjecture",
    meaning: "it seems like / it looks like (colloquial conjecture)",
    structure: "普通形 + みたいだ / N + みたいだ",
    explanation:
      "みたいだ is the colloquial equivalent of ようだ (conjecture). It expresses an inference based on appearance or evidence — 'it seems like', 'it looks like'. Nouns attach directly; verbs/い-adjectives take the plain form.",
    formation:
      "N + みたいだ (seems like [noun])\nい形 + みたいだ (seems [adj])\nな形 + みたいだ (seems [na-adj])\nV 普通形 + みたいだ (seems to [verb])",
    examples: [
      { jp: "隣[となり]の部屋[へや]は誰[だれ]もいないみたいです。", en: "It seems like no one is in the next room." },
      { jp: "彼[かれ]は学生[がくせい]みたいです。", en: "He looks like a student." },
      { jp: "明日[あした]は雨[あめ]が降[ふ]るみたいです。", en: "It seems like it will rain tomorrow." }
    ],
    notes: "みたいだ = colloquial ようだ. More casual than ようだ. Nouns attach directly (学生みたい). Polite: みたいです.",
    related: ["gmn4-A-04", "gmn4-A-05"]
  },
  // ───────────────────────── 〜そうにない ─────────────────────────
  {
    id: "gmn4-A-04",
    point: "〜そうにない",
    reading: "〜そうにない",
    level: "N4",
    lesson: 28,
    category: "Conjecture",
    meaning: "unlikely to / doesn't seem like it will",
    structure: "V(ます形幹) + そうにない",
    explanation:
      "そうにない is the negative of そうだ (conjecture 'looks like it will'). It means 'unlikely to happen' or 'doesn't look like it will'. Formed from the verb stem (ます-stem without ます) + そうにない.",
    formation: "V ます形幹 + そうにない (unlikely to [verb])",
    examples: [
      { jp: "雨[あめ]は降[ふ]りそうにない。", en: "It doesn't look like it will rain." },
      { jp: "この問題[もんだい]は簡単[かんたん]に解[と]けそうにない。", en: "This problem is unlikely to be solved easily." },
      { jp: "彼[かれ]は来[き]そうにない。", en: "He is unlikely to come." }
    ],
    notes: "V ます形幹 (stem) + そうにない. The negative of そうだ (looks like it will). Indicates something probably won't happen.",
    related: ["gmn4-A-03", "gmn4-A-05"]
  },
  // ───────────────────────── 〜てほしい ─────────────────────────
  {
    id: "gmn4-A-05",
    point: "〜てほしい",
    reading: "〜てほしい",
    level: "N4",
    lesson: 29,
    category: "Desire",
    meaning: "want someone to do (something)",
    structure: "V(て形) + ほしい",
    explanation:
      "〜てほしい expresses the desire for someone else to do something — 'I want you to...'. Formed with the て-form of a verb + ほしい. The person is often marked with に.",
    formation: "V て形 + ほしい (want [someone] to do)\nN + に + V て形 + ほしい (want N to do)",
    examples: [
      { jp: "早[はや]く来[き]てほしい。", en: "I want you to come early." },
      { jp: "私[わたし]に言[い]わないでほしい。", en: "I want you not to tell me." },
      { jp: "彼[かれ]に手伝[てつだ]ってほしい。", en: "I want him to help me." }
    ],
    notes: "てほしい = want someone else to do. The agent is marked with に (彼に〜てほしい). Negative: 〜ないでほしい (don't do).",
    related: ["gmn4-A-06", "gmn4-A-07"]
  },
  // ───────────────────────── 〜ないで (without doing) ─────────────────────────
  {
    id: "gmn4-A-06",
    point: "〜ないで (〜ずに)",
    reading: "〜ないで (〜ずに)",
    level: "N4",
    lesson: 30,
    category: "Actions",
    meaning: "without doing (something)",
    structure: "V(否定形) + ないで / V(否定形) + ずに",
    explanation:
      "〜ないで and 〜ずに both mean 'without doing'. They connect two actions where the first is NOT done. ずに is slightly more formal/literary than ないで. Formed from the negative stem.",
    formation: "V ない形 + ないで (without doing — casual)\nV ない形 (〜ず) + に (without doing — formal)",
    examples: [
      { jp: "朝[あさ]ごはんを食[た]べないで学校[がっこう]へ行[い]った。", en: "I went to school without eating breakfast." },
      { jp: "何[なに]も言[い]わずに部屋[へや]を出[で]た。", en: "He left the room without saying anything." },
      { jp: "傘[かさ]を持[も]たずに外出[がいしゅつ]した。", en: "I went out without bringing an umbrella." }
    ],
    notes: "ないで = without doing (colloquial). ずに = without doing (formal). する → せずに (irregular: せ + ずに).",
    related: ["gmn4-A-05", "gmn4-A-08"]
  },
  // ───────────────────────── 〜かどうか ─────────────────────────
  {
    id: "gmn4-A-07",
    point: "〜かどうか",
    reading: "〜かどうか",
    level: "N4",
    lesson: 31,
    category: "Embedded questions",
    meaning: "whether or not",
    structure: "普通形 + かどうか",
    explanation:
      "かどうか embeds a yes/no question into a sentence — 'whether or not'. It follows the plain form of a verb/adjective/noun. Used with verbs like 知る, 分かる, 見る, 迷う.",
    formation: "V・形容詞・N 普通形 + かどうか (whether or not...)",
    examples: [
      { jp: "彼[かれ]が来[く]るかどうか分[わ]かりません。", en: "I don't know whether he will come or not." },
      { jp: "おいしいかどうか食[た]べてみましょう。", en: "Let's eat it and see whether it's delicious or not." },
      { jp: "明日[あした]休[やす]みかどうか教[おし]えてください。", en: "Please tell me whether tomorrow is a day off or not." }
    ],
    notes: "かどうか = whether or not (yes/no question). For wh-questions, use 〜か + 疑問詞 (whether what/where/etc.).",
    related: ["gmn4-A-08", "gmn4-A-09"]
  },
  // ───────────────────────── 〜疑問詞 + か (embedded wh-question) ─────────────────────────
  {
    id: "gmn4-A-08",
    point: "〜疑問詞 + か (間接疑問)",
    reading: "〜ぎもんし + か (かんせつぎもん)",
    level: "N4",
    lesson: 31,
    category: "Embedded questions",
    meaning: "embedded question: what/where/who + (I wonder / I know)",
    structure: "疑問詞 + 普通形 + か",
    explanation:
      "To embed a wh-question (what, where, who, when, how) into a sentence, use 疑問詞 + 普通形 + か. This is used with verbs like 知る, 分かる, 忘れる, 考える.",
    formation: "疑問詞(何/だれ/どこ/いつ/どう) + 普通形 + か (I wonder/know [wh-])",
    examples: [
      { jp: "何[なに]を買[か]ったか忘[わす]れました。", en: "I forgot what I bought." },
      { jp: "彼[かれ]がどこに住[す]んでいるか知[し]っていますか。", en: "Do you know where he lives?" },
      { jp: "いつ日本[にほん]に行[い]くか決[き]めていません。", en: "I haven't decided when to go to Japan." }
    ],
    notes: "疑問詞 + か embeds a wh-question. 何を買ったか = what (I) bought. Unlike かどうか (yes/no), this uses a wh-word.",
    related: ["gmn4-A-07", "gmn4-A-09"]
  },
  // ───────────────────────── 〜というN ─────────────────────────
  {
    id: "gmn4-A-09",
    point: "〜というN",
    reading: "〜というN",
    level: "N4",
    lesson: 32,
    category: "Definition / naming",
    meaning: "N called... / the N that is...",
    structure: "N / 文 + という + N",
    explanation:
      "という names or defines something — 'a N called...', 'the N that is...'. It's used to introduce a term, explain a meaning, or quote a phrase that modifies a noun.",
    formation: "N1 + という + N2 (an N2 called N1)\n文 + という + N (the N that [sentence])",
    examples: [
      { jp: "私は田中[たなか]という者[もの]です。", en: "I am a person called Tanaka." },
      { jp: "「桜[さくら]」という花[はな]はきれいです。", en: "The flower called 'sakura' (cherry blossom) is beautiful." },
      { jp: "彼[かれ]が学生[がくせい]だということは本当[ほんとう]です。", en: "The fact that he is a student is true." }
    ],
    notes: "という introduces a name or definition. N1というN2 = an N2 called N1. Often used to explain unfamiliar terms.",
    related: ["gmn4-A-10", "gmn4-A-11"]
  },
  // ───────────────────────── 〜わけだ ─────────────────────────
  {
    id: "gmn4-A-10",
    point: "〜わけだ",
    reading: "〜わけだ",
    level: "N4",
    lesson: 33,
    category: "Conclusion",
    meaning: "that's why / naturally / it means that",
    structure: "普通形 + わけだ",
    explanation:
      "わけだ expresses a logical conclusion or natural result based on context — 'that's why', 'naturally', 'it means that...'. It shows the outcome follows logically from what was said.",
    formation: "V・形容詞・N 普通形 + わけだ (that's why / naturally)",
    examples: [
      { jp: "毎日[まいにち]練習[れんしゅう]しているから、上手[じょうず]なわけだ。", en: "He practices every day, so naturally he's good." },
      { jp: "彼[かれ]は日本[にほん]に10年[ねん]住[す]んでいた。日本語[にほんご]が上手[じょうず]なわけだ。", en: "He lived in Japan for 10 years. No wonder his Japanese is good." },
      { jp: "10時[じ]の電車[でんしゃ]に乗[の]ったのか、もう着[つ]いたわけだ。", en: "You took the 10 o'clock train? That's why you've already arrived." }
    ],
    notes: "わけだ = logical conclusion / 'that's why'. Based on context, draws a natural consequence. Polite: わけです.",
    related: ["gmn4-A-11", "gmn4-A-12"]
  },
  // ───────────────────────── 〜わけではない ─────────────────────────
  {
    id: "gmn4-A-11",
    point: "〜わけではない",
    reading: "〜わけではない",
    level: "N4",
    lesson: 33,
    category: "Conclusion",
    meaning: "it's not that... / it doesn't mean that...",
    structure: "普通形 + わけではない",
    explanation:
      "わけではない denies a conclusion or assumption — 'it's not that...', 'it doesn't mean that...'. It partially negates, often used to correct a misunderstanding.",
    formation: "V・形容詞・N 普通形 + わけではない (it's not that...)",
    examples: [
      { jp: "甘[あま]いものが嫌[きら]いなわけではない。", en: "It's not that I dislike sweet things." },
      { jp: "日本語[にほんご]ができないわけではないが、あまり上手[じょうず]じゃない。", en: "It's not that I can't speak Japanese, but I'm not very good." },
      { jp: "全部[ぜんぶ]終[お]わったわけではない。", en: "It doesn't mean everything is finished." }
    ],
    notes: "わけではない = partial negation / 'it's not that...'. Often used to clarify: 'I don't mean X, but...'.",
    related: ["gmn4-A-10", "gmn4-A-12"]
  },
  // ───────────────────────── 〜わけがない ─────────────────────────
  {
    id: "gmn4-A-12",
    point: "〜わけがない",
    reading: "〜わけがない",
    level: "N4",
    lesson: 33,
    category: "Conclusion",
    meaning: "there's no way / impossible",
    structure: "普通形 + わけがない",
    explanation:
      "わけがない expresses strong denial — 'there's no way', 'it's impossible that...'. It emphatically rejects a possibility, stronger than わけではない.",
    formation: "V・形容詞・N 普通形 + わけがない (there's no way...)",
    examples: [
      { jp: "彼[かれ]が嘘[うそ]をつくわけがない。", en: "There's no way he would lie." },
      { jp: "こんな難[むずか]しい問題[もんだい]が解[と]けるわけがない。", en: "There's no way I can solve such a difficult problem." },
      { jp: "彼女[かのじょ]がそれを知[し]らないわけがない。", en: "It's impossible that she doesn't know that." }
    ],
    notes: "わけがない = 'no way / impossible'. Strong denial. More emphatic than わけではない. Polite: わけがありません.",
    related: ["gmn4-A-10", "gmn4-A-11"]
  },
  // ───────────────────────── 〜ものだ ─────────────────────────
  {
    id: "gmn4-A-13",
    point: "〜ものだ",
    reading: "〜ものだ",
    level: "N4",
    lesson: 34,
    category: "General truth",
    meaning: "it is the case that... / how...! (general truth / emotion)",
    structure: "普通形 + ものだ",
    explanation:
      "ものだ expresses a general truth, common sense, or an emotional exclamation. With verbs it states 'it is generally the case that...'. With adjectives/adjective+こと, it expresses exclamation 'how...!'.",
    formation:
      "V 普通形 + ものだ (it is generally true that...)\n形容詞 + ものだ (how [adj]!)",
    examples: [
      { jp: "子供[こども]はよく泣[な]くものだ。", en: "Children do cry a lot (it's natural)." },
      { jp: "時[とき]の経[た]つのは早[はや]いものだ。", en: "How fast time passes!" },
      { jp: "人[ひと]は誰[だれ]でも間違[まちが]えるものだ。", en: "Everyone makes mistakes (it's human)." }
    ],
    notes: "ものだ = general truth or exclamation. With V: 'it's the case that...'. With 形容詞: 'how...!' (emotional).",
    related: ["gmn4-A-14", "gmn4-A-15"]
  },
  // ───────────────────────── 〜ものの ─────────────────────────
  {
    id: "gmn4-A-14",
    point: "〜ものの",
    reading: "〜ものの",
    level: "N4",
    lesson: 34,
    category: "Concessive",
    meaning: "although / though (but with a nuance of reservation)",
    structure: "普通形 + ものの",
    explanation:
      "ものの means 'although' — it concedes a fact but implies the expected consequence doesn't follow. Softer and more literary than 〜が or 〜けれど, it suggests 'granted X, but still Y'.",
    formation: "V・形容詞・N 普通形 + ものの (although...)",
    examples: [
      { jp: "言[い]ってはみたものの、彼[かれ]は聞[き]かなかった。", en: "I tried saying it, but he didn't listen." },
      { jp: "難[むずか]しいと分[わ]かっていて引き受[ひきう]けたものの、やはり大変[たいへん]だ。", en: "I accepted knowing it was hard, but it's still tough." },
      { jp: "春[はる]と言[い]うものの、まだ寒[さむ]い。", en: "Although it's said to be spring, it's still cold." }
    ],
    notes: "ものの = 'although / though'. Concedes the first clause but the second doesn't follow as expected. More literary than が/けれど.",
    related: ["gmn4-A-13", "gmn4-A-15"]
  },
  // ───────────────────────── 〜ながらも ─────────────────────────
  {
    id: "gmn4-A-15",
    point: "〜ながらも",
    reading: "〜ながらも",
    level: "N4",
    lesson: 35,
    category: "Concessive",
    meaning: "although / even while (doing)",
    structure: "V(ます形幹) + ながらも / N + ながらも",
    explanation:
      "ながらも means 'although' or 'even while'. It combines ながら (while/doing) with も (emphasis) to express doing something despite a conflicting circumstance. Used with verb stems or nouns.",
    formation: "V ます形幹 + ながらも (even while doing / although)\nN + ながらも (despite being N)",
    examples: [
      { jp: "狭[せま]いながらも楽[たの]しい我[わ]が家[や]。", en: "My home is small but happy." },
      { jp: "疲[つか]れながらも仕事[しごと]を続[つづ]けた。", en: "He continued working although he was tired." },
      { jp: "子供[こども]ながらも、よく分[わ]かっている。", en: "Although a child, he understands well." }
    ],
    notes: "ながらも = 'even while / although'. V ます形幹 + ながらも (狭い→狭ながら — irregular for い-adj). Or N + ながらも.",
    related: ["gmn4-A-14", "gmn4-A-16"]
  },
  // ───────────────────────── 〜どころか ─────────────────────────
  {
    id: "gmn4-A-16",
    point: "〜どころか",
    reading: "〜どころか",
    level: "N4",
    lesson: 36,
    category: "Concessive",
    meaning: "far from / on the contrary / let alone",
    structure: "普通形 + どころか / N + どころか",
    explanation:
      "どころか means 'far from' — it strongly denies an expectation and states the opposite is true. 'Far from X, actually Y'. Used to show the reality is the opposite of what was expected.",
    formation: "N・V・形容詞 普通形 + どころか (far from...)",
    examples: [
      { jp: "簡単[かんたん]どころか、とても難[むずか]しかった。", en: "Far from being easy, it was very difficult." },
      { jp: "彼[かれ]は漢字[かんじ]どころか、ひらがなも読[よ]めない。", en: "He can't even read hiragana, let alone kanji." },
      { jp: "休[やす]むどころか、もっと働[はたら]かされた。", en: "Far from resting, I was made to work even more." }
    ],
    notes: "どころか = 'far from / let alone'. Strongly reverses an expectation. Often with も (〜どころか〜もない).",
    related: ["gmn4-A-15", "gmn4-A-17"]
  },
  // ───────────────────────── 〜上で ─────────────────────────
  {
    id: "gmn4-A-17",
    point: "〜上で",
    reading: "〜うえで",
    level: "N4",
    lesson: 37,
    category: "Conditions",
    meaning: "after doing / in order to (do)",
    structure: "V(た形) + 上で (after doing) / V(辞書形) + 上で (to do)",
    explanation:
      "上で has two meanings: with the past form (Vた + 上で) it means 'after doing X, then Y'; with the dictionary form (V辞書形 + 上で) it means 'in order to do X / for the purpose of X'.",
    formation:
      "V た + 上で (after doing — then decide)\nV 辞書形 + 上で (in order to / for the purpose of)\nN + の + 上で (in [context] / on [basis])",
    examples: [
      { jp: "家族[かぞく]と相談[そうだん]した上で、返事[へんじ]します。", en: "I'll reply after consulting with my family." },
      { jp: "よく考[かんが]えた上で決[き]めた。", en: "I decided after thinking it over carefully." },
      { jp: "この資料[しりょう]は仕事[しごと]の上で必要[ひつよう]だ。", en: "This material is necessary for my work." }
    ],
    notes: "Vた + 上で = 'after doing' (then act). V辞書形 + 上で = 'for the purpose of'. N + の上で = 'in the context of N'.",
    related: ["gmn4-A-18", "gmn4-A-19"]
  },
  // ───────────────────────── 〜次第 ─────────────────────────
  {
    id: "gmn4-A-18",
    point: "〜次第",
    reading: "〜しだい",
    level: "N4",
    lesson: 37,
    category: "Conditions",
    meaning: "as soon as / once... happens",
    structure: "V(ます形幹) + 次第 / N + 次第",
    explanation:
      "次第 means 'as soon as' — the moment one action is completed, the next immediately follows. Used with verb stems (ます-stem) or nouns. Common in business/formal contexts.",
    formation: "V ます形幹 + 次第 (as soon as [verb])\nN + 次第 (depending on N / as soon as N)",
    examples: [
      { jp: "分[わ]かり次第[しだい]、連絡[れんらく]します。", en: "I'll contact you as soon as I find out." },
      { jp: "会議[かいぎ]が終[お]わり次第、お伺[うかが]いします。", en: "I'll visit you as soon as the meeting ends." },
      { jp: "天候[てんこう]次第[しだい]で中止[ちゅうし]します。", en: "We'll cancel depending on the weather." }
    ],
    notes: "V ます形幹 + 次第 = 'as soon as'. N + 次第 = 'depending on N'. Formal/business tone. Followed by an immediate next action.",
    related: ["gmn4-A-17", "gmn4-A-19"]
  },
  // ───────────────────────── 〜たとたん(に) ─────────────────────────
  {
    id: "gmn4-A-19",
    point: "〜たとたん(に)",
    reading: "〜たとたん(に)",
    level: "N4",
    lesson: 38,
    category: "Conditions",
    meaning: "the moment / just as / as soon as",
    structure: "V(た形) + とたん(に)",
    explanation:
      "たとたん(に) means 'the moment / just as' — one action occurs immediately after another is completed. Unlike 次第 (intentional), たとたん often describes an unexpected or surprising result.",
    formation: "V た + とたん(に) (the moment [verb] happened)",
    examples: [
      { jp: "ドアを開[あ]けたとたん、猫[ねこ]が飛[と]び出[だ]した。", en: "The moment I opened the door, the cat jumped out." },
      { jp: "立[た]ち上[あ]がったとたんにめまいがした。", en: "I felt dizzy the moment I stood up." },
      { jp: "彼[かれ]を見[み]たとたん、泣[な]き出[だ]した。", en: "The moment she saw him, she burst into tears." }
    ],
    notes: "たとたん(に) = 'the moment'. Usually followed by an unexpected/sudden event. に is optional. Cannot be used for one's own intentional action.",
    related: ["gmn4-A-18", "gmn4-A-20"]
  },
  // ───────────────────────── 〜際に ─────────────────────────
  {
    id: "gmn4-A-20",
    point: "〜際に / 〜際は",
    reading: "〜さいに / 〜さいは",
    level: "N4",
    lesson: 39,
    category: "Time / occasion",
    meaning: "when / on the occasion of (formal)",
    structure: "V(辞書形/た形) + 際に / N + の + 際に",
    explanation:
      "際に means 'when' or 'on the occasion of' — more formal than 時. Used for specific occasions or circumstances, often in instructions or formal contexts. 際は means 'in case of'.",
    formation: "V 辞書形/た形 + 際に (when [verb])\nN + の + 際に (on the occasion of N)",
    examples: [
      { jp: "外出[がいしゅつ]する際[さい]に、鍵[かぎ]を忘[わす]れないでください。", en: "Please don't forget your key when you go out." },
      { jp: "地震[じしん]の際[さい]は、すぐに避難[ひなん]してください。", en: "In case of an earthquake, evacuate immediately." },
      { jp: "お届[とど]けの際[さい]は、サインをお願[ねが]いします。", en: "When delivering, please sign." }
    ],
    notes: "際に = 'when / on the occasion of'. More formal than 時. Common in manuals, instructions, business contexts.",
    related: ["gmn4-A-19", "gmn4-A-21"]
  },
  // ───────────────────────── 〜たびに ─────────────────────────
  {
    id: "gmn4-A-21",
    point: "〜たびに",
    reading: "〜たびに",
    level: "N4",
    lesson: 40,
    category: "Frequency",
    meaning: "every time / each time",
    structure: "V(辞書形) + たびに / N + の + たびに",
    explanation:
      "たびに means 'every time' — each time an action occurs, a certain result or state follows. Used with the dictionary form of verbs or N + の + たびに.",
    formation: "V 辞書形 + たびに (every time [verb])\nN + の + たびに (every [noun])",
    examples: [
      { jp: "彼[かれ]は会[あ]うたびに太[ふと]っている。", en: "He gets fatter every time I see him." },
      { jp: "旅行[りょこう]のたびに、写真[しゃしん]をたくさん撮[と]る。", en: "Every time I travel, I take many photos." },
      { jp: "この曲[きょく]を聞[き]くたびに、昔[むかし]を思[おも]い出[だ]す。", en: "Every time I hear this song, I remember the old days." }
    ],
    notes: "たびに = 'every time'. V 辞書形 + たびに (会うたびに). N + のたびに (旅行のたびに). The result is often repetitive.",
    related: ["gmn4-A-20", "gmn4-A-22"]
  },
  // ───────────────────────── 〜おきに ─────────────────────────
  {
    id: "gmn4-A-22",
    point: "〜おきに",
    reading: "〜おきに",
    level: "N4",
    lesson: 41,
    category: "Intervals",
    meaning: "every N (intervals): every other / every N units",
    structure: "数量詞 + おきに",
    explanation:
      "おきに means 'at intervals of' — every N units of time or distance. For example, 1日おきに = 'every other day'; 2メートルおきに = 'at 2-meter intervals'. Distinct from ずつ (distribution).",
    formation: "数量詞 + おきに (at intervals of N)",
    examples: [
      { jp: "1日[にち]おきに薬[くすり]を飲[の]む。", en: "I take medicine every other day." },
      { jp: "2メートルおきに木[き]を植[う]えた。", en: "I planted trees at 2-meter intervals." },
      { jp: "彼[かれ]は2日[にち]おきにジムに行[い]く。", en: "He goes to the gym every two days." }
    ],
    notes: "おきに = intervals. 1日おきに = every OTHER day (skip one). 2日おきに = every third day. Compare: ごとに = each/every.",
    related: ["gmn4-A-23", "gmn4-A-24"]
  },
  // ───────────────────────── 〜ごとに ─────────────────────────
  {
    id: "gmn4-A-23",
    point: "〜ごとに",
    reading: "〜ごとに",
    level: "N4",
    lesson: 41,
    category: "Distribution",
    meaning: "each / every (unit): each time / per unit",
    structure: "数量詞/N + ごとに",
    explanation:
      "ごとに means 'each' or 'every' — used to distribute an action across each unit or each occurrence. 'Each time', 'per [unit]'. Distinct from おきに (intervals with gaps).",
    formation: "数量詞 + ごとに (each N units)\nN + ごとに (each [noun] / per [noun])",
    examples: [
      { jp: "1週間[しゅうかん]ごとに会議[かいぎ]がある。", en: "There's a meeting every week (each week)." },
      { jp: "曲[きょく]ごとに感想[かんそう]を書[か]く。", en: "I write impressions for each song." },
      { jp: "4人[にん]ごとにグループを作[つく]る。", en: "Make a group of every 4 people." }
    ],
    notes: "ごとに = 'each / every'. Each unit or occurrence. 1週間ごとに = every week. おきに = with gaps (every other). ごとに = no gaps (every single one).",
    related: ["gmn4-A-22", "gmn4-A-24"]
  },
  // ───────────────────────── 〜限り ─────────────────────────
  {
    id: "gmn4-A-24",
    point: "〜限り / 〜ない限り",
    reading: "〜かぎり / 〜ないかぎり",
    level: "N4",
    lesson: 42,
    category: "Conditions",
    meaning: "as long as / unless",
    structure: "普通形 + 限り / V(否定) + ない限り",
    explanation:
      "限り means 'as long as' — a condition that continues. ない限り means 'unless' — the negative form, indicating that something won't happen unless the condition is met. Common with 〜ない限り〜ない (won't... unless...).",
    formation:
      "V・形容詞・N 普通形 + 限り (as long as...)\nV ない形 + ない限り (unless...)",
    examples: [
      { jp: "私[わたし]が生[い]きている限り、あなたを守[まも]る。", en: "As long as I live, I will protect you." },
      { jp: "雨[あめ]が降[ふ]らない限り、試合[しあい]は行[おこな]われる。", en: "The match will be held unless it rains." },
      { jp: "彼[かれ]が謝[あやま]らない限り、許[ゆる]さない。", en: "I won't forgive him unless he apologizes." }
    ],
    notes: "限り = 'as long as'. ない限り = 'unless'. Often with 〜ない (won't... unless...). V ない形 + ない限り (e.g. 降らない限り).",
    related: ["gmn4-A-25", "gmn4-A-22"]
  },
  // ───────────────────────── 〜以外(に/は) ─────────────────────────
  {
    id: "gmn4-A-25",
    point: "〜以外(に/は)",
    reading: "〜いがい(に/は)",
    level: "N4",
    lesson: 43,
    category: "Exclusion",
    meaning: "other than / except / besides",
    structure: "N + 以外(に/は)",
    explanation:
      "以外(に/は) means 'other than' or 'except' — it excludes the noun from the rest. Used to say 'besides N', 'other than N', or 'except for N'.",
    formation: "N + 以外に (other than / besides N)\nN + 以外は (except for N)",
    examples: [
      { jp: "日本語[にほんご]以外[いがい]に何[なに]を勉強[べんきょう]していますか。", en: "Besides Japanese, what are you studying?" },
      { jp: "日曜日[にちようび]以外[いがい]は忙[いそが]しい。", en: "I'm busy except on Sundays." },
      { jp: "これ以外[いがい]に方法[ほうほう]はない。", en: "There's no method other than this." }
    ],
    notes: "以外 = 'other than / except'. N + 以外に (besides). N + 以外は (except for). Can also follow verbs/adjectives (高すぎる以外に).",
    related: ["gmn4-A-24", "gmn4-A-20"]
  }
];
