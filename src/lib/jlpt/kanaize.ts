// Level-purity transforms for the JLPT test banks.
//
// Each level's papers must only SHOW kanji of that level (N5 papers only N5
// kanji, N4 papers N5+N4 kanji, … N1 everything). Bank texts are checked
// against a cumulative allowed-char set — official kanji-web JLPT tags plus
// Nikki's own curriculum vocab (see scripts/build-jlpt-kana-dict.ts) — and
// every above-level word is rewritten in kana (what real JLPT papers do for
// unlearned kanji) using the word → kana dictionary shipped as
// src/data/jlpt/kana-level-data.json. Items whose text cannot be fully
// resolved are dropped from the bank instead of leaking off-level kanji.
//
// Kanji-section orthography questions ("choose the kanji for 【kana】") get
// one extra treatment: wrong options whose kanji is above the level are
// regenerated as level-pure fake words (seeded by question id, so compose and
// grade always agree), and their explanation is replaced by a fixed template.

import type { JLPTLevel } from "@/lib/types";

export type KanaDict = Record<string, string>;

export interface KanaMCQ {
  id: string;
  kind: string;
  prompt: string;
  subPrompt?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface KanaReadingPassage {
  id: string;
  title: string;
  passage: string;
  questions: { prompt: string; options: string[]; answer: number; explanation: string }[];
}

export interface KanaListeningItem {
  id: string;
  scene: string;
  script: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

const KANJI_RE = /[\u4e00-\u9faf]/;
const RUN_RE = /[\u4e00-\u9faf]+/g;
/** Longest dictionary key the kanaizer will try at a kanji position. */
const MAX_MATCH = 24;

const JLPT_NUM: Record<JLPTLevel, 1 | 2 | 3 | 4 | 5> = {
  N5: 5, N4: 4, N3: 3, N2: 2, N1: 1,
};

export interface KanaizeContext {
  level: JLPTLevel;
  /** Every kanji char allowed to appear in this level's papers. */
  allowed: Set<string>;
  /** true for N1 — no kanji restriction at all. */
  allAllowed: boolean;
  /** Dictionary entries that contain at least one disallowed char, i.e. the
   *  only entries the kanaizer should ever apply. */
  relevant: Map<string, string>;
  /** Full shipped dictionary (real-word check for distractor regeneration). */
  dict: KanaDict;
}

export function isKanjiChar(ch: string): boolean {
  return KANJI_RE.test(ch);
}

/**
 * Build the per-level kana context (cached by the caller).
 *
 * `allowed` = the OFFICIAL cumulative kanji set (kanji-web JLPT tags): an
 * N5 paper may show only the 103 N5-listed kanji, N4 adds the N4 list, …
 * N1 is unrestricted. Curriculum-derived chars are deliberately NOT added —
 * they let above-level kanji (e.g. N4-tagged 写 in the N5 word 写真) leak
 * into lower-level papers. Above-level words must instead be rewritten in
 * kana via the shipped readings dictionary.
 */
export function makeKanaContext(
  level: JLPTLevel,
  dict: KanaDict,
  map: Record<string, number>,
): KanaizeContext {
  const n = JLPT_NUM[level];
  const allAllowed = n === 1;
  const allowed = new Set<string>();
  if (!allAllowed) {
    for (const [ch, j] of Object.entries(map)) if (j >= n) allowed.add(ch);
  }
  const relevant = new Map<string, string>();
  if (!allAllowed) {
    for (const [surface, kana] of Object.entries(dict)) {
      let hasKanji = false;
      let disallowed = false;
      for (const ch of surface) {
        if (KANJI_RE.test(ch)) {
          hasKanji = true;
          if (!allowed.has(ch)) disallowed = true;
        }
      }
      if (hasKanji && disallowed) relevant.set(surface, kana);
    }
  }
  return { level, allowed, allAllowed, relevant, dict };
}

/** Rewrite above-level kanji words as kana. Returns the rewritten text, the
 *  dictionary entries applied, and whether anything stayed unresolved. */
export function kanaizeWith(
  text: string,
  ctx: KanaizeContext,
): { text: string; matched: string[]; ok: boolean } {
  if (ctx.allAllowed || !/[\u4e00-\u9faf]/.test(text)) {
    return { text, matched: [], ok: true };
  }
  let out = "";
  const matched: string[] = [];
  let ok = true;
  let i = 0;
  const n = text.length;
  while (i < n) {
    const ch = text[i];
    if (!KANJI_RE.test(ch)) {
      out += ch;
      i++;
      continue;
    }
    let hit: [string, string] | null = null;
    const maxL = Math.min(MAX_MATCH, n - i);
    for (let L = maxL; L >= 1; L--) {
      const cand = text.slice(i, i + L);
      const kana = ctx.relevant.get(cand);
      if (kana !== undefined) {
        hit = [cand, kana];
        break;
      }
    }
    if (hit) {
      out += hit[1];
      matched.push(hit[0]);
      i += hit[0].length;
      continue;
    }
    if (!ctx.allowed.has(ch)) ok = false;
    out += ch;
    i++;
  }
  return { text: out, matched, ok };
}

// ---------- seeded RNG (same shape as paper.ts, keyed per question id) ------

function hashSeed(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- per-item transforms (null = drop the item) ----------

function hasDisallowedKanji(text: string, ctx: KanaizeContext): boolean {
  if (ctx.allAllowed) return false;
  for (const run of text.match(RUN_RE) ?? []) {
    for (const ch of run) if (!ctx.allowed.has(ch)) return true;
  }
  return false;
}

/** Chars excluded from distractor regeneration (numerals/counters/days). */
const REGEN_EXCLUDE = new Set(
  [..."一二三四五六七八九十百千万円時分日月火水木金土人每年気口手目力"],
);

function regenDistractors(correct: string, seedKey: string, ctx: KanaizeContext): string[] | null {
  const chars = [...correct];
  const kanjiPos = chars
    .map((c, i) => (isKanjiChar(c) && !REGEN_EXCLUDE.has(c) ? i : -1))
    .filter((i) => i >= 0);
  if (!kanjiPos.length) return null;
  const pool = [...ctx.allowed].filter((ch) => !REGEN_EXCLUDE.has(ch));
  if (pool.length < 50) return null;
  const rand = mulberry32(hashSeed(seedKey));
  const out: string[] = [];
  for (let tries = 0; tries < 400 && out.length < 3; tries++) {
    const pos = kanjiPos[Math.floor(rand() * kanjiPos.length)];
    const repl = pool[Math.floor(rand() * pool.length)];
    if (chars[pos] === repl) continue;
    const fake = [...chars];
    fake[pos] = repl;
    const word = fake.join("");
    if (word === correct || out.includes(word)) continue;
    if (ctx.dict[word]) continue; // never use a real word as a fake distractor
    out.push(word);
  }
  return out.length === 3 ? out : null;
}

function kanaizeAll(
  fields: Record<string, string | undefined>,
  ctx: KanaizeContext,
): { fields: Record<string, string | undefined>; ok: boolean } {
  let ok = true;
  const out: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (v === undefined) {
      out[k] = v;
      continue;
    }
    const r = kanaizeWith(v, ctx);
    if (!r.ok) ok = false;
    out[k] = r.text;
  }
  return { fields: out, ok };
}

/** vocab bank items: meaning / fill / usage / replace — kanaize everything. */
export function transformVocabItem(item: KanaMCQ, ctx: KanaizeContext): KanaMCQ | null {
  const r = kanaizeAll(
    { prompt: item.prompt, subPrompt: item.subPrompt, explanation: item.explanation },
    ctx,
  );
  const options = item.options.map((o) => kanaizeWith(o, ctx));
  if (!r.ok || options.some((o) => !o.ok)) return null;
  return {
    ...item,
    prompt: r.fields.prompt as string,
    subPrompt: r.fields.subPrompt,
    explanation: r.fields.explanation as string,
    options: options.map((o) => o.text),
  };
}

/** grammar bank items — kanaize everything. */
export function transformGrammarItem(item: KanaMCQ, ctx: KanaizeContext): KanaMCQ | null {
  return transformVocabItem(item, ctx);
}

/**
 * kanji bank items: reading / meaning / orthography.
 * The tested word is already level-strict (bank.ts filter); orthography
 * distractors are regenerated when they carry above-level kanji.
 */
export function transformKanjiItem(item: KanaMCQ, ctx: KanaizeContext): KanaMCQ | null {
  if (item.kind === "orthography") {
    const text = kanaizeAll(
      { prompt: item.prompt, subPrompt: item.subPrompt },
      ctx,
    );
    if (!text.ok) return null;
    let options = item.options;
    let replaced = 0;
    if (item.options.some((o, i) => i !== item.answer && hasDisallowedKanji(o, ctx))) {
      const correct = item.options[item.answer] ?? "";
      const fakes = regenDistractors(correct, `${ctx.level}:${item.id}`, ctx);
      if (!fakes) return null;
      options = item.options.map((o, i) =>
        i !== item.answer && hasDisallowedKanji(o, ctx) ? fakes[replaced++] : o,
      );
    }
    const bracketKana = (item.prompt.match(/【(.+?)】/)?.[1] ?? "").trim();
    const correct = item.options[item.answer] ?? "";
    const explanation = bracketKana
      ? `${bracketKana} is written ${correct}.`
      : correct;
    return {
      ...item,
      prompt: text.fields.prompt as string,
      subPrompt: text.fields.subPrompt,
      options,
      explanation,
    };
  }
  // reading / meaning — tested word is level-strict, kanaize the rest
  return transformVocabItem(item, ctx);
}

/** reading bank passage + its questions — kanaize everything, all-or-nothing. */
export function transformReadingPassage(
  passage: KanaReadingPassage,
  ctx: KanaizeContext,
): KanaReadingPassage | null {
  const head = kanaizeAll({ title: passage.title, passage: passage.passage }, ctx);
  const questions: KanaReadingPassage["questions"] = [];
  for (const q of passage.questions) {
    const r = kanaizeAll(
      { prompt: q.prompt, explanation: q.explanation },
      ctx,
    );
    const options = q.options.map((o) => kanaizeWith(o, ctx));
    if (!head.ok || !r.ok || options.some((o) => !o.ok)) return null;
    questions.push({
      prompt: r.fields.prompt as string,
      options: options.map((o) => o.text),
      answer: q.answer,
      explanation: r.fields.explanation as string,
    });
  }
  return { ...passage, title: head.fields.title as string, passage: head.fields.passage as string, questions };
}

/** listening bank items — kanaize everything (scripts feed TTS, kana is ideal). */
export function transformListeningItem(
  item: KanaListeningItem,
  ctx: KanaizeContext,
): KanaListeningItem | null {
  const r = kanaizeAll(
    { scene: item.scene, script: item.script, prompt: item.prompt, explanation: item.explanation },
    ctx,
  );
  const options = item.options.map((o) => kanaizeWith(o, ctx));
  if (!r.ok || options.some((o) => !o.ok)) return null;
  return {
    ...item,
    scene: r.fields.scene as string,
    script: r.fields.script as string,
    prompt: r.fields.prompt as string,
    explanation: r.fields.explanation as string,
    options: options.map((o) => o.text),
  };
}

/** Standalone helper (used by the dict build script). */
export function kanaizeText(
  text: string,
  level: JLPTLevel,
  dict: KanaDict,
  map: Record<string, number>,
): { text: string; matched: string[]; ok: boolean } {
  return kanaizeWith(text, makeKanaContext(level, dict, map));
}
