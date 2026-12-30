"use client";

import { useMemo } from "react";
import {
  BadgeCheck,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { JLPTLevel, MasteryState } from "@/lib/types";
import { useProgress } from "@/lib/stores/progress-store";
import { useMarks, markKey, countBookmarks, type MarkKind } from "@/lib/stores/marks-store";

/**
 * The two learning actions shown on every item in every section:
 *
 * 1. Tick button  — "I'm learning this" (✓). For kanji/vocab/grammar it
 *    cycles the mastery state new → learning → mastered → new, so progress
 *    stats stay in sync. For stories it marks the story as read; for other
 *    content it toggles a done tick.
 * 2. Bookmark button — "save this for later".
 *
 * Every action flows into the activity store, so ticks and bookmarks fill
 * boxes in the profile contribution graph.
 */

export interface ItemActionProps {
  kind: MarkKind;
  id: string;
  /** Display label saved with the bookmark (word / title). */
  label: string;
  /** Optional second line saved with the bookmark (reading / meaning). */
  sub?: string;
  level?: JLPTLevel;
  /** For kanji/vocab/grammar: which mastery map drives the tick button. */
  masteryKind?: "kanji" | "vocab" | "grammar";
  className?: string;
}

const BTN =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all hover:bg-accent active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Stable empty map so the mastery selector never returns a fresh object
 *  (a new {} on every call would re-render the component forever). */
const EMPTY_MASTERY: Record<string, MasteryState> = {};

/** Tick + bookmark pair for kanji. Works for every kanji in the heatmap:
 *  curated (Nikki) kanji cycle the mastery system; heatmap-only kanji use
 *  the done mark keyed by the character itself.
 *
 *  mini       — tiny corner-icon sizes for heatmap tiles
 *  activeOnly — render nothing for untouched items (compact tiles stay clean) */
export function KanjiActions({
  char,
  nikkiId,
  keyword,
  meaning,
  level,
  className,
  compact,
  mini,
  activeOnly,
}: {
  char: string;
  /** Nikki-curated kanji id (mastery system) — omit for heatmap-only kanji. */
  nikkiId?: string;
  keyword?: string;
  meaning?: string;
  level?: JLPTLevel;
  className?: string;
  compact?: boolean;
  mini?: boolean;
  activeOnly?: boolean;
}) {
  const mastery = useProgress((s) => s.kanji);
  const cycleMastery = useProgress((s) => s.cycleMastery);
  const done = useMarks((s) => s.done);
  const bookmarks = useMarks((s) => s.bookmarks);
  const toggleDone = useMarks((s) => s.toggleDone);
  const toggleBookmark = useMarks((s) => s.toggleBookmark);

  const label = keyword || char;
  const saved = Boolean(bookmarks[markKey("kanji", char)]);

  const tick = nikkiId
    ? mastery[nikkiId] === "learning"
      ? "learning"
      : mastery[nikkiId] === "mastered"
        ? "done"
        : "none"
    : done[markKey("kanji", char)]
      ? "done"
      : "none";

  function onTick(e: React.MouseEvent) {
    e.stopPropagation();
    if (nikkiId) cycleMastery("kanji", nikkiId);
    else toggleDone({ kind: "kanji", id: char, label, sub: meaning, level });
  }

  const tickTitle =
    tick === "none"
      ? nikkiId
        ? "Mark as learning"
        : "Mark as done / learning"
      : tick === "learning"
        ? "Learning — click to mark mastered"
        : nikkiId
          ? "Mastered — click to reset"
          : "Done — click to unmark";

  const btnSize = mini ? "h-5 w-5" : compact ? "h-6 w-6" : "h-8 w-8";
  const iconSize = mini ? "h-3.5 w-3.5" : compact ? "h-4 w-4" : "h-5 w-5";
  const active = tick !== "none" || saved;

  // Compact tiles: keep them clean — show icons only once there's a state.
  if (activeOnly && !active) return null;

  return (
    <span className={cn("flex shrink-0 items-center gap-0", className)}>
      <button
        type="button"
        onClick={onTick}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-all active:scale-90",
          btnSize,
          mini ? "opacity-55 hover:opacity-100" : "hover:bg-accent",
          tick === "none" && "text-muted-foreground/40",
          tick === "learning" && "text-warm-yellow",
          tick === "done" && "text-matcha"
        )}
        aria-pressed={tick !== "none"}
        aria-label={`${tickTitle}: ${label}`}
        title={tickTitle}
      >
        {tick === "none" ? (
          <Circle className={iconSize} />
        ) : tick === "learning" ? (
          <CheckCircle2 className={iconSize} />
        ) : (
          <BadgeCheck className={iconSize} />
        )}
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleBookmark({ kind: "kanji", id: char, label, sub: meaning, level });
        }}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-all active:scale-90",
          btnSize,
          mini ? "opacity-55 hover:opacity-100" : "hover:bg-accent",
          saved ? "text-primary" : mini ? "text-muted-foreground/40" : "text-muted-foreground/50"
        )}
        aria-pressed={saved}
        aria-label={saved ? `Remove "${label}" from saved` : `Save "${label}" for later`}
        title={saved ? "Saved for later — click to remove" : "Save for later"}
      >
        {saved ? (
          <BookmarkCheck className={cn(iconSize, "fill-current")} />
        ) : (
          <Bookmark className={iconSize} />
        )}
      </button>
    </span>
  );
}

