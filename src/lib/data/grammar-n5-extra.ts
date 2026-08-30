import type { GrammarData } from "@/lib/types";

// Supplementary N5 grammar points — 19 unique patterns that complement
// the 61 points in grammar-n5.ts to reach the official N5 target of 80.
// Furigana notation: 漢字[かんじ] (reading in brackets after the kanji run).

export const grammarN5Extra: GrammarData[] = [
  // ───────────────────────── Question words ─────────────────────────
  {
    id: "gmn5-X-01",
    point: "疑問詞 (何・だれ・どこ・いつ・どう)",
    reading: "ぎもんし (なに・だれ・どこ・いつ・どう)",
    level: "N5",
    lesson: 5,
    category: "Question words",
    meaning: "Question words: what / who / where / when / how",
    structure: "何(なに) ・ だれ ・ どこ ・ いつ ・ どう",
    explanation:
      "Basic interrogative words used to ask for specific information. 何 asks 'what', だれ asks 'who', どこ asks 'where', いつ asks 'when', and どう asks 'how'.",
    formation:
      "何 + ですか (what is it?)\nだれ + ですか (who is it?)\nどこ + ですか (where is it?)\nいつ + ですか (when?)\nどう + ですか (how is it?)",
    examples: [
      { jp: "これは何[なに]ですか。", en: "What is this?" },
      { jp: "あの人[ひと]はだれですか。", en: "Who is that person?" },
      { jp: "トイレはどこですか。", en: "Where is the toilet?" }
    ],
    notes:
      "何 is read 'なに' usually, but 'なん' before です with counters (何時[なんじ] = what time).",
    related: ["gmn5-X-02", "gmn5-L3-01"]
  },
  // ───────────────────────── も (also/too) ─────────────────────────
  {
    id: "gmn5-X-02",
    point: "〜も",
    reading: "〜mo",
    level: "N5",
    lesson: 6,
    category: "Particles",
    meaning: "also, too, as well (replaces は/が/を)",
    structure: "N + も",
    explanation:
      "The particle も means 'also' or 'too'. It replaces the particles は, が, or を to show that the noun is also the case. With question words it means 'any' (e.g. だれも = everyone/nobody in negative).",
    formation:
      "N + も + N / 形容詞 + です (N is also...)\n疑問詞 + も + 否定 (not... either / nobody)",
    examples: [
      { jp: "私[わたし]も学生[がくせい]です。", en: "I am also a student." },
      { jp: "これも本[ほん]ですか。", en: "Is this also a book?" },
      { jp: "田中[たなか]さんは東京[とうきょう]に行[い]きます。私[わたし]も行[い]きます。", en: "Tanaka is going to Tokyo. I'm going too." }
    ],
    notes:
      "も replaces は/が/を — you don't say ×私をも. With quantities, も means 'as many as' (3つも = as many as 3).",
    related: ["gmn5-X-01", "gmn5-L1-01"]
  },
  // ───────────────────────── ね (confirmation) ─────────────────────────
  {
    id: "gmn5-X-03",
    point: "〜ね",
    reading: "〜ne",
    level: "N5",
    lesson: 7,
    category: "Sentence-final particles",
    meaning: "confirmation: isn't it? / right?",
    structure: "文 + ね",
    explanation:
      "The sentence-final particle ね seeks agreement, confirmation, or sympathy from the listener. It softens the statement and invites a response like 'yes, that's right'.",
    formation: "丁寧体 + ね (polite: 〜ですね)\n普通体 + ね (casual: 〜ね)",
    examples: [
      { jp: "いい天気[てんき]ですね。", en: "Nice weather, isn't it?" },
      { jp: "あなたも学生[がくせい]ですね。", en: "You're a student too, right?" },
      { jp: "これはおいしいね。", en: "This is delicious, isn't it?" }
    ],
    notes: "ね is often translated as 'isn't it?' or 'right?' and expects the listener to agree.",
    related: ["gmn5-X-04", "gmn5-L1-03"]
  },
  // ───────────────────────── よ (assertion) ─────────────────────────
  {
    id: "gmn5-X-04",
    point: "〜よ",
    reading: "〜yo",
    level: "N5",
    lesson: 7,
    category: "Sentence-final particles",
    meaning: "assertion: I tell you / you know",
    structure: "文 + よ",
    explanation:
      "The sentence-final particle よ asserts information that the listener may not know. It adds emphasis and signals 'this is new information for you'.",
    formation: "丁寧体 + よ (polite: 〜ですよ)\n普通体 + よ (casual: 〜よ)",
    examples: [
      { jp: "あの人[ひと]は先生[せんせい]ですよ。", en: "That person is a teacher, you know." },
      { jp: "明日[あした]は休[やす]みですよ。", en: "Tomorrow is a day off, you know." },
      { jp: "これ、おいしいよ。", en: "This is delicious, I tell you." }
    ],
    notes: "よ marks new or asserted information. Combined with ね (よね), it seeks agreement on something the speaker asserts.",
    related: ["gmn5-X-03", "gmn5-L1-03"]
  },
  // ───────────────────────── や〜など (partial listing) ─────────────────────────
  {
    id: "gmn5-X-05",
    point: "〜や〜など",
    reading: "〜ya 〜nado",
    level: "N5",
    lesson: 8,
    category: "Particles",
    meaning: "partial listing: A, B, and so on",
    structure: "N1 + や + N2 + (など)",
    explanation:
      "The particle や connects nouns in a non-exhaustive list, meaning 'A and B (among others)'. など ('etc.') optionally follows to make the non-exhaustive nature explicit. Unlike と (complete list), や implies there are more.",
    formation: "N1 + や + N2 + など (A, B, etc.)\nN1 + や + N2 + や + N3 + など (A, B, C, etc.)",
    examples: [
      { jp: "机[つくえ]の上[うえ]に本[ほん]やペンなどがあります。", en: "There are books, pens, and so on on the desk." },
      { jp: "私[わたし]はりんごやバナナを買[か]いました。", en: "I bought apples, bananas, and so on." },
      { jp: "部屋[へや]にテレビやソファなどがあります。", en: "There's a TV, a sofa, etc. in the room." }
    ],
    notes: "と = complete list (A and B, nothing else). や = incomplete list (A, B, and possibly more).",
    related: ["gmn5-X-02", "gmn5-L2-01"]
  },
  // ───────────────────────── 〜が欲しい (want) ─────────────────────────
  {
    id: "gmn5-X-06",
    point: "〜が欲しい",
    reading: "〜がほしい",
    level: "N5",
    lesson: 11,
    category: "Desire",
    meaning: "want (a thing): I want N",
    structure: "N + が + ほしい(です)",
    explanation:
      "欲しい means 'want' and is used with nouns to express wanting a thing. The particle が marks the desired object. The polite form is 欲しいです.",
    formation:
      "肯定: N が欲しいです (I want N)\n否定: N は欲しくないです (I don't want N)\n疑問: N が欲しいですか (Do you want N?)",
    examples: [
      { jp: "新[あたら]しい車[くるま]が欲しいです。", en: "I want a new car." },
      { jp: "時間[じかん]が欲しいです。", en: "I want time." },
      { jp: "何[なに]が欲しいですか。", en: "What do you want?" }
    ],
    notes:
      "欲しい is mainly for first-person desire. For third person, use 欲しがる. Don't use 欲しい directly to ask what others want unless intimate.",
    related: ["gmn5-L11-01", "gmn5-X-17"]
  },
  // ───────────────────────── 〜まだ〜ない (not yet) ─────────────────────────
  {
    id: "gmn5-X-07",
    point: "〜まだ〜ていません / 〜ません",
    reading: "〜まだ〜ていません",
    level: "N5",
    lesson: 12,
    category: "Time expressions",
    meaning: "not yet: have not yet done",
    structure: "まだ + V(て形) + いません / V(否定)",
    explanation:
      "まだ with a negative verb means 'not yet'. It indicates that an action or state has not occurred up to now but may happen in the future.",
    formation: "まだ + V ていません (haven't done yet)\nまだ + V ません (don't do yet)",
    examples: [
      { jp: "まだ朝[あさ]ごはんを食[た]べていません。", en: "I haven't eaten breakfast yet." },
      { jp: "宿題[しゅくだい]はまだ終[お]わっていません。", en: "I haven't finished my homework yet." },
      { jp: "まだ日本[にほん]に行[い]ったことがありません。", en: "I haven't been to Japan yet." }
    ],
    notes: "まだ + 肯定 means 'still' (まだ食べます = I'm still eating). まだ + 否定 means 'not yet'.",
    related: ["gmn5-X-08", "gmn5-L12-01"]
  },
  // ───────────────────────── 〜もう + past (already) ─────────────────────────
  {
    id: "gmn5-X-08",
    point: "〜もう + 過去形",
    reading: "〜もう + かこけい",
    level: "N5",
    lesson: 12,
    category: "Time expressions",
    meaning: "already: already did",
    structure: "もう + V(過去形) + ました",
    explanation:
      "もう with a past tense verb means 'already'. It indicates that an action has been completed before the expected or asked time.",
    formation: "もう + V ました (already did)\nもう + V ましたか (have you already done?)",
    examples: [
      { jp: "もう朝[あさ]ごはんを食[た]べました。", en: "I already ate breakfast." },
      { jp: "もう宿題[しゅくだい]をしましたか。", en: "Have you already done your homework?" },
      { jp: "もう映画[えいが]を見[み]ました。", en: "I already watched the movie." }
    ],
    notes: "もう + 肯定(ました) = already. もう + 否定(ません) = anymore (not... anymore).",
    related: ["gmn5-X-07", "gmn5-L12-01"]
  },
  // ───────────────────────── 〜とても (very) ─────────────────────────
  {
    id: "gmn5-X-09",
    point: "〜とても / 〜たいへん",
    reading: "〜とても / 〜たいへん",
    level: "N5",
    lesson: 9,
    category: "Adverbs",
    meaning: "very, extremely",
    structure: "とても / たいへん + 形容詞",
    explanation:
      "とても and たいへん are adverbs meaning 'very' or 'extremely'. They intensify an adjective. たいへん is slightly more formal than とても.",
    formation: "とても + 形容詞 + です (very [adj])\nたいへん + 形容詞 + です (very [adj] — formal)",
    examples: [
      { jp: "この本[ほん]はとても面白[おもしろ]いです。", en: "This book is very interesting." },
      { jp: "東京[とうきょう]はたいへん大[おお]きいです。", en: "Tokyo is very large." },
      { jp: "とても寒[さむ]いですね。", en: "It's very cold, isn't it?" }
    ],
    notes: "とても is everyday; たいへん is more formal/written. For negatives, use あまり〜ない (not very).",
    related: ["gmn5-X-10", "gmn5-L8-01"]
  },
  // ───────────────────────── 〜あまり〜ない (not very) ─────────────────────────
  {
    id: "gmn5-X-10",
    point: "〜あまり〜ない",
    reading: "〜あまり〜ない",
    level: "N5",
    lesson: 9,
    category: "Adverbs",
    meaning: "not very, not much",
    structure: "あまり + 否定形",
    explanation:
      "あまり with a negative verb or adjective means 'not very' or 'not much'. It softens the negation, implying 'not particularly'.",
    formation: "あまり + 形容詞(否定) + です (not very [adj])\nあまり + V(否定) (don't do much)",
    examples: [
      { jp: "この本[ほん]はあまり面白[おもしろ]くないです。", en: "This book is not very interesting." },
      { jp: "私はあまり肉[にく]を食[た]べません。", en: "I don't eat much meat." },
      { jp: "今日[きょう]はあまり寒[さむ]くないです。", en: "It's not very cold today." }
    ],
    notes: "あまり + 肯定 means 'a lot' but is rare. あまり + 否定 = 'not very/not much'. 全然 + 否定 = 'not at all'.",
    related: ["gmn5-X-09", "gmn5-L8-01"]
  },
  // ───────────────────────── 〜に (specific time) ─────────────────────────
  {
    id: "gmn5-X-11",
    point: "〜に (時刻・日付)",
    reading: "〜に (じこく・ひづけ)",
    level: "N5",
    lesson: 4,
    category: "Particles",
    meaning: "at [specific time]",
    structure: "時刻/日付 + に",
    explanation:
      "The particle に marks a specific point in time — clock times, days, dates. It is used with precise times like 'at 3:00', 'on Monday', 'in March'. Vague times (今日, 明日, 毎日) don't take に.",
    formation: "時刻 + に (at [time])\n曜日[ようび] + に (on [day])\n月[つき] + に (in [month])",
    examples: [
      { jp: "6時[じ]に起[お]きます。", en: "I get up at 6 o'clock." },
      { jp: "日曜日[にちようび]に休[やす]みます。", en: "I rest on Sunday." },
      { jp: "3月[がつ]に日本[にほん]に行[い]きます。", en: "I'm going to Japan in March." }
    ],
    notes: "Specific times take に (6時に). Vague times don't (今日, 明日, 毎日, 今晩 — no に). 今 can take に or omit it.",
    related: ["gmn5-X-12", "gmn5-L4-01"]
  },
  // ───────────────────────── 〜数量詞 + に (per) ─────────────────────────
  {
    id: "gmn5-X-12",
    point: "〜数量詞 + に (頻度)",
    reading: "〜すうりょうし + に (ひんど)",
    level: "N5",
    lesson: 13,
    category: "Particles",
    meaning: "per / frequency: N times per [period]",
    structure: "期間 + に + 数量詞 + 回",
    explanation:
      "数量詞 + に expresses frequency or distribution — 'N times per [period]'. For example, 1日に3回 = 'three times a day'. The に marks the period within which the action occurs.",
    formation: "期間 + に + 数[すう] + 回[かい] (N times per period)\nN + に + 数量詞 (per N units)",
    examples: [
      { jp: "1日[にち]に3回[かい]薬[くすり]を飲[の]みます。", en: "I take medicine three times a day." },
      { jp: "1週間[しゅうかん]に2回[かい]泳[およ]ぎます。", en: "I swim twice a week." },
      { jp: "1人[にん]に1つあげます。", en: "I give one to each person." }
    ],
    notes: "に marks the period (1日に). The counter (回, つ, etc.) comes after. 'Per person' = 1人に.",
    related: ["gmn5-X-11", "gmn5-L13-01"]
  },
  // ───────────────────────── 〜数量詞 + も (emphasis) ─────────────────────────
  {
    id: "gmn5-X-13",
    point: "〜数量詞 + も (強調)",
    reading: "〜すうりょうし + も (きょうちょう)",
    level: "N5",
    lesson: 13,
    category: "Particles",
    meaning: "as many as / as much as (emphasis on quantity)",
    structure: "数量詞 + も",
    explanation:
      "When も follows a quantity, it emphasizes that the amount is large — 'as many as N', 'as much as N'. It expresses surprise or emphasis at the number.",
    formation: "数[すう] + も (as many as N)\n期間 + も (as long as N)",
    examples: [
      { jp: "私[わたし]はりんごを5個[こ]も食[た]べました。", en: "I ate as many as 5 apples." },
      { jp: "3時間[じかん]も待[ま]ちました。", en: "I waited as long as 3 hours." },
      { jp: "あの人[ひと]は本[ほん]を100冊[さつ]も持[も]っています。", en: "That person has as many as 100 books." }
    ],
    notes: "数量詞 + も = 'as many as'. Without も, the quantity is neutral. 1つも + 否定 = 'not even one'.",
    related: ["gmn5-X-02", "gmn5-L13-01"]
  },
  // ───────────────────────── 〜くする (change state) ─────────────────────────
  {
    id: "gmn5-X-14",
    point: "〜くする / 〜にする",
    reading: "〜くする / 〜にする",
    level: "N5",
    lesson: 14,
    category: "Transformation",
    meaning: "to make something [adjective] / to decide on",
    structure: "い形容詞(〜く) + する / な形容詞(〜に) + する / N + に + する",
    explanation:
      "〜くする / 〜にする means to change something into a state — 'to make [something] [adjective]'. With nouns, にする means 'to decide on' or 'to choose'. The い-adjective drops い and adds く; the な-adjective drops な and adds に.",
    formation:
      "い形容詞 → 〜く + する (make [adj])\nな形容詞 → 〜に + する (make [adj])\nN + にする (decide on N)",
    examples: [
      { jp: "部屋[へや]をきれいにしました。", en: "I made the room clean." },
      { jp: "もう少[すこ]し安[やす]くしてください。", en: "Please make it a little cheaper." },
      { jp: "コーヒーにします。", en: "I'll have coffee. (I decide on coffee.)" }
    ],
    notes: "い形容詞 → 〜くする (大きくする = make big). な形容詞 → 〜にする (静かにする = make quiet). N + にする = choose/decide.",
    related: ["gmn5-X-15", "gmn5-L14-01"]
  },
  // ───────────────────────── 〜ので (because, formal) ─────────────────────────
  {
    id: "gmn5-X-15",
    point: "〜ので (理由・丁寧)",
    reading: "〜ので (りゆう・ていねい)",
    level: "N5",
    lesson: 15,
    category: "Reason",
    meaning: "because, since (formal/softer than から)",
    structure: "普通形 + ので / N・な形 + なので",
    explanation:
      "ので expresses a reason or cause, similar to から but softer and more polite. It is preferred in formal situations. Nouns and な-adjectives take なので. い-adjectives and verbs use ので directly.",
    formation:
      "N + なので (because [noun])\nな形 + なので (because [na-adj])\nい形 + ので (because [i-adj])\nV 普通形 + ので (because [verb])",
    examples: [
      { jp: "寒[さむ]いので、コートを着[き]ています。", en: "Because it's cold, I'm wearing a coat." },
      { jp: "雨[あめ]なので、学校[がっこう]へ行[い]きません。", en: "Because it's rainy, I'm not going to school." },
      { jp: "時間[じかん]がないので、急[いそ]ぎましょう。", en: "Since we have no time, let's hurry." }
    ],
    notes: "ので is softer/more formal than から. N・な形 take なので (雨なので). い形/V take ので directly (寒いので).",
    related: ["gmn5-L15-01", "gmn5-X-14"]
  },
  // ───────────────────────── 〜のが好き (like doing) ─────────────────────────
  {
    id: "gmn5-X-16",
    point: "〜のが好き / 上手 / 下手",
    reading: "〜のがすき / じょうず / へた",
    level: "N5",
    lesson: 16,
    category: "Preferences",
    meaning: "like / be good at / be bad at (doing something)",
    structure: "V(辞書形) + の + が + 好き / 上手 / 下手",
    explanation:
      "To say you like/are good at/are bad at an activity, use V(辞書形) + のが + 好き/上手/下手. The の nominalizes the verb (makes it a noun), and が marks the liked/good-at thing.",
    formation:
      "V 辞書形 + の + が + 好[す]き(です) (like doing)\nV 辞書形 + の + が + 上手[じょうず](です) (good at)\nV 辞書形 + の + が + 下手[へた](です) (bad at)",
    examples: [
      { jp: "音楽[おんがく]を聞[き]くのが好[す]きです。", en: "I like listening to music." },
      { jp: "私[わたし]は料理[りょうり]を作[つく]るのが下手[へた]です。", en: "I'm bad at cooking." },
      { jp: "彼[かれ]は泳[およ]ぐのが上手[じょうず]です。", en: "He is good at swimming." }
    ],
    notes: "の nominalizes the verb. You can also use こと instead of の (聞くことが好き). の is slightly more colloquial.",
    related: ["gmn5-L16-01", "gmn5-X-06"]
  },
  // ───────────────────────── N1 は N2 が (double subject) ─────────────────────────
  {
    id: "gmn5-X-17",
    point: "N1 は N2 が〜 (主語の二重)",
    reading: "N1 わ N2 が〜 (しゅごのにじゅう)",
    level: "N5",
    lesson: 17,
    category: "Particles",
    meaning: "As for N1, N2 is... (topic + subject pattern)",
    structure: "N1 + は + N2 + が + 形容詞",
    explanation:
      "The 'double subject' pattern uses は for the topic and が for the subject of the description. Common with body parts, attributes, likes/dislikes: 'As for N1 (person/thing), N2 (part) is [adjective]'.",
    formation: "N1 + は + N2 + が + 形容詞 (As for N1, N2 is [adj])\nN1 + は + N2 + が + 好[す]き (N1 likes N2)",
    examples: [
      { jp: "象[ぞう]は鼻[はな]が長[なが]いです。", en: "As for elephants, the trunk is long. (Elephants have long trunks.)" },
      { jp: "私[わたし]は頭[あたま]が痛[いた]いです。", en: "As for me, my head hurts. (I have a headache.)" },
      { jp: "日本[にほん]は山[やま]が多[おお]いです。", en: "As for Japan, mountains are many. (Japan has many mountains.)" }
    ],
    notes: "This is the 'elephant sentence' pattern. は = topic (the whole), が = subject of the description (the part).",
    related: ["gmn5-L17-01", "gmn5-X-02"]
  },
  // ───────────────────────── 〜時間がかかる (takes time) ─────────────────────────
  {
    id: "gmn5-X-18",
    point: "〜(時間)がかかる",
    reading: "〜(じかん)がかかる",
    level: "N5",
    lesson: 18,
    category: "Expressions",
    meaning: "to take (time): it takes [N time]",
    structure: "(時間) + が + かかる",
    explanation:
      "かかる means 'to take (time/money)'. Used with a time duration and が to express how long something takes. A very common everyday expression.",
    formation: "時間[じかん] + が + かかる (takes [time])\nお金[かね] + が + かかる (costs [money])",
    examples: [
      { jp: "駅[えき]まで30分[ぷん]かかります。", en: "It takes 30 minutes to the station." },
      { jp: "この仕事[しごと]は時間[じかん]がかかります。", en: "This work takes time." },
      { jp: "宿題[しゅくだい]に2時間[じかん]かかりました。", en: "It took me 2 hours for the homework." }
    ],
    notes: "かかる = 'to be spent/to take'. 時間がかかる = takes time. お金がかかる = costs money.",
    related: ["gmn5-L18-01", "gmn5-X-11"]
  },
  // ───────────────────────── 〜でしょう / 〜だろう (N5 polite conjecture) ─────────────────────────
  {
    id: "gmn5-X-19",
    point: "〜でしょうか (丁寧な推量)",
    reading: "〜でしょうか (ていねいなすいりょう)",
    level: "N5",
    lesson: 19,
    category: "Conjecture",
    meaning: "polite conjecture: probably / I wonder",
    structure: "普通形 + でしょう / 丁寧形 + でしょうか",
    explanation:
      "でしょうか is a polite way to express uncertainty or conjecture — 'probably', 'I think', or 'I wonder if...'. It softens assertions and is also used as a polite invitation (行きましょうか = shall we go?).",
    formation:
      "N・形容詞 + でしょう (probably is...)\nV + でしょう (probably will...)\n〜ましょうか (shall we...?)",
    examples: [
      { jp: "明日[あした]は雨[あめ]でしょうか。", en: "I wonder if it will rain tomorrow." },
      { jp: "田中[たなか]さんはもう来[き]たでしょうか。", en: "I wonder if Tanaka has already come." },
      { jp: "一緒[いっしょ]に行[い]きましょうか。", en: "Shall we go together?" }
    ],
    notes: "でしょうか is softer than ですか — it can mean 'I wonder if...' or a polite invitation. 〜ましょうか = 'shall I/we do...?'",
    related: ["gmn5-L19-01", "gmn5-X-03"]
  }
];
