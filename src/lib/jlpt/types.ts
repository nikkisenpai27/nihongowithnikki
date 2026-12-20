// Client-safe types for the JLPT practice-test feature.
// The app is a static export, so papers are composed and graded in the
// browser from the same deterministic banks — no server round-trip.

import type { JLPTLevel } from "@/lib/types";
import type { SectionKey } from "./config";

export type QuestionCategory = "vocab" | "kanji" | "grammar" | "reading" | "listening";

export interface PaperQuestion {
  id: string;
  category: QuestionCategory;
  /** Question type inside the category, e.g. "fill", "reading", "particle". */
  kind: string;
  prompt: string;
  subPrompt?: string;
  options: string[];
  /** For reading questions — index into the paper's passages array. */
  passageRef?: number;
  /** For listening questions — the bank item id used to fetch audio. */
  audioRef?: string;
  /** For listening questions — speaker prefixes already stripped. Used for
   *  the Web Speech fallback and the review screen. */
  scriptText?: string;
}

export interface PaperPassage {
  id: string;
  title: string;
  passage: string;
}

export interface PaperSection {
  key: SectionKey;
  label: string;
  jpLabel: string;
  minutes: number;
  maxMarks: number;
  minMarks: number;
  questions: PaperQuestion[];
}

export interface Paper {
  level: JLPTLevel;
  paperNo: number;
  totalMinutes: number;
  passMarks: number;
  sections: PaperSection[];
  passages: PaperPassage[];
}

export interface SectionResult {
  key: SectionKey;
  label: string;
  score: number;
  max: number;
  rawCorrect: number;
  rawTotal: number;
  minMarks: number;
  minOk: boolean;
}

export interface CategoryScore {
  correct: number;
  total: number;
}

export type SubScores = Record<QuestionCategory, CategoryScore>;

export interface QuestionReview {
  id: string;
  category: QuestionCategory;
  kind: string;
  prompt: string;
  subPrompt?: string;
  options: string[];
  chosen: number | null;
  correct: number;
  ok: boolean;
  explanation: string;
  passage?: PaperPassage;
  /** Listening review includes the full script so users can re-read it. */
  listeningScript?: string;
  listeningScene?: string;
}

export interface TestReport {
  level: JLPTLevel;
  paperNo: number;
  totalScore: number;
  passMarks: number;
  passed: boolean;
  sections: SectionResult[];
  subscores: SubScores;
  timeUsedSec: number;
  review: QuestionReview[];
  savedId?: string;
}

export interface AttemptSummary {
  id: string;
  level: JLPTLevel;
  paperNo: number;
  totalScore: number;
  passed: boolean;
  timeUsedSec: number;
  createdAt: string;
}
