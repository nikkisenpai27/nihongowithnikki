"use client";

import { useMemo, useState } from "react";
import {
  Trophy, XCircle, Clock3, RotateCcw, ArrowRight, Home,
  CheckCircle2, MinusCircle, ChevronDown, BookOpenText, Headphones,
  SpellCheck, Type, ListChecks,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { formatClock, LEVEL_ACCENT, JLPT_TEST_CONFIG, paperLabel } from "@/lib/jlpt/config";
import { FuriganaText } from "@/components/nikki/furigana";
import type { QuestionReview, TestReport } from "@/lib/jlpt/types";

const LETTERS = ["A", "B", "C", "D"];

const CATEGORY_LABEL: Record<QuestionReview["category"], { label: string; jp: string; icon: React.ComponentType<{ className?: string }> }> = {
  vocab: { label: "Vocabulary", jp: "語彙", icon: BookOpenText },
  kanji: { label: "Kanji", jp: "漢字", icon: Type },
  grammar: { label: "Grammar", jp: "文法", icon: SpellCheck },
  reading: { label: "Reading", jp: "読解", icon: BookOpenText },
  listening: { label: "Listening", jp: "聴解", icon: Headphones },
};

export function ReportCard({
  report, onBackToHub, onRetry, onNextPaper,
}: {
  report: TestReport;
  onBackToHub: () => void;
  onRetry: () => void;
  onNextPaper: () => void;
}) {
  const accent = LEVEL_ACCENT[report.level];
  const pct = Math.round((report.totalScore / 180) * 100);
  const nextPaperNo = (report.paperNo % JLPT_TEST_CONFIG[report.level].papers) + 1;

  const reviewBySection = useMemo(() => {
    // split review list back into sections using the original section layout
    const groups: { title: string; jp: string; items: QuestionReview[] }[] = [];
    let idx = 0;
    // We reconstruct section grouping from category counts is unreliable;
    // instead the review is one flat list — group by category for display.
    void idx;
    const byCat: Record<string, QuestionReview[]> = {
      vocab: [], kanji: [], grammar: [], reading: [], listening: [],
    };
    for (const r of report.review) byCat[r.category]?.push(r);
    for (const cat of ["vocab", "kanji", "grammar", "reading", "listening"] as const) {
      if (byCat[cat].length) groups.push({ title: CATEGORY_LABEL[cat].label, jp: CATEGORY_LABEL[cat].jp, items: byCat[cat] });
    }
    return groups;
  }, [report]);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Result banner */}
      <Card className={cn(
        "mb-4 overflow-hidden border-2 py-0",
        report.passed ? "border-green-500/50" : "border-red-500/50",
      )}>
        <div className={cn(
          "px-5 py-5 text-white sm:px-6",
          report.passed
            ? "bg-gradient-to-r from-green-600 to-emerald-500"
            : "bg-gradient-to-r from-red-600 to-orange-500",
        )}>
          <div className="flex flex-wrap items-center gap-4">
            {report.passed ? <Trophy className="h-10 w-10 drop-shadow" /> : <XCircle className="h-10 w-10 drop-shadow" />}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black tabular-nums sm:text-5xl">{report.totalScore}</span>
                <span className="text-lg font-semibold opacity-90">/ 180</span>
                <span className={cn("ml-2 rounded px-2 py-0.5 text-xs font-bold", accent.bg)}>{report.level}</span>
                <span className="text-xs opacity-90">{paperLabel(report.paperNo)}</span>
              </div>
              <div className="mt-1 text-sm font-semibold">
                {report.passed ? "合格 — Congratulations, you passed!" : "不合格 — Not passed this time"}
              </div>
              <div className="text-xs opacity-90">
                Pass mark: {report.passMarks} ・ every section ≥ {report.sections[0]?.minMarks ?? 19} marks ・ score {pct}%
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              <Clock3 className="h-3.5 w-3.5" /> {formatClock(report.timeUsedSec)} used
            </div>
          </div>
        </div>
      </Card>

      {/* Section results */}
      <Card className="mb-4 py-0">
        <CardContent className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
            <ListChecks className="h-4 w-4" /> Section results
          </h3>
          <div className="space-y-3">
            {report.sections.map((s) => {
              const pos = Math.min(100, (s.minMarks / s.max) * 100);
              const width = Math.min(100, (s.score / s.max) * 100);
              return (
                <div key={s.key}>
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold">{s.label}</span>
                    <span className="jp text-muted-foreground">{jpSection(s.key, report.level)}</span>
                    <span className="ml-auto font-mono font-bold tabular-nums">{s.score} / {s.max}</span>
                    {s.minOk ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" aria-label="Section minimum met" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" aria-label="Section minimum not met" />
                    )}
                  </div>
                  <div className="relative h-3.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn("h-full rounded-full transition-all", s.minOk ? "bg-green-500" : "bg-orange-500")}
                      style={{ width: `${width}%` }}
                    />
                    {/* minimum marker */}
                    <div
                      className="absolute top-0 h-full w-0.5 bg-foreground/60"
                      style={{ left: `${pos}%` }}
                      aria-hidden
                    />
                  </div>
                  <div className="mt-0.5 text-[10px] text-muted-foreground">
                    {s.rawCorrect}/{s.rawTotal} correct ・ minimum {s.minMarks} marks {s.minOk ? "met" : "NOT met"}
                  </div>
                </div>
              );
            })}
          </div>

          <Separator className="my-4" />

          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">Skill breakdown</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {(Object.keys(CATEGORY_LABEL) as QuestionReview["category"][]).map((cat) => {
              const sc = report.subscores[cat];
              const w = sc.total ? Math.round((sc.correct / sc.total) * 100) : 0;
              const Icon = CATEGORY_LABEL[cat].icon;
              return (
                <div key={cat} className="rounded-xl border border-border p-3 text-center">
                  <Icon className="mx-auto mb-1 h-4 w-4 text-primary" />
                  <div className="text-[11px] font-semibold">{CATEGORY_LABEL[cat].label}</div>
                  <div className="jp text-[10px] text-muted-foreground">{CATEGORY_LABEL[cat].jp}</div>
                  <div className="mt-1 text-sm font-bold tabular-nums">{sc.correct}/{sc.total}</div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${w}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Button variant="outline" onClick={onBackToHub}>
          <Home className="h-4 w-4" /> All tests
        </Button>
        <Button variant="outline" onClick={onRetry}>
          <RotateCcw className="h-4 w-4" /> Retry {paperLabel(report.paperNo)}
        </Button>
        <Button onClick={onNextPaper}>
          Next: {paperLabel(nextPaperNo)} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Review */}
      <h3 className="mb-3 flex items-center gap-2 text-base font-bold">
        <ListChecks className="h-4 w-4 text-primary" /> Review your answers
      </h3>
      <Accordion type="single" collapsible className="space-y-2">
        {reviewBySection.map((group) => {
          const wrong = group.items.filter((i) => !i.ok).length;
          return (
            <AccordionItem key={group.title} value={group.title} className="rounded-2xl border border-border bg-card px-4 last:border-b">
              <AccordionTrigger className="py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-bold">
                  {group.title} <span className="jp text-xs text-muted-foreground">{group.jp}</span>
                  <Badge variant="outline" className="text-[10px]">
                    {group.items.length - wrong}/{group.items.length} correct
                  </Badge>
                  {wrong > 0 && <Badge className="border-transparent bg-red-500/15 text-[10px] text-red-600 dark:text-red-400">{wrong} to review</Badge>}
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pb-4">
                {group.items.map((r, i) => (
                  <ReviewItem key={r.id + i} r={r} n={i + 1} />
                ))}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}

function jpSection(key: string, level: string): string {
  void level;
  switch (key) {
    case "vocabKanji": return "言語知識・漢字";
    case "grammarReading": return "文法・読解";
    case "langReading": return "言語知識・読解";
    case "listening": return "聴解";
    default: return "";
  }
}

function ReviewItem({ r, n }: { r: QuestionReview; n: number }) {
  const [showScript, setShowScript] = useState(false);
  return (
    <div className={cn(
      "rounded-xl border p-3",
      r.ok ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5",
    )}>
      <div className="mb-1.5 flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-bold">{n}</span>
        {r.ok ? (
          <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
        ) : (
          <MinusCircle className="h-3.5 w-3.5 text-red-500" />
        )}
        <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{CATEGORY_LABEL[r.category].label}</span>
      </div>

      <p className="jp text-sm font-semibold leading-relaxed">
        <FuriganaText text={r.prompt} />
      </p>
      {r.subPrompt && <p className="mt-0.5 text-xs text-muted-foreground">{r.subPrompt}</p>}

      {/* Reading passage */}
      {r.passage && (
        <details className="mt-2 rounded-lg border border-border bg-muted/30 p-2 text-xs">
          <summary className="cursor-pointer font-semibold text-primary">{r.passage.title}</summary>
          <div className="mt-1.5 space-y-2 leading-6 jp">
            {r.passage.passage.split("\n").filter(Boolean).map((p, i) => (
              <FuriganaText key={i} text={p} className="block" />
            ))}
          </div>
        </details>
      )}

      {/* Listening script */}
      {r.listeningScript && (
        <div className="mt-2">
          <button
            onClick={() => setShowScript((s) => !s)}
            className="flex items-center gap-1 text-xs font-semibold text-primary"
          >
            <Headphones className="h-3.5 w-3.5" /> {showScript ? "Hide" : "Show"} audio script
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showScript && "rotate-180")} />
          </button>
          {showScript && (
            <div className="mt-1.5 rounded-lg border border-border bg-muted/30 p-2 text-xs leading-6 jp whitespace-pre-wrap">
              {r.listeningScript}
            </div>
          )}
        </div>
      )}

      <div className="mt-2 space-y-1">
        {r.options.map((opt, oi) => {
          const isCorrect = oi === r.correct;
          const isChosen = oi === r.chosen;
          return (
            <div
              key={oi}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm",
                isCorrect ? "border-green-500/50 bg-green-500/10 font-semibold" :
                isChosen ? "border-red-500/50 bg-red-500/10" : "border-transparent bg-muted/20",
              )}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-bold">{LETTERS[oi]}</span>
              <span className="jp min-w-0 flex-1"><FuriganaText text={opt} /></span>
              {isCorrect && <span className="text-[10px] font-bold text-green-600 dark:text-green-400">CORRECT</span>}
              {isChosen && !isCorrect && <span className="text-[10px] font-bold text-red-600 dark:text-red-400">YOUR ANSWER</span>}
              {isChosen && isCorrect && <span className="text-[10px] font-bold text-green-600 dark:text-green-400">YOUR ANSWER</span>}
            </div>
          );
        })}
      </div>

      {r.chosen == null && (
        <p className="mt-1.5 text-[11px] font-semibold text-orange-600 dark:text-orange-400">Not answered</p>
      )}
      {r.explanation && (
        <p className="mt-1.5 rounded-lg bg-muted/40 p-2 text-xs leading-relaxed text-foreground/80">{r.explanation}</p>
      )}
    </div>
  );
}
