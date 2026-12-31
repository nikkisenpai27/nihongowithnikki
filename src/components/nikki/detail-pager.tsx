"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Shared prev / next bar for every detail surface (grammar, stories,
 * reading, listening, vocab dialog…). Lets the reader walk through items
 * one by one without closing the detail and going back to the list.
 */
export function DetailPager({
  index,
  total,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  jp,
  className,
}: {
  /** Zero-based position of the current item. */
  index: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  /** Neighbor titles for the tooltips. */
  prevLabel?: string;
  nextLabel?: string;
  /** Small Japanese tag shown next to the counter, e.g. 文法. */
  jp?: string;
  className?: string;
}) {
  const hasPrev = index > 0 && !!onPrev;
  const hasNext = index >= 0 && index < total - 1 && !!onNext;

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-2xl border border-border bg-card p-1.5 shadow-sm",
        className
      )}
    >
      <Button
        variant="outline"
        size="sm"
        className="h-8 shrink-0 gap-0.5 px-2.5 font-semibold"
        disabled={!hasPrev}
        onClick={onPrev}
        title={prevLabel ? `Previous: ${prevLabel}` : "Previous item"}
        aria-label="Previous item"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Prev</span>
      </Button>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
        <span className="text-xs font-semibold tabular-nums text-muted-foreground">
          <span className="text-sm font-bold text-foreground">{index + 1}</span>
          {" / "}
          {total.toLocaleString()}
        </span>
        {jp && <span className="jp text-[10px] text-muted-foreground/80">{jp}</span>}
      </div>

      <Button
        variant="outline"
        size="sm"
        className="h-8 shrink-0 gap-0.5 px-2.5 font-semibold"
        disabled={!hasNext}
        onClick={onNext}
        title={nextLabel ? `Next: ${nextLabel}` : "Next item"}
        aria-label="Next item"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

/**
 * Left / right arrow-key navigation for an open detail view. Skips events
 * coming from form fields and menu-like widgets so it never fights with
 * normal keyboard interaction.
 */
export function useArrowKeyNav(
  enabled: boolean,
  onPrev: (() => void) | undefined,
  onNext: (() => void) | undefined
) {
  useEffect(() => {
    if (!enabled || (!onPrev && !onNext)) return;
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target;
      // Only skip when the event comes from a form field or a menu-like
      // widget; a plain Element check keeps document/window targets safe.
      const fromField =
        t instanceof HTMLElement &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable ||
          !!t.closest(
            '[role="listbox"],[role="menu"],[role="combobox"],[role="radiogroup"],[role="option"],[role="textbox"]'
          ));
      if (fromField) return;
      if (e.key === "ArrowLeft" && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight" && onNext) {
        e.preventDefault();
        onNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled, onPrev, onNext]);
}
