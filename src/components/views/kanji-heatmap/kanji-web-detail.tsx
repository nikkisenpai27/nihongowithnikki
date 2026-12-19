"use client";

import {
  type KanjiWebEntry,
  type FreqSourceId,
  FREQ_SOURCES,
  freqRank,
  getFreqCategory,
  JLPT_DOT,
  JLPT_LABELS,
  gradeLabel,
} from "@/lib/kanji-web/kanji-web";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/**
 * Detail sheet for kanji that only exist in the imported heatmap dataset
 * (Nikki's curated set covers JLPT N5–N1). Ported from the kanji-heatmap
 * kanji-details drawer: big kanji, readings, study-index badges, parts and
 * frequency ranks with bars.
 */
export function KanjiWebDetail({
  kanji,
  entry,
  source,
  open,
  onOpenChange,
}: {
  kanji: string;
  entry: KanjiWebEntry;
  source: FreqSourceId;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const ranks = FREQ_SOURCES.map((s) => ({
    label: s.label,
    rank: freqRank(entry, s.id),
  })).filter((r) => r.rank != null) as { label: string; rank: number }[];

  const maxRank = Math.max(...ranks.map((r) => r.rank), 2500);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] w-[min(560px,94vw)] overflow-y-auto scroll-pretty">
        <DialogHeader>
          <DialogTitle className="sr-only">Kanji {kanji}</DialogTitle>
          <DialogDescription className="sr-only">
            Details for {kanji} ({entry.kw})
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-4">
          {/* Left: kanji */}
          <div className="flex w-44 shrink-0 flex-col items-center gap-2">
            <div className="rounded-3xl border-2 border-dashed border-border px-4 py-3">
              <span className="jp block text-7xl leading-none">{kanji}</span>
            </div>
            <p className="text-center text-sm font-bold uppercase tracking-wide text-foreground">
              {entry.kw}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                <span className={cn("h-2 w-2 rounded-full", JLPT_DOT[entry.j])} aria-hidden />
                {JLPT_LABELS[entry.j]}
              </span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                {gradeLabel(entry.g)}
              </span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                Strokes {entry.st}
              </span>
              {entry.wk > 0 && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                  WK {entry.wk}
                </span>
              )}
              {entry.rtk > 0 && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                  RTK {entry.rtk}
                </span>
              )}
              {entry.kklc > 0 && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold">
                  KKLC {entry.kklc}
                </span>
              )}
            </div>
          </div>

          {/* Right: readings + words */}
          <div className="min-w-0 flex-1 space-y-3">
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <p className="text-xs">
                <span className="font-semibold text-muted-foreground">On</span>{" "}
                <span className="jp text-sm">{entry.on || "—"}</span>
              </p>
              <p className="mt-1 text-xs">
                <span className="font-semibold text-muted-foreground">Kun</span>{" "}
                <span className="jp text-sm">{entry.kun.replace(/\./g, "") || "—"}</span>
              </p>
            </div>

            {entry.p && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Parts:</span>
                {entry.p.map((p, i) => (
                  <span key={i} className="contents">
                    {i > 0 && <span className="text-xs text-muted-foreground">+</span>}
                    <span className="jp flex h-8 w-8 items-center justify-center rounded-full border-2 border-dashed border-border text-base">
                      {p}
                    </span>
                  </span>
                ))}
                <span className="text-xs text-muted-foreground">=</span>
                <span className="jp flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary text-lg text-primary">
                  {kanji}
                </span>
              </div>
            )}

            {entry.w && entry.w.length > 0 && (
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Sample words
                </p>
                {entry.w.map(([w, r, m], i) => (
                  <div key={i} className="rounded-lg border border-border/60 px-3 py-1.5">
                    <p className="text-sm font-bold">
                      <span className="jp">{w}</span>{" "}
                      <span className="jp text-xs font-medium text-muted-foreground">{r}</span>
                    </p>
                    {m && <p className="text-[11px] text-muted-foreground">{m}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Frequency ranks */}
        {ranks.length > 0 && (
          <div className="space-y-1.5 border-t border-border pt-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Frequency ranks
            </p>
            {ranks.map((r) => {
              const cat = getFreqCategory(r.rank);
              return (
                <div key={r.label} className="flex items-center gap-2">
                  <span className="w-28 shrink-0 truncate text-xs text-muted-foreground">
                    {r.label}
                  </span>
                  <span className="w-12 shrink-0 text-right text-xs font-semibold">
                    #{r.rank}
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.max(3, 100 - (r.rank / maxRank) * 100)}%`,
                        backgroundColor: cat === 0 ? "var(--muted-foreground)" : `color-mix(in srgb, var(--primary) ${cat * 25 + 15}%, var(--muted-foreground))`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <p className="pt-1 text-[10px] text-muted-foreground">
              Selected source: {FREQ_SOURCES[source].label}. Shorter bar = more common.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