/** Big labeled Done + Saved buttons for detail sheets (kanji study card).
 *  Same state system as KanjiActions, but with visible text labels so the
 *  actions are obvious at a glance:
 *
 *  Done  — Not started → Learning (yellow) → Done (green), click cycles
 *  Saved — Save (ghost) ↔ Saved (filled primary) */
export function KanjiDoneSaveButtons({
  char,
  nikkiId,
  keyword,
  meaning,
  level,
  className,
}: {
  char: string;
  /** Nikki-curated kanji id (mastery system) — omit for heatmap-only kanji. */
  nikkiId?: string;
  keyword?: string;
  meaning?: string;
  level?: JLPTLevel;
  className?: string;
}) {
  const mastery = useProgress((s) => s.kanji);
  const cycleMastery = useProgress((s) => s.cycleMastery);
  const done = useMarks((s) => s.done);
  const bookmarks = useMarks((s) => s.bookmarks);
  const toggleDone = useMarks((s) => s.toggleDone);
  const toggleBookmark = useMarks((s) => s.toggleBookmark);

  const label = keyword || char;
  const saved = Boolean(bookmarks[markKey("kanji", char)]);

  const state = nikkiId
    ? mastery[nikkiId] === "learning"
      ? "learning"
      : mastery[nikkiId] === "mastered"
        ? "done"
        : "none"
    : done[markKey("kanji", char)]
      ? "done"
      : "none";

  function onDone(e: React.MouseEvent) {
    e.stopPropagation();
    if (nikkiId) cycleMastery("kanji", nikkiId);
    else toggleDone({ kind: "kanji", id: char, label, sub: meaning, level });
  }

  const doneBtn =
    state === "none"
      ? {
          label: "Mark done",
          icon: <Circle className="h-4 w-4" />,
          cls: "border-border bg-muted/50 text-foreground/75 hover:bg-muted hover:text-foreground",
          title: nikkiId
            ? "Mark as learning — click again when mastered"
            : "Mark this kanji as done",
        }
      : state === "learning"
        ? {
            label: "Learning",
            icon: <CheckCircle2 className="h-4 w-4" />,
            cls: "border-warm-yellow/70 bg-warm-yellow/25 text-yellow-900 dark:text-warm-yellow",
            title: "Learning — click to mark mastered",
          }
        : {
            label: "Done",
            icon: <BadgeCheck className="h-4 w-4" />,
            cls: "border-matcha/70 bg-matcha/25 text-green-900 dark:text-matcha",
            title: nikkiId ? "Mastered — click to reset" : "Done — click to unmark",
          };

  const saveBtn = saved
    ? {
        label: "Saved",
        icon: <BookmarkCheck className="h-4 w-4 fill-current" />,
        cls: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        title: "Saved for later — click to remove",
      }
    : {
        label: "Save",
        icon: <Bookmark className="h-4 w-4" />,
        cls: "border-border bg-muted/50 text-foreground/75 hover:bg-muted hover:text-foreground",
        title: "Save for later",
      };

  return (
    <span className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      <button
        type="button"
        onClick={onDone}
        aria-pressed={state !== "none"}
        aria-label={`${doneBtn.title}: ${label}`}
        title={doneBtn.title}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition-all active:scale-95",
          doneBtn.cls
        )}
      >
        {doneBtn.icon}
        {doneBtn.label}
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleBookmark({ kind: "kanji", id: char, label, sub: meaning, level });
        }}
        aria-pressed={saved}
        aria-label={saved ? `Remove "${label}" from saved` : `Save "${label}" for later`}
        title={saveBtn.title}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition-all active:scale-95",
          saveBtn.cls
        )}
      >
        {saveBtn.icon}
        {saveBtn.label}
      </button>
    </span>
  );
}

