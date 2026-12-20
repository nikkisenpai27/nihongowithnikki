// Deterministic paper composition + grading for the JLPT practice tests.
//
// The app is a static export, so composition and grading both run in the
// browser from the same banks. The composition is seeded purely by
// (level, paperNo), so:
//   - The paper you take and the paper that is graded are always identical.
//   - paperNo 0 composes the quick 40-question paper; 1..N are full papers.
//   - Each paper draws a different mix of questions.

import { JLPT_TEST_CONFIG, type SectionSpec } from "./config";
import { LEVEL_BANKS, type BankMCQ } from "./bank";
import type { JLPTLevel } from "@/lib/types";
import type {
  Paper, PaperPassage, PaperQuestion, PaperSection,
  TestReport, SectionResult, SubScores, QuestionReview, QuestionCategory,
} from "./types";

// ---------- seeded RNG ----------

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
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Draw `count` items from a bank: shuffle with the section seed, then take a
 *  rotating window so consecutive papers stay mostly disjoint. */
function pickSlice<T>(bank: readonly T[], count: number, seedKey: string): T[] {
  const rand = mulberry32(hashSeed(seedKey));
  const shuffled = seededShuffle(bank, rand);
  const n = bank.length;
  const start = Math.floor(rand() * n);
  const out: T[] = [];
  for (let i = 0; i < Math.min(count, n); i++) out.push(shuffled[(start + i) % n]);
  return out;
}

// ---------- composition ----------

/** Strip speaker prefixes like "男：" — they are script metadata, not spoken. */
function spokenScript(script: string): string {
  return script
    .split("\n")
    .map((line) => line.replace(/^[^：]{1,8}：/, "").trim())
    .filter(Boolean)
    .join("\n");
}

function toQuestion(item: BankMCQ, category: QuestionCategory): PaperQuestion {
  return {
    id: item.id,
    category,
    kind: item.kind,
    prompt: item.prompt,
    subPrompt: item.subPrompt,
    options: item.options,
  };
}

function buildSection(
  level: JLPTLevel,
  paperNo: number,
  spec: SectionSpec,
  passages: PaperPassage[],
): PaperSection {
  const bank = LEVEL_BANKS[level];
  const seed = `${level}-p${paperNo}-${spec.key}`;
  const questions: PaperQuestion[] = [];

  if (spec.vocabCount) {
    for (const it of pickSlice(bank.vocab, spec.vocabCount, `${seed}-vocab`)) {
      questions.push(toQuestion(it, "vocab"));
    }
  }
  if (spec.kanjiCount) {
    for (const it of pickSlice(bank.kanji, spec.kanjiCount, `${seed}-kanji`)) {
      questions.push(toQuestion(it, "kanji"));
    }
  }
  if (spec.grammarCount) {
    for (const it of pickSlice(bank.grammar, spec.grammarCount, `${seed}-grammar`)) {
      questions.push(toQuestion(it, "grammar"));
    }
  }
  if (spec.readingQuestions) {
    // Draw whole passages from a seeded rotation until the wanted question
    // count is met — robust regardless of how many questions each passage has.
    const rand = mulberry32(hashSeed(`${seed}-reading`));
    const shuffledPassages = seededShuffle(bank.reading, rand);
    const start = Math.floor(rand() * shuffledPassages.length);
    let wanted = spec.readingQuestions;
    for (let i = 0; i < shuffledPassages.length && wanted > 0; i++) {
      const p = shuffledPassages[(start + i) % shuffledPassages.length];
      const passageRef = passages.length;
      passages.push({ id: p.id, title: p.title, passage: p.passage });
      for (let qi = 0; qi < p.questions.length && wanted > 0; qi++, wanted--) {
        const q = p.questions[qi];
        questions.push({
          id: `${p.id}#q${qi}`,
          category: "reading",
          kind: "passage",
          prompt: q.prompt,
          options: q.options,
          passageRef,
        });
      }
    }
  }
  if (spec.listeningCount) {
    for (const it of pickSlice(bank.listening, spec.listeningCount, `${seed}-listening`)) {
      questions.push({
        id: it.id,
        category: "listening",
        kind: "dialogue",
        prompt: it.prompt,
        options: it.options,
        audioRef: it.id,
        scriptText: spokenScript(it.script),
      });
    }
  }

  return {
    key: spec.key,
    label: spec.label,
    jpLabel: spec.jpLabel,
    minutes: spec.minutes,
    maxMarks: spec.maxMarks,
    minMarks: spec.minMarks,
    questions,
  };
}

/** Rebuild the exact same paper for a (level, paperNo) pair — pure function.
 *  paperNo 0 composes the quick 40-question paper. */
export function composePaper(level: JLPTLevel, paperNo: number): Paper {
  const cfg = JLPT_TEST_CONFIG[level];
  const quick = paperNo === 0;
  const specs = quick ? cfg.quick.sections : cfg.sections;
  const passages: PaperPassage[] = [];
  const sections = specs.map((spec) => buildSection(level, paperNo, spec, passages));
  return {
    level,
    paperNo,
    totalMinutes: quick ? cfg.quick.totalMinutes : cfg.totalMinutes,
    passMarks: cfg.passMarks,
    sections,
    passages,
  };
}

