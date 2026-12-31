"use client";

import { useEffect, useState } from "react";
import type {
  VocabData,
  GrammarData,
  ReadingPassage,
  ListeningData,
  StoryData,
} from "@/lib/types";

/**
 * Lazy per-level data loaders.
 *
 * The legacy barrels (src/lib/data/vocab.ts etc.) statically concatenate
 * EVERY level into one huge module — importing any of them pulls the whole
 * dataset (vocab ≈3MB, reading ≈3.8MB, stories ≈1.7MB…). These loaders
 * fetch one small chunk per JLPT level instead, stream levels in N5→N1
 * order, and cache level promises so concurrent consumers share downloads.
 *
 * Order guarantee: parts always append N5→N1, so the final array is
 * identical to the legacy barrel order.
 */

export const JLPT_LEVELS = ["N5", "N4", "N3", "N2", "N1"] as const;
export type LoaderLevel = (typeof JLPT_LEVELS)[number];

type LevelModule<T> = { LEVEL_DATA: T[] };

function levelImport<T>(map: Record<LoaderLevel, () => Promise<LevelModule<T>>>, level: LoaderLevel): Promise<LevelModule<T>> {
  return map[level]();
}

function makeLoader<T>(map: Record<LoaderLevel, () => Promise<LevelModule<T>>>) {
  const cache = new Map<LoaderLevel, Promise<T[]>>();
  const resolved = new Map<LoaderLevel, T[]>();

  function loadLevel(level: LoaderLevel): Promise<T[]> {
    let p = cache.get(level);
    if (!p) {
      p = levelImport(map, level).then((m) => {
        resolved.set(level, m.LEVEL_DATA);
        return m.LEVEL_DATA;
      });
      cache.set(level, p);
    }
    return p;
  }

  /**
   * Load every level. All level chunks start downloading in parallel, but
   * `onPart` fires in N5→N1 order with the cumulative array so the UI can
   * paint the common (N5/N4) content first while the rest streams in.
   */
  function loadAll(onPart?: (all: T[]) => void): Promise<T[]> {
    const parts = JLPT_LEVELS.map((lv) => loadLevel(lv));
    return (async () => {
      const out: T[] = [];
      for (let i = 0; i < parts.length; i++) {
        out.push(...(await parts[i]));
        onPart?.([...out]);
      }
      return out;
    })();
  }

  /** Sync snapshot of whatever has arrived so far (no fetch, no reactivity). */
  function loaded(): T[] {
    return JLPT_LEVELS.flatMap((lv) => resolved.get(lv) ?? []);
  }

  /** True once at least one level chunk has resolved. */
  function hasAny(): boolean {
    return resolved.size > 0;
  }

  return { loadLevel, loadAll, loaded, hasAny };
}

// ---------------------------------------------------------------- vocab
const vocabLoader = makeLoader<VocabData>({
  N5: () => import("./levels/vocab-n5"),
  N4: () => import("./levels/vocab-n4"),
  N3: () => import("./levels/vocab-n3"),
  N2: () => import("./levels/vocab-n2"),
  N1: () => import("./levels/vocab-n1"),
});
export const loadVocabLevel = vocabLoader.loadLevel;
export const loadVocabAll = vocabLoader.loadAll;
export const getLoadedVocab = vocabLoader.loaded;

// ---------------------------------------------------------------- grammar
const grammarLoader = makeLoader<GrammarData>({
  N5: () => import("./levels/grammar-n5"),
  N4: () => import("./levels/grammar-n4"),
  N3: () => import("./levels/grammar-n3"),
  N2: () => import("./levels/grammar-n2"),
  N1: () => import("./levels/grammar-n1"),
});
export const loadGrammarLevel = grammarLoader.loadLevel;
export const loadGrammarAll = grammarLoader.loadAll;
export const getLoadedGrammar = grammarLoader.loaded;

// ---------------------------------------------------------------- reading
const readingLoader = makeLoader<ReadingPassage>({
  N5: () => import("./levels/reading-n5"),
  N4: () => import("./levels/reading-n4"),
  N3: () => import("./levels/reading-n3"),
  N2: () => import("./levels/reading-n2"),
  N1: () => import("./levels/reading-n1"),
});
export const loadReadingLevel = readingLoader.loadLevel;
export const loadReadingAll = readingLoader.loadAll;
export const getLoadedReading = readingLoader.loaded;

// ---------------------------------------------------------------- listening
const listeningLoader = makeLoader<ListeningData>({
  N5: () => import("./levels/listening-n5"),
  N4: () => import("./levels/listening-n4"),
  N3: () => import("./levels/listening-n3"),
  N2: () => import("./levels/listening-n2"),
  N1: () => import("./levels/listening-n1"),
});
export const loadListeningLevel = listeningLoader.loadLevel;
export const loadListeningAll = listeningLoader.loadAll;
export const getLoadedListening = listeningLoader.loaded;

// ---------------------------------------------------------------- stories
const storiesLoader = makeLoader<StoryData>({
  N5: () => import("./levels/stories-n5"),
  N4: () => import("./levels/stories-n4"),
  N3: () => import("./levels/stories-n3"),
  N2: () => import("./levels/stories-n2"),
  N1: () => import("./levels/stories-n1"),
});
export const loadStoriesLevel = storiesLoader.loadLevel;
export const loadStoriesAll = storiesLoader.loadAll;
export const getLoadedStories = storiesLoader.loaded;

// ---------------------------------------------------------------- hooks

/**
 * Subscribe to a progressive loader: returns the cumulative array, updated
 * as each level arrives (N5 first, so lists paint almost immediately).
 * `load` must be a stable module-level function.
 */
export function useProgressiveData<T>(
  load: (onPart?: (all: T[]) => void) => Promise<T[]>
): T[] {
  const [data, setData] = useState<T[]>([]);
  useEffect(() => {
    let alive = true;
    load((all) => {
      if (alive) setData(all);
    }).catch(() => {
      /* level chunk failed — keep whatever arrived */
    });
    return () => {
      alive = false;
    };
  }, [load]);
  return data;
}

/** All five study datasets, each streaming in progressively. */
export function useAllStudyData() {
  const vocabData = useProgressiveData(loadVocabAll);
  const grammarData = useProgressiveData(loadGrammarAll);
  const storiesData = useProgressiveData(loadStoriesAll);
  const readingData = useProgressiveData(loadReadingAll);
  const listeningData = useProgressiveData(loadListeningAll);
  return { vocabData, grammarData, storiesData, readingData, listeningData };
}
