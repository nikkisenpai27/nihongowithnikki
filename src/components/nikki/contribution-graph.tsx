"use client";

import { useEffect, useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { useActivity, localDateKey } from "@/lib/stores/activity-store";
import { useProgress } from "@/lib/stores/progress-store";
import { useJlptHistory } from "@/lib/stores/jlpt-history-store";

/**
 * GitHub-style contribution graph for learning activity.
 * - Shows the last 365 days (all days, aligned to weeks Sun→Sat).
 * - Boxes are tinted with the app's theme color (var(--primary)), so they
 *   automatically follow every color theme and light/dark mode.
 * - Data comes from real learning events: mastery taps, stories, quizzes,
 *   listening/reading answers, study minutes and JLPT attempts.
 */

const CELL = 12; // px
const GAP = 3; // px
const DAYS = 365;

/** Intensity 0–4 for a day's activity count (learning events are smaller
 *  numbers than GitHub commits, so thresholds are tuned lower). */
function levelOf(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

/** Theme-reactive fill: mixes the theme color over the muted base. */
function boxColor(level: number): string {
  switch (level) {
    case 0:
      return "var(--muted)";
    case 1:
      return "color-mix(in srgb, var(--primary) 25%, var(--muted))";
    case 2:
      return "color-mix(in srgb, var(--primary) 45%, var(--muted))";
    case 3:
      return "color-mix(in srgb, var(--primary) 70%, var(--muted))";
    default:
      return "var(--primary)";
  }
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAY_LABELS: Record<number, string> = { 1: "Mon", 3: "Wed", 5: "Fri" };

interface Calendar {
  weeks: (Date | null)[][]; // columns of 7 (Sun..Sat); null = outside range
  monthLabels: { col: number; label: string }[];
  totalCols: number;
}

function buildCalendar(): Calendar {
  const today = new Date();
  today.setHours(12, 0, 0, 0); // noon — immune to DST shifts
  const start = new Date(today);
  start.setDate(start.getDate() - (DAYS - 1));
  const first = new Date(start);
  first.setDate(first.getDate() - first.getDay()); // align to Sunday

  const weeks: (Date | null)[][] = [];
  const monthLabels: { col: number; label: string }[] = [];
  const cur = new Date(first);
  let col = 0;
  let prevMonth = -1;
  while (cur <= today) {
    const week: (Date | null)[] = [];
    for (let d = 0; d < 7; d++) {
      if (cur > today) {
        week.push(null);
      } else {
        week.push(new Date(cur));
        const m = cur.getMonth();
        if (d === 0 && m !== prevMonth) {
          monthLabels.push({ col, label: MONTHS[m] });
          prevMonth = m;
        }
      }
      cur.setDate(cur.getDate() + 1);
    }
    weeks.push(week);
    col++;
  }
  return { weeks, monthLabels, totalCols: weeks.length };
}

export function ContributionGraph() {
  // Avoid SSR/localStorage hydration mismatch: render a neutral grid first.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const activity = useActivity((s) => s.days);
  const quizHistory = useProgress((s) => s.quizHistory);
  const attempts = useJlptHistory((s) => s.attempts);

  const cal = useMemo(() => buildCalendar(), [mounted]);

  // Merge the durable daily counter with the capped per-item histories
  // (quiz results and JLPT attempts carry their own dates).
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    const add = (d: Date | null, n: number) => {
      if (!d) return;
      const k = localDateKey(d);
      m[k] = (m[k] ?? 0) + n;
    };
    if (!mounted) return m;
    for (const [k, v] of Object.entries(activity)) m[k] = (m[k] ?? 0) + v;
    for (const q of quizHistory) add(new Date(q.date), 2);
    for (const a of attempts) add(new Date(a.createdAt), 2);
    return m;
  }, [mounted, activity, quizHistory, attempts]);

  const stats = useMemo(() => {
    let total = 0;
    let active = 0;
    let best = 0;
    for (const [, v] of Object.entries(counts)) {
      total += v;
      if (v > 0) active++;
      if (v > best) best = v;
    }
    return { total, active, best };
  }, [counts]);

  const gridTemplateRows = `repeat(7, ${CELL}px)`;
  const gridWidth = cal.totalCols * (CELL + GAP) - GAP;

  return (
    <div>
      <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">
        <div className="inline-flex flex-col">
          {/* Month labels */}
          <div style={{ paddingLeft: 34, width: 34 + gridWidth }}>
            <div className="relative h-[14px]">
              {cal.monthLabels.map(({ col, label }) => (
                <span
                  key={`${col}-${label}`}
                  className="absolute top-0 whitespace-nowrap text-[9px] font-medium text-muted-foreground"
                  style={{ left: col * (CELL + GAP) }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          {/* Grid with weekday labels */}
          <div className="flex gap-[6px]">
            <div
              className="grid"
              style={{ gridTemplateRows, gap: GAP, paddingTop: 0 }}
            >
              {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                <span
                  key={d}
                  className="flex items-center text-[9px] leading-none text-muted-foreground"
                  style={{ height: CELL, width: 28 }}
                >
                  {WEEKDAY_LABELS[d] ?? ""}
                </span>
              ))}
            </div>
            <div
              className="grid"
              style={{
                gridTemplateRows,
                gridAutoFlow: "column",
                gridAutoColumns: `${CELL}px`,
                gap: GAP,
              }}
            >
              {cal.weeks.flatMap((week, wi) =>
                week.map((d, di) => {
                  if (!d) {
                    return (
                      <div
                        key={`${wi}-${di}`}
                        style={{ height: CELL, width: CELL, visibility: "hidden" }}
                      />
                    );
                  }
                  const k = localDateKey(d);
                  const count = mounted ? counts[k] ?? 0 : 0;
                  const lv = levelOf(count);
                  return (
                    <div
                      key={`${wi}-${di}`}
                      title={
                        mounted
                          ? `${count} learning ${count === 1 ? "activity" : "activities"} · ${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
                          : undefined
                      }
                      className="rounded-[2.5px] transition-colors"
                      style={{
                        height: CELL,
                        width: CELL,
                        backgroundColor: mounted ? boxColor(lv) : "var(--muted)",
                        boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--border) 45%, transparent)",
                      }}
                    />
                  );
                }),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Legend + summary */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lv) => (
            <span
              key={lv}
              className="rounded-[2.5px]"
              style={{
                height: 10,
                width: 10,
                backgroundColor: boxColor(lv),
                boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--border) 45%, transparent)",
              }}
            />
          ))}
          <span>More</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-medium text-muted-foreground">
          <Flame className="h-3 w-3 text-warm-yellow" />
          <span>
            {mounted ? stats.total.toLocaleString() : "0"} learning activities in the last year
            {mounted && stats.active > 0 && ` · ${stats.active} active days`}
          </span>
        </div>
      </div>
    </div>
  );
}
