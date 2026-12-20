"use client";

import { memo } from "react";
import {
  type KanjiWebEntry,
  type FreqSourceId,
  freqRank,
  getFreqCategory,
  FREQ_BG,
  FREQ_TEXT,
  JLPT_BORDER,
  JLPT_BG,
  JLPT_CHIP,
  JLPT_LABELS,
  gradeBorder,
  onDisplay,
  kunDisplay,
  hiraganaDisplay,
} from "@/lib/kanji-web/kanji-web";
import { cn } from "@/lib/utils";

export type BorderMode = "jlpt" | "grade" | "mastery";

/** Border class from Nikki's mastery state (study-status mode). */
export function masteryBorder(state: "new" | "learning" | "mastered"): string {
  if (state === "mastered") return "border-green-500";
  if (state === "learning") return "border-yellow-400";
  return "border-border";
}

interface KanjiTileProps {
  kanji: string;
  entry: KanjiWebEntry;
  source: FreqSourceId;
  borderMode: BorderMode;
  tileMode: "compact" | "expanded";
  masteryState: "new" | "learning" | "mastered";
  showKeyword: boolean;
  onHover: (kanji: string, el: HTMLElement) => void;
  onLeave: () => void;
  onOpen: (kanji: string) => void;
}

/**
 * One heatmap tile, sized up for readability: frequency fill + JLPT/grade/
 * mastery border, with the on/kun yomi readings shown right in the box and a
 * solid JLPT badge + level tint when the JLPT mode is active. Memoized —
 * every prop is stable across renders unless the data or mode changes.
 */
export const KanjiTile = memo(function KanjiTile({
  kanji,
  entry,
  source,
  borderMode,
  tileMode,
  masteryState,
  showKeyword,
  onHover,
  onLeave,
  onOpen,
}: KanjiTileProps) {
  const compact = tileMode === "compact";
  const category = getFreqCategory(freqRank(entry, source));
  const border =
    borderMode === "jlpt"
      ? JLPT_BORDER[entry.j]
      : borderMode === "grade"
        ? gradeBorder(entry.g)
        : masteryBorder(masteryState);

  const on = onDisplay(entry);
  const kun = kunDisplay(entry);
  // Furigana-style hiragana reading rendered on top of the glyph.
  const yomi = hiraganaDisplay(entry);
  // j is the direct N-number (5 = N5 … 1 = N1, 0 = not in JLPT).
  const jlptLabel = entry.j > 0 ? JLPT_LABELS[entry.j] : null;

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={`${kanji}, ${entry.kw}, ${entry.j ? `JLPT ${JLPT_LABELS[entry.j]}` : "not in JLPT"}, on ${entry.on || "none"}, kun ${entry.kun || "none"}`}
      onMouseEnter={(e) => onHover(kanji, e.currentTarget)}
      onMouseLeave={onLeave}
      onFocus={(e) => onHover(kanji, e.currentTarget)}
      onBlur={onLeave}
      onClick={() => onOpen(kanji)}
      className={cn(
        "jp group relative flex aspect-square select-none flex-col items-center justify-center overflow-hidden transition-all duration-150",
        compact
          ? "rounded-lg border-2 hover:z-10 hover:scale-[1.15] hover:shadow-md hover:shadow-black/20"
          : "rounded-xl border-[3px] hover:z-10 hover:scale-[1.1] hover:shadow-lg hover:shadow-black/20",
        "focus-visible:outline-none",
        border
      )}
      style={{
        backgroundColor:
          borderMode === "jlpt" ? JLPT_BG[entry.j] : FREQ_BG[category],
        // Level tints are light (16% wash over card) — dark text in JLPT
        // mode; the strong heat fill in grade/mastery modes keeps its own
        // readable text color (white once the fill is near-solid).
        color: borderMode === "jlpt" ? "var(--foreground)" : FREQ_TEXT[category],
      }}
    >
      {/* Solid JLPT badge in the corner */}
      {borderMode === "jlpt" && jlptLabel && (
        <span
          className={cn(
            "absolute rounded px-1 py-px font-bold leading-tight",
            compact ? "left-0.5 top-0.5 text-[8px]" : "left-1.5 top-1.5 text-[10px]",
            JLPT_CHIP[entry.j]
          )}
        >
          {jlptLabel}
        </span>
      )}

      {/* Furigana-style hiragana reading above the kanji */}
      {yomi && (
        <span
          className={cn(
            "relative w-full truncate px-1 text-center leading-none opacity-70",
            compact ? "text-[8px]" : "text-[11px]"
          )}
        >
          {yomi}
        </span>
      )}

      <span
        className={cn(
          "relative leading-none",
          compact ? (yomi ? "mt-px text-[1.5rem]" : "text-[1.5rem]") : yomi ? "mt-0.5 text-[3rem]" : "text-[3rem]"
        )}
      >
        {kanji}
      </span>

      {/* On / kun yomi readings inside the box (expanded tiles only) */}
      {!compact && (on || kun) && (
        <span className="relative mt-1 flex w-full flex-col gap-0.5 px-1.5">
          {on && (
            <span className="flex items-baseline gap-1 text-center">
              <span className="shrink-0 text-[8px] font-bold uppercase tracking-wider opacity-50">
                on
              </span>
              <span className="truncate text-[11px] leading-tight opacity-90">{on}</span>
            </span>
          )}
          {kun && (
            <span className="flex items-baseline gap-1 text-center">
              <span className="shrink-0 text-[8px] font-bold uppercase tracking-wider opacity-50">
                kun
              </span>
              <span className="truncate text-[11px] leading-tight opacity-90">{kun}</span>
            </span>
          )}
        </span>
      )}

      {showKeyword && !compact && (
        <span className="relative w-full truncate px-1.5 pt-1 text-center text-[11px] font-semibold leading-tight opacity-80">
          {entry.kw}
        </span>
      )}
      <span className="sr-only">{entry.kw}</span>
    </button>
  );
});
