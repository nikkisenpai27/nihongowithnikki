"use client";

import {
  FREQ_SOURCES,
  type FreqSourceId,
  FREQ_BG,
  JLPT_BG,
  JLPT_DOT,
  JLPT_LABELS,
  gradeBorder,
  gradeLabel,
} from "@/lib/kanji-web/kanji-web";
import type { BorderMode } from "./kanji-tile";
import { masteryBorder } from "./kanji-tile";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const ALL_J = [5, 4, 3, 2, 1, 0] as const;
const GRADES = [1, 2, 3, 4, 5, 6, 9, 0] as const;

interface KanjiLegendProps {
  borderMode: BorderMode;
  onBorderModeChange: (m: BorderMode) => void;
  freqSource: FreqSourceId;
  onFreqSourceChange: (s: FreqSourceId) => void;
}

function Swatch({ className }: { className: string }) {
  return (
    <span
      className={cn("inline-block h-3.5 w-3.5 rounded-full border border-border/60", className)}
      aria-hidden
    />
  );
}

function BgSwatch({ category }: { category: 0 | 1 | 2 | 3 | 4 }) {
  return (
    <span
      className="inline-block h-4 w-6 rounded-md border border-border/60"
      style={{ backgroundColor: FREQ_BG[category] }}
      aria-hidden
    />
  );
}

/** Swatch for an arbitrary CSS color (used for the JLPT level fills). */
function BgSwatchCustom({ color }: { color: string }) {
  return (
    <span
      className="inline-block h-4 w-6 rounded-md border border-border/60"
      style={{ backgroundColor: color }}
      aria-hidden
    />
  );
}

/** "Item Presentation Settings" style legend: border + background meaning. */
export function KanjiLegend({
  borderMode,
  onBorderModeChange,
  freqSource,
  onFreqSourceChange,
}: KanjiLegendProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Legend
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72 space-y-4">
        {/* Border color meaning */}
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Border Color Meaning
          </p>
          <div className="mb-2 flex gap-1 rounded-lg bg-muted p-1">
            {(
              [
                ["jlpt", "JLPT"],
                ["grade", "Grade"],
                ["mastery", "Mastery"],
              ] as [BorderMode, string][]
            ).map(([m, l]) => (
              <button
                key={m}
                type="button"
                onClick={() => onBorderModeChange(m)}
                aria-pressed={borderMode === m}
                className={cn(
                  "flex-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors",
                  borderMode === m
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {borderMode === "jlpt" &&
              ALL_J.map((j) => (
                <span key={j} className="inline-flex items-center gap-1.5 text-xs">
                  <Swatch className={JLPT_DOT[j]} /> {JLPT_LABELS[j]}
                </span>
              ))}
            {borderMode === "grade" &&
              GRADES.map((g) => (
                <span key={g} className="inline-flex items-center gap-1.5 text-xs">
                  <Swatch className={gradeBorder(g)} /> {gradeLabel(g).replace(" (Jinmeiyo)", "")}
                </span>
              ))}
            {borderMode === "mastery" && (
              <>
                <span className="inline-flex items-center gap-1.5 text-xs">
                  <Swatch className="border-green-500" /> Mastered
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs">
                  <Swatch className="border-yellow-400" /> Learning
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs">
                  <Swatch className={masteryBorder("new")} /> New
                </span>
              </>
            )}
          </div>
          {borderMode === "jlpt" && (
            <p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">
              N5 = blue, N4 = green, N3 = yellow, N2 = orange, N1 = red — each box is
              tinted and badged with its level color.
            </p>
          )}
        </div>

        {/* Background color meaning */}
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Background Color Meaning
          </p>
          {borderMode === "jlpt" ? (
            <>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {ALL_J.map((j) => (
                  <span key={j} className="inline-flex items-center gap-1.5 text-xs">
                    <BgSwatchCustom color={JLPT_BG[j]} /> {JLPT_LABELS[j]}
                  </span>
                ))}
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">
                In JLPT mode every box is filled with its level color (blue N5 → red
                N1). Switch to Grade or Mastery color mode to see the frequency heat
                map instead.
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-muted-foreground">Less</span>
                <BgSwatch category={0} />
                <BgSwatch category={1} />
                <BgSwatch category={2} />
                <BgSwatch category={3} />
                <BgSwatch category={4} />
                <span className="text-[10px] text-muted-foreground">More</span>
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">
                How often the kanji appears — ranked by the selected frequency data
                source (1 = most common).
              </p>
            </>
          )}
        </div>

        {/* Frequency data source */}
        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Frequency Data Source
          </p>
          <Select
            value={String(freqSource)}
            onValueChange={(v) => onFreqSourceChange(Number(v) as FreqSourceId)}
          >
            <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
            <SelectContent className="max-h-64">
              {FREQ_SOURCES.map((s) => (
                <SelectItem key={s.id} value={String(s.id)}>{s.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </PopoverContent>
    </Popover>
  );
}
