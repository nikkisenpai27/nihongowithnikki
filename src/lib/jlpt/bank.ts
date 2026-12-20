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

export const LEVEL_BANKS: Record<JLPTLevel, LevelBank> = {
  N5: merged(
    { vocab: n5Vocab, kanji: n5Kanji, grammar: n5Grammar, reading: n5Reading, listening: n5Listening },
    n5Extra as LevelExtraBank,
  ),
  N4: merged(
    { vocab: n4Vocab, kanji: n4Kanji, grammar: n4Grammar, reading: n4Reading, listening: n4Listening },
    n4Extra as LevelExtraBank,
  ),
  N3: merged(
    { vocab: n3Vocab, kanji: n3Kanji, grammar: n3Grammar, reading: n3Reading, listening: n3Listening },
    n3Extra as LevelExtraBank,
  ),
  N2: merged(
    { vocab: n2Vocab, kanji: n2Kanji, grammar: n2Grammar, reading: n2Reading, listening: n2Listening },
    n2Extra as LevelExtraBank,
  ),
  N1: merged(
    { vocab: n1Vocab, kanji: n1Kanji, grammar: n1Grammar, reading: n1Reading, listening: n1Listening },
    n1Extra as LevelExtraBank,
  ),
};

/** Look up one listening item (for the TTS audio route). */
export function getListeningItem(level: JLPTLevel, itemId: string): BankListeningItem | null {
  return LEVEL_BANKS[level].listening.find((l) => l.id === itemId) ?? null;
}
