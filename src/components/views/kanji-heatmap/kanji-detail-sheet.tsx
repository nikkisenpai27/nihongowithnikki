"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  X,
  PenLine,
  BookOpen,
  ExternalLink,
  Layers,
  Copy,
  Volume2,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { AudioButton } from "@/components/nikki/audio-button";
import { FuriganaText } from "@/components/nikki/furigana";
import { StrokeOrderAnimation } from "@/components/nikki/stroke-order";
import { GuidedWritingPractice } from "@/components/nikki/guided-writing-practice";
import { KanjiFlashcardDownload } from "@/components/nikki/kanji-flashcard-download";
import { useProgress } from "@/lib/stores/progress-store";
import { KanjiDoneSaveButtons } from "@/components/nikki/item-actions";
import { cleanKun } from "@/lib/data/kanji-utils";
import type { KanjiData } from "@/lib/types";
import {
  type KanjiWebEntry,
  type FreqSourceId,
  FREQ_SOURCES,
  freqRank,
  getFreqCategory,
  entryToKanjiData,
  JLPT_DOT,
  JLPT_LABELS,
  gradeLabel,
} from "@/lib/kanji-web/kanji-web";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Small building blocks (kanji-heatmap visual language)
// ---------------------------------------------------------------------------

/** Dotted-border chip used for every study-index badge. */
function IndexBadge({ label, value }: { label: string; value: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-bold">
      {label} <span className="tabular-nums">{value}</span>
    </span>
  );
}

/** Reading chip: dashed border marks an unofficial reading (source style). */
function ReadingBadge({ kana, official }: { kana: string; official: boolean }) {
  return (
    <span
      className={cn(
        "jp rounded-lg bg-card px-2.5 py-1 text-base leading-none text-foreground",
        official ? "border border-border" : "border border-dashed border-border"
      )}
    >
      {kana}
    </span>
  );
}

/** A sample word box: reading on top, big word, meaning, audio. */
function WordCard({
  word,
  reading,
  meaning,
}: {
  word: string;
  reading: string;
  meaning?: string;
}) {
  return (
    <div className="flex min-w-[130px] flex-col items-center gap-0.5 rounded-2xl border-2 border-dotted px-3 py-2 text-center">
      {reading && <span className="jp text-xs text-muted-foreground">{reading}</span>}
      <span className="jp inline-flex items-center gap-1 text-2xl font-bold leading-tight">
        {word}
        <AudioButton text={word} label={`Play ${word}`} />
      </span>
      {meaning && (
        <span className="text-[11px] font-medium leading-tight text-muted-foreground">
          {meaning}
        </span>
      )}
    </div>
  );
}

/** One RTK-style part as a dashed chip with keyword caption. */
function PartChip({
  part,
  keyword,
  highlight,
}: {
  part: string;
  keyword?: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span
        className={cn(
          "jp flex h-11 w-11 items-center justify-center rounded-xl border-2 text-xl",
          highlight
            ? "border-primary bg-primary/10 text-primary"
            : "border-dashed border-border text-foreground"
        )}
      >
        {part}
      </span>
      {keyword && (
        <span className="max-w-[64px] truncate text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
          {keyword}
        </span>
      )}
    </div>
  );
}

/** Frequency-rank badge with a coloured dot, e.g. "Netflix~861". */
function FreqBadge({ label, rank }: { label: string; rank: number }) {
  const cat = getFreqCategory(rank);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-bold">
      <span
        className="h-2 w-2 rounded-full"
        style={{
          backgroundColor:
            cat === 0
              ? "var(--muted-foreground)"
              : `color-mix(in srgb, var(--primary) ${cat * 25 + 15}%, var(--muted-foreground))`,
        }}
        aria-hidden
      />
      {label}~<span className="tabular-nums">{rank}</span>
    </span>
  );
}

/** Label + content row of the General Information table. */
function InfoRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-2">
      <span className="flex w-24 shrink-0 items-center gap-0.5 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
        {hint && (
          <span title={hint} aria-label={hint}>
            <Info className="h-3 w-3 cursor-help" />
          </span>
        )}
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Accordion section wrapper (source SimpleAccordion style)
// ---------------------------------------------------------------------------

