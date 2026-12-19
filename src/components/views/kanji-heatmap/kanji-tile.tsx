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
  gradeBorder,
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
  masteryState: "new" | "learning" | "mastered";
  showKeyword: boolean;
  onHover: (kanji: string, el: HTMLElement) => void;
  onLeave: () => void;
  onOpen: (kanji: string) => void;
}

/**
 * One heatmap tile: frequency fill + JLPT/grade/mastery border, in the
 * compact single-kanji style of the kanji-heatmap project. Memoized —
 * every prop is stable across renders unless the data or mode changes.
 */
export const KanjiTile = memo(function KanjiTile({
  kanji,
  entry,
  source,
  borderMode,
  masteryState,
  showKeyword,
  onHover,
  onLeave,
  onOpen,
}: KanjiTileProps) {
  const category = getFreqCategory(freqRank(entry, source));
  const border =
    borderMode === "jlpt"
      ? JLPT_BORDER[entry.j]
      : borderMode === "grade"
        ? gradeBorder(entry.g)
        : masteryBorder(masteryState);

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={`${kanji}, ${entry.kw}, ${entry.j ? `JLPT N${6 - entry.j}` : "not in JLPT"}`}
      onMouseEnter={(e) => onHover(kanji, e.currentTarget)}
      onMouseLeave={onLeave}
      onFocus={(e) => onHover(kanji, e.currentTarget)}
      onBlur={onLeave}
      onClick={() => onOpen(kanji)}
      className={cn(
        "jp group relative flex aspect-square select-none flex-col items-center justify-center overflow-hidden rounded-xl border-4 transition-all duration-150",
        "hover:z-10 hover:scale-[1.12] hover:shadow-lg hover:shadow-black/20 focus-visible:outline-none",
        border
      )}
      style={{ backgroundColor: FREQ_BG[category], color: FREQ_TEXT[category] }}
    >
      <span className="text-[min(4.2vw,2rem)] leading-none md:text-[1.7rem]">
        {kanji}
      </span>
      {showKeyword && (
        <span className="w-full truncate px-0.5 pt-0.5 text-center text-[9px] font-semibold leading-tight opacity-80">
          {entry.kw}
        </span>
      )}
      <span className="sr-only">{entry.kw}</span>
    </button>
  );
});