// ---------- grading ----------

function rawAnswerMap(paper: Paper): Map<string, { correct: number; category: QuestionCategory }> {
  const map = new Map<string, { correct: number; category: QuestionCategory }>();
  const readingBank = LEVEL_BANKS[paper.level].reading;
  const listeningBank = LEVEL_BANKS[paper.level].listening;
  const vocabBank = LEVEL_BANKS[paper.level].vocab;
  const kanjiBank = LEVEL_BANKS[paper.level].kanji;
  const grammarBank = LEVEL_BANKS[paper.level].grammar;

  const mcqFind = (arr: BankMCQ[], id: string) => arr.find((x) => x.id === id);
  for (const section of paper.sections) {
    for (const q of section.questions) {
      if (q.category === "reading") {
        const [pid, qidx] = q.id.split("#q");
        const passage = readingBank.find((p) => p.id === pid);
        const item = passage?.questions[Number(qidx)];
        if (item) map.set(q.id, { correct: item.answer, category: "reading" });
      } else if (q.category === "listening") {
        const item = listeningBank.find((l) => l.id === q.id);
        if (item) map.set(q.id, { correct: item.answer, category: "listening" });
      } else if (q.category === "vocab") {
        const item = mcqFind(vocabBank, q.id);
        if (item) map.set(q.id, { correct: item.answer, category: "vocab" });
      } else if (q.category === "kanji") {
        const item = mcqFind(kanjiBank, q.id);
        if (item) map.set(q.id, { correct: item.answer, category: "kanji" });
      } else if (q.category === "grammar") {
        const item = mcqFind(grammarBank, q.id);
        if (item) map.set(q.id, { correct: item.answer, category: "grammar" });
      }
    }
  }
  return map;
}

/** Lookup metadata used for the review list (passage text, listening script). */
function reviewExtras(level: JLPTLevel, q: PaperQuestion, passages: PaperPassage[]) {
  if (q.category === "reading" && q.passageRef != null) {
    return { passage: passages[q.passageRef] };
  }
  if (q.category === "listening") {
    const item = LEVEL_BANKS[level].listening.find((l) => l.id === q.id);
    if (item) return { listeningScript: item.script, listeningScene: item.scene };
  }
  return {};
}

export function gradePaper(
  level: JLPTLevel,
  paperNo: number,
  answers: Record<string, number>,
  timeUsedSec: number,
): TestReport {
  const paper = composePaper(level, paperNo);
  const key = rawAnswerMap(paper);

  const sections: SectionResult[] = paper.sections.map((section) => {
    let correct = 0;
    for (const q of section.questions) {
      const k = key.get(q.id);
      if (k && answers[q.id] === k.correct) correct++;
    }
    const score = Math.round((correct / section.questions.length) * section.maxMarks);
    return {
      key: section.key,
      label: section.label,
      score,
      max: section.maxMarks,
      rawCorrect: correct,
      rawTotal: section.questions.length,
      minMarks: section.minMarks,
      minOk: score >= section.minMarks,
    };
  });

  const subscores: SubScores = {
    vocab: { correct: 0, total: 0 },
    kanji: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  };
  const review: QuestionReview[] = [];

  for (const section of paper.sections) {
    for (const q of section.questions) {
      const k = key.get(q.id);
      const chosen = answers[q.id] ?? null;
      const ok = k != null && chosen === k.correct;
      if (k) {
        subscores[q.category].total++;
        if (ok) subscores[q.category].correct++;
      }
      review.push({
        id: q.id,
        category: q.category,
        kind: q.kind,
        prompt: q.prompt,
        subPrompt: q.subPrompt,
        options: q.options,
        chosen,
        correct: k?.correct ?? 0,
        ok,
        explanation:
          (q.category === "reading"
            ? LEVEL_BANKS[level].reading.find((p) => p.id === q.id.split("#q")[0])?.questions[Number(q.id.split("#q")[1])]?.explanation
            : q.category === "listening"
              ? LEVEL_BANKS[level].listening.find((l) => l.id === q.id)?.explanation
              : (LEVEL_BANKS[level][q.category as "vocab" | "kanji" | "grammar"] as BankMCQ[]).find((x) => x.id === q.id)?.explanation) ?? "",
        ...reviewExtras(level, q, paper.passages),
      });
    }
  }

  const totalScore = sections.reduce((sum, s) => sum + s.score, 0);
  const cfg = JLPT_TEST_CONFIG[level];
  const passed = totalScore >= cfg.passMarks && sections.every((s) => s.minOk);

  return {
    level,
    paperNo,
    totalScore,
    passMarks: cfg.passMarks,
    passed,
    sections,
    subscores,
    timeUsedSec,
    review,
  };
}