function Section({
  title,
  jp,
  defaultOpen,
  icon: Icon,
  children,
}: {
  title: string;
  jp?: string;
  defaultOpen?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  const value = title.replace(/\s+/g, "-").toLowerCase();
  return (
    <Accordion type="single" collapsible className="border-b border-border/60 last:border-b-0">
      <AccordionItem value={value} className="border-0">
        <AccordionTrigger className="justify-start gap-2 py-3 text-left text-base font-bold hover:no-underline">
          <span className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4 text-primary" />}
            {title}
            {jp && <span className="jp text-xs font-medium text-muted-foreground">{jp}</span>}
          </span>
        </AccordionTrigger>
        <AccordionContent className="pb-4">{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

// ---------------------------------------------------------------------------
// The sheet
// ---------------------------------------------------------------------------

/** Prev / next info for walking through the kanji list inside the sheet. */
export interface KanjiPagerInfo {
  index: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  prevKanji?: string;
  nextKanji?: string;
}

interface KanjiDetailSheetProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  /** The kanji character itself, e.g. 誤. */
  kanji: string;
  /** Nikki curated entry (present for kanji in the study set). */
  nikki?: KanjiData | null;
  /** Heatmap dataset entry (kanji-heatmap project data). */
  entry?: KanjiWebEntry | null;
  source: FreqSourceId;
  /** Present when the kanji belongs to the current list — adds arrows. */
  pager?: KanjiPagerInfo | null;
}

export function KanjiDetailSheet({
  open,
  onOpenChange,
  kanji,
  nikki,
  entry,
  source,
  pager,
}: KanjiDetailSheetProps) {
  const mastery = useProgress((s) => (nikki ? s.kanji[nikki.id] ?? "new" : "new"));
  const cycleMastery = useProgress((s) => s.cycleMastery);
  const [copied, setCopied] = useState(false);

  // Jump back to the top of the sheet when another kanji is loaded —
  // keeps the study card (not the scroll position of the previous one).
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [kanji]);

  const MASTERY = {
    new: { label: "Not started", jp: "未", cls: "bg-muted text-muted-foreground" },
    learning: { label: "Learning", jp: "学", cls: "bg-warm-yellow/20 text-warm-yellow" },
    mastered: { label: "Mastered", jp: "熟", cls: "bg-matcha/20 text-matcha" },
  } as const;
  const m = MASTERY[mastery as "new" | "learning" | "mastered"];

  // -- merged data -----------------------------------------------------------
  const keyword = entry?.kw || nikki?.meaning[0] || "";

  const words = useMemo(() => {
    const list: { word: string; reading: string; meaning?: string }[] = [];
    for (const v of nikki?.vocab ?? []) {
      list.push({ word: v.word, reading: v.reading, meaning: v.meaning });
    }
    for (const [w, r, mean] of entry?.w ?? []) {
      if (!list.some((x) => x.word === w)) list.push({ word: w, reading: r, meaning: mean });
    }
    return list.slice(0, 10);
  }, [nikki, entry]);

  const cardWords = words.slice(0, 2);

  const freqRanks = useMemo(() => {
    if (!entry) return [];
    return FREQ_SOURCES.map((s) => ({
      id: s.id,
      label: s.label,
      rank: freqRank(entry, s.id),
    })).filter((r) => r.rank != null) as { id: FreqSourceId; label: string; rank: number }[];
  }, [entry]);

  const maxRank = Math.max(...freqRanks.map((r) => r.rank), 2500);

  const parts: { part: string; keyword?: string; highlight?: boolean }[] = useMemo(() => {
    if (entry?.p) {
      return entry.p.map((p) => ({ part: p }));
    }
    return (nikki?.parts ?? []).map((p) => ({ part: p }));
  }, [entry, nikki]);

  const onyomi = nikki?.onyomi ?? (entry?.on ? entry.on.split(",") : []);
  const kunyomi = nikki?.kunyomi ?? (entry?.kun ? entry.kun.split(",") : []);

  // Flashcard data for every kanji: the curated Nikki entry when available,
  // otherwise the heatmap entry converted to the same study-card shape.
  const flashcardData: KanjiData | null = nikki ?? (entry ? entryToKanjiData(kanji, entry) : null);

  const copyKanji = async () => {
    try {
      await navigator.clipboard.writeText(kanji);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard unavailable */
    }
  };

  const externalLinks = [
    { label: "Jisho", href: `https://jisho.org/search/${encodeURIComponent(kanji)}` },
    { label: "Kanshudo", href: `https://www.kanshudo.com/search?q=${encodeURIComponent(kanji)}` },
    { label: "Wiktionary", href: `https://en.wiktionary.org/wiki/${encodeURIComponent(kanji)}` },
    { label: "Google", href: `https://www.google.com/search?q=${encodeURIComponent(kanji + " kanji")}` },
  ];

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="mx-auto h-[calc(100dvh-2.5rem)] max-w-5xl rounded-t-3xl">
        <DrawerTitle className="sr-only">Kanji {kanji}</DrawerTitle>
        <DrawerDescription className="sr-only">
          Details for {kanji} {keyword && `(${keyword})`} — readings, structure,
          vocabulary, stroke order and frequency ranks.
        </DrawerDescription>

        {/* Close */}
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="Close kanji details"
          className="absolute right-4 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div ref={scrollRef} className="scroll-pretty h-full overflow-y-auto px-4 pb-8 pt-2 md:px-6">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 lg:grid-cols-[340px_1fr] lg:items-start">
            {/* ---------------- Left: reference card ---------------- */}
            <article className="w-full animate-in rounded-3xl border-2 border-dotted p-4 lg:sticky lg:top-0">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-1">
                  {pager && (
                    <button
                      type="button"
                      onClick={pager.onPrev}
                      disabled={!pager.onPrev}
                      aria-label="Previous kanji"
                      title={pager.prevKanji ? `Previous: ${pager.prevKanji}` : "Previous kanji"}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-muted-foreground"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onDoubleClick={copyKanji}
                    title="Double-click to copy"
                    className="jp select-none rounded-2xl px-4 text-[88px] leading-none transition-colors hover:bg-foreground/5 sm:text-[110px]"
                    aria-label={`Kanji ${kanji}`}
                  >
                    {kanji}
                  </button>
                  {pager && (
                    <button
                      type="button"
                      onClick={pager.onNext}
                      disabled={!pager.onNext}
                      aria-label="Next kanji"
                      title={pager.nextKanji ? `Next: ${pager.nextKanji}` : "Next kanji"}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-muted-foreground"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {copied ? (
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    <Copy className="h-3 w-3" /> Copied {kanji}
                  </span>
                ) : (
                  <span className="mt-1 text-xs text-muted-foreground/70">
                    Double-click to copy
                  </span>
                )}

                <p className="mt-2 text-lg font-bold uppercase tracking-wide">{keyword}</p>

                {pager && (
                  <span className="mt-1 text-[11px] font-semibold tabular-nums text-muted-foreground">
                    {pager.index + 1} / {pager.total.toLocaleString()} ・ use the arrows to study the next kanji
                  </span>
                )}

                {/* mastery + level chips */}
                <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-bold">
                    <span
                      className={cn("h-2 w-2 rounded-full", JLPT_DOT[entry?.j ?? 0])}
                      aria-hidden
                    />
                    {nikki ? nikki.level : JLPT_LABELS[entry?.j ?? 0]}
                  </span>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-bold">
                    Strokes {nikki?.strokes ?? entry?.st ?? "—"}
                  </span>
                  {nikki ? (
                    <button
                      type="button"
                      onClick={() => cycleMastery("kanji", nikki.id)}
                      aria-label={`Mastery: ${m.label}. Click to change.`}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-bold transition-colors",
                        m.cls
                      )}
                    >
                      <span className="jp">{m.jp}</span> {m.label}
                    </button>
                  ) : (
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-bold">
                      {gradeLabel(entry?.g ?? 0)}
                    </span>
                  )}
                </div>

                {/* Done + Save — big labeled actions, same state system as
                    every other section (feeds account box + contribution
                    graph). Sits on its own row so it can't be missed. */}
                <div className="mt-3">
                  <KanjiDoneSaveButtons
                    char={kanji}
                    nikkiId={nikki?.id}
                    keyword={keyword || kanji}
                    meaning={nikki?.meaning[0]}
                    level={nikki?.level}
                  />
                </div>
              </div>

              {/* readings */}
              <div className="mt-4 space-y-1.5">
                {onyomi.length > 0 && (
                  <p className="text-center">
                    <span className="mr-1.5 text-[10px] font-bold uppercase text-muted-foreground">
                      On
                    </span>
                    {onyomi.slice(0, 4).map((o) => (
                      <span
                        key={o}
                        className="jp mr-1 inline-block rounded-lg bg-card px-2 py-0.5 text-sm ring-1 ring-border"
                      >
                        {o}
                      </span>
                    ))}
                  </p>
                )}
                {kunyomi.length > 0 && (
                  <p className="text-center">
                    <span className="mr-1.5 text-[10px] font-bold uppercase text-muted-foreground">
                      Kun
                    </span>
                    {kunyomi.slice(0, 4).map((k) => (
                      <span
                        key={k}
                        className="jp mr-1 inline-block rounded-lg bg-card px-2 py-0.5 text-sm ring-1 ring-border"
                      >
                        {cleanKun(k)}
                      </span>
                    ))}
                  </p>
                )}
              </div>

              {/* sample words */}
              {cardWords.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {cardWords.map((w) => (
                    <WordCard key={w.word} word={w.word} reading={w.reading} meaning={w.meaning} />
                  ))}
                </div>
              )}

              {/* parts */}
              {parts.length > 0 && (
                <div className="mt-4 flex flex-wrap items-start justify-center gap-2">
                  {parts.map((p) => (
                    <PartChip key={p.part} part={p.part} keyword={p.keyword} highlight={p.highlight} />
                  ))}
                  <span className="pt-3 text-lg text-muted-foreground">=</span>
                  <span className="jp flex h-11 w-11 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 text-2xl font-bold text-primary">
                    {kanji}
                  </span>
                </div>
              )}

              {/* badges */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                <IndexBadge label="Grade" value={nikki?.grade ?? (entry?.g || 0)} />
                {entry?.wk ? <IndexBadge label="WK" value={entry.wk} /> : null}
                {entry?.rtk ? <IndexBadge label="RTK" value={entry.rtk} /> : null}
                {entry?.kklc ? <IndexBadge label="KKLC" value={entry.kklc} /> : null}
              </div>

              {/* top frequency badges */}
              {freqRanks.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                  {freqRanks.slice(0, 4).map((r) => (
                    <FreqBadge key={r.id} label={r.label} rank={r.rank} />
                  ))}
                </div>
              )}

              {/* Audio + flashcard download — available for every kanji */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <AudioButton
                  text={onyomi.join("、") || kanji}
                  size="md"
                  label="Read the kanji"
                />
                {flashcardData && <KanjiFlashcardDownload kanji={flashcardData} />}
              </div>
            </article>

            {/* ---------------- Right: accordion sections ---------------- */}
            <div className="min-w-0 rounded-3xl border border-border bg-card/80 p-2 md:p-3">
              {/* General Information */}
              <Section title="General Information" jp="基本情報" icon={Info} defaultOpen>
                <div className="flex flex-wrap gap-1.5">
                  <IndexBadge label="Strokes" value={nikki?.strokes ?? entry?.st ?? 0} />
                  {nikki && <IndexBadge label="Grade" value={nikki.grade} />}
                  {entry?.wk ? <IndexBadge label="WK" value={entry.wk} /> : null}
                  {entry?.rtk ? <IndexBadge label="RTK" value={entry.rtk} /> : null}
                  {entry?.kklc ? <IndexBadge label="KKLC" value={entry.kklc} /> : null}
                  {entry?.topo ? <IndexBadge label="TopoKanji" value={entry.topo} /> : null}
                </div>

                <div className="my-3 border-b-2 border-dotted" />

                <InfoRow label="Meanings" hint="English meanings of this kanji.">
                  {(nikki?.meaning.length ? nikki.meaning : keyword ? [keyword] : []).map((mean) => (
                    <Badge key={mean} variant="outline" className="font-semibold">
                      {mean}
                    </Badge>
                  ))}
                </InfoRow>

                <InfoRow
                  label="Kun'yomi"
                  hint="Native Japanese readings, e.g. 山 → やま. Dashed border = informal reading."
                >
                  {kunyomi.length ? (
                    kunyomi.map((k) => <ReadingBadge key={k} kana={cleanKun(k)} official />)
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </InfoRow>

                <InfoRow
                  label="On'yomi"
                  hint="Chinese-based readings, e.g. 山 → サン (富士山). Dashed border = informal reading."
                >
                  {onyomi.length ? (
                    onyomi.map((o) => <ReadingBadge key={o} kana={o} official />)
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </InfoRow>

                {nikki && (
                  <InfoRow label="Radical" hint="The dictionary radical this kanji is filed under.">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-sakura/10 px-2.5 py-1">
                      <span className="jp text-lg font-bold text-sakura">{nikki.radical}</span>
                      <span className="text-xs text-muted-foreground">{nikki.radicalMeaning}</span>
                    </span>
                  </InfoRow>
                )}
              </Section>

              {/* Stroke order */}
              <Section title="Stroke Order" jp="筆順" icon={PenLine}>
                <StrokeOrderAnimation key={`stroke-${kanji}`} kanji={kanji} />
              </Section>

              {/* Writing practice (Nikki kanji only) */}
              {nikki && (
                <Section title="Writing Practice" jp="書き取り" icon={PenLine}>
                  <p className="mb-3 text-sm text-muted-foreground">
                    Draw each stroke in the correct order — correct strokes turn green, wrong ones
                    get a hint to try again.
                  </p>
                  <GuidedWritingPractice key={`write-${kanji}`} kanji={kanji} />
                </Section>
              )}

              {/* Sample vocabulary */}
              {words.length > 0 && (
                <Section title="Sample Vocabulary" jp="例語" icon={BookOpen}>
                  <div className="space-y-1">
                    {words.map((w) => (
                      <div
                        key={`${w.word}-${w.reading}`}
                        className="flex items-center gap-3 rounded-xl bg-muted/40 px-3 py-1.5"
                      >
                        <AudioButton text={w.word} label={`Play ${w.word}`} />
                        <span className="jp text-base font-bold">{w.word}</span>
                        <span className="jp text-xs text-muted-foreground">{w.reading}</span>
                        {w.meaning && (
                          <span className="ml-auto truncate text-xs text-foreground/80">
                            {w.meaning}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {/* Example sentences (Nikki only) */}
              {nikki && nikki.examples.length > 0 && (
                <Section title="Example Sentences" jp="例文" icon={BookOpen}>
                  <div className="space-y-2.5">
                    {nikki.examples.map((ex, i) => (
                      <div key={i} className="rounded-xl bg-muted/40 p-3">
                        <div className="mb-1 flex items-start gap-2">
                          <FuriganaText
                            text={ex.jp}
                            className="jp text-base font-medium text-foreground"
                          />
                          <AudioButton text={ex.jp} className="mt-0.5" />
                        </div>
                        <p className="text-sm text-muted-foreground">{ex.en}</p>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {/* Character structure */}
              {parts.length > 0 && (
                <Section title="Character Structure" jp="構成" icon={Layers}>
                  <div className="flex flex-wrap items-start gap-3">
                    {parts.map((p) => (
                      <PartChip key={p.part} part={p.part} keyword={p.keyword} highlight={p.highlight} />
                    ))}
                    <span className="pt-3 text-lg text-muted-foreground">→</span>
                    <PartChip part={kanji} keyword={keyword} highlight />
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    RTK-style component breakdown — each part is a primitive used in the kanji.
                  </p>
                </Section>
              )}

              {/* Frequency ranks */}
              {freqRanks.length > 0 && (
                <Section title="Frequency Ranks" jp="頻度順位" icon={Layers}>
                  <div className="space-y-1.5">
                    {freqRanks.map((r) => {
                      const cat = getFreqCategory(r.rank);
                      return (
                        <div key={r.id} className="flex items-center gap-2">
                          <span className="w-36 shrink-0 truncate text-xs font-semibold text-muted-foreground">
                            {r.label}
                          </span>
                          <span className="w-12 shrink-0 text-right text-xs font-bold tabular-nums">
                            #{r.rank}
                          </span>
                          <Progress
                            value={Math.max(3, 100 - (r.rank / maxRank) * 100)}
                            className="h-1.5 flex-1 [&>div]:rounded-full"
                            aria-label={`${r.label} frequency rank ${r.rank}`}
                          />
                          <span
                            className={cn("h-3 w-3 shrink-0 rounded-full")}
                            style={{
                              backgroundColor:
                                cat === 0
                                  ? "var(--muted-foreground)"
                                  : `color-mix(in srgb, var(--primary) ${cat * 25 + 15}%, var(--muted-foreground))`,
                            }}
                            aria-hidden
                          />
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    Shorter bar = more common kanji. Selected source: {FREQ_SOURCES[source].label}.
                  </p>
                </Section>
              )}

              {/* External links */}
              <Section title="External Links" jp="外部リンク" icon={ExternalLink} defaultOpen>
                <div className="flex flex-wrap gap-2">
                  {externalLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-semibold transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {l.label}
                    </a>
                  ))}
                </div>
              </Section>

              <Separator className="my-3" />
              <p className="text-center text-[10px] text-muted-foreground">
                Heatmap &amp; frequency data from the open-source kanji-heatmap project (MIT)
              </p>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
