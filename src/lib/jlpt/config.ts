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
  /** Total reading questions wanted (passages are drawn until met). */
  readingQuestions?: number;
  listeningCount?: number;
}

export interface LevelConfig {
  level: JLPTLevel;
  totalMinutes: number;
  passMarks: number;
  /** Number of full-length sample papers for this level. */
  papers: number;
  sections: SectionSpec[];
  /** Quick test — a single 40-question paper with proportionally scaled
   *  sections, worth the same 180 marks. paperNo 0 composes from this spec. */
  quick: { totalMinutes: number; sections: SectionSpec[] };
  /** TTS speaking speed for this level's listening audio (0.5–2.0). */
  audioSpeed: number;
}

// Full papers follow the OFFICIAL JLPT structure supplied by the user:
//
//   Level | Vocabulary      | Grammar & Reading | Listening | Total | Time
//   N5    | ~21 (20 min)    | ~22 (40 min)      | ~24 (30 min) | ~67  | 90 min
//   N4    | ~28 (25 min)    | ~29 (55 min)      | ~28 (35 min) | ~85  | 115 min
//   N3    | ~35 (30 min)    | ~38 (70 min)      | ~28 (40 min) | ~101 | 140 min
//   N2    | vocab ~30–32 + grammar & reading ~42–45, one COMBINED session (105 min) | ~30–32 (50 min) | ~105 | 155 min
//   N1    | vocab ~25 + grammar & reading ~41, one COMBINED session (110 min)       | ~30–35 (55 min) | ~96–101 | 165 min
//
// Kanji questions are folded into the Vocabulary block, as in the real exam.
// Each level now ships 30 full sample papers (user request); the question
// banks keep their +40 expansion packs so 30 papers still draw varied,
// mostly-disjoint sets. Quick tests stay at 40 questions.

