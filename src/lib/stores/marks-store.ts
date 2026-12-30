"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { JLPTLevel } from "@/lib/types";
import { recordLearnActivity } from "./activity-store";

/**
 * Unified "marks" store: the two learning actions available on every item.
 *
 * - bookmarks — "save this for later" (the bookmark button)
 * - done      — "I completed / learned this" tick for content without a
 *               mastery system (stories are tracked via markStoryRead,
 *               kanji/vocab/grammar via the mastery store)
 *
 * Both actions flow into the activity counter, so every tick and bookmark
 * fills a box in the profile contribution graph (a learning "commit").
 */

export type MarkKind =
  | "kanji"
  | "vocab"
  | "grammar"
  | "story"
  | "reading"
  | "listening"
  | "culture";

export interface MarkItem {
  kind: MarkKind;
  id: string;
  /** Short display label, e.g. the word or title. */
  label: string;
  /** Optional secondary line, e.g. reading or meaning. */
  sub?: string;
  level?: JLPTLevel;
  savedAt: number; // epoch ms
}

export interface MarksState {
  bookmarks: Record<string, MarkItem>; // key `${kind}:${id}`
  done: Record<string, MarkItem>; // key `${kind}:${id}`
  /** Toggle a bookmark. Returns the new state (true = now bookmarked). */
  toggleBookmark: (item: Omit<MarkItem, "savedAt">) => boolean;
  /** Toggle a done tick. Returns the new state (true = now done). */
  toggleDone: (item: Omit<MarkItem, "savedAt">) => boolean;
  clearAll: () => void;
}

export function markKey(kind: string, id: string): string {
  return `${kind}:${id}`;
}

export const useMarks = create<MarksState>()(
  persist(
    (set, get) => ({
      bookmarks: {},
      done: {},
      toggleBookmark: (item) => {
        const key = markKey(item.kind, item.id);
        const exists = Boolean(get().bookmarks[key]);
        if (!exists) recordLearnActivity(1); // a bookmark is a commit too
        const next = { ...get().bookmarks };
        if (exists) delete next[key];
        else next[key] = { ...item, savedAt: Date.now() };
        set({ bookmarks: next });
        return !exists;
      },
      toggleDone: (item) => {
        const key = markKey(item.kind, item.id);
        const exists = Boolean(get().done[key]);
        if (!exists) recordLearnActivity(1);
        const next = { ...get().done };
        if (exists) delete next[key];
        else next[key] = { ...item, savedAt: Date.now() };
        set({ done: next });
        return !exists;
      },
      clearAll: () => set({ bookmarks: {}, done: {} }),
    }),
    { name: "nikki-marks" },
  ),
);

/** Count saved bookmarks of one kind (for the "Saved" filter chips). */
export function countBookmarks(
  bookmarks: Record<string, MarkItem>,
  kind: MarkKind,
): number {
  const prefix = `${kind}:`;
  let n = 0;
  for (const key of Object.keys(bookmarks)) if (key.startsWith(prefix)) n++;
  return n;
}
