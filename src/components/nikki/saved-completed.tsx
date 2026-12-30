"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  BadgeCheck,
  ChevronDown,
  Layers,
  BookOpenCheck,
  CircleDot,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useMarks, type MarkItem } from "@/lib/stores/marks-store";
import { useProgress } from "@/lib/stores/progress-store";
import { useNav } from "@/lib/stores/nav-store";
import type { ViewKey } from "@/lib/types";

/**
 * "Saved & Completed" box for the account page.
 *
 * Everything the learner ticked (complete / mastered) or bookmarked
 * (save-for-later), arranged in the fixed order:
 *   Kanji → Vocabulary → Grammar → Reading → Listening → Stories
 * (Culture topics — which are bookmarkable too — come after Stories so
 * nothing is lost.)
 *
 * Labels for bookmarks/done ticks come from the mark itself (saved at
 * click time). Labels for mastery ids and stories are resolved lazily via
 * dynamic imports so the account view never pulls the study datasets into
 * the main bundle.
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
}

const GROUPS: Group[] = [
  { kind: "kanji", label: "Kanji", jp: "漢字", view: "kanji", tint: "var(--sakura)" },
  { kind: "vocab", label: "Vocabulary", jp: "語彙", view: "vocab", tint: "var(--matcha)" },
  { kind: "grammar", label: "Grammar", jp: "文法", view: "grammar", tint: "var(--indigo-deep)" },
  { kind: "reading", label: "Reading", jp: "読解", view: "reading", tint: "var(--warm-yellow)" },
  { kind: "listening", label: "Listening", jp: "聴解", view: "listening", tint: "var(--soft-purple)" },
  { kind: "story", label: "Stories", jp: "物語", view: "stories", tint: "var(--coral)" },
  { kind: "culture", label: "Culture", jp: "文化", view: "culture", tint: "var(--indigo-deep)" },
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
      try {
        if (ids.kanji.length > 0) {
          const { kanjiData } = await import("@/lib/data/kanji");
          const byId = new Map(kanjiData.map((k) => [k.id, k]));
          for (const id of ids.kanji) {
            const k = byId.get(id);
            out[`kanji:${id}`] = k
              ? { label: k.char, sub: k.meaning[0] }
              : { label: id };
          }
        }
        if (ids.vocab.length > 0) {
          const { vocabData } = await import("@/lib/data/vocab");
          const byId = new Map(vocabData.map((v) => [v.id, v]));
          for (const id of ids.vocab) {
            const v = byId.get(id);
            out[`vocab:${id}`] = v
              ? { label: v.word, sub: v.meaning }
              : { label: id };
          }
        }
        if (ids.grammar.length > 0) {
          const { grammarData } = await import("@/lib/data/grammar");
          const byId = new Map(grammarData.map((g) => [g.id, g]));
          for (const id of ids.grammar) {
            const g = byId.get(id);
            out[`grammar:${id}`] = g
              ? { label: g.point, sub: g.meaning }
              : { label: id };
          }
        }
        if (ids.story.length > 0) {
          const { storiesData } = await import("@/lib/data/stories");
          const byId = new Map(storiesData.map((s) => [s.id, s]));
          for (const id of ids.story) {
            const s = byId.get(id);
            out[`story:${id}`] = s ? { label: s.title, sub: s.titleReading } : { label: id };
          }
        }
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

function EntryChip({
  entry,
  tint,
  onClick,
}: {
  entry: Entry;
  tint: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex max-w-full items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-left transition-colors hover:border-primary/40 hover:bg-accent/40"
      title={entry.sub || entry.label}
    >
      {entry.state === "done" ? (
        <BadgeCheck className="h-4 w-4 shrink-0" style={{ color: tint }} />
      ) : (
        <CircleDot className="h-4 w-4 shrink-0 text-warm-yellow" />
      )}
      <span className="min-w-0">
        <span className="block truncate text-xs font-semibold text-foreground">
          {entry.label}
        </span>
        {entry.sub && (
          <span className="block truncate text-[10px] text-muted-foreground">{entry.sub}</span>
        )}
      </span>
    </button>
  );
}

export function SavedCompletedCard() {
  const marks = useMarks();
  const progress = useProgress();
  const setView = useNav((s) => s.setView);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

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

      const learningCount = completed.filter((e) => e.state === "learning").length;
      return { ...g, saved, completed, learningCount };
    });
  }, [marksList, doneList, progress.kanji, progress.vocab, progress.grammar, progress.storiesRead, labels]);

  const totalSaved = groups.reduce((n, g) => n + g.saved.length, 0);
  const totalDone = groups.reduce((n, g) => n + g.completed.length, 0);

  function toggle(kind: string) {
    setOpenGroups((s) => ({ ...s, [kind]: !s[kind] }));
  }

  return (
    <Card className="p-5">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Layers className="h-4 w-4 text-primary" /> Saved &amp; Completed
          <span className="jp font-normal text-muted-foreground">保存・完了</span>
        </h3>
        <div className="flex items-center gap-2 text-[10px] font-semibold">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-primary">
            <Bookmark className="h-3 w-3" /> {totalSaved} saved
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-matcha/10 px-2 py-0.5 text-matcha">
            <BookOpenCheck className="h-3 w-3" /> {totalDone} completed
          </span>
        </div>
      </div>
      <p className="mb-3 text-xs text-muted-foreground">
        Everything you ticked as learning/mastered or saved for later — ordered Kanji, Vocabulary,
        Grammar, Reading, Listening, Stories. Tap any chip to jump to its section.
      </p>

      <div className="space-y-2">
        {groups.map((g) => {
          const hasAnything = g.saved.length + g.completed.length > 0;
          const open = openGroups[g.kind] ?? false;
          return (
            <div key={g.kind} className="overflow-hidden rounded-xl border border-border">
              <button
                type="button"
                onClick={() => hasAnything && toggle(g.kind)}
                aria-expanded={open}
                className={cn(
                  "flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors",
                  hasAnything ? "hover:bg-accent/40" : "opacity-60"
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: g.tint }}
                    aria-hidden
                  />
                  <span className="text-xs font-bold text-foreground">{g.label}</span>
                  <span className="jp text-[10px] text-muted-foreground">{g.jp}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {g.saved.length > 0 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      <Bookmark className="h-2.5 w-2.5" /> {g.saved.length}
                    </span>
                  )}
                  {g.completed.filter((e) => e.state === "done").length > 0 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-matcha/10 px-1.5 py-0.5 text-[10px] font-bold text-matcha">
                      <BookOpenCheck className="h-2.5 w-2.5" />
                      {g.completed.filter((e) => e.state === "done").length}
                    </span>
                  )}
                  {g.learningCount > 0 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-warm-yellow/10 px-1.5 py-0.5 text-[10px] font-bold text-warm-yellow">
                      {g.learningCount} learning
                    </span>
                  )}
                  {hasAnything && (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-muted-foreground transition-transform",
                        open && "rotate-180"
                      )}
                    />
                  )}
                </span>
              </button>

              {open && hasAnything && (
                <div className="border-t border-border bg-card/60 p-3">
                  {g.saved.length > 0 && (
                    <>
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                        Saved for later
                      </p>
                      <div className="mb-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                        {g.saved.map((e) => (
                          <EntryChip
                            key={`s-${e.id}`}
                            entry={e}
                            tint={g.tint}
                            onClick={() => setView(g.view)}
                          />
                        ))}
                      </div>
                    </>
                  )}
                  {g.completed.length > 0 && (
                    <>
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-matcha">
                        Completed / Mastered
                      </p>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                        {g.completed.map((e) => (
                          <EntryChip
                            key={`c-${e.id}`}
                            entry={e}
                            tint={g.tint}
                            onClick={() => setView(g.view)}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {totalSaved + totalDone === 0 && (
        <p className="mt-3 rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          Nothing saved or completed yet — tap the circle tick or the bookmark on any kanji,
          vocabulary word, grammar point, reading, listening item or story and it will show up here.
        </p>
      )}
    </Card>
  );
}