/** Standalone bookmark button — used in detail views too. */
export function BookmarkButton({ kind, id, label, sub, level, className, compact }: ItemActionProps & { compact?: boolean }) {
  const bookmarks = useMarks((s) => s.bookmarks);
  const toggleBookmark = useMarks((s) => s.toggleBookmark);
  const saved = Boolean(bookmarks[markKey(kind, id)]);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleBookmark({ kind, id, label, sub, level });
      }}
      className={cn(
        BTN,
        saved ? "text-primary" : "text-muted-foreground/50",
        compact && "h-6 w-6",
        className,
      )}
      aria-pressed={saved}
      aria-label={saved ? `Remove "${label}" from saved` : `Save "${label}" for later`}
      title={saved ? "Saved for later — click to remove" : "Save for later"}
    >
      {saved ? (
        <BookmarkCheck className={cn("h-5 w-5 fill-current", compact && "h-4 w-4")} />
      ) : (
        <Bookmark className={cn("h-5 w-5", compact && "h-4 w-4")} />
      )}
    </button>
  );
}

/** Tick + bookmark pair for list rows and cards. */
export function ItemActionButtons(props: ItemActionProps) {
  const { kind, id, label, sub, level, masteryKind, className } = props;

  const mastery = useProgress((s) =>
    masteryKind ? s[masteryKind] : EMPTY_MASTERY,
  );
  const cycleMastery = useProgress((s) => s.cycleMastery);
  const storiesRead = useProgress((s) => s.storiesRead);
  const markStoryRead = useProgress((s) => s.markStoryRead);
  const done = useMarks((s) => s.done);
  const toggleDone = useMarks((s) => s.toggleDone);

  // "none" = unticked · "learning" = yellow tick · "done" = green double-check
  const tick = useMemo<"none" | "learning" | "done">(() => {
    if (masteryKind) {
      const st = mastery[id];
      if (st === "learning") return "learning";
      if (st === "mastered") return "done";
      return "none";
    }
    if (kind === "story") return storiesRead.includes(id) ? "done" : "none";
    return done[markKey(kind, id)] ? "done" : "none";
  }, [masteryKind, mastery, id, kind, storiesRead, done]);

  function onTick() {
    if (masteryKind) {
      cycleMastery(masteryKind, id);
      return;
    }
    if (kind === "story") {
      markStoryRead(id);
      return;
    }
    toggleDone({ kind, id, label, sub, level });
  }

  const tickTitle =
    masteryKind && tick === "none"
      ? "Mark as learning"
      : masteryKind && tick === "learning"
        ? "Learning — click to mark mastered"
        : masteryKind
          ? "Mastered — click to reset"
          : tick === "none"
            ? kind === "story"
              ? "Mark as read"
              : "Mark as done"
            : kind === "story"
              ? "Read — click to unmark"
              : "Done — click to unmark";

  return (
    <span className={cn("flex shrink-0 items-center gap-0.5", className)}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onTick();
        }}
        className={cn(
          BTN,
          tick === "none" && "text-muted-foreground/40",
          tick === "learning" && "text-warm-yellow",
          tick === "done" && "text-matcha",
        )}
        aria-pressed={tick !== "none"}
        aria-label={`${tickTitle}: ${label}`}
        title={tickTitle}
      >
        {tick === "none" ? (
          <Circle className="h-5 w-5" />
        ) : tick === "learning" ? (
          <CheckCircle2 className="h-5 w-5" />
        ) : (
          <BadgeCheck className="h-5 w-5" />
        )}
      </button>
      <BookmarkButton {...props} />
    </span>
  );
}

/** "Saved (n)" filter chip — styled like the outline level filters. */
export function SavedFilterChip({
  kind,
  active,
  onToggle,
}: {
  kind: MarkKind;
  active: boolean;
  onToggle: () => void;
}) {
  const bookmarks = useMarks((s) => s.bookmarks);
  const count = useMemo(() => countBookmarks(bookmarks, kind), [bookmarks, kind]);
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      title="Show only saved items"
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input bg-background hover:bg-accent hover:text-foreground",
      )}
    >
      <Bookmark className={cn("h-3.5 w-3.5", active && "fill-current")} />
      Saved{count > 0 && <span className="tabular-nums">({count})</span>}
    </button>
  );
}
