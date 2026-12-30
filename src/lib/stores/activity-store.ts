"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ActivityState {
  /** Daily learning events, keyed by local date "YYYY-MM-DD". */
  days: Record<string, number>;
  record: (n?: number) => void;
  addOn: (dateKey: string, n: number) => void;
  clear: () => void;
}

/** Local-timezone date key, e.g. "2026-12-29". */
export function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Daily learning-activity counter that feeds the profile contribution graph.
 *  Every real learning event (mastery taps, stories, quizzes, answers,
 *  study minutes, JLPT attempts) flows in through record(). */
export const useActivity = create<ActivityState>()(
  persist(
    (set) => ({
      days: {},
      record: (n = 1) =>
        set((s) => {
          const k = localDateKey();
          return { days: { ...s.days, [k]: (s.days[k] ?? 0) + n } };
        }),
      addOn: (dateKey, n) =>
        set((s) => ({
          days: { ...s.days, [dateKey]: (s.days[dateKey] ?? 0) + n },
        })),
      clear: () => set({ days: {} }),
    }),
    { name: "nikki-activity" },
  ),
);

/** Record learning activity from anywhere — works outside React components
 *  and never blocks the learning flow it is called from. */
export function recordLearnActivity(n = 1) {
  try {
    useActivity.getState().record(n);
  } catch {
    /* analytics must never break learning */
  }
}
