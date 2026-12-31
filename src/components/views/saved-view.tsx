"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  BookOpenCheck,
  ChevronRight,
  CircleDot,
  Layers,
  Languages,
  BookOpen,
  SpellCheck,
  FileText,
  Headphones,
  BookText,
  Landmark,
  Inbox,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMarks, type MarkItem } from "@/lib/stores/marks-store";
import { useProgress } from "@/lib/stores/progress-store";
import { useNav } from "@/lib/stores/nav-store";
import type { ViewKey } from "@/lib/types";
import { SectionHeader } from "../nikki/shared";
import { loadVocabAll, loadGrammarAll, loadStoriesAll } from "@/lib/data/loaders";

/**
 * "Saved & Completed" — its own full page (moved out of Account).
 *
 * Everything the learner ticked (complete / mastered) or bookmarked
 * (save-for-later), arranged in the fixed order:
 *   Kanji → Vocabulary → Grammar → Reading → Listening → Stories
 * (Culture topics — which are bookmarkable too — come after Stories so
 * nothing is lost.)
 *
 * Tap any card to jump straight into that item's section (kanji, grammar,
 * stories, reading and listening even open the exact item).
 */

interface Entry {
  id: string;
  label: string;
  sub?: string;
  savedAt?: number;
  /** "done" = completed/mastered, "learning" = in progress */
  state: "done" | "learning";
}

interface Group {
  kind: "kanji" | "vocab" | "grammar" | "reading" | "listening" | "story" | "culture";
  label: string;
  jp: string;
  view: ViewKey;
  tint: string;
  icon: React.ComponentType<{ className?: string }>;
  hint: string;
}

const GROUPS: Group[] = [
  { kind: "kanji", label: "Kanji", jp: "漢字", view: "kanji", tint: "var(--sakura)", icon: Languages, hint: "Tick or bookmark kanji from the Kanji heatmap." },
  { kind: "vocab", label: "Vocabulary", jp: "語彙", view: "vocab", tint: "var(--matcha)", icon: BookOpen, hint: "Save words or mark them mastered in Vocabulary." },
  { kind: "grammar", label: "Grammar", jp: "文法", view: "grammar", tint: "var(--indigo-deep)", icon: SpellCheck, hint: "Save grammar points or mark them studied in Grammar." },
  { kind: "reading", label: "Reading", jp: "読解", view: "reading", tint: "var(--warm-yellow)", icon: FileText, hint: "Save reading passages or tick them done in Reading." },
  { kind: "listening", label: "Listening", jp: "聴解", view: "listening", tint: "var(--soft-purple)", icon: Headphones, hint: "Save listening items or tick them done in Listening." },
  { kind: "story", label: "Stories", jp: "物語", view: "stories", tint: "var(--coral)", icon: BookText, hint: "Finish a story or bookmark it in Stories." },
  { kind: "culture", label: "Culture", jp: "文化", view: "culture", tint: "var(--indigo-deep)", icon: Landmark, hint: "Bookmark culture topics in Culture." },
];

