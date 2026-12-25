"use client";

import { useMemo, useState } from "react";
import {
  ClipboardCheck, Clock, Target, ListChecks, Layers, ArrowLeft, Play,
  History as HistoryIcon, Trophy, XCircle, CheckCircle2, FileText, Timer, Zap, Table2,
} from "lucide-react";
import { SectionHeader } from "@/components/nikki/shared";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { JLPTLevel } from "@/lib/types";
import { JLPT_TEST_CONFIG, LEVEL_ACCENT, LEVEL_ORDER, formatClock, paperLabel, sectionQuestionCount } from "@/lib/jlpt/config";
import type { TestReport, AttemptSummary } from "@/lib/jlpt/types";
import { useJlptHistory } from "@/lib/stores/jlpt-history-store";
import { TestRunner } from "./test-runner";
import { ReportCard } from "./report-card";

const LEVEL_TAGLINE: Record<JLPTLevel, { jp: string; en: string }> = {
  N5: { jp: "入門", en: "Beginner — basic sentences" },
  N4: { jp: "初級", en: "Elementary — daily topics" },
  N3: { jp: "中級", en: "Intermediate — everyday media" },
  N2: { jp: "上級前", en: "Pre-advanced — news & business" },
  N1: { jp: "上級", en: "Advanced — abstract & academic" },
};

