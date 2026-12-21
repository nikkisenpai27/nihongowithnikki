// Question-bank loader for the JLPT practice tests.
// The JSON banks live in src/data/jlpt/<level>/{vocab,kanji,grammar,reading,listening}.json
// and are imported here once. The app is a static export (no exam server), so
// banks are bundled into the lazily-loaded test view chunk — papers are
// composed and graded deterministically in the browser.

import n5Vocab from "@/data/jlpt/n5/vocab.json";
import n5Kanji from "@/data/jlpt/n5/kanji.json";
import n5Grammar from "@/data/jlpt/n5/grammar.json";
import n5Reading from "@/data/jlpt/n5/reading.json";
import n5Listening from "@/data/jlpt/n5/listening.json";
import n5Extra from "@/data/jlpt/n5/extra-40.json";

import n4Vocab from "@/data/jlpt/n4/vocab.json";
import n4Kanji from "@/data/jlpt/n4/kanji.json";
import n4Grammar from "@/data/jlpt/n4/grammar.json";
import n4Reading from "@/data/jlpt/n4/reading.json";
import n4Listening from "@/data/jlpt/n4/listening.json";
import n4Extra from "@/data/jlpt/n4/extra-40.json";

import n3Vocab from "@/data/jlpt/n3/vocab.json";
import n3Kanji from "@/data/jlpt/n3/kanji.json";
import n3Grammar from "@/data/jlpt/n3/grammar.json";
import n3Reading from "@/data/jlpt/n3/reading.json";
import n3Listening from "@/data/jlpt/n3/listening.json";
import n3Extra from "@/data/jlpt/n3/extra-40.json";

import n2Vocab from "@/data/jlpt/n2/vocab.json";
import n2Kanji from "@/data/jlpt/n2/kanji.json";
import n2Grammar from "@/data/jlpt/n2/grammar.json";
import n2Reading from "@/data/jlpt/n2/reading.json";
import n2Listening from "@/data/jlpt/n2/listening.json";
import n2Extra from "@/data/jlpt/n2/extra-40.json";

import n1Vocab from "@/data/jlpt/n1/vocab.json";
import n1Kanji from "@/data/jlpt/n1/kanji.json";
import n1Grammar from "@/data/jlpt/n1/grammar.json";
import n1Reading from "@/data/jlpt/n1/reading.json";
import n1Listening from "@/data/jlpt/n1/listening.json";
import n1Extra from "@/data/jlpt/n1/extra-40.json";

import kanjiJlptLevels from "@/data/kanji-jlpt-levels.json";
import KANA_LEVEL_DATA from "@/data/jlpt/kana-level-data.json";
import n5KanjiLevel from "@/data/jlpt/n5/kanji-level.json";
import n4KanjiLevel from "@/data/jlpt/n4/kanji-level.json";
import n3KanjiLevel from "@/data/jlpt/n3/kanji-level.json";
import n2KanjiLevel from "@/data/jlpt/n2/kanji-level.json";
import n1KanjiLevel from "@/data/jlpt/n1/kanji-level.json";

import {
  makeKanaContext,
  transformVocabItem,
  transformKanjiItem,
  transformGrammarItem,
  transformReadingPassage,
  transformListeningItem,
  type KanaizeContext,
} from "./kanaize";

import type { JLPTLevel } from "@/lib/types";