/** Resolve display labels for mastery/story ids, loaded on demand. */
function useResolvedLabels(ids: { kanji: string[]; vocab: string[]; grammar: string[]; story: string[] }) {
  const [labels, setLabels] = useState<Record<string, { label: string; sub?: string }>>({});

  const signature = useMemo(
    () =>
      [ids.kanji.length, ids.vocab.length, ids.grammar.length, ids.story.length].join(":"),
    [ids]
  );

  useEffect(() => {
    let dead = false;
    (async () => {
      const out: Record<string, { label: string; sub?: string }> = {};
      // All datasets resolve in PARALLEL (each streams its level chunks
      // concurrently too) — the old version awaited four multi-MB barrels
      // one after another, which made Saved the slowest section to open.
      const jobs: Promise<void>[] = [];
      if (ids.kanji.length > 0) {
        jobs.push(
          import("@/lib/data/kanji").then(({ kanjiData }) => {
            const byId = new Map(kanjiData.map((k) => [k.id, k]));
            for (const id of ids.kanji) {
              const k = byId.get(id);
              out[`kanji:${id}`] = k
                ? { label: k.char, sub: k.meaning[0] }
                : { label: id };
            }
          })
        );
      }
      if (ids.vocab.length > 0) {
        jobs.push(
          loadVocabAll().then((vocabData) => {
            const byId = new Map(vocabData.map((v) => [v.id, v]));
            for (const id of ids.vocab) {
              const v = byId.get(id);
              out[`vocab:${id}`] = v
                ? { label: v.word, sub: v.meaning }
                : { label: id };
            }
          })
        );
      }
      if (ids.grammar.length > 0) {
        jobs.push(
          loadGrammarAll().then((grammarData) => {
            const byId = new Map(grammarData.map((g) => [g.id, g]));
            for (const id of ids.grammar) {
              const g = byId.get(id);
              out[`grammar:${id}`] = g
                ? { label: g.point, sub: g.meaning }
                : { label: id };
            }
          })
        );
      }
      if (ids.story.length > 0) {
        jobs.push(
          loadStoriesAll().then((storiesData) => {
            const byId = new Map(storiesData.map((s) => [s.id, s]));
            for (const id of ids.story) {
              const s = byId.get(id);
              out[`story:${id}`] = s ? { label: s.title, sub: s.titleReading } : { label: id };
            }
          })
        );
      }
      try {
        await Promise.all(jobs);
        if (!dead) setLabels(out);
      } catch {
        /* dataset failed to load — ids stay as-is (still clickable) */
      }
    })();
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  return labels;
}

/** One big, clear item card. */
function EntryCard({
  entry,
  tint,
  mode,
  onOpen,
}: {
  entry: Entry;
  tint: string;
  mode: "saved" | "completed";
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-center gap-3 rounded-xl border border-border bg-background px-3.5 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
      title={entry.sub || entry.label}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/70"
        aria-hidden
      >
        {mode === "saved" ? (
          <Bookmark className="h-4 w-4 fill-current" style={{ color: tint }} />
        ) : entry.state === "done" ? (
          <BookOpenCheck className="h-4 w-4" style={{ color: "var(--matcha)" }} />
        ) : (
          <CircleDot className="h-4 w-4" style={{ color: "var(--warm-yellow)" }} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-foreground">
          {entry.label}
        </span>
        {entry.sub ? (
          <span className="block truncate text-xs text-muted-foreground">{entry.sub}</span>
        ) : mode === "saved" ? (
          <span className="block truncate text-xs text-muted-foreground">Saved for later</span>
        ) : null}
      </span>
      <span
        className={cn(
          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
          mode === "saved"
            ? "bg-primary/10 text-primary"
            : entry.state === "done"
              ? "bg-matcha/10 text-matcha"
              : "bg-warm-yellow/10 text-warm-yellow"
        )}
      >
        {mode === "saved" ? "Saved" : entry.state === "done" ? "Done" : "Learning"}
      </span>
      <ChevronRight
        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden
      />
    </button>
  );
}

export function SavedView() {
  const marks = useMarks();
  const progress = useProgress();
  const setView = useNav((s) => s.setView);
  const openKanji = useNav((s) => s.openKanji);
  const openGrammar = useNav((s) => s.openGrammar);
  const openStory = useNav((s) => s.openStory);
  const openReading = useNav((s) => s.openReading);
  const openListening = useNav((s) => s.openListening);
  const [tab, setTab] = useState<string>("all");

  const marksList = Object.values(marks.bookmarks) as MarkItem[];
  const doneList = Object.values(marks.done) as MarkItem[];

  // Mastery / story ids that need label resolution.
  const ids = useMemo(() => {
    const pick = (m: Record<string, string>, state: string) =>
      Object.entries(m)
        .filter(([, v]) => v === state)
        .map(([k]) => k);
    return {
      kanji: [...pick(progress.kanji, "mastered"), ...pick(progress.kanji, "learning")],
      vocab: [...pick(progress.vocab, "mastered"), ...pick(progress.vocab, "learning")],
      grammar: [...pick(progress.grammar, "mastered"), ...pick(progress.grammar, "learning")],
      story: [...progress.storiesRead],
    };
  }, [progress.kanji, progress.vocab, progress.grammar, progress.storiesRead]);

  const labels = useResolvedLabels(ids);

  const groups = useMemo(() => {
    return GROUPS.map((g) => {
      // ---- saved (bookmarks) ----
      const saved: Entry[] = marksList
        .filter((m) => m.kind === g.kind)
        .map((m) => ({
          id: m.id,
          label: m.label,
          sub: m.sub,
          savedAt: m.savedAt,
          state: "done" as const,
        }))
        .sort((a, b) => (b.savedAt ?? 0) - (a.savedAt ?? 0));

      // ---- completed ----
      const completed: Entry[] = [];
      const seen = new Set<string>();

      const pushDone = (list: MarkItem[]) => {
        for (const m of list) {
          if (m.kind !== g.kind || seen.has(m.id)) continue;
          seen.add(m.id);
          completed.push({ id: m.id, label: m.label, sub: m.sub, state: "done" });
        }
      };

      if (g.kind === "kanji" || g.kind === "vocab" || g.kind === "grammar") {
        // mastered + learning items from the mastery system
        const masteryMap =
          g.kind === "kanji" ? progress.kanji : g.kind === "vocab" ? progress.vocab : progress.grammar;
        for (const [id, state] of Object.entries(masteryMap)) {
          if (state !== "mastered" && state !== "learning") continue;
          if (seen.has(id)) continue;
          seen.add(id);
          const resolved = labels[`${g.kind}:${id}`];
          completed.push({
            id,
            label: resolved?.label ?? id,
            sub: resolved?.sub,
            state: state === "mastered" ? "done" : "learning",
          });
        }
        // done ticks from tiles (heatmap kanji etc.) flow in here too
        pushDone(doneList);
      } else if (g.kind === "story") {
        for (const id of progress.storiesRead) {
          if (seen.has(id)) continue;
          seen.add(id);
          const resolved = labels[`story:${id}`];
          completed.push({ id, label: resolved?.label ?? id, sub: resolved?.sub, state: "done" });
        }
        pushDone(doneList);
      } else {
        pushDone(doneList);
      }

      // mastered items first, then in-progress ones
      completed.sort((a, b) => (a.state === b.state ? 0 : a.state === "done" ? -1 : 1));

      const learningCount = completed.filter((e) => e.state === "learning").length;
      return { ...g, saved, completed, learningCount };
    });
  }, [marksList, doneList, progress.kanji, progress.vocab, progress.grammar, progress.storiesRead, labels]);

  const totalSaved = groups.reduce((n, g) => n + g.saved.length, 0);
  const totalDone = groups.reduce((n, g) => n + g.completed.length, 0);
  const totalAll = totalSaved + totalDone;

  /** Jump into the item's section — kanji/grammar/stories/reading/listening
      open the exact item too. setView must run first (it clears selections). */
  function openItem(view: ViewKey, kind: string, id: string) {
    setView(view);
    if (kind === "kanji") openKanji(id);
    else if (kind === "grammar") openGrammar(id);
    else if (kind === "story") openStory(id);
    else if (kind === "reading") openReading(id);
    else if (kind === "listening") openListening(id);
  }

  const visible = tab === "all" ? groups : groups.filter((g) => g.kind === tab);

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Saved & Completed"
        jp="保存・完了"
        icon={Layers}
        description="Your personal collection — everything you bookmarked or ticked as done, in the fixed order: Kanji, Vocabulary, Grammar, Reading, Listening, Stories. Tap a card to jump straight back to it."
        action={
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary">
              <Bookmark className="h-3.5 w-3.5 fill-current" /> {totalSaved} saved
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-matcha/30 bg-matcha/10 px-3.5 py-1.5 text-xs font-bold text-matcha">
              <BookOpenCheck className="h-3.5 w-3.5" /> {totalDone} completed
            </span>
          </div>
        }
      />

      {/* Category tabs — fixed order, never changes */}
      <div className="sticky top-14 z-10 -mx-1 flex gap-2 overflow-x-auto rounded-b-2xl bg-background/80 px-1 py-2 backdrop-blur-md scroll-pretty lg:top-[60px]">
        {groups.map((g) => {
          const Icon = g.icon;
          const active = tab === g.kind;
          const count = g.saved.length + g.completed.length;
          return (
            <button
              key={g.kind}
              type="button"
              onClick={() => setTab(g.kind)}
              aria-pressed={active}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:bg-accent"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {g.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] leading-none",
                  active ? "bg-primary-foreground/25" : "bg-accent text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setTab("all")}
          aria-pressed={tab === "all"}
          className={cn(
            "ml-auto flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
            tab === "all"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:bg-accent"
          )}
        >
          <Layers className="h-3.5 w-3.5" />
          All
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[10px] leading-none",
              tab === "all" ? "bg-primary-foreground/25" : "bg-accent text-muted-foreground"
            )}
          >
            {totalAll}
          </span>
        </button>
      </div>

      {totalAll === 0 && (
        <Card className="p-8 text-center">
          <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Inbox className="h-7 w-7" />
          </span>
          <h3 className="text-base font-bold text-foreground">Nothing saved or completed yet</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
            Tap the circle tick or the bookmark on any kanji, vocabulary word, grammar point,
            reading, listening item or story — everything you mark will be collected here in one
            clear place.
          </p>
          <Button className="mt-4" size="sm" onClick={() => setView("kanji")}>
            Start with Kanji <ChevronRight className="h-4 w-4" />
          </Button>
        </Card>
      )}

      {/* Groups in the fixed order */}
      <div className="space-y-4">
        {visible.map((g) => {
          const Icon = g.icon;
          const count = g.saved.length + g.completed.length;
          return (
            <section
              key={g.kind}
              className="overflow-hidden rounded-2xl border border-border shadow-sm"
              style={{ background: "color-mix(in srgb, var(--card) 88%, transparent)" }}
            >
              {/* Group header strip */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3"
                style={{ background: `color-mix(in srgb, ${g.tint} 10%, transparent)` }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{
                      background: `color-mix(in srgb, ${g.tint} 16%, transparent)`,
                      color: g.tint,
                    }}
                    aria-hidden
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="leading-tight">
                    <div className="flex items-baseline gap-2">
                      <h2 className="text-base font-bold text-foreground">{g.label}</h2>
                      <span className="jp text-xs text-muted-foreground">{g.jp}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">{g.hint}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                    <Bookmark className="h-3 w-3 fill-current" /> {g.saved.length} saved
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-matcha/10 px-2 py-1 text-[10px] font-bold text-matcha">
                    <BookOpenCheck className="h-3 w-3" />{" "}
                    {g.completed.filter((e) => e.state === "done").length} done
                  </span>
                  {g.learningCount > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-warm-yellow/10 px-2 py-1 text-[10px] font-bold text-warm-yellow">
                      <CircleDot className="h-3 w-3" /> {g.learningCount} learning
                    </span>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 px-2 text-[11px] text-muted-foreground"
                    onClick={() => setView(g.view)}
                  >
                    Go to {g.label} <ChevronRight className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Items */}
              {count === 0 ? (
                <p className="px-4 py-5 text-center text-xs text-muted-foreground">
                  Nothing here yet — {g.hint.charAt(0).toLowerCase() + g.hint.slice(1)}
                </p>
              ) : (
                <div className="space-y-4 p-4">
                  {g.saved.length > 0 && (
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                        <Bookmark className="h-3.5 w-3.5 fill-current" />
                        Saved for later <span className="jp font-medium normal-case text-muted-foreground">あとで見る</span>
                        <span className="text-muted-foreground">({g.saved.length})</span>
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {g.saved.map((e) => (
                          <EntryCard
                            key={`s-${e.id}`}
                            entry={e}
                            tint={g.tint}
                            mode="saved"
                            onOpen={() => openItem(g.view, g.kind, e.id)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  {g.completed.length > 0 && (
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-matcha">
                        <BookOpenCheck className="h-3.5 w-3.5" />
                        Completed &amp; mastered <span className="jp font-medium normal-case text-muted-foreground">完了</span>
                        <span className="text-muted-foreground">({g.completed.length})</span>
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {g.completed.map((e) => (
                          <EntryCard
                            key={`c-${e.id}`}
                            entry={e}
                            tint={g.tint}
                            mode="completed"
                            onOpen={() => openItem(g.view, g.kind, e.id)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
