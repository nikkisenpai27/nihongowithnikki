"use client";

import { memo, useEffect, useRef, useState } from "react";
import {
  type KanjiWebEntry,
  type FreqSourceId,
  FREQ_SOURCES,
  freqRank,
  JLPT_LABELS,
  JLPT_DOT,
} from "@/lib/kanji-web/kanji-web";
import { cn } from "@/lib/utils";

/**
 * Hover popup, ported from the kanji-heatmap hover card: big kanji with its
 * keyword, the first two sample words as mini cards (word + reading +
 * meaning), JLPT badge, frequency chips and the RTK-style parts breakdown
 * (羊 + 我 = 義). Rendered as a fixed-position card near the hovered tile.
 */

const POPUP_W = 430;
const MARGIN = 12;

interface KanjiHoverPopupProps {
  kanji: string;
  entry: KanjiWebEntry;
  source: FreqSourceId;
  anchor: { left: number; top: number; width: number; height: number };
}

/** Places the popup beside the anchor tile, clamped to the viewport. */
function popupStyle(anchor: {
  left: number;
  top: number;
  width: number;
  height: number;
}): React.CSSProperties {
  const width = Math.min(POPUP_W, (typeof window !== "undefined" ? window.innerWidth : POPUP_W) - MARGIN * 2);
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  // Prefer the right side of the tile; flip left when it would overflow.
  let left = anchor.left + anchor.width + 10;
  if (left + width > vw - MARGIN) left = anchor.left - width - 10;
  if (left < MARGIN) left = MARGIN;

  let top = anchor.top - 8;
  const maxTop = vh - 340;
  if (top > maxTop) top = Math.max(MARGIN, maxTop);
  if (top < MARGIN) top = MARGIN;

  return { left, top, width };
}

/** Frequency chip: coloured dot + "Netflix~ 419". */
function FreqChip({ label, rank }: { label: string; rank: number | null }) {
  if (rank == null) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
      {label}~ {rank}
    </span>
  );
}

/** Parts breakdown: 羊 + 我 = [義] — each part in a dashed circle. */
function PartsBreakdown({
  kanji,
  parts,
}: {
  kanji: string;
  parts?: [string, string];
}) {
  if (!parts) return null;
  return (
    <div className="flex items-center justify-center gap-1.5 border-t border-dashed border-border pt-2">
      {[parts[0], parts[1]].map((p, i) => (
        <span key={i} className="contents">
          {i > 0 && <span className="text-xs text-muted-foreground">+</span>}
          <span className="jp flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-border text-lg leading-none">
            {p}
          </span>
        </span>
      ))}
      <span className="ml-1 text-xs text-muted-foreground">=</span>
      <span
        className={cn(
          "jp flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary text-xl leading-none text-primary"
        )}
      >
        {kanji}
      </span>
    </div>
  );
}

/** One sample word card: reading above the word, meaning below. */
function WordCard({
  word,
  reading,
  meaning,
  kanji,
}: {
  word: string;
  reading: string;
  meaning: string;
  kanji: string;
}) {
  return (
    <div className="min-w-0 border-b border-border/60 py-1.5 last:border-0">
      <p className="truncate text-base font-bold leading-tight">
        <span className="jp">{word}</span>
        {reading && (
          <span className="jp ml-1.5 align-middle text-[11px] font-medium text-muted-foreground">
            {reading}
          </span>
        )}
      </p>
      {meaning && (
        <p className="truncate text-[11px] text-muted-foreground" title={meaning}>
          {meaning}
        </p>
      )}
      {/* subtly mark the kanji inside the word */}
      <span className="sr-only">contains {kanji}</span>
    </div>
  );
}

export const KanjiHoverPopup = memo(function KanjiHoverPopup({
  kanji,
  entry,
  source,
  anchor,
}: KanjiHoverPopupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>(() => popupStyle(anchor));

  // Re-clamp after mount once the real popup height is known.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    let { left, top } = { left: parseFloat(String(style.left)), top: parseFloat(String(style.top)) };
    if (top + rect.height > vh - MARGIN) top = Math.max(MARGIN, vh - rect.height - MARGIN);
    if (left + rect.width > vw - MARGIN) left = Math.max(MARGIN, vw - rect.width - MARGIN);
    setStyle((s) => ({ ...s, left, top }));
  }, [kanji]);

  const words = (entry.w ?? []).slice(0, 2);
  const otherSources = FREQ_SOURCES.filter((s) => s.id !== source).slice(0, 5);

  return (
    <div
      ref={ref}
      role="tooltip"
      className="pointer-events-none fixed z-50 animate-in fade-in zoom-in-95 rounded-2xl border-2 border-border bg-card p-4 shadow-2xl duration-150"
      style={style}
    >
      <div className="flex gap-4">
        {/* Left: big kanji + keyword */}
        <div className="flex shrink-0 flex-col items-center">
          <div className="rounded-2xl border-2 border-dashed border-border px-4 pb-2 pt-3">
            <span className="jp block text-7xl leading-none">{kanji}</span>
          </div>
          <p className="mt-2 max-w-[150px] text-center text-sm font-bold uppercase tracking-wide">
            {entry.kw}
          </p>
        </div>

        {/* Right: sample words */}
        <div className="min-w-0 flex-1">
          {words.length > 0 ? (
            words.map(([w, r, m], i) => (
              <WordCard key={i} word={w} reading={r} meaning={m} kanji={kanji} />
            ))
          ) : (
            <p className="py-2 text-xs text-muted-foreground">
              {entry.on || entry.kun ? (
                <>
                  on: <span className="jp">{entry.on || "—"}</span>
                  <br />
                  kun: <span className="jp">{entry.kun.replace(/\./g, "") || "—"}</span>
                </>
              ) : (
                "No sample words available"
              )}
            </p>
          )}
        </div>
      </div>

      {/* Badges: JLPT + frequency ranks */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 border-t border-dashed border-border pt-2.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-foreground">
          <span className={cn("h-2 w-2 rounded-full", JLPT_DOT[entry.j])} aria-hidden />
          {JLPT_LABELS[entry.j]}
        </span>
        <FreqChip label={FREQ_SOURCES[source].label} rank={freqRank(entry, source)} />
        {otherSources.map((s) => (
          <FreqChip key={s.id} label={s.label} rank={freqRank(entry, s.id)} />
        ))}
      </div>

      {/* Parts */}
      <div className="mt-2">
        <PartsBreakdown kanji={kanji} parts={entry.p} />
      </div>
    </div>
  );
});