export interface BankMCQ {
  id: string;
  kind: string;
  prompt: string;
  subPrompt?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface BankReadingPassage {
  id: string;
  title: string;
  passage: string;
  questions: { prompt: string; options: string[]; answer: number; explanation: string }[];
}

export interface BankListeningItem {
  id: string;
  scene: string;
  script: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface LevelBank {
  vocab: BankMCQ[];
  kanji: BankMCQ[];
  grammar: BankMCQ[];
  reading: BankReadingPassage[];
  listening: BankListeningItem[];
}

/** Shape of the per-level extra-40.json expansion packs. */
interface LevelExtraBank {
  vocab: BankMCQ[];
  kanji: BankMCQ[];
  grammar: BankMCQ[];
  reading: BankReadingPassage[];
  listening: BankListeningItem[];
}

/** Merge a base bank with its extra-40 expansion pack. */
function merged(bank: LevelBank, extra: LevelExtraBank): LevelBank {
  return {
    vocab: [...bank.vocab, ...extra.vocab],
    kanji: [...bank.kanji, ...extra.kanji],
    grammar: [...bank.grammar, ...extra.grammar],
    reading: [...bank.reading, ...extra.reading],
    listening: [...bank.listening, ...extra.listening],
  };
}

/** Drop MCQ items whose options contain duplicates — kanaization can make two
 *  distractors (or a distractor and the answer) collide into one kana string. */
function optionsUnique<T extends { options: string[] }>(items: T[]): T[] {
  return items.filter((q) => new Set(q.options).size === q.options.length);
}

// ---------------------------------------------------------------------------
// Level-correct kanji questions
//
// Each kanji MCQ tests a specific word: either the 【kanji word】 inside the
// prompt sentence, the bare prompt word (meaning questions), or — for
// kana-bracket prompts (choose the kanji that matches the kana) — the correct
// option's kanji word. The tested kanji are checked against the official
// per-kanji JLPT tags (kanji-web dataset) so that, e.g., the N5 papers only
// ever quiz N5 kanji — words spelled with higher-level kanji (映画, 図書館,
// 結婚, …) are dropped from the N5 bank. N1 has no official list, so N1 keeps
// its own kanji plus non-JLPT (beyond-list) kanji, but never easier N2-and-
// below kanji.
//
// Because that filter removes genuine questions, each level is topped up with
// the generated level-pure pack (src/data/jlpt/<lv>/kanji-level.json, built
// by scripts/build-jlpt-kanji-level-pack.ts from Nikki's curated vocab banks)
// — so banks stay large while every kanji question stays level-correct.
// ---------------------------------------------------------------------------

const JLPT_NUM: Record<JLPTLevel, 1 | 2 | 3 | 4 | 5> = {
  N5: 5,
  N4: 4,
  N3: 3,
  N2: 2,
  N1: 1,
};

const KANJI_RE = /[\u4e00-\u9faf]/g;

const KANJI_LEVEL_PACKS: Record<JLPTLevel, BankMCQ[]> = {
  N5: n5KanjiLevel as BankMCQ[],
  N4: n4KanjiLevel as BankMCQ[],
  N3: n3KanjiLevel as BankMCQ[],
  N2: n2KanjiLevel as BankMCQ[],
  N1: n1KanjiLevel as BankMCQ[],
};

/** Kanji chars of the word a kanji MCQ tests (empty = nothing to check). */
function testedKanjiChars(q: BankMCQ): string[] {
  const m = q.prompt.match(/【(.+?)】/);
  if (m) {
    const chars = m[1].match(KANJI_RE);
    if (chars && chars.length) return chars;
    // kana in the bracket — the tested kanji is the correct kanji option
    return (q.options[q.answer] ?? "").match(KANJI_RE) ?? [];
  }
  // no bracket — meaning/sentence questions test every kanji in the prompt
  return q.prompt.match(KANJI_RE) ?? [];
}

/** True when every kanji the question tests belongs to `level`'s set. */
function kanjiQuestionInLevel(q: BankMCQ, level: JLPTLevel): boolean {
  const chars = testedKanjiChars(q);
  if (chars.length === 0) return true;
  const n = JLPT_NUM[level];
  return chars.every((ch) => {
    const j = (kanjiJlptLevels as Record<string, number>)[ch] ?? 0;
    // N1 has no official kanji list: keep N1 kanji plus beyond-list kanji.
    return n === 1 ? j === 1 || j === 0 : j === n;
  });
}

/** Merge + top up + enforce level-correct kanji for one level. */

// Per-level kana contexts for the level-purity transforms (cached — the
// banks are built once at module load). See scripts/build-jlpt-kana-dict.ts.
const kanaContexts: Partial<Record<JLPTLevel, KanaizeContext>> = {};
function kanaCtx(level: JLPTLevel): KanaizeContext {
  let ctx = kanaContexts[level];
  if (!ctx) {
    ctx = makeKanaContext(
      level,
      KANA_LEVEL_DATA.readings as Record<string, string>,
      kanjiJlptLevels as Record<string, number>,
    );
    kanaContexts[level] = ctx;
  }
  return ctx;
}

function levelBank(
  level: JLPTLevel,
  bank: LevelBank,
  extra: LevelExtraBank,
): LevelBank {
  const m = merged(bank, extra);
  const ctx = kanaCtx(level);
  const kanji = optionsUnique(
    [...m.kanji, ...KANJI_LEVEL_PACKS[level]]
      .filter((q) => kanjiQuestionInLevel(q, level))
      .map((q) => transformKanjiItem(q, ctx))
      .filter((q): q is BankMCQ => q !== null),
  );
  const vocab = optionsUnique(
    m.vocab
      .map((q) => transformVocabItem(q, ctx))
      .filter((q): q is BankMCQ => q !== null),
  );
  const grammar = optionsUnique(
    m.grammar
      .map((q) => transformGrammarItem(q, ctx))
      .filter((q): q is BankMCQ => q !== null),
  );
  const reading = m.reading
    .map((p) => transformReadingPassage(p, ctx))
    .filter((p): p is BankReadingPassage => p !== null)
    .map((p) => ({ ...p, questions: optionsUnique(p.questions) }))
    .filter((p) => p.questions.length > 0);
  const listening = optionsUnique(
    m.listening
      .map((l) => transformListeningItem(l, ctx))
      .filter((l): l is BankListeningItem => l !== null),
  );
  return { vocab, kanji, grammar, reading, listening };
}

export const LEVEL_BANKS: Record<JLPTLevel, LevelBank> = {
  N5: levelBank("N5",
    { vocab: n5Vocab, kanji: n5Kanji, grammar: n5Grammar, reading: n5Reading, listening: n5Listening },
    n5Extra as LevelExtraBank,
  ),
  N4: levelBank("N4",
    { vocab: n4Vocab, kanji: n4Kanji, grammar: n4Grammar, reading: n4Reading, listening: n4Listening },
    n4Extra as LevelExtraBank,
  ),
  N3: levelBank("N3",
    { vocab: n3Vocab, kanji: n3Kanji, grammar: n3Grammar, reading: n3Reading, listening: n3Listening },
    n3Extra as LevelExtraBank,
  ),
  N2: levelBank("N2",
    { vocab: n2Vocab, kanji: n2Kanji, grammar: n2Grammar, reading: n2Reading, listening: n2Listening },
    n2Extra as LevelExtraBank,
  ),
  N1: levelBank("N1",
    { vocab: n1Vocab, kanji: n1Kanji, grammar: n1Grammar, reading: n1Reading, listening: n1Listening },
    n1Extra as LevelExtraBank,
  ),
};

/** Look up one listening item (for the TTS audio route). */
export function getListeningItem(level: JLPTLevel, itemId: string): BankListeningItem | null {
  return LEVEL_BANKS[level].listening.find((l) => l.id === itemId) ?? null;
}
