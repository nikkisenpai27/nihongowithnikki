"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpenText, Headphones, Languages, Hourglass,
  Flag, X, Play, Pause, Volume2, Loader2, SpellCheck, Type, ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import type { JLPTLevel } from "@/lib/types";
import { LEVEL_ACCENT, formatClock, paperLabel, paperJpLabel } from "@/lib/jlpt/config";
import { FuriganaText } from "@/components/nikki/furigana";
import { composePaper, gradePaper } from "@/lib/jlpt/paper";
import { useSettings } from "@/lib/stores/settings-store";
import type { Paper, PaperQuestion, TestReport } from "@/lib/jlpt/types";

type Phase = "briefing" | "intro" | "running" | "submitting";

const CATEGORY_META: Record<PaperQuestion["category"], { label: string; icon: React.ComponentType<{ className?: string }>; badge: string }> = {
  vocab: { label: "Vocabulary", icon: BookOpenText, badge: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
  kanji: { label: "Kanji", icon: Type, badge: "bg-violet-500/15 text-violet-600 dark:text-violet-400" },
  grammar: { label: "Grammar", icon: SpellCheck, badge: "bg-rose-500/15 text-rose-600 dark:text-rose-400" },
  reading: { label: "Reading", icon: BookOpenText, badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  listening: { label: "Listening", icon: Headphones, badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
};

const LETTERS = ["A", "B", "C", "D"];

/** Web Speech rate per level (browser ja-JP voice). */
const JLPT_SPEED: Record<JLPTLevel, number> = {
  N5: 0.85, N4: 0.9, N3: 0.95, N2: 1.0, N1: 1.05,
};

export function TestRunner({
  level, paperNo, onFinish, onQuit,
}: {
  level: JLPTLevel;
  paperNo: number;
  onFinish: (report: TestReport) => void;
  onQuit: () => void;
}) {
  // Papers are composed deterministically in the browser — the same code that
  // grades the paper at the end, so no server round-trip is needed.
  // (The app is a static export; there is no exam server.) paperNo 0 is the
  // quick 40-question test.
  const paper = useMemo(() => composePaper(level, paperNo), [level, paperNo]);

  const [phase, setPhase] = useState<Phase>("briefing");
  const [sectionIdx, setSectionIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const [now, setNow] = useState(Date.now());
  const endsAtRef = useRef(0);
  const sectionStartedAtRef = useRef(0);
  const elapsedRef = useRef<number[]>([]); // per-section seconds
  const submittedRef = useRef(false);

  const section = paper.sections[sectionIdx];

  const submit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setPhase("submitting");
    const totalUsed = Math.round(elapsedRef.current.reduce((a, b) => a + b, 0));
    // Grade locally (same deterministic paper) after a short marking beat.
    setTimeout(() => {
      const report = gradePaper(level, paperNo, answersRef.current, totalUsed);
      onFinish(report);
    }, 600);
  }, [level, paperNo, onFinish]);

  const closeSection = useCallback((auto: boolean) => {
    // accumulate elapsed time for the section being closed
    if (sectionStartedAtRef.current) {
      elapsedRef.current[sectionIdx] = (Date.now() - sectionStartedAtRef.current) / 1000;
    }
    if (sectionIdx >= paper.sections.length - 1) {
      if (auto) toast.info("Time is up — submitting your paper");
      submit();
    } else {
      setSectionIdx((i) => i + 1);
      setPhase("intro");
      if (auto) toast.warning("Time is up for this section — moving on");
    }
  }, [paper, sectionIdx, submit]);

  // 500ms tick for countdown + auto-advance on time-up
  useEffect(() => {
    if (phase !== "running") return;
    const t = setInterval(() => {
      setNow(Date.now());
      if (endsAtRef.current && Date.now() >= endsAtRef.current) {
        closeSection(true);
      }
    }, 500);
    return () => clearInterval(t);
  }, [phase, closeSection]);

  function startSection() {
    const mins = paper.sections[sectionIdx].minutes;
    sectionStartedAtRef.current = Date.now();
    endsAtRef.current = Date.now() + mins * 60 * 1000;
    setQIdx(0);
    setNow(Date.now());
    setPhase("running");
  }

  function answer(qid: string, opt: number) {
    setAnswers((prev) => ({ ...prev, [qid]: opt }));
  }

  const answeredCount = useMemo(
    () => section.questions.filter((q) => answers[q.id] != null).length,
    [section, answers],
  );

  const remaining = phase === "running"
    ? Math.max(0, Math.ceil((endsAtRef.current - now) / 1000))
    : section.minutes * 60;

  const accent = LEVEL_ACCENT[level];

  // ---------- briefing ----------
  if (phase === "briefing") {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <span className={cn("rounded-lg px-3 py-1.5 text-lg font-bold text-white", accent.bg)}>{level}</span>
          <div>
            <div className="text-lg font-bold">{paperLabel(paperNo)} — ready? <span className="jp text-sm font-normal text-muted-foreground">{paperJpLabel(paperNo)}</span></div>
            <div className="text-xs text-muted-foreground">
              {paper.totalMinutes} min ・ {paper.sections.reduce((n, s) => n + s.questions.length, 0)} questions ・ pass {paper.passMarks}/180
            </div>
          </div>
          <Button variant="ghost" size="icon" className="ml-auto" onClick={onQuit} aria-label="Quit test">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <Card>
          <CardContent className="p-5">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">Sections — in this order</h3>
            <ol className="space-y-2">
              {paper.sections.map((s, i) => (
                <li key={s.key} className="flex items-start gap-3 rounded-xl border border-border p-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{s.label} <span className="jp text-xs text-muted-foreground">{s.jpLabel}</span></div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {s.minutes} min ・ {s.maxMarks} marks ・ minimum {s.minMarks} ・ {s.questions.length} questions
                    </div>
                  </div>
                  <Hourglass className="h-4 w-4 text-muted-foreground" />
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-muted-foreground">
              Each section is timed separately and starts when you press its start button. When a timer
              runs out the section closes automatically — unanswered questions score zero.
            </p>
            <div className="mt-4 flex gap-2">
              <Button className="flex-1" onClick={() => setPhase("intro")} aria-label="Begin test">
                <Play className="h-4 w-4" /> Begin test
              </Button>
              <Button variant="outline" onClick={onQuit}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- submitting ----------
  if (phase === "submitting") {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm font-medium">Marking your paper…</p>
      </div>
    );
  }

  // ---------- section intro ----------
  if (phase === "intro" && section) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="mb-4 flex items-center justify-between">
          <Badge variant="outline" className="text-xs">Section {sectionIdx + 1} of {paper.sections.length}</Badge>
          <span className={cn("rounded-lg px-2.5 py-1 text-sm font-bold text-white", accent.bg)}>{level} ・ {paperLabel(paperNo)}</span>
        </div>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="jp text-sm text-muted-foreground">{section.jpLabel}</div>
            <h2 className="mt-1 text-xl font-bold">{section.label}</h2>
            <div className="mx-auto mt-4 flex items-center justify-center gap-6 text-sm">
              <span className="flex flex-col items-center">
                <Hourglass className="mb-1 h-5 w-5 text-primary" />
                <strong>{section.minutes} min</strong>
              </span>
              <span className="flex flex-col items-center">
                <Languages className="mb-1 h-5 w-5 text-primary" />
                <strong>{section.questions.length} questions</strong>
              </span>
              <span className="flex flex-col items-center">
                <Flag className="mb-1 h-5 w-5 text-primary" />
                <strong>{section.maxMarks} marks</strong>
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Worth {section.maxMarks} of 180 — you need at least {section.minMarks} marks in this section to pass.
            </p>
            <Button size="lg" className="mt-5 w-full" onClick={startSection} aria-label={`Start section ${sectionIdx + 1}`}>
              <Play className="h-4 w-4" /> Start section — {section.minutes} minutes
            </Button>
            <button
              onClick={onQuit}
              className="mt-3 text-xs text-muted-foreground underline-offset-2 hover:underline"
            >
              Quit test
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- running ----------
  const q = section.questions[Math.min(qIdx, section.questions.length - 1)];
  const meta = CATEGORY_META[q.category];
  const passage = q.passageRef != null ? paper.passages[q.passageRef] : null;
  const lowTime = remaining < 60;
  const warnTime = remaining < 300;

  return (
    <div className="pb-6">
      {/* Sticky exam header */}
      <div className="sticky top-0 z-20 -mx-3 mb-4 border-b border-border bg-card/95 px-3 py-2.5 backdrop-blur-md sm:-mx-5 sm:px-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 sm:gap-3">
          <span className={cn("rounded px-2 py-0.5 text-xs font-bold text-white", accent.bg)}>{level}</span>
          <span className="text-xs font-medium text-muted-foreground">{paperLabel(paperNo)}</span>
          <Badge variant="outline" className="text-[11px]">
            Section {sectionIdx + 1}/{paper.sections.length} ・ {section.label}
          </Badge>
          <span
            className={cn(
              "ml-auto rounded-lg px-3 py-1 font-mono text-sm font-bold tabular-nums",
              lowTime ? "animate-pulse bg-red-500 text-white" : warnTime ? "bg-orange-500/15 text-orange-600 dark:text-orange-400" : "bg-muted text-foreground",
            )}
            aria-label={`Time remaining ${formatClock(remaining)}`}
          >
            {formatClock(remaining)}
          </span>
          <span className="hidden text-xs text-muted-foreground sm:block">
            {answeredCount}/{section.questions.length} answered
          </span>
          <Button size="sm" variant="outline" onClick={() => closeSection(false)}>
            {sectionIdx < paper.sections.length - 1 ? "Finish section" : "Submit paper"} <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <QuitButton onQuit={onQuit} />
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Question palette */}
        <div className="mb-4 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Question navigation">
          {section.questions.map((sq, i) => {
            const answered = answers[sq.id] != null;
            return (
              <button
                key={sq.id}
                onClick={() => setQIdx(i)}
                role="tab"
                aria-selected={i === qIdx}
                aria-label={`Question ${i + 1}${answered ? ", answered" : ""}`}
                className={cn(
                  "flex h-8 min-w-8 items-center justify-center rounded-lg border text-xs font-semibold transition-all",
                  i === qIdx
                    ? "border-primary bg-primary text-primary-foreground shadow"
                    : answered
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40",
                )}
              >
                {i + 1}
              </button>
            );
          })}
          <span className="ml-2 text-[11px] text-muted-foreground">
            {meta.label} ・ max {section.maxMarks} marks
          </span>
        </div>

        {/* Reading layout: passage + question side by side on large screens */}
        <div className={cn("grid gap-4", passage ? "lg:grid-cols-[1.1fr,1fr]" : "max-w-3xl")}>
          {passage && (
            <Card className="order-1 py-0 lg:sticky lg:top-16 lg:self-start">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-primary">
                  <BookOpenText className="h-3.5 w-3.5" /> Reading passage
                </div>
                <h4 className="mb-2 jp text-sm font-bold">{passage.title}</h4>
                <div className="max-h-[60vh] space-y-3 overflow-y-auto scroll-pretty pr-2 text-sm leading-7 jp">
                  {passage.passage.split("\n").filter(Boolean).map((para, i) => (
                    <FuriganaText key={i} text={para} className="block whitespace-pre-wrap" />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className={cn("space-y-4", passage && "order-2")}>
            <Card className="py-0">
              <CardContent className="p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Badge className={cn("gap-1 border-transparent", meta.badge)}>
                    <meta.icon className="h-3 w-3" /> {meta.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">Question {qIdx + 1} of {section.questions.length}</span>
                </div>

                {q.category === "listening" && (
                  <ListeningAudioPlayer level={level} question={q} />
                )}

                <p className="jp text-lg font-semibold leading-relaxed">
                  <FuriganaText text={q.prompt} />
                </p>
                {q.subPrompt && <p className="mt-1 text-xs text-muted-foreground">{q.subPrompt}</p>}

                <div className="mt-4 grid gap-2" role="radiogroup" aria-label={`Options for question ${qIdx + 1}`}>
                  {q.options.map((opt, oi) => {
                    const selected = answers[q.id] === oi;
                    return (
                      <button
                        key={oi}
                        onClick={() => answer(q.id, oi)}
                        role="radio"
                        aria-checked={selected}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left text-sm transition-all",
                          selected
                            ? "border-primary bg-primary/10 shadow-sm"
                            : "border-border bg-card hover:border-primary/40 hover:bg-accent/50",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                            selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                          )}
                        >
                          {LETTERS[oi]}
                        </span>
                        <span className="jp min-w-0 flex-1 leading-relaxed">
                          <FuriganaText text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setQIdx((i) => Math.max(0, i - 1))} disabled={qIdx === 0}>
                    <ArrowLeft className="h-4 w-4" /> Prev
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQIdx((i) => Math.min(section.questions.length - 1, i + 1))}
                    disabled={qIdx >= section.questions.length - 1}
                  >
                    Next <ArrowRight className="h-4 w-4" />
                  </Button>
                  <span className="ml-auto text-[11px] text-muted-foreground">
                    {answeredCount}/{section.questions.length} answered
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- listening audio (Web Speech — same engine as the Listening view) ----------
//
// The app is a static export, so there is no audio server. Speech is produced
// by the browser's own ja-JP voice; if the device has no Japanese voice the
// script can be revealed instead, so listening questions are always answerable.

function ListeningAudioPlayer({ level, question }: { level: JLPTLevel; question: PaperQuestion }) {
  const [playing, setPlaying] = useState(false);
  const [plays, setPlays] = useState(0);
  const [showScript, setShowScript] = useState(false);
  const soundEnabled = useSettings((s) => s.soundEnabled);

  // stop speech when the question changes or the player unmounts
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [question.id]);

  function pickJaVoice(): SpeechSynthesisVoice | undefined {
    return window.speechSynthesis.getVoices().find((v) => v.lang.startsWith("ja"));
  }

  function stop() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlaying(false);
  }

  function toggle() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      toast.error("Audio is not supported in this browser — use “Script” to read the conversation");
      return;
    }
    if (playing) {
      stop();
      return;
    }
    if (!soundEnabled) {
      toast.info("Sound is turned off — enable it in Settings to hear listening audio");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(question.scriptText ?? "");
    u.lang = "ja-JP";
    u.rate = JLPT_SPEED[level];
    const v = pickJaVoice();
    if (v) u.voice = v;
    u.onend = () => setPlaying(false);
    u.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(u);
    setPlaying(true);
    setPlays((p) => p + 1);
  }

  return (
    <div className="mb-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3">
      <div className="flex items-center gap-3">
        <Button
          onClick={toggle}
          size="icon"
          className="h-11 w-11 shrink-0 rounded-full"
          aria-label={playing ? "Stop audio" : "Play audio"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-sm font-semibold">
            <Volume2 className="h-4 w-4 text-amber-500" /> Listening audio
            {plays > 0 && <span className="text-[10px] font-normal text-muted-foreground">({plays} play{plays > 1 ? "s" : ""})</span>}
          </div>
          <p className="text-[11px] text-muted-foreground">Listen carefully, then choose the best answer.</p>
        </div>
        <button
          onClick={() => setShowScript((s) => !s)}
          className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary"
          aria-expanded={showScript}
        >
          Script <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showScript && "rotate-180")} />
        </button>
      </div>
      {showScript && (
        <div className="mt-2 rounded-lg border border-border bg-muted/30 p-2 text-xs leading-6 jp whitespace-pre-wrap">
          {question.scriptText}
        </div>
      )}
    </div>
  );
}

// ---------- quit button ----------

function QuitButton({ onQuit }: { onQuit: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setOpen(true)} aria-label="Quit test">
        <X className="h-4 w-4" />
      </Button>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Quit this test?</AlertDialogTitle>
          <AlertDialogDescription>
            Your answers will be discarded and nothing will be saved. You can restart the paper any time.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep going</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => { setOpen(false); onQuit(); }}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            Quit test
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
