"use client";

import {
  FREQ_SOURCES,
  type FreqSourceId,
  JLPT_DOT,
  JLPT_LABELS,
} from "@/lib/kanji-web/kanji-web";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type SortKey =
  | "frequency"
  | "strokes"
  | "grade"
  | "jlpt"
  | "wk"
  | "rtk"
  | "kklc"
  | "keyword";

export const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "frequency", label: "Frequency" },
  { id: "strokes", label: "Stroke Count" },
  { id: "grade", label: "Jouyou Grade" },
  { id: "jlpt", label: "JLPT Level" },
  { id: "wk", label: "Wanikani Level" },
  { id: "rtk", label: "RTK Index" },
  { id: "kklc", label: "KKLC Index" },
  { id: "keyword", label: "Keyword (A-Z)" },
];

export interface KanjiFilters {
  strokes: [number, number];
  jlpt: Set<KanjiWebEntryJ>; // which JLPT levels are visible
  freqRange: [number, number];
}

type KanjiWebEntryJ = 0 | 1 | 2 | 3 | 4 | 5;

interface FilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sortPrimary: SortKey;
  sortSecondary: SortKey;
  onSortChange: (which: "primary" | "secondary", key: SortKey) => void;
  strokes: [number, number];
  onStrokesChange: (v: [number, number]) => void;
  maxStrokes: number;
  jlpt: Set<KanjiWebEntryJ>;
  onJlptToggle: (j: KanjiWebEntryJ) => void;
  freqRange: [number, number];
  onFreqRangeChange: (v: [number, number]) => void;
  freqSource: FreqSourceId;
  matchCount: number;
  totalCount: number;
  onApply: () => void;
  onReset: () => void;
}

const ALL_J: KanjiWebEntryJ[] = [5, 4, 3, 2, 1, 0];

export function KanjiFilterDialog({
  open,
  onOpenChange,
  sortPrimary,
  sortSecondary,
  onSortChange,
  strokes,
  onStrokesChange,
  maxStrokes,
  jlpt,
  onJlptToggle,
  freqRange,
  onFreqRangeChange,
  freqSource,
  matchCount,
  totalCount,
  onApply,
  onReset,
}: FilterDialogProps) {
  const label = (k: SortKey) => SORT_OPTIONS.find((o) => o.id === k)?.label ?? k;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] w-[min(720px,94vw)] overflow-y-auto scroll-pretty">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Sorting and Filtering Settings
          </DialogTitle>
          <DialogDescription className="sr-only">
            Sort and filter the kanji heatmap
          </DialogDescription>
        </DialogHeader>

        {/* Sort order */}
        <section className="space-y-3">
          <h3 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-muted-foreground">
            <ArrowUpDown className="h-4 w-4" /> Sort Order
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">Primary</label>
              <Select value={sortPrimary} onValueChange={(v) => onSortChange("primary", v as SortKey)}>
                <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                <SelectContent className="max-h-64">
                  {SORT_OPTIONS.map((o) => (
                    <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">Secondary</label>
              <Select value={sortSecondary} onValueChange={(v) => onSortChange("secondary", v as SortKey)}>
                <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                <SelectContent className="max-h-64">
                  {SORT_OPTIONS.map((o) => (
                    <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Order by <span className="rounded-md bg-muted px-1.5 py-0.5 font-semibold text-foreground">{label(sortPrimary)}</span>{" "}
            then by <span className="rounded-md bg-muted px-1.5 py-0.5 font-semibold text-foreground">{label(sortSecondary)}</span>
          </p>
        </section>

        <hr className="border-border" />

        {/* Filters */}
        <section className="space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Filters
          </h3>

          {/* Stroke count */}
          <div>
            <label className="mb-2 block text-xs font-medium text-muted-foreground">
              Stroke Count: <span className="font-bold text-foreground">{strokes[0]}</span> –{" "}
              <span className="font-bold text-foreground">{strokes[1]}</span>
            </label>
            <Slider
              value={strokes}
              min={1}
              max={maxStrokes}
              step={1}
              minStepsBetweenThumbs={1}
              onValueChange={(v) => onStrokesChange([v[0], v[1]] as [number, number])}
            />
          </div>

          {/* JLPT chips */}
          <div>
            <label className="mb-2 block text-xs font-medium text-muted-foreground">JLPT</label>
            <div className="flex flex-wrap gap-2">
              {ALL_J.map((j) => {
                const active = jlpt.has(j);
                return (
                  <button
                    key={j}
                    type="button"
                    onClick={() => onJlptToggle(j)}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all",
                      active
                        ? "border-primary/60 bg-primary/10 text-foreground"
                        : "border-border bg-muted/40 text-muted-foreground line-through opacity-60"
                    )}
                  >
                    <span className={cn("h-2.5 w-2.5 rounded-full", JLPT_DOT[j])} aria-hidden />
                    {JLPT_LABELS[j]}
                    <X className={cn("h-3 w-3 transition-opacity", active ? "opacity-40" : "opacity-0")} aria-hidden />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frequency ranking */}
          <div>
            <label className="mb-2 block text-xs font-medium text-muted-foreground">
              Frequency Ranking{" "}
              <span className="text-[10px] uppercase">({FREQ_SOURCES[freqSource].label})</span>:{" "}
              <span className="font-bold text-foreground">{freqRange[0]}</span> –{" "}
              <span className="font-bold text-foreground">{freqRange[1]}</span>
            </label>
            <Slider
              value={freqRange}
              min={1}
              max={2500}
              step={1}
              minStepsBetweenThumbs={1}
              onValueChange={(v) => onFreqRangeChange([v[0], v[1]] as [number, number])}
            />
            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
              Kanji with no rank in the selected frequency source are hidden while this
              filter is narrower than the full 1–2500 range.
            </p>
          </div>
        </section>

        <hr className="border-border" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" size="sm" onClick={onReset}>
            Reset all
          </Button>
          <p className="text-xs text-muted-foreground">
            A total of{" "}
            <span className="font-bold text-foreground">{matchCount}</span> of{" "}
            <span className="font-bold text-foreground">{totalCount}</span> kanji match
            your applied filters.
          </p>
          <Button onClick={onApply} className="min-w-24">
            Apply
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
