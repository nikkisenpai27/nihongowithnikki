"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AttemptSummary } from "@/lib/jlpt/types";
import { recordLearnActivity } from "./activity-store";

interface JlptHistoryState {
  attempts: AttemptSummary[];
  addAttempt: (a: AttemptSummary) => void;
  clear: () => void;
}

const MAX_ATTEMPTS = 200;

/** Local (per-device) history of graded JLPT attempts.
 *  The app is a static export, so results live in localStorage. */
export const useJlptHistory = create<JlptHistoryState>()(
  persist(
    (set) => ({
      attempts: [],
      addAttempt: (a) => {
        recordLearnActivity(2);
        set((s) => ({
          attempts: [a, ...s.attempts].slice(0, MAX_ATTEMPTS),
        }));
      },
      clear: () => set({ attempts: [] }),
    }),
    { name: "nikki-jlpt-history" },
  ),
);