export function JlptTestView() {
  const [stage, setStage] = useState<"levels" | "papers">("levels");
  const [level, setLevel] = useState<JLPTLevel | null>(null);
  const [running, setRunning] = useState<{ level: JLPTLevel; paperNo: number } | null>(null);
  const [report, setReport] = useState<TestReport | null>(null);
  const attempts = useJlptHistory((s) => s.attempts);
  const addAttempt = useJlptHistory((s) => s.addAttempt);

  const bestByLevel = useMemo(() => {
    const map: Partial<Record<JLPTLevel, { best: number; count: number; latest: string }>> = {};
    for (const a of attempts ?? []) {
      const cur = map[a.level as JLPTLevel];
      map[a.level as JLPTLevel] = {
        best: Math.max(cur?.best ?? 0, a.totalScore),
        count: (cur?.count ?? 0) + 1,
        latest: a.createdAt,
      };
    }
    return map;
  }, [attempts]);

  function startPaper(paperNo: number) {
    if (!level) return;
    setRunning({ level, paperNo });
  }

  function handleFinish(report: TestReport) {
    // Persist the attempt locally (static export — no server database).
    addAttempt({
      id: `${report.level}-p${report.paperNo}-${Date.now()}`,
      level: report.level,
      paperNo: report.paperNo,
      totalScore: report.totalScore,
      passed: report.passed,
      timeUsedSec: report.timeUsedSec,
      createdAt: new Date().toISOString(),
    });
    setRunning(null);
    setReport(report);
  }

  if (running) {
    return (
      <TestRunner
        level={running.level}
        paperNo={running.paperNo}
        onFinish={handleFinish}
        onQuit={() => setRunning(null)}
      />
    );
  }

  if (report) {
    return (
      <ReportCard
        report={report}
        onBackToHub={() => { setReport(null); setStage("levels"); }}
        onRetry={() => {
          const { level: l, paperNo } = report;
          setReport(null);
          setRunning({ level: l, paperNo });
        }}
        onNextPaper={() => {
          const { level: l, paperNo } = report;
          const next = (paperNo % JLPT_TEST_CONFIG[l].papers) + 1;
          setReport(null);
          setRunning({ level: l, paperNo: next });
        }}
      />
    );
  }

  if (stage === "papers" && level) {
    return (
      <PaperPicker
        level={level}
        attempts={attempts}
        onBack={() => { setLevel(null); setStage("levels"); }}
        onStart={startPaper}
      />
    );
  }

  return (
    <div>
      <SectionHeader
        title="JLPT Practice Tests"
        jp="JLPT 模擬試験"
        icon={ClipboardCheck}
        description="Full-length mock exams for every level — vocabulary, grammar, kanji, reading and listening, with real timing, sectional minimums and an instant report card."
      />

      {/* Scoring rules banner */}
      <div className="mb-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-1.5 font-semibold">
            <Target className="h-4 w-4 text-primary" /> Every paper: 180 marks
          </span>
          <span className="flex items-center gap-1.5 text-foreground/80">
            <Trophy className="h-4 w-4 text-yellow-500" /> Pass: N5 80 ・ N4 90 ・ N3 90 ・ N2 95 ・ N1 100
          </span>
          <span className="flex items-center gap-1.5 text-foreground/80">
            <CheckCircle2 className="h-4 w-4 text-green-500" /> Section minimums: 19 marks (38 for the N2/N1 combined section)
          </span>
        </div>
      </div>

      {/* Official question-count & timing structure (user spec) */}
      <OfficialStructureTable />

      {/* Level cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LEVEL_ORDER.map((lv) => {
          const cfg = JLPT_TEST_CONFIG[lv];
          const accent = LEVEL_ACCENT[lv];
          const best = bestByLevel[lv];
          return (
            <Card
              key={lv}
              role="button"
              tabIndex={0}
              onClick={() => { setLevel(lv); setStage("papers"); }}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLevel(lv); setStage("papers"); } }}
              className={cn(
                "group cursor-pointer border-2 py-0 transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "border-transparent hover:ring-2", accent.ring,
              )}
              aria-label={`${lv} practice test — ${LEVEL_TAGLINE[lv].en}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className={cn("rounded-lg px-3 py-1.5 text-lg font-bold text-white shadow-sm", accent.bg)}>
                    {lv}
                  </span>
                  <div className="text-right">
                    <div className="jp text-sm font-bold text-foreground">{LEVEL_TAGLINE[lv].jp}</div>
                    <div className="text-[11px] text-muted-foreground">{LEVEL_TAGLINE[lv].en}</div>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-foreground/80">
                  <div className="flex items-center gap-1.5"><Timer className="h-3.5 w-3.5 text-muted-foreground" /> {cfg.totalMinutes} min full test ・ {cfg.sections.reduce((n, s) => n + sectionQuestionCount(s), 0)} questions</div>
                  <div className="flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-muted-foreground" /> Quick test: 40 questions ・ {cfg.quick.totalMinutes} min</div>
                  <div className="flex items-center gap-1.5"><Target className="h-3.5 w-3.5 text-muted-foreground" /> Pass mark {cfg.passMarks} / 180</div>
                  <div className="flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-muted-foreground" /> {cfg.sections.map((s) => s.jpLabel).join("・")}</div>
                </div>

                <Separator className="my-3" />

                <div className="flex items-center justify-between">
                  {best ? (
                    <div className="text-xs">
                      <span className="text-muted-foreground">Best: </span>
                      <span className={cn("font-bold", best.best >= cfg.passMarks ? "text-green-600 dark:text-green-400" : "text-foreground")}>
                        {best.best}/180
                      </span>
                      <span className="text-muted-foreground"> ・ {best.count} attempt{best.count > 1 ? "s" : ""}</span>
                    </div>
                  ) : (
                    <div className="text-xs text-muted-foreground">No attempts yet</div>
                  )}
                  <span className="flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    <Play className="h-3.5 w-3.5" /> Start
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {/* Papers info card */}
        <Card className="border-dashed py-0">
          <CardContent className="flex h-full flex-col justify-center gap-2 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <FileText className="h-4 w-4 text-primary" /> 30 full papers + 1 quick test per level
            </div>
            <p className="text-xs text-muted-foreground">
              155 papers in total — each composed from a large question bank covering vocabulary,
              grammar, kanji, reading passages and listening dialogues, with the official question
              mix and section timings for each level. Every attempt is graded with an instant report card.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent attempts */}
      <div className="mt-8">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold">
          <HistoryIcon className="h-4 w-4 text-primary" /> Recent attempts
        </h3>
        {attempts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-center text-sm text-muted-foreground">
            No attempts yet — pick a level above and try Paper 1.
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto scroll-pretty rounded-2xl border border-border">
            <ul className="divide-y divide-border">
              {attempts.slice(0, 20).map((a) => {
                const accent = LEVEL_ACCENT[a.level as JLPTLevel];
                const passed = a.passed;
                return (
                  <li key={a.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                    <span className={cn("w-10 rounded px-1.5 py-0.5 text-center text-xs font-bold text-white", accent.bg)}>{a.level}</span>
                    <span className="text-xs text-muted-foreground">{paperLabel(a.paperNo)}</span>
                    <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" /> {formatClock(a.timeUsedSec)}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "gap-1 text-xs font-semibold",
                        passed ? "border-green-500/40 text-green-600 dark:text-green-400" : "border-red-500/40 text-red-600 dark:text-red-400",
                      )}
                    >
                      {passed ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {a.totalScore}/180
                    </Badge>
                    <span className="hidden w-24 text-right text-[10px] text-muted-foreground sm:block">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Official structure table ----------

/** The official per-level question-count & timing structure (user spec),
 *  rendered from the same config the papers are composed from. */
function OfficialStructureTable() {
  const rows = LEVEL_ORDER.map((lv) => {
    const cfg = JLPT_TEST_CONFIG[lv];
    const combined = cfg.sections.length === 2; // N2 / N1
    const listen = cfg.sections[cfg.sections.length - 1];
    // Vocab + kanji always live in the vocabulary block; grammar + reading in
    // the grammar & reading block (same section for the combined N2/N1 format).
    const vocabN = cfg.sections.reduce((n, s) => n + (s.vocabCount ?? 0) + (s.kanjiCount ?? 0), 0);
    const grammarN = cfg.sections.reduce((n, s) => n + (s.grammarCount ?? 0) + (s.readingQuestions ?? 0), 0);
    const listenN = listen.listeningCount ?? 0;
    const totalQ = cfg.sections.reduce((n, s) => n + sectionQuestionCount(s), 0);
    return { lv, cfg, combined, vocabN, grammarN, listenN, listenMin: listen.minutes, totalQ };
  });

  return (
    <div className="mb-5 overflow-hidden rounded-2xl border border-border">
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <Table2 className="h-4 w-4 text-primary" />
        <span className="text-sm font-bold">Official structure — question counts &amp; section timings</span>
        <span className="jp text-xs text-muted-foreground">公式構成・時間配分</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-4 py-2 font-semibold">Level</th>
              <th className="px-3 py-2 font-semibold">Vocabulary</th>
              <th className="px-3 py-2 font-semibold">Grammar &amp; Reading</th>
              <th className="px-3 py-2 font-semibold">Listening</th>
              <th className="px-3 py-2 font-semibold">Total Questions</th>
              <th className="px-4 py-2 font-semibold">Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ lv, cfg, combined, vocabN, grammarN, listenN, listenMin, totalQ }) => (
              <tr key={lv} className="border-b border-border/50 last:border-0">
                <td className="px-4 py-2.5">
                  <span className={cn("inline-block rounded px-2 py-0.5 text-xs font-bold text-white", LEVEL_ACCENT[lv].bg)}>{lv}</span>
                </td>
                <td className="px-3 py-2.5">
                  ~{vocabN} <span className="text-muted-foreground">({cfg.sections[0].minutes} min{combined ? " combined" : ""})</span>
                </td>
                <td className="px-3 py-2.5">
                  ~{grammarN}{" "}
                  {combined
                    ? <span className="text-muted-foreground">(same session)</span>
                    : <span className="text-muted-foreground">({cfg.sections[1].minutes} min)</span>}
                </td>
                <td className="px-3 py-2.5">
                  ~{listenN} <span className="text-muted-foreground">({listenMin} min)</span>
                </td>
                <td className="px-3 py-2.5 font-semibold">{totalQ}</td>
                <td className="px-4 py-2.5 font-semibold">{cfg.totalMinutes} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-border bg-muted/30 px-4 py-2 text-[11px] text-muted-foreground">
        For N2 and N1, Vocabulary and Grammar &amp; Reading are tested together in one combined session.
        Kanji questions count inside the Vocabulary block, as in the real exam. All questions are multiple-choice.
      </p>
    </div>
  );
}

// ---------- Paper picker ----------

function PaperPicker({
  level, attempts, onBack, onStart,
}: {
  level: JLPTLevel;
  attempts: AttemptSummary[];
  onBack: () => void;
  onStart: (paperNo: number) => void;
}) {
  const cfg = JLPT_TEST_CONFIG[level];
  const accent = LEVEL_ACCENT[level];

  const bestByPaper = useMemo(() => {
    const map = new Map<number, AttemptSummary>();
    for (const a of attempts) {
      if (a.level !== level) continue;
      const cur = map.get(a.paperNo);
      if (!cur || a.totalScore > cur.totalScore) map.set(a.paperNo, a);
    }
    return map;
  }, [attempts, level]);

  const totalQuestions = cfg.sections.reduce((sum, s) => sum + sectionQuestionCount(s), 0);

  const quickBest = bestByPaper.get(0);

  return (
    <div>
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-3 -ml-2">
        <ArrowLeft className="h-4 w-4" /> All levels
      </Button>

      <div className={cn("mb-5 rounded-2xl border-2 p-4 sm:p-5", `border-transparent bg-gradient-to-r ${accent.bg}/10`)}
        style={{ backgroundColor: `color-mix(in srgb, var(--card) 88%, transparent)` }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn("rounded-lg px-3 py-1.5 text-xl font-bold text-white shadow", accent.bg)}>{level}</span>
          <div>
            <div className="text-lg font-bold">{level} Practice — 30 papers + quick test</div>
            <div className="text-xs text-muted-foreground">
              Full test: {cfg.totalMinutes} minutes ・ {totalQuestions} questions ・ pass {cfg.passMarks}/180 ・ each section ≥ {cfg.sections[0].minMarks} marks
            </div>
          </div>
        </div>

        {/* Section breakdown table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-3 font-semibold">Section</th>
                <th className="py-1.5 pr-3 font-semibold"><Clock className="mr-1 inline h-3 w-3" />Time</th>
                <th className="py-1.5 pr-3 font-semibold">Marks</th>
                <th className="py-1.5 pr-3 font-semibold">Minimum</th>
                <th className="py-1.5 font-semibold">Content</th>
              </tr>
            </thead>
            <tbody>
              {cfg.sections.map((s, i) => (
                <tr key={s.key} className="border-b border-border/50 last:border-0">
                  <td className="py-2 pr-3 font-semibold">{i + 1}. {s.label} <span className="jp text-muted-foreground">{s.jpLabel}</span></td>
                  <td className="py-2 pr-3">{s.minutes} min</td>
                  <td className="py-2 pr-3">{s.maxMarks}</td>
                  <td className="py-2 pr-3">≥ {s.minMarks}</td>
                  <td className="py-2 text-muted-foreground">
                    {[
                      s.vocabCount && `${s.vocabCount} vocab`,
                      s.kanjiCount && `${s.kanjiCount} kanji`,
                      s.grammarCount && `${s.grammarCount} grammar`,
                      s.readingQuestions && `${s.readingQuestions} reading`,
                      s.listeningCount && `${s.listeningCount} listening`,
                    ].filter(Boolean).join("・")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick test — 40 questions */}
      <div className="mb-5">
        <button
          onClick={() => onStart(0)}
          className={cn(
            "group flex w-full items-center gap-4 rounded-2xl border-2 border-primary/40 bg-primary/5 p-4 text-left transition-all",
            "hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
          aria-label={`Start the 40-question quick test for ${level}`}
        >
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm", accent.bg)}>
            <Zap className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold">Quick Test — 40 questions</span>
              <span className="jp text-xs text-muted-foreground">クイック 40問</span>
              {quickBest ? (
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[10px]",
                    quickBest.passed ? "border-green-500/40 text-green-600 dark:text-green-400" : "border-orange-500/40 text-orange-600 dark:text-orange-400",
                  )}
                >
                  best {quickBest.totalScore}/180
                </Badge>
              ) : null}
            </div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              {cfg.quick.totalMinutes} min ・ same sections &amp; scoring as the full test, scaled down — perfect for a focused practice session.
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
            <Play className="h-3.5 w-3.5" /> Start
          </span>
        </button>
      </div>

      <h3 className="mb-3 flex items-center gap-2 text-base font-bold">
        <ListChecks className="h-4 w-4 text-primary" /> Full-length papers
      </h3>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8">
        {Array.from({ length: cfg.papers }, (_, i) => i + 1).map((p) => {
          const best = bestByPaper.get(p);
          return (
            <button
              key={p}
              onClick={() => onStart(p)}
              className={cn(
                "group flex flex-col items-center gap-1 rounded-2xl border-2 border-border bg-card p-4 text-center transition-all",
                "hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
              aria-label={`Start paper ${p} for ${level}`}
            >
              <span className="text-sm font-bold text-foreground">Paper {p}</span>
              <span className="jp text-[10px] text-muted-foreground">第{p}回</span>
              {best ? (
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[10px]",
                    best.passed ? "border-green-500/40 text-green-600 dark:text-green-400" : "border-orange-500/40 text-orange-600 dark:text-orange-400",
                  )}
                >
                  best {best.totalScore}/180
                </Badge>
              ) : (
                <span className="text-[10px] text-muted-foreground">not attempted</span>
              )}
              <span className="flex items-center gap-1 text-[11px] font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                <Play className="h-3 w-3" /> Start
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-4 text-xs text-foreground/80">
        <h4 className="mb-1 font-semibold text-foreground">How grading works</h4>
        <ul className="ml-4 list-disc space-y-1">
          <li>Each question you answer correctly contributes to its section&apos;s raw score, which is scaled to the section&apos;s mark value.</li>
          <li>You pass if your total reaches the pass mark <strong>and</strong> every section clears its minimum ({cfg.sections.map((s) => `≥${s.minMarks}`).join(", ")}).</li>
          <li>Sections are timed individually — when a section&apos;s timer runs out it moves on automatically, so pace yourself.</li>
          <li>Listening questions play generated audio; if audio is unavailable you can reveal the script instead.</li>
        </ul>
      </div>
    </div>
  );
}
