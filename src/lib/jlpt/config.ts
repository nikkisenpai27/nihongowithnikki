// JLPT practice-test configuration — timing, scoring and section layout.
//
// Every level totals 180 marks. Section scores are scaled from raw correct
// answers to the section's max marks. Passing requires the overall pass mark
// AND every section meeting its sectional minimum (real JLPT rule: 19 marks
// per scored section; for N2/N1 the combined Language-Knowledge & Reading
// block holds two scored sections' worth of marks, so its minimum is 38).

import type { JLPTLevel } from "@/lib/types";

export type SectionKey = "vocabKanji" | "grammarReading" | "langReading" | "listening";

export interface SectionSpec {
  key: SectionKey;
  label: string;
  jpLabel: string;
  /** Timed length in minutes (user spec). */
  minutes: number;
  /** Marks this section is worth out of 180. */
  maxMarks: number;
  /** Minimum marks required in this section to pass. */
  minMarks: number;
  /** Question mix drawn from the bank for this section. */
  vocabCount?: number;
  kanjiCount?: number;
  grammarCount?: number;
  readingPassages?: number;
  /** Total reading questions wanted (trimmed deterministically). */
  readingQuestions?: number;
  listeningCount?: number;
}

export interface LevelConfig {
  level: JLPTLevel;
  totalMinutes: number;
  passMarks: number;
  papers: number;
  sections: SectionSpec[];
  /** TTS speaking speed for this level's listening audio (0.5–2.0). */
  audioSpeed: number;
}

export const JLPT_TEST_CONFIG: Record<JLPTLevel, LevelConfig> = {
  N5: {
    level: "N5",
    totalMinutes: 90,
    passMarks: 80,
    papers: 10,
    audioSpeed: 0.85,
    sections: [
      {
        key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
        minutes: 20, maxMarks: 60, minMarks: 19,
        vocabCount: 10, kanjiCount: 7,
      },
      {
        key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
        minutes: 40, maxMarks: 60, minMarks: 19,
        grammarCount: 7, readingPassages: 2, readingQuestions: 4,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 30, maxMarks: 60, minMarks: 19,
        listeningCount: 8,
      },
    ],
  },
  N4: {
    level: "N4",
    totalMinutes: 115,
    passMarks: 90,
    papers: 10,
    audioSpeed: 0.9,
    sections: [
      {
        key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
        minutes: 25, maxMarks: 60, minMarks: 19,
        vocabCount: 11, kanjiCount: 8,
      },
      {
        key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
        minutes: 55, maxMarks: 60, minMarks: 19,
        grammarCount: 8, readingPassages: 2, readingQuestions: 5,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 35, maxMarks: 60, minMarks: 19,
        listeningCount: 9,
      },
    ],
  },
  N3: {
    level: "N3",
    totalMinutes: 140,
    passMarks: 90,
    papers: 10,
    audioSpeed: 0.95,
    sections: [
      {
        key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
        minutes: 30, maxMarks: 60, minMarks: 19,
        vocabCount: 12, kanjiCount: 8,
      },
      {
        key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
        minutes: 70, maxMarks: 60, minMarks: 19,
        grammarCount: 8, readingPassages: 3, readingQuestions: 6,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 40, maxMarks: 60, minMarks: 19,
        listeningCount: 10,
      },
    ],
  },
  N2: {
    level: "N2",
    totalMinutes: 155,
    passMarks: 95,
    papers: 10,
    audioSpeed: 1.0,
    sections: [
      {
        key: "langReading", label: "Language Knowledge & Reading", jpLabel: "言語知識・読解",
        minutes: 105, maxMarks: 120, minMarks: 38,
        vocabCount: 12, kanjiCount: 8, grammarCount: 10, readingPassages: 4, readingQuestions: 8,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 50, maxMarks: 60, minMarks: 19,
        listeningCount: 10,
      },
    ],
  },
  N1: {
    level: "N1",
    totalMinutes: 165,
    passMarks: 100,
    papers: 10,
    audioSpeed: 1.05,
    sections: [
      {
        key: "langReading", label: "Language Knowledge & Reading", jpLabel: "言語知識・読解",
        minutes: 110, maxMarks: 120, minMarks: 38,
        vocabCount: 12, kanjiCount: 8, grammarCount: 10, readingPassages: 4, readingQuestions: 8,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 55, maxMarks: 60, minMarks: 19,
        listeningCount: 10,
      },
    ],
  },
};

/** Accent color per level (matches the app's JLPT level palette). */
export const LEVEL_ACCENT: Record<JLPTLevel, { bg: string; text: string; dot: string; ring: string }> = {
  N5: { bg: "bg-blue-500", text: "text-blue-600 dark:text-blue-400", dot: "bg-blue-500", ring: "ring-blue-500/40" },
  N4: { bg: "bg-green-500", text: "text-green-600 dark:text-green-400", dot: "bg-green-500", ring: "ring-green-500/40" },
  N3: { bg: "bg-yellow-400", text: "text-yellow-600 dark:text-yellow-400", dot: "bg-yellow-400", ring: "ring-yellow-400/40" },
  N2: { bg: "bg-orange-500", text: "text-orange-600 dark:text-orange-400", dot: "bg-orange-500", ring: "ring-orange-500/40" },
  N1: { bg: "bg-red-500", text: "text-red-600 dark:text-red-400", dot: "bg-red-500", ring: "ring-red-500/40" },
};

export const LEVEL_ORDER: JLPTLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
