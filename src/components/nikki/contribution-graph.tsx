"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Flame } from "lucide-react";
import { useActivity, localDateKey } from "@/lib/stores/activity-store";
import { useProgress } from "@/lib/stores/progress-store";
import { useJlptHistory } from "@/lib/stores/jlpt-history-store";

/**
 * GitHub-style contribution graph for learning activity.
 * - Shows the last 365 days (all days, aligned to weeks Sun→Sat).
 * - Boxes auto-scale to the card width so ALL 365 boxes stay fully visible
 *   (no clipped columns) on any screen.
 * - Boxes are tinted with the app's theme color (var(--primary)), so they
 *   automatically follow every color theme and light/dark mode.
 * - Data comes from real learning "commits": tick marks (learning/mastered),
 *   bookmarks, stories, quizzes, listening/reading answers, study minutes
 *   and JLPT attempts.
 */

const GAP = 2; // px between boxes
const LABEL_W = 30; // weekday label column + gap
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
      return "color-mix(in srgb, var(--primary) 32%, var(--muted))";
    case 2:
      return "color-mix(in srgb, var(--primary) 58%, var(--muted))";
    case 3:
      return "color-mix(in srgb, var(--primary) 82%, var(--muted))";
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

  // Measure the available width so the whole year always fits the card.
  const wrapRef = useRef<HTMLDivElement>(null);
  const [availW, setAvailW] = useState<number | null>(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setAvailW(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cal = useMemo(() => buildCalendar(), [mounted]);

  // Box size: fit all 53 columns into the measured width (7–14px per box).
  const CELL = useMemo(() => {
    if (availW == null) return 11; // SSR default (GitHub-like)
    const usable = Math.max(0, availW - LABEL_W);
    const fit = Math.floor(usable / cal.totalCols) - GAP;
    return Math.max(7, Math.min(fit, 14));
  }, [availW, cal]);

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
    for (const [, v] of Object.entries(counts)) {
      total += v;
      if (v > 0) active++;
    }
    return { total, active };
  }, [counts]);

  const todayKey = localDateKey();
  const todayCount = mounted ? counts[todayKey] ?? 0 : 0;

  const gridTemplateRows = `repeat(7, ${CELL}px)`;
  const gridWidth = cal.totalCols * (CELL + GAP) - GAP;
  const cellBorder =
    "inset 0 0 0 1px color-mix(in srgb, var(--border) 65%, transparent)";

  // Drop month labels that would overlap the previous one (tight widths).
  const monthLabels = useMemo(() => {
    const out: { col: number; label: string }[] = [];
    for (const m of cal.monthLabels) {
      const prev = out[out.length - 1];
      if (prev && (m.col - prev.col) * (CELL + GAP) < 30) continue;
      out.push(m);
    }
    return out;
  }, [cal, CELL]);

  return (
    <div ref={wrapRef}>
      <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">
        <div className="inline-flex flex-col">
          {/* Month labels */}
          <div style={{ paddingLeft: LABEL_W, width: LABEL_W + gridWidth }}>
            <div className="relative" style={{ height: 14 }}>
              {monthLabels.map(({ col, label }) => (
                <span
                  key={`${col}-${label}`}
                  className="absolute top-0 whitespace-nowrap text-[10px] font-semibold text-muted-foreground"
                  style={{ left: col * (CELL + GAP) }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          {/* Grid with weekday labels */}
          <div className="flex" style={{ gap: 6 }}>
            <div
              className="grid"
              style={{ gridTemplateRows, gap: GAP, paddingTop: 0 }}
            >
              {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                <span
                  key={d}
                  className="flex items-center justify-end pr-1 text-[9px] font-medium leading-none text-muted-foreground"
                  style={{ height: CELL, width: LABEL_W - 6 }}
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
                  const isToday = mounted && k === todayKey;
                  return (
                    <div
                      key={`${wi}-${di}`}
                      title={
                        mounted
                          ? `${count} ${count === 1 ? "commit" : "commits"} · ${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}${isToday ? " · today" : ""}`
                          : undefined
                      }
                      className="relative rounded-[3px] transition-all hover:z-10 hover:scale-125"
                      style={{
                        height: CELL,
                        width: CELL,
                        backgroundColor: mounted ? boxColor(lv) : "var(--muted)",
                        boxShadow: isToday
                          ? `0 0 0 1.5px var(--primary), ${cellBorder}`
                          : lv > 0
                            ? `inset 0 0 0 1px color-mix(in srgb, var(--primary) 28%, transparent)`
                            : cellBorder,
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
              className="rounded-[3px]"
              style={{
                height: 12,
                width: 12,
                backgroundColor: mounted ? boxColor(lv) : "var(--muted)",
                boxShadow: cellBorder,
              }}
            />
          ))}
          <span>More</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium text-muted-foreground">
          {mounted && todayCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-bold text-primary">
              <Flame className="h-3 w-3" /> +{todayCount} today
            </span>
          )}
          <Flame className="h-3 w-3 text-warm-yellow" />
          <span>
            {mounted ? stats.total.toLocaleString() : "0"} learning{" "}
            {stats.total === 1 ? "commit" : "commits"} in the last year
            {mounted && stats.active > 0 && ` · ${stats.active} active day${stats.active === 1 ? "" : "s"}`}
          </span>
        </div>
      </div>
    </div>
  );
}
