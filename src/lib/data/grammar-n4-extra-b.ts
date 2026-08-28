import type { GrammarData } from "@/lib/types";

// Supplementary N4 grammar — part B (25 unique points).
// These complement the 70 points in grammar-n4.ts and the 25 in
// grammar-n4-extra-a.ts to reach the official N4 target of 120.
// Furigana: 漢字[かんじ].

export const grammarN4ExtraB: GrammarData[] = [
  // ───────────────────────── 〜について ─────────────────────────
  {
    id: "gmn4-B-01",
    point: "〜について",
    reading: "〜について",
    level: "N4",
    lesson: 26,
    category: "Topic / relation",
    meaning: "about / regarding",
    structure: "N + について",
    explanation:
      "について means 'about' or 'regarding' — it marks the topic of speech, thought, writing, or discussion. Used with verbs like 話す, 書く, 考える, 知る.",
    formation: "N + について + 話[はな]す/書[か]く/考[かんが]える (about [N])",
    examples: [
      { jp: "日本[にほん]の文化[ぶんか]について話[はな]しましょう。", en: "Let's talk about Japanese culture." },
      { jp: "この問題[もんだい]についてどう思[おも]いますか。", en: "What do you think about this issue?" },
      { jp: "留学[りゅうがく]について考[かんが]えている。", en: "I'm thinking about studying abroad." }
    ],
    notes: "について = 'about / regarding'. Marks the topic of discussion/thought. Polite: につきまして. Formal: に関する.",
    related: ["gmn4-B-02", "gmn4-B-03"]
  },
  // ───────────────────────── 〜にとって ─────────────────────────
  {
    id: "gmn4-B-02",
    point: "〜にとって",
    reading: "〜にとって",
    level: "N4",
    lesson: 27,
    category: "Topic / relation",
    meaning: "for / to (someone's perspective)",
    structure: "N + にとって",
    explanation:
      "にとって means 'for' or 'to' — it marks whose perspective an evaluation is from. 'For [person], X is [evaluation]'. Used with evaluative adjectives like 大切, 難しい, 重要.",
    formation: "N(人) + にとって (for [person] / from [person]'s perspective)",
    examples: [
      { jp: "私[わたし]にとって家族[かぞく]が一番[いちばん]大切[たいせつ]です。", en: "Family is the most important thing to me." },
      { jp: "子供[こども]にとってこの映画[えいが]は難[むずか]しいかもしれない。", en: "This movie might be difficult for children." },
      { jp: "学生[がくせい]にとって、この試験[しけん]は大切[たいせつ]だ。", en: "This exam is important for students." }
    ],
    notes: "にとって = 'for [person]'. Marks the person for whom the evaluation holds. Usually followed by an evaluative adjective.",
    related: ["gmn4-B-01", "gmn4-B-03"]
  },
  // ───────────────────────── 〜によって ─────────────────────────
  {
    id: "gmn4-B-03",
    point: "〜によって / 〜により",
    reading: "〜によって / 〜により",
    level: "N4",
    lesson: 28,
    category: "Means / cause",
    meaning: "by means of / due to / depending on",
    structure: "N + によって",
    explanation:
      "によって has three uses: (1) 'by means of' (the agent/method), (2) 'due to / because of' (cause), (3) 'depending on' (variation by condition). The formal version により is common in writing.",
    formation:
      "N + によって + 違[ちが]う (depends on N)\nN + によって (by N / due to N)",
    examples: [
      { jp: "国[くに]によって文化[ぶんか]が違[ちが]う。", en: "Culture differs depending on the country." },
      { jp: "この小説[しょうせつ]は村上[むらかみ]春樹[はるき]によって書[か]かれた。", en: "This novel was written by Haruki Murakami." },
      { jp: "地震[じしん]によって大[おお]きな被害[ひがい]が出[で]た。", en: "Great damage occurred due to the earthquake." }
    ],
    notes: "によって = (1) by means of/agent, (2) due to/cause, (3) depending on (〜によって違う). Formal: により.",
    related: ["gmn4-B-01", "gmn4-B-04"]
  },
  // ───────────────────────── 〜に関して ─────────────────────────
  {
    id: "gmn4-B-04",
    point: "〜に関して / 〜に関する",
    reading: "〜にかんして / 〜にかんする",
    level: "N4",
    lesson: 29,
    category: "Topic / relation",
    meaning: "concerning / regarding (formal)",
    structure: "N + に関して / N + に関する + N",
    explanation:
      "に関して means 'concerning' or 'regarding' — a more formal version of について. に関する modifies a noun (the N concerning...). Common in academic and business writing.",
    formation: "N + に関して (concerning N)\nN + に関する + N (N concerning [topic])",
    examples: [
      { jp: "この問題[もんだい]に関[かん]して、意見[いけん]がありますか。", en: "Do you have any opinions concerning this issue?" },
      { jp: "健康[けんこう]に関[かん]する本[ほん]を読[よ]んだ。", en: "I read a book concerning health." },
      { jp: "環境[かんきょう]に関[かん]して議論[ぎろん]する。", en: "We'll discuss concerning the environment." }
    ],
    notes: "に関して = formal について. に関する + N = 'N concerning...'. More academic/business than について.",
    related: ["gmn4-B-01", "gmn4-B-03"]
  },
  // ───────────────────────── 〜に応じて ─────────────────────────
  {
    id: "gmn4-B-05",
    point: "〜に応じて / 〜に応じた",
    reading: "〜におうじて / 〜におうじた",
    level: "N4",
    lesson: 30,
    category: "Proportion / response",
    meaning: "in response to / according to",
    structure: "N + に応じて / V(辞書形) + に応じて",
    explanation:
      "に応じて means 'in response to' or 'according to' — actions or amounts change based on the noun. 'According to the situation', 'in proportion to effort'.",
    formation: "N + に応じて (according to / in response to N)\nN + に応じた + N (N suited to [condition])",
    examples: [
      { jp: "状況[じょうきょう]に応[おう]じて対応[たいおう]する。", en: "I'll respond according to the situation." },
      { jp: "収入[しゅうにゅう]に応[おう]じて税金[ぜいきん]が違[ちが]う。", en: "Tax differs according to income." },
      { jp: "能力[のうりょく]に応[おう]じた給料[きゅうりょう]をもらう。", en: "I receive a salary suited to my ability." }
    ],
    notes: "に応じて = 'according to / in response to'. The action/amount varies with the condition. に応じた + N = 'suited to N'.",
    related: ["gmn4-B-03", "gmn4-B-06"]
  },
  // ───────────────────────── 〜に基づいて ─────────────────────────
  {
    id: "gmn4-B-06",
    point: "〜に基づいて / 〜に基づく",
    reading: "〜にもとづいて / 〜にもとづく",
    level: "N4",
    lesson: 31,
    category: "Basis",
    meaning: "based on / according to",
    structure: "N + に基づいて / N + に基づく + N",
    explanation:
      "に基づいて means 'based on' — an action is performed according to a rule, data, plan, or fact. に基づく modifies a noun ('the N based on...').",
    formation: "N + に基づいて + V (based on N)\nN + に基づく + N (N based on [basis])",
    examples: [
      { jp: "法律[ほうりつ]に基[もと]づいて判断[はんだん]する。", en: "I'll judge based on the law." },
      { jp: "事実[じじつ]に基[もと]づいた記事[きじ]を書[か]いた。", en: "I wrote an article based on facts." },
      { jp: "計画[けいかく]に基[もと]づいて行動[こうどう]する。", en: "I act based on the plan." }
    ],
    notes: "に基づいて = 'based on'. Action follows a rule/plan/fact. に基づく N = 'N based on...'. Formal tone.",
    related: ["gmn4-B-05", "gmn4-B-07"]
  },
  // ───────────────────────── 〜向け(に) ─────────────────────────
  {
    id: "gmn4-B-07",
    point: "〜向け(に) / 〜向けの",
    reading: "〜むけ(に) / 〜むけの",
    level: "N4",
    lesson: 32,
    category: "Target",
    meaning: "intended for / aimed at (an audience)",
    structure: "N + 向けに / N + 向けの + N",
    explanation:
      "向けに means 'intended for' or 'aimed at' — something is created/designed for a specific audience or target group. 向けの modifies a noun.",
    formation: "N + 向けに (for [target audience])\nN + 向けの + N (N for [target])",
    examples: [
      { jp: "子供[こども]向けに書[か]かれた本[ほん]。", en: "A book written for children." },
      { jp: "外国人[がいこくじん]向けの日本語[にほんご]教材[きょうざい]がある。", en: "There are Japanese teaching materials for foreigners." },
      { jp: "女性[じょせい]向けの化粧品[けしょうひん]を買[か]った。", en: "I bought cosmetics for women." }
    ],
    notes: "向け = 'for [audience]'. Designed/intended for a target group. Compare: 向き = suitable for (less intentional).",
    related: ["gmn4-B-08", "gmn4-B-06"]
  },
  // ───────────────────────── 〜向き ─────────────────────────
  {
    id: "gmn4-B-08",
    point: "〜向き / 〜向きの",
    reading: "〜むき / 〜むきの",
    level: "N4",
    lesson: 32,
    category: "Suitability",
    meaning: "suitable for (a type of person)",
    structure: "N + 向き / N + 向きの + N",
    explanation:
      "向き means 'suitable for' — something naturally fits a certain type of person or use. Less intentional than 向け (which means 'designed for').",
    formation: "N + 向き (suitable for N)\nN + 向きの + N (N suitable for [target])",
    examples: [
      { jp: "この仕事[しごと]は若[わか]い人[ひと]向[む]きだ。", en: "This job is suitable for young people." },
      { jp: "甘[あま]い向[む]きの料理[りょうり]が好[す]きだ。", en: "I like dishes on the sweeter side." },
      { jp: "初心者[しょしんしゃ]向[む]きの本[ほん]を探[さが]している。", en: "I'm looking for a book suitable for beginners." }
    ],
    notes: "向き = 'suitable for'. Natural fit. 向け = 'designed for' (intentional). 向き = 'happens to suit' (natural).",
    related: ["gmn4-B-07", "gmn4-B-09"]
  },
  // ───────────────────────── 〜うちに ─────────────────────────
  {
    id: "gmn4-B-09",
    point: "〜うちに",
    reading: "〜うちに",
    level: "N4",
    lesson: 33,
    category: "Time / condition",
    meaning: "while / during (a state or period)",
    structure: "V(辞書形/否定) + うちに / 形容詞 + うちに / N + の + うちに",
    explanation:
      "うちに means 'while' or 'during' — an action occurs while a certain state or condition holds. 'While X is still the case, do Y'. The implication is that the condition won't last.",
    formation:
      "V 辞書形 + うちに (while doing)\nV ない + うちに (while not yet)\n形容詞 + うちに (while [adj])\nN + の + うちに (during N)",
    examples: [
      { jp: "暖[あたた]かいうちに食[た]べてください。", en: "Please eat while it's warm." },
      { jp: "忘[わす]れないうちにメモしておく。", en: "I'll write it down before I forget." },
      { jp: "元気[げんき]なうちに旅行[りょこう]に行[い]きたい。", en: "I want to travel while I'm still healthy." }
    ],
    notes: "うちに = 'while / during [state]'. Action done while the condition persists. 〜ないうちに = 'before [it changes]'.",
    related: ["gmn4-B-10", "gmn4-B-11"]
  },
  // ───────────────────────── 〜ないうちに ─────────────────────────
  {
    id: "gmn4-B-10",
    point: "〜ないうちに / 〜ぬうちに",
    reading: "〜ないうちに / 〜ぬうちに",
    level: "N4",
    lesson: 33,
    category: "Time / condition",
    meaning: "before [something] changes / before [it] happens",
    structure: "V(否定形) + ないうちに",
    explanation:
      "ないうちに means 'before [something happens]' — an action is done before the negative condition changes to positive. 'Before it starts raining', 'before I forget'.",
    formation: "V ない形 + ないうちに (before [verb] happens)",
    examples: [
      { jp: "雨[あめ]が降[ふ]らないうちに帰[かえ]ろう。", en: "Let's go home before it rains." },
      { jp: "暗[くら]くならないうちに帰[かえ]る。", en: "I'll go home before it gets dark." },
      { jp: "若[わか]いうちに色[いろ]んなことを経験[けいけん]したい。", en: "I want to experience many things while I'm young." }
    ],
    notes: "ないうちに = 'before [it changes to positive]'. Action taken while the negated state still holds. ぬうちに = formal version.",
    related: ["gmn4-B-09", "gmn4-B-11"]
  },
  // ───────────────────────── 〜最中に ─────────────────────────
  {
    id: "gmn4-B-11",
    point: "〜最中に / 〜最中だ",
    reading: "〜さいちゅうに / 〜さいちゅうだ",
    level: "N4",
    lesson: 34,
    category: "Time / aspect",
    meaning: "in the middle of / right in the midst of",
    structure: "V(ている) + 最中に / N + の + 最中に",
    explanation:
      "最中に means 'in the middle of' — something happens right in the midst of another action. Emphasizes that the action is at its peak/height. More emphatic than 最中.",
    formation: "V ている + 最中に (in the middle of [verb])\nN + の + 最中に (in the middle of N)",
    examples: [
      { jp: "食事[しょくじ]の最中[さいちゅう]に電話[でんわ]がかかってきた。", en: "A phone call came in the middle of the meal." },
      { jp: "会議[かいぎ]をしている最中[さいちゅう]に停電[ていでん]した。", en: "The power went out in the middle of the meeting." },
      { jp: "勉強[べんきょう]の最中[さいちゅう]に邪魔[じゃま]しないで。", en: "Don't disturb me in the middle of my studying." }
    ],
    notes: "最中に = 'in the middle of'. Stronger than うちに (while). Implies at the peak/midst of the action. Often interrupted.",
    related: ["gmn4-B-09", "gmn4-B-12"]
  },
  // ───────────────────────── 〜に代わって ─────────────────────────
  {
    id: "gmn4-B-12",
    point: "〜に代わって / 〜に代わる",
    reading: "〜にかわって / 〜にかわる",
    level: "N4",
    lesson: 35,
    category: "Substitution",
    meaning: "instead of / on behalf of / replacing",
    structure: "N + に代わって / N + に代わる + N",
    explanation:
      "に代わって means 'instead of' or 'on behalf of' — someone/something takes the place of another. Can be a substitute person or a replacement technology/method.",
    formation: "N + に代わって (instead of / on behalf of N)\nN + に代わる + N (N that replaces [old])",
    examples: [
      { jp: "父[ちち]に代[か]わって挨拶[あいさつ]する。", en: "I'll give the greeting on behalf of my father." },
      { jp: "ロボットに代[か]わって人[ひと]が働[はたら]くことはなくなった。", en: "People no longer work, replaced by robots." },
      { jp: "メールに代[か]わる新[あたら]しい手段[しゅだん]が必要[ひつよう]だ。", en: "A new method replacing email is needed." }
    ],
    notes: "に代わって = 'instead of / on behalf of'. A substitute takes the place. に代わる N = 'N that replaces...'.",
    related: ["gmn4-B-13", "gmn4-B-11"]
  },
  // ───────────────────────── 〜に対して ─────────────────────────
  {
    id: "gmn4-B-13",
    point: "〜に対して / 〜に対する",
    reading: "〜にたいして / 〜にたいする",
    level: "N4",
    lesson: 36,
    category: "Direction / target",
    meaning: "towards / against / to (a target)",
    structure: "N + に対して / N + に対する + N",
    explanation:
      "に対して means 'towards' or 'against' — marks the target of an action, attitude, or feeling. Used for opposition, direction, or attitude toward someone/something.",
    formation: "N + に対して (towards / against N)\nN + に対する + N (N towards [target])",
    examples: [
      { jp: "彼[かれ]の発言[はつげん]に対[たい]して反対[はんたい]する。", en: "I oppose his statement." },
      { jp: "客[きゃく]に対[たい]して丁寧[ていねい]に話[はな]す。", en: "I speak politely to customers." },
      { jp: "親[おや]に対[たい]する感謝[かんしゃ]の気持[きも]ち。", en: "Feelings of gratitude towards parents." }
    ],
    notes: "に対して = 'towards / against'. Target of attitude/action. に対する N = 'N towards [target]'. Broader than に.",
    related: ["gmn4-B-12", "gmn4-B-14"]
  },
  // ───────────────────────── 〜として ─────────────────────────
  {
    id: "gmn4-B-14",
    point: "〜として",
    reading: "〜として",
    level: "N4",
    lesson: 37,
    category: "Role / capacity",
    meaning: "as (in the capacity of)",
    structure: "N + として",
    explanation:
      "として means 'as' — marks the role, capacity, or position in which someone/something acts. 'As a teacher', 'as a souvenir', 'as a representative'.",
    formation: "N + として (as [role/capacity])\nN + としての + N (N as [role])",
    examples: [
      { jp: "彼[かれ]は医者[いしゃ]として働[はたら]いている。", en: "He works as a doctor." },
      { jp: "日本[にほん]の文化[ぶんか]を代表[だいひょう]するものとして、茶[ちゃ]の湯[ゆ]がある。", en: "The tea ceremony exists as something representing Japanese culture." },
      { jp: "お土産[みやげ]として、お菓子[かし]を買[か]った。", en: "I bought snacks as a souvenir." }
    ],
    notes: "として = 'as [role/capacity]'. The role in which someone/something functions. 〜としても = 'even as'.",
    related: ["gmn4-B-13", "gmn4-B-15"]
  },
  // ───────────────────────── 〜にかけて ─────────────────────────
  {
    id: "gmn4-B-15",
    point: "〜にかけて",
    reading: "〜にかけて",
    level: "N4",
    lesson: 38,
    category: "Span / range",
    meaning: "over [a period] / in [an area] (spanning)",
    structure: "N(期間/場所) + にかけて",
    explanation:
      "にかけて means 'over [a period]' or 'in [an area]' — spanning a range of time or space. 'Over the summer', 'across the Kanto region'. Often used with 〜から〜にかけて (from A through B).",
    formation: "N(期間/場所) + にかけて (over [period] / across [area])\nN1 から N2 にかけて (from N1 through N2)",
    examples: [
      { jp: "夏[なつ]から秋[あき]にかけて雨[あめ]が多[おお]い。", en: "It rains a lot from summer through autumn." },
      { jp: "関東[かんとう]から東北[とうほく]にかけて雪[ゆき]が降[ふ]った。", en: "Snow fell across the Kanto to Tohoku region." },
      { jp: "今週[こんしゅう]末[まつ]にかけて寒[さむ]くなる。", en: "It will get cold over this weekend." }
    ],
    notes: "にかけて = 'over [span]'. Time or place range. 〜から〜にかけて = 'from A through B'. Broader than 〜まで (until).",
    related: ["gmn4-B-14", "gmn4-B-16"]
  },
  // ───────────────────────── 〜を通じて / を通して ─────────────────────────
  {
    id: "gmn4-B-16",
    point: "〜を通じて / 〜を通して",
    reading: "〜をつうじて / 〜をとおして",
    level: "N4",
    lesson: 39,
    category: "Means / span",
    meaning: "through / via / throughout (a period)",
    structure: "N + を通じて / N + を通して",
    explanation:
      "を通じて and を通して both mean 'through' — (1) via a method/intermediary, (2) throughout a period. を通して is more colloquial; を通じて is slightly formal.",
    formation: "N(人/手段) + を通じて (through [intermediary])\nN(期間) + を通じて (throughout [period])",
    examples: [
      { jp: "インターネットを通[つう]じて情報[じょうほう]を集[あつ]める。", en: "I gather information through the internet." },
      { jp: "彼[かれ]を通[とお]して知[し]り合[あ]った。", en: "We met through him." },
      { jp: "一年[いちねん]を通[つう]じて雨[あめ]が多[おお]い。", en: "It rains a lot throughout the year." }
    ],
    notes: "を通じて = 'through/via' (intermediary) or 'throughout' (period). を通して is more colloquial. Both interchangeable.",
    related: ["gmn4-B-15", "gmn4-B-17"]
  },
  // ───────────────────────── 〜に伴って ─────────────────────────
  {
    id: "gmn4-B-17",
    point: "〜に伴って / 〜に伴う",
    reading: "〜にともなって / 〜にともなう",
    level: "N4",
    lesson: 40,
    category: "Proportion / accompaniment",
    meaning: "along with / as [something] changes, so does...",
    structure: "N + に伴って / V(辞書形) + に伴って",
    explanation:
      "に伴って means 'along with' — one change accompanies another. 'As X changes/grows, Y also changes'. Formal, used for correlated changes (e.g. economic growth and inflation).",
    formation: "N + に伴って (along with N)\nV 辞書形 + に伴って (as [verb] happens)\nN + に伴う + N (N accompanying [change])",
    examples: [
      { jp: "経済[けいざい]の成長[せいちょう]に伴[ともな]って、物価[ぶっか]が上[あ]がった。", en: "As the economy grew, prices rose." },
      { jp: "人口[じんこう]増加[ぞうか]に伴[ともな]う問題[もんだい]がある。", en: "There are problems accompanying population growth." },
      { jp: "年[とし]を取[と]るのに伴[ともな]って、体[からだ]が弱[よわ]くなる。", en: "As one ages, the body weakens." }
    ],
    notes: "に伴って = 'along with / accompanying'. Correlated change. Formal/business tone. に伴う N = 'N accompanying [change]'.",
    related: ["gmn4-B-16", "gmn4-B-18"]
  },
  // ───────────────────────── 〜とともに ─────────────────────────
  {
    id: "gmn4-B-18",
    point: "〜とともに",
    reading: "〜とともに",
    level: "N4",
    lesson: 41,
    category: "Accompaniment",
    meaning: "together with / along with / as",
    structure: "N + とともに / V(辞書形) + とともに",
    explanation:
      "とともに means 'together with' or 'along with'. Three uses: (1) doing something together with someone, (2) two actions occurring simultaneously, (3) as a change occurs, another accompanies it.",
    formation:
      "N + とともに (together with N)\nV 辞書形 + とともに (as / when [verb] happens)",
    examples: [
      { jp: "家族[かぞく]とともに暮[く]らす。", en: "I live together with my family." },
      { jp: "年[とし]をとるとともに、元気[げんき]がなくなった。", en: "As I aged, I lost energy." },
      { jp: "町[まち]の発展[はってん]とともに人[ひと]が増[ふ]えた。", en: "As the town developed, the population grew." }
    ],
    notes: "とともに = (1) together with, (2) along with/as. Formal/literary. Similar to と一緒に but broader and more formal.",
    related: ["gmn4-B-17", "gmn4-B-19"]
  },
  // ───────────────────────── 〜と同じように ─────────────────────────
  {
    id: "gmn4-B-19",
    point: "〜と同じように / 〜と同様に",
    reading: "〜とおなじように / 〜どうように",
    level: "N4",
    lesson: 42,
    category: "Comparison",
    meaning: "in the same way as / just like",
    structure: "N + と同じように / N + と同様に",
    explanation:
      "と同じように and と同様に mean 'in the same way as' — something is done or is true in the same manner as a reference. 同様に is more formal/written.",
    formation: "N + と同じように (in the same way as N)\nN + と同様[どうよう]に (in the same way as N — formal)",
    examples: [
      { jp: "私[わたし]もあなたと同[おな]じように思[おも]っています。", en: "I think the same way as you." },
      { jp: "彼[かれ]は親[おや]と同様[どうよう]に、私[わたし]の面倒[めんどう]を見[み]てくれた。", en: "He took care of me just like my parents did." },
      { jp: "日本[にほん]と同[おな]じように、韓国[かんこく]もお茶[ちゃ]の文化[ぶんか]がある。", en: "Just like Japan, Korea has a tea culture." }
    ],
    notes: "と同じように = 'in the same way as'. と同様に = formal version. Used to compare manner/method.",
    related: ["gmn4-B-18", "gmn4-B-20"]
  },
  // ───────────────────────── 〜にしたがって ─────────────────────────
  {
    id: "gmn4-B-20",
    point: "〜にしたがって / 〜にしたがい",
    reading: "〜にしたがって / 〜にしたがい",
    level: "N4",
    lesson: 43,
    category: "Proportion / obedience",
    meaning: "as [change proceeds] / according to / following",
    structure: "N + にしたがって / V(辞書形) + にしたがって",
    explanation:
      "にしたがって has two meanings: (1) 'as [a change proceeds]' — one thing changes in step with another, (2) 'according to / following' a rule or instruction. Formal version of につれて.",
    formation: "V 辞書形 + にしたがって (as [verb] proceeds)\nN + にしたがって (according to / following N)",
    examples: [
      { jp: "上[のぼ]るにしたがって、気温[きおん]が下[さ]がった。", en: "As we climbed, the temperature dropped." },
      { jp: "規則[きそく]にしたがって行動[こうどう]する。", en: "I act according to the rules." },
      { jp: "時間[じかん]が経[た]つにしたがって、痛[いた]みは薄[うす]れた。", en: "As time passed, the pain faded." }
    ],
    notes: "にしたがって = (1) 'as [change] proceeds' (proportional), (2) 'according to/following' (obeying). Formal. にしたがい = noun-linking.",
    related: ["gmn4-B-19", "gmn4-B-21"]
  },
  // ───────────────────────── 〜まま ─────────────────────────
  {
    id: "gmn4-B-21",
    point: "〜まま",
    reading: "〜まま",
    level: "N4",
    lesson: 44,
    category: "State",
    meaning: "as it is / unchanged / leaving [state] as is",
    structure: "V(た形/ない形) + まま / N + の + まま / 形容詞 + まま",
    explanation:
      "まま means 'as it is' — a state remains unchanged from how it was. 'Left [state] as it is', 'still in [state]'. With Vた it means 'left in the state of having done'; with Nのまま it means 'unchanged from N'.",
    formation:
      "V た + まま (left in [past state])\nV ない + まま (still not [verb])\nN + の + まま (as N, unchanged)\nい形 + まま (still [adj])",
    examples: [
      { jp: "靴[くつ]を履[は]いたまま部屋[へや]に入[はい]った。", en: "I entered the room with my shoes still on." },
      { jp: "テレビをつけたまま寝[ね]てしまった。", en: "I fell asleep with the TV still on." },
      { jp: "昔[むかし]のままの町[まち]並[な]みだ。", en: "The streetscape is just as it was in the old days." }
    ],
    notes: "まま = 'as it is / unchanged'. State persists. Vた + まま = left in past state. Nの + まま = unchanged from N. 〜たまま = still in that state.",
    related: ["gmn4-B-20", "gmn4-B-22"]
  },
  // ───────────────────────── 〜きり ─────────────────────────
  {
    id: "gmn4-B-22",
    point: "〜きり",
    reading: "〜きり",
    level: "N4",
    lesson: 45,
    category: "Limit",
    meaning: "only / just / since [then] (and no more)",
    structure: "N + きり / V(た形) + きり",
    explanation:
      "きり has two uses: (1) with a noun/quantity it means 'only' or 'just' (this is the only one), (2) with Vた it means 'did [verb] and hasn't done anything since' — the action was the last one of its kind.",
    formation:
      "N + きり (only N / just N)\nV た + きり (did [verb] — and nothing since)\n数量詞 + きり (only [quantity])",
    examples: [
      { jp: "彼[かれ]は一度[いちど]来[き]たきり、もう来[こ]ない。", en: "He came once, and hasn't been back since." },
      { jp: "これきりで終[お]わりにする。", en: "I'll end it with just this." },
      { jp: "一人[ひとり]っ子[こ]きりで、兄弟[きょうだい]がいない。", en: "I'm an only child; I have no siblings." }
    ],
    notes: "きり = 'only / since [then]'. N + きり = only. Vた + きり = did and nothing since. Colloquial: っきり (これっきり).",
    related: ["gmn4-B-21", "gmn4-B-23"]
  },
  // ───────────────────────── 〜というものだ ─────────────────────────
  {
    id: "gmn4-B-23",
    point: "〜というものだ",
    reading: "〜というものだ",
    level: "N4",
    lesson: 46,
    category: "Definition / nature",
    meaning: "that's what N is / that is the nature of...",
    structure: "普通形 + というものだ",
    explanation:
      "というものだ emphasizes the essence or nature of something — 'that's what [it] really is', 'that's the true nature of...'. Stronger than ということだ (which means 'I heard / it means').",
    formation: "N・V・形容詞 普通形 + というものだ (that's what [it] is)",
    examples: [
      { jp: "それが愛[あい]というものだ。", en: "That's what love is." },
      { jp: "学生[がくせい]は勉強[べんきょう]するというものだ。", en: "Studying is what students are supposed to do." },
      { jp: "助[たす]け合[あ]うのが人間[にんげん]というものだ。", en: "Helping each other is what it means to be human." }
    ],
    notes: "というものだ = 'that's what [it] is / the essence of'. Different from ということだ ('I heard / it means'). Emphasizes inherent nature.",
    related: ["gmn4-B-22", "gmn4-B-24"]
  },
  // ───────────────────────── 〜にすぎない ─────────────────────────
  {
    id: "gmn4-B-24",
    point: "〜にすぎない",
    reading: "〜にすぎない",
    level: "N4",
    lesson: 47,
    category: "Limit / emphasis",
    meaning: "merely / nothing more than / just",
    structure: "N + にすぎない / V(普通形) + にすぎない",
    explanation:
      "にすぎない means 'merely' or 'nothing more than' — it downplays the importance or extent of something. 'It's just a...', 'merely...'. Formal/literary tone.",
    formation: "N + にすぎない (merely N)\nV 普通形 + にすぎない (merely [verb])",
    examples: [
      { jp: "これはただ[ただ]の冗談[じょうだん]にすぎない。", en: "This is merely a joke." },
      { jp: "彼[かれ]の成功[せいこう]は運[うん]にすぎない。", en: "His success is nothing more than luck." },
      { jp: "私[わたし]は一[ひと]りの学生[がくせい]にすぎない。", en: "I am merely a student." }
    ],
    notes: "にすぎない = 'merely / nothing more than'. Downplays importance. Formal. Polite: にすぎません.",
    related: ["gmn4-B-23", "gmn4-B-25"]
  },
  // ───────────────────────── 〜最後 ─────────────────────────
  {
    id: "gmn4-B-25",
    point: "〜(た)が最後",
    reading: "〜(た)がさいご",
    level: "N4",
    lesson: 48,
    category: "Conditions",
    meaning: "once you [verb], there's no going back",
    structure: "V(た形) + が最後",
    explanation:
      "〜が最後 means 'once [verb] happens, there's no stopping / no going back'. It emphasizes that once the action starts, a certain inevitable outcome follows. Strong, dramatic expression.",
    formation: "V た + が最後 (once [verb] — no going back)",
    examples: [
      { jp: "彼[かれ]は寝[ね]たが最後[さいご]、朝[あさ]まで起[お]きない。", en: "Once he falls asleep, he won't wake up until morning." },
      { jp: "口[くち]を出[だ]したが最後[さいご]、黙[だま]らなくなる。", en: "Once he starts talking, he won't shut up." },
      { jp: "この仕事[しごと]を始[はじ]めたが最後[さいご]、やめられない。", en: "Once you start this work, you can't quit." }
    ],
    notes: "が最後 = 'once [verb] — then inevitably'. Dramatic, colloquial. Vた + が最後. Shows an unstoppable / irreversible result.",
    related: ["gmn4-B-24", "gmn4-B-21"]
  }
];
