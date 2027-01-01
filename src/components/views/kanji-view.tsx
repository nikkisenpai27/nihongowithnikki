"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as wanakana from "wanakana";
import {
  Languages,
  Search,
  SlidersHorizontal,
  Loader2,
  AlertTriangle,
  LayoutGrid,
  RefreshCw,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
// Heatmap & frequency dataset originally derived from the open-source
// kanji-heatmap project (MIT) — source attribution retained here in code.
import { kanjiData } from "@/lib/data/kanji";
import { useProgress } from "@/lib/stores/progress-store";
import { useSettings } from "@/lib/stores/settings-store";
import { useNav } from "@/lib/stores/nav-store";
import { useMarks, markKey } from "@/lib/stores/marks-store";
import { SavedFilterChip } from "../nikki/item-actions";
import { SectionHeader, EmptyState } from "../nikki/shared";
import type { KanjiData } from "@/lib/types";
import {
  loadKanjiWeb,
  type KanjiWebData,
  type KanjiWebEntry,
  type FreqSourceId,
  freqRank,
  JLPT_CHIP,
  JLPT_DOT,
  JLPT_LABELS,
} from "@/lib/kanji-web/kanji-web";
import {
  KanjiTile,
  type BorderMode,
} from "./kanji-heatmap/kanji-tile";
import { KanjiHoverPopup } from "./kanji-heatmap/kanji-hover-popup";
import {
  KanjiFilterDialog,
  type SortKey,
} from "./kanji-heatmap/kanji-filter-dialog";
import { KanjiLegend } from "./kanji-heatmap/kanji-legend";
import { KanjiDetailSheet } from "./kanji-heatmap/kanji-detail-sheet";
import { useArrowKeyNav } from "../nikki/detail-pager";

type J = KanjiWebEntry["j"];
const ALL_J: J[] = [5, 4, 3, 2, 1, 0];
/** Shortcut chip order: easiest level first. */
const LEVEL_CHIPS: J[] = [5, 4, 3, 2, 1];

const FULL_STROKES: [number, number] = [1, 30];
const FULL_FREQ: [number, number] = [1, 2500];

/** Sort value for one kanji under a sort key; nulls sort last. */
function sortValue(
  entry: KanjiWebEntry,
  key: SortKey,
  source: FreqSourceId
): number | string {
  switch (key) {
    case "frequency": {
      const r = freqRank(entry, source);
      return r == null ? Infinity : r;
    }
    case "strokes": return entry.st;
    case "grade": return entry.g === 0 ? Infinity : entry.g;
    case "jlpt": return entry.j === 0 ? -1 : entry.j; // N5 (5) first, none last
    case "wk": return entry.wk === 0 ? Infinity : entry.wk;
    case "rtk": return entry.rtk === 0 ? Infinity : entry.rtk;
    case "kklc": return entry.kklc === 0 ? Infinity : entry.kklc;
    case "keyword": return entry.kw.toLowerCase();
  }
}

export function KanjiView() {
  const selectedId = useNav((s) => s.selectedKanji);
  const back = useNav((s) => s.back);
  const globalSearch = useNav((s) => s.search);

  const mastery = useProgress((s) => s.kanji);
  const showFurigana = useSettings((s) => s.showFurigana);
  const kanjiTileMode = useSettings((s) => s.kanjiTileMode);
  const setSetting = useSettings((s) => s.set);
  const compactTiles = kanjiTileMode === "compact";

  // -- dataset --
  const [data, setData] = useState<KanjiWebData | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoadError(false);
    loadKanjiWeb()
      .then((d) => alive && setData(d))
      .catch(() => alive && setLoadError(true));
    return () => {
      alive = false;
    };
  }, [attempt]);

  // -- Nikki kanji index: char → curated entry (first match wins) --
  const nikkiByChar = useMemo(() => {
    const map = new Map<
      string,
      { data: KanjiData; mastery: "new" | "learning" | "mastered" }
    >();
    for (const k of kanjiData) {
      if (!map.has(k.char)) {
        map.set(k.char, {
          data: k,
          mastery: mastery[k.id] ?? "new",
        });
      }
    }
    return map;
  }, [mastery]);

  // -- view settings --
  const [borderMode, setBorderMode] = useState<BorderMode>("jlpt");
  const [freqSource, setFreqSource] = useState<FreqSourceId>(0);
  const [sortPrimary, setSortPrimary] = useState<SortKey>("frequency");
  const [sortSecondary, setSortSecondary] = useState<SortKey>("strokes");
  const [query, setQuery] = useState("");
  const [strokeRange, setStrokeRange] = useState<[number, number]>(FULL_STROKES);
  const [freqRange, setFreqRange] = useState<[number, number]>(FULL_FREQ);
  const [jlptSet, setJlptSet] = useState<Set<J>>(new Set(ALL_J));
  const [filterOpen, setFilterOpen] = useState(false);
  const bookmarks = useMarks((s) => s.bookmarks);
  const [savedOnly, setSavedOnly] = useState(false);

  // -- hover popup --
  const [hover, setHover] = useState<{
    kanji: string;
    anchor: { left: number; top: number; width: number; height: number };
  } | null>(null);
  const hoverTimers = useRef<{ open?: number; close?: number }>({});
  const isTouch =
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  // -- unified detail sheet (Nikki kanji + heatmap-only kanji) --
  const [detail, setDetail] = useState<{
    kanji: string;
    nikki: KanjiData | null;
    entry: KanjiWebEntry | null;
  } | null>(null);

  const entries = useMemo(
    () => (data ? (Object.entries(data) as [string, KanjiWebEntry][]) : []),
    [data]
  );

  const maxStrokes = useMemo(
    () => (data ? Math.max(...entries.map(([, e]) => e.st), 1) : 30),
    [data, entries]
  );

  // -- search: keyword / readings (romaji via wanakana) / kanji / words --
  const searched = useMemo(() => {
    const q = (query || globalSearch).trim().toLowerCase();
    if (!q) return entries;
    const hasRomaji = wanakana.isRomaji(q) && !/[\u3000-\u30ff]/.test(q);
    const hiragana = hasRomaji ? wanakana.toHiragana(q) : null;
    return entries.filter(([, e]) => {
      if (e.kw.toLowerCase().includes(q)) return true;
      if (hasRomaji && hiragana) {
        if (e.on.includes(hiragana) || e.kun.includes(hiragana)) return true;
        if (e.w?.some(([, r]) => r.includes(hiragana))) return true;
      }
      if (e.w?.some(([w]) => w.includes(q))) return true;
      return false;
    });
  }, [entries, query, globalSearch]);

  // -- filters --
  const filtered = useMemo(() => {
    const strokesActive =
      strokeRange[0] !== FULL_STROKES[0] || strokeRange[1] !== FULL_STROKES[1];
    const freqActive = freqRange[0] !== FULL_FREQ[0] || freqRange[1] !== FULL_FREQ[1];
    const jlptAll = jlptSet.size === ALL_J.length;

    return searched.filter(([kanji, e]) => {
      if (savedOnly && !bookmarks[markKey("kanji", kanji)]) return false;
      if (!jlptAll && !jlptSet.has(e.j)) return false;
      if (strokesActive && (e.st < strokeRange[0] || e.st > strokeRange[1])) return false;
      if (freqActive) {
        const r = freqRank(e, freqSource);
        if (r == null || r < freqRange[0] || r > freqRange[1]) return false;
      }
      return true;
    });
  }, [searched, jlptSet, strokeRange, freqRange, freqSource, savedOnly, bookmarks]);

  // -- sort --
  const sorted = useMemo(() => {
    const primary = sortValue;
    return [...filtered].sort((a, b) => {
      const av = primary(a[1], sortPrimary, freqSource);
      const bv = primary(b[1], sortPrimary, freqSource);
      let cmp: number;
      if (typeof av === "string" || typeof bv === "string") {
        cmp = String(av).localeCompare(String(bv));
      } else {
        cmp = av - bv;
      }
      if (cmp !== 0) return cmp;
      const av2 = sortValue(a[1], sortSecondary, freqSource);
      const bv2 = sortValue(b[1], sortSecondary, freqSource);
      if (typeof av2 === "string" || typeof bv2 === "string") {
        return String(av2).localeCompare(String(bv2));
      }
      return av2 - bv2 || a[0].localeCompare(b[0], "ja");
    });
  }, [filtered, sortPrimary, sortSecondary, freqSource]);

  // -- kanji count per JLPT level (for the shortcut chips) --
  const levelCounts = useMemo(() => {
    const c: Record<J, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0, 0: 0 };
    for (const [, e] of entries) c[e.j]++;
    return c;
  }, [entries]);

  const activeLevel: J | "all" | null =
    jlptSet.size === ALL_J.length
      ? "all"
      : jlptSet.size === 1
        ? ([...jlptSet][0] as J)
        : null;

  const setLevelFilter = (j: J | "all") => {
    setJlptSet(j === "all" ? new Set(ALL_J) : new Set([j]));
  };

  // -- prev / next kanji navigation inside the detail sheet --
  const detailIdx = detail ? sorted.findIndex(([k]) => k === detail.kanji) : -1;
  const gotoKanji = useCallback(
    (k: string) => {
      setHover(null);
      const nk = nikkiByChar.get(k) ?? null;
      setDetail({ kanji: k, nikki: nk?.data ?? null, entry: data ? data[k] ?? null : null });
    },
    [data, nikkiByChar]
  );
  const kanjiPager =
    detail && detailIdx >= 0 && sorted.length > 1
      ? {
          index: detailIdx,
          total: sorted.length,
          onPrev:
            detailIdx > 0
              ? () => gotoKanji(sorted[detailIdx - 1][0])
              : undefined,
          onNext:
            detailIdx < sorted.length - 1
              ? () => gotoKanji(sorted[detailIdx + 1][0])
              : undefined,
          prevKanji: detailIdx > 0 ? sorted[detailIdx - 1][0] : undefined,
          nextKanji: detailIdx < sorted.length - 1 ? sorted[detailIdx + 1][0] : undefined,
        }
      : null;
  useArrowKeyNav(
    detail !== null && !!kanjiPager,
    kanjiPager ? kanjiPager.onPrev : undefined,
    kanjiPager ? kanjiPager.onNext : undefined
  );

  // -- tile interactions --
  const openTile = (kanji: string) => {
    setHover(null);
    const nikki = nikkiByChar.get(kanji) ?? null;
    setDetail({
      kanji,
      nikki: nikki?.data ?? null,
      entry: data ? data[kanji] ?? null : null,
    });
  };

  // A kanji opened from the global search (or another view) opens the sheet too.
  useEffect(() => {
    if (!selectedId || !data) return;
    const k = kanjiData.find((x) => x.id === selectedId);
    if (k) {
      setDetail({ kanji: k.char, nikki: k, entry: data[k.char] ?? null });
    }
  }, [selectedId, data]);

  const handleHover = (kanji: string, el: HTMLElement) => {
    if (isTouch || !data) return;
    window.clearTimeout(hoverTimers.current.close);
    const rect = el.getBoundingClientRect();
    const anchor = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    window.clearTimeout(hoverTimers.current.open);
    hoverTimers.current.open = window.setTimeout(() => {
      setHover({ kanji, anchor });
    }, 280);
  };

  const handleLeave = () => {
    window.clearTimeout(hoverTimers.current.open);
    hoverTimers.current.close = window.setTimeout(() => setHover(null), 160);
  };

  useEffect(
    () => () => {
      window.clearTimeout(hoverTimers.current.open);
      window.clearTimeout(hoverTimers.current.close);
    },
    []
  );

  // -- loading / error --
  if (loadError) {
    return (
      <div>
        <SectionHeader title="Kanji" jp="漢字" icon={Languages} />
        <EmptyState
          icon={AlertTriangle}
          title="Couldn't load the kanji dataset"
          description="Check your connection and try again."
        />
        <div className="mt-4 flex justify-center">
          <Button onClick={() => setAttempt((n) => n + 1)} aria-label="Retry loading the kanji dataset">
            <RefreshCw className="h-4 w-4" /> Try again
          </Button>
        </div>
      </div>
    );
  }
  if (!data) {
    return (
      <div>
        <SectionHeader title="Kanji" jp="漢字" icon={Languages} />
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin" />
          <p className="text-sm">Loading 2,426 kanji…</p>
        </div>
      </div>
    );
  }

  const hoverEntry = hover ? data[hover.kanji] : null;
  const freqMatches = filtered.length;

  return (
    <div>
      <SectionHeader
        title="Kanji"
        jp="漢字"
        icon={Languages}
        description="A heatmap of 2,426 kanji. Big tiles show the on/kun readings — color means JLPT level (blue N5, green N4, yellow N3, orange N2, red N1) and background = how common the kanji is. Hover for a quick card, click to study."
        action={
          <div className="flex items-center gap-2">
            <KanjiLegend
              borderMode={borderMode}
              onBorderModeChange={setBorderMode}
              freqSource={freqSource}
              onFreqSourceChange={setFreqSource}
            />
            <Button
              variant="outline"
              size="sm"
              className="h-9 gap-1.5"
              onClick={() =>
                setSetting("kanjiTileMode", compactTiles ? "expanded" : "compact")
              }
              aria-pressed={compactTiles}
              aria-label={compactTiles ? "Expand kanji boxes" : "Compact kanji boxes"}
              title={compactTiles ? "Expand kanji boxes" : "Compact kanji boxes"}
            >
              {compactTiles ? (
                <Maximize2 className="h-3.5 w-3.5" />
              ) : (
                <Minimize2 className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {compactTiles ? "Expand" : "Compact"}
              </span>
            </Button>
            <Button variant="outline" size="sm" className="h-9 gap-1.5" onClick={() => setFilterOpen(true)}>
              <SlidersHorizontal className="h-3.5 w-3.5" /> Sort & Filter
            </Button>
          </div>
        }
      />

      {/* Search + count */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kanji, meaning or reading (romaji OK)…"
            className="h-9 pl-9"
            aria-label="Search kanji"
          />
        </div>
        <Badge variant="secondary" className="h-6 px-2.5 text-xs tabular-nums">
          {freqMatches.toLocaleString()} kanji match
        </Badge>
        <SavedFilterChip kind="kanji" active={savedOnly} onToggle={() => setSavedOnly((v) => !v)} />
        {borderMode === "mastery" && (
          <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
            <Badge variant="secondary" className="gap-1">
              <span className="h-2 w-2 rounded-full bg-green-500" /> Mastered
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <span className="h-2 w-2 rounded-full bg-yellow-400" /> Learning
            </Badge>
          </div>
        )}
      </div>

      {/* Level shortcut buttons */}
      <div
        className="mb-3 flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Quick filter by JLPT level"
      >
        <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Level
        </span>
        <button
          type="button"
          onClick={() => setLevelFilter("all")}
          aria-pressed={activeLevel === "all"}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all",
            activeLevel === "all"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <LayoutGrid className="h-3 w-3" aria-hidden />
          All
        </button>
        {LEVEL_CHIPS.map((j) => {
          const active = activeLevel === j;
          return (
            <button
              key={j}
              type="button"
              onClick={() => setLevelFilter(j)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold tabular-nums transition-all",
                active
                  ? cn(JLPT_CHIP[j], "border-transparent shadow-sm")
                  : "border-border bg-card text-foreground/80 hover:bg-muted"
              )}
            >
              <span className={cn("h-2.5 w-2.5 rounded-full", JLPT_DOT[j])} aria-hidden />
              {JLPT_LABELS[j]}
              <span className="text-[10px] font-semibold opacity-60">
                {levelCounts[j].toLocaleString()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Heatmap grid */}
      {sorted.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No kanji match your search filters"
          description="Try widening the stroke or frequency range, or clearing the search."
        />
      ) : (
        <div
          className={
            compactTiles
              ? "grid grid-cols-[repeat(auto-fill,minmax(64px,1fr))] gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(72px,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(84px,1fr))]"
              : "grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(138px,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(150px,1fr))]"
          }
        >
          {sorted.map(([kanji, entry]) => (
            <KanjiTile
              key={kanji}
              kanji={kanji}
              entry={entry}
              source={freqSource}
              borderMode={borderMode}
              tileMode={kanjiTileMode}
              masteryState={nikkiByChar.get(kanji)?.mastery ?? "new"}
              showKeyword={showFurigana}
              onHover={handleHover}
              onLeave={handleLeave}
              onOpen={openTile}
            />
          ))}
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Showing {sorted.length.toLocaleString()} of {entries.length.toLocaleString()} kanji ・
        Kanji heatmap by Nikki Senpai ・ Click any tile to study it.
      </p>

      {/* Hover popup */}
      {hover && hoverEntry && (
        <KanjiHoverPopup
          kanji={hover.kanji}
          entry={hoverEntry}
          source={freqSource}
          anchor={hover.anchor}
        />
      )}

      {/* Sort & filter dialog */}
      <KanjiFilterDialog
        open={filterOpen}
        onOpenChange={setFilterOpen}
        sortPrimary={sortPrimary}
        sortSecondary={sortSecondary}
        onSortChange={(which, key) =>
          which === "primary" ? setSortPrimary(key) : setSortSecondary(key)
        }
        strokes={strokeRange}
        onStrokesChange={setStrokeRange}
        maxStrokes={maxStrokes}
        jlpt={jlptSet}
        onJlptToggle={(j) =>
          setJlptSet((prev) => {
            const next = new Set(prev);
            if (next.has(j)) {
              next.delete(j);
            } else {
              next.add(j);
            }
            return next;
          })
        }
        freqRange={freqRange}
        onFreqRangeChange={setFreqRange}
        freqSource={freqSource}
        matchCount={freqMatches}
        totalCount={entries.length}
        onApply={() => setFilterOpen(false)}
        onReset={() => {
          setStrokeRange(FULL_STROKES);
          setFreqRange(FULL_FREQ);
          setJlptSet(new Set(ALL_J));
          setQuery("");
          setSortPrimary("frequency");
          setSortSecondary("strokes");
        }}
      />

      {/* Unified kanji detail sheet (kanji-heatmap drawer design) */}
      <KanjiDetailSheet
        open={detail !== null}
        onOpenChange={(v) => {
          if (!v) {
            setDetail(null);
            if (selectedId) back();
          }
        }}
        kanji={detail?.kanji ?? ""}
        nikki={detail?.nikki ?? null}
        entry={detail?.entry ?? null}
        source={freqSource}
        pager={kanjiPager}
      />
    </div>
  );
}