export const JLPT_TEST_CONFIG: Record<JLPTLevel, LevelConfig> = {
  N5: {
    level: "N5",
    totalMinutes: 90,
    passMarks: 80,
    papers: 30,
    audioSpeed: 0.85,
    sections: [
      {
        key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
        minutes: 20, maxMarks: 60, minMarks: 19,
        vocabCount: 13, kanjiCount: 8,
      },
      {
        key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
        minutes: 40, maxMarks: 60, minMarks: 19,
        grammarCount: 12, readingQuestions: 10,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 30, maxMarks: 60, minMarks: 19,
        listeningCount: 24,
      },
    ],
    quick: {
      totalMinutes: 55,
      sections: [
        {
          key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
          minutes: 12, maxMarks: 60, minMarks: 19,
          vocabCount: 7, kanjiCount: 5,
        },
        {
          key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
          minutes: 24, maxMarks: 60, minMarks: 19,
          grammarCount: 7, readingQuestions: 6,
        },
        {
          key: "listening", label: "Listening", jpLabel: "聴解",
          minutes: 19, maxMarks: 60, minMarks: 19,
          listeningCount: 15,
        },
      ],
    },
  },
  N4: {
    level: "N4",
    totalMinutes: 115,
    passMarks: 90,
    papers: 30,
    audioSpeed: 0.9,
    sections: [
      {
        key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
        minutes: 25, maxMarks: 60, minMarks: 19,
        vocabCount: 17, kanjiCount: 11,
      },
      {
        key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
        minutes: 55, maxMarks: 60, minMarks: 19,
        grammarCount: 16, readingQuestions: 13,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 35, maxMarks: 60, minMarks: 19,
        listeningCount: 28,
      },
    ],
    quick: {
      totalMinutes: 55,
      sections: [
        {
          key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
          minutes: 12, maxMarks: 60, minMarks: 19,
          vocabCount: 7, kanjiCount: 6,
        },
        {
          key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
          minutes: 27, maxMarks: 60, minMarks: 19,
          grammarCount: 6, readingQuestions: 8,
        },
        {
          key: "listening", label: "Listening", jpLabel: "聴解",
          minutes: 16, maxMarks: 60, minMarks: 19,
          listeningCount: 13,
        },
      ],
    },
  },
  N3: {
    level: "N3",
    totalMinutes: 140,
    passMarks: 90,
    papers: 30,
    audioSpeed: 0.95,
    sections: [
      {
        key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
        minutes: 30, maxMarks: 60, minMarks: 19,
        vocabCount: 21, kanjiCount: 14,
      },
      {
        key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
        minutes: 70, maxMarks: 60, minMarks: 19,
        grammarCount: 20, readingQuestions: 18,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 40, maxMarks: 60, minMarks: 19,
        listeningCount: 28,
      },
    ],
    quick: {
      totalMinutes: 56,
      sections: [
        {
          key: "vocabKanji", label: "Language Knowledge — Vocabulary & Kanji", jpLabel: "言語知識・漢字",
          minutes: 12, maxMarks: 60, minMarks: 19,
          vocabCount: 8, kanjiCount: 6,
        },
        {
          key: "grammarReading", label: "Grammar & Reading", jpLabel: "文法・読解",
          minutes: 28, maxMarks: 60, minMarks: 19,
          grammarCount: 7, readingQuestions: 8,
        },
        {
          key: "listening", label: "Listening", jpLabel: "聴解",
          minutes: 16, maxMarks: 60, minMarks: 19,
          listeningCount: 11,
        },
      ],
    },
  },
  N2: {
    level: "N2",
    totalMinutes: 155,
    passMarks: 95,
    papers: 30,
    audioSpeed: 1.0,
    sections: [
      {
        key: "langReading", label: "Language Knowledge & Reading", jpLabel: "言語知識・読解",
        minutes: 105, maxMarks: 120, minMarks: 38,
        vocabCount: 20, kanjiCount: 11, grammarCount: 20, readingQuestions: 24,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 50, maxMarks: 60, minMarks: 19,
        listeningCount: 30,
      },
    ],
    quick: {
      totalMinutes: 60,
      sections: [
        {
          key: "langReading", label: "Language Knowledge & Reading", jpLabel: "言語知識・読解",
          minutes: 40, maxMarks: 120, minMarks: 38,
          vocabCount: 6, kanjiCount: 5, grammarCount: 9, readingQuestions: 8,
        },
        {
          key: "listening", label: "Listening", jpLabel: "聴解",
          minutes: 20, maxMarks: 60, minMarks: 19,
          listeningCount: 12,
        },
      ],
    },
  },
  N1: {
    level: "N1",
    totalMinutes: 165,
    passMarks: 100,
    papers: 30,
    audioSpeed: 1.05,
    sections: [
      {
        key: "langReading", label: "Language Knowledge & Reading", jpLabel: "言語知識・読解",
        minutes: 110, maxMarks: 120, minMarks: 38,
        vocabCount: 15, kanjiCount: 10, grammarCount: 19, readingQuestions: 22,
      },
      {
        key: "listening", label: "Listening", jpLabel: "聴解",
        minutes: 55, maxMarks: 60, minMarks: 19,
        listeningCount: 32,
      },
    ],
    quick: {
      totalMinutes: 67,
      sections: [
        {
          key: "langReading", label: "Language Knowledge & Reading", jpLabel: "言語知識・読解",
          minutes: 45, maxMarks: 120, minMarks: 38,
          vocabCount: 5, kanjiCount: 5, grammarCount: 9, readingQuestions: 8,
        },
        {
          key: "listening", label: "Listening", jpLabel: "聴解",
          minutes: 22, maxMarks: 60, minMarks: 19,
          listeningCount: 13,
        },
      ],
    },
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

/** Number of questions a section spec composes into. */
export function sectionQuestionCount(s: SectionSpec): number {
  return (
    (s.vocabCount ?? 0) +
    (s.kanjiCount ?? 0) +
    (s.grammarCount ?? 0) +
    (s.readingQuestions ?? 0) +
    (s.listeningCount ?? 0)
  );
}

/** paperNo 0 is the quick 40-question test; 1..papers are full papers. */
export function paperLabel(paperNo: number): string {
  return paperNo === 0 ? "Quick Test" : `Paper ${paperNo}`;
}

export function paperJpLabel(paperNo: number): string {
  return paperNo === 0 ? "クイック 40問" : `第${paperNo}回`;
}

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
