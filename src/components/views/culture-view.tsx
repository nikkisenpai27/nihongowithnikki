"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Landmark,
  Flower2,
  Sparkles,
  UtensilsCrossed,
  Swords,
  Moon,
  Ghost,
  Leaf,
  Languages,
  Castle,
  Music2,
  BookOpen,
  Shirt,
  Gamepad2,
  Cpu,
  Map as MapIcon,
  MapPinned,
  Handshake,
  Hourglass,
  Lightbulb,
  ChevronUp,
  Search,
  ExternalLink,
  Building2,
  Users,
  Utensils,
  Mountain,
  PartyPopper,
  CalendarDays,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/asset";
import { ItemActionButtons } from "../nikki/item-actions";
import { useArrowKeyNav } from "../nikki/detail-pager";
import {
  SECTIONS,
  ABOUT,
  TRADITIONS,
  FESTIVALS,
  FOOD,
  MARTIAL,
  RELIGION,
  MYTHOLOGY,
  SEASONS,
  LANGUAGE,
  ARCHITECTURE,
  MUSIC,
  LITERATURE,
  FASHION,
  POPCULTURE,
  DAILY,
  TECHNOLOGY,
  REGIONS,
  HISTORY,
  FACTS,
  type Topic,
} from "@/lib/data/culture-data";
import {
  PREFECTURES,
  PREFECTURE_REGIONS,
  prefectureMapQuery,
  mapsEmbedUrl,
  mapsLinkUrl,
  type Prefecture,
  type PrefectureRegionId,
} from "@/lib/data/prefectures-data";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Cozy image — always lazy + async-decoded below the fold (perf). */
function CozyImg({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      className={cn("rounded-2xl border border-border object-cover", className)}
    />
  );
}

/**
 * Section heading — SOLID text color (no transparent gradient-clip text)
 * plus a static, opaque rainbow accent bar. Zero animations.
 */
function RainbowHeading({
  id,
  icon: Icon,
  title,
  jp,
  sub,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  jp: string;
  sub: string;
}) {
  return (
    <div id={id} className="w-fit max-w-full scroll-mt-24">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-secondary text-secondary-foreground">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h2 className="rainbow-text text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title} <span className="jp">・{jp}</span>
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">{sub}</p>
        </div>
      </div>
      {/* w-fit wrapper above shrink-wraps to the heading row, so this bar
          stretches all the way from the icon to the end of the title */}
      <div className="rainbow-bar mt-2 ml-1" aria-hidden />
    </div>
  );
}

/** Cozy topic card — solid washi surface, tinted accent stripe, JP pill.
 *  Memoized: this view re-renders on every scroll (active-chip tracking)
 *  and there are ~100 of these — memo keeps scroll smooth. */
const TopicCard = memo(function TopicCard({ title, jp, desc, tint }: Topic) {
  return (
    <div className="cozy-card rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div
        className="mb-3 h-1 w-10 rounded-full"
        style={{ background: tint ?? "linear-gradient(90deg, #ff5f6d, #f6c453, #4cc9b9)" }}
        aria-hidden
      />
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold leading-tight" style={tint ? { color: tint } : undefined}>
          {title}
        </h3>
        <span className="flex shrink-0 items-center gap-1">
          <span className="jp rounded-full border border-border bg-background px-2 py-0.5 text-[11px] text-muted-foreground">
            {jp}
          </span>
          <ItemActionButtons
            kind="culture"
            id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            label={title}
            sub={desc}
          />
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
});

/** Caption under a photo. */
function Caption({ children }: { children: React.ReactNode }) {
  return <p className="text-xs leading-relaxed text-muted-foreground">{children}</p>;
}

/** One prefecture card in the 47-prefecture grid (memoized for scroll perf). */
const PrefectureCard = memo(function PrefectureCard({
  p,
  region,
  isSelected,
  onSelect,
}: {
  p: Prefecture;
  region?: { id: PrefectureRegionId; label: string; jp: string; tint: string };
  isSelected: boolean;
  onSelect: (p: Prefecture) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(p)}
      className={cn(
        "cozy-card rounded-2xl p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        isSelected && "ring-2 ring-primary"
      )}
      aria-pressed={isSelected}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="font-extrabold leading-tight" style={{ color: region?.tint }}>{p.name}</span>
          <span className="jp text-xs text-muted-foreground">{p.jp}</span>
        </div>
        <span
          className="jp mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
          style={{ background: region?.tint }}
        >
          {region?.jp}
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Building2 className="h-3 w-3" /> {p.capital}
        </span>
        <span className="inline-flex items-center gap-1">
          <Users className="h-3 w-3" /> {p.population}
        </span>
      </div>
      <div className="mt-1.5 flex items-start gap-1.5 text-xs text-muted-foreground">
        <Utensils className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
        <span className="line-clamp-1">{p.food}</span>
      </div>
      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
    </button>
  );
});

/* ------------------------------------------------------------------ */
/* View                                                                */
/* ------------------------------------------------------------------ */

export function CultureView() {
  const [active, setActive] = useState("traditions");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollRaf = useRef<number | null>(null);

  /* ---- Prefecture explorer state ---- */
  const [selectedPref, setSelectedPref] = useState<Prefecture | null>(null);
  const [regionFilter, setRegionFilter] = useState<PrefectureRegionId | "all">("all");
  const [query, setQuery] = useState("");

  /* Scroll to the prefecture mini-guide AFTER React has rendered it —
     the old requestAnimationFrame ran before the commit, so the first
     click could scroll to the stale layout (bug fix). */
  const pendingDetailScroll = useRef(false);
  useEffect(() => {
    if (!pendingDetailScroll.current) return;
    pendingDetailScroll.current = false;
    prefDetailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedPref]);

  /* ---- Lazy Google Map: the iframe only mounts when the map area
         approaches the viewport — a Maps embed is one of the heaviest
         things on the page and used to load on every visit. ---- */
  const mapWrapRef = useRef<HTMLDivElement | null>(null);
  const [mapVisible, setMapVisible] = useState(false);

  useEffect(() => {
    const el = mapWrapRef.current;
    if (!el || mapVisible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mapVisible]);

  /* ---- Chips pipeline: a page-scroll progress bar lives under the sticky
     section strip. As you read down the page the rainbow fill grows from
     empty to full, and the strip auto-scrolls to keep the active section
     chip centered — the pipeline always follows your reading position. ---- */
  const chipsNavRef = useRef<HTMLElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const prefDetailRef = useRef<HTMLDivElement | null>(null);

  const updateProgress = useCallback(() => {
    const fill = progressFillRef.current;
    if (!fill) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    fill.style.width = (p * 100).toFixed(1) + "%";
  }, []);

  /* Keep the active chip centered in the strip as sections change. */
  useEffect(() => {
    const nav = chipsNavRef.current;
    if (!nav) return;
    const chip = nav.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!chip) return;
    const target = chip.offsetLeft - nav.clientWidth / 2 + chip.offsetWidth / 2;
    nav.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  const filteredPrefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PREFECTURES.filter((p) => {
      if (regionFilter !== "all" && p.region !== regionFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.jp.includes(query.trim()) ||
        p.capital.toLowerCase().includes(q) ||
        p.capitalJp.includes(query.trim()) ||
        p.desc.toLowerCase().includes(q) ||
        p.food.toLowerCase().includes(q) ||
        p.landmark.toLowerCase().includes(q) ||
        p.famousFor.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [regionFilter, query]);

  // Region chip counts — memoized (was recomputed on every render).
  const regionCounts = useMemo(() => {
    const m = new Map<PrefectureRegionId, number>();
    for (const p of PREFECTURES) m.set(p.region, (m.get(p.region) ?? 0) + 1);
    return m;
  }, []);

  const mapQuery = prefectureMapQuery(selectedPref);
  const mapZoom = selectedPref ? 9 : 5;
  const selectedRegion = selectedPref
    ? PREFECTURE_REGIONS.find((r) => r.id === selectedPref.region)
    : null;

  // Highlight the chip of the section currently in view. Scroll handler
  // is throttled with requestAnimationFrame so it runs at most once per
  // frame instead of on every scroll event.
  useEffect(() => {
    function compute() {
      const line = window.innerHeight * 0.35;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = sectionRefs.current[s.id];
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = s.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }
      setActive((prev) => (prev === current ? prev : current));
    }
    function onScroll() {
      if (scrollRaf.current != null) return;
      scrollRaf.current = requestAnimationFrame(() => {
        scrollRaf.current = null;
        compute();
        updateProgress();
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollRaf.current != null) cancelAnimationFrame(scrollRaf.current);
    };
  }, [updateProgress]);

  function jump(id: string) {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  }

  /** Select a prefecture and bring its rich mini-guide into view. */
  const selectPrefecture = useCallback(
    function selectPrefecture(p: Prefecture) {
      if (selectedPref?.name === p.name) {
        // Same prefecture — no state change, so scroll directly.
        prefDetailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      pendingDetailScroll.current = true;
      setSelectedPref(p);
    },
    [selectedPref]
  );

  // -- prev / next prefecture arrows in the mini-guide header --
  const prefIdx = selectedPref
    ? filteredPrefs.findIndex((p) => p.name === selectedPref.name)
    : -1;
  const hasPrefPager = !!selectedPref && prefIdx >= 0 && filteredPrefs.length > 1;
  const gotoPref = useCallback(
    (dir: -1 | 1) => {
      if (prefIdx < 0) return;
      const n = filteredPrefs[prefIdx + dir];
      if (n) selectPrefecture(n);
    },
    [prefIdx, filteredPrefs, selectPrefecture]
  );
  useArrowKeyNav(
    hasPrefPager,
    hasPrefPager ? () => gotoPref(-1) : undefined,
    hasPrefPager ? () => gotoPref(1) : undefined
  );

  return (
    <div className="space-y-10 pb-4">
      {/* ============ HERO ============ */}
      <section className="overflow-hidden rounded-3xl border border-border shadow-sm">
        <div className="relative">
          <CozyImg
            src="/images/culture/hero-torii.png"
            alt="Red torii gate at sunrise with Mount Fuji and sakura petals"
            eager
            className="h-64 w-full rounded-none border-0 sm:h-80 lg:h-[420px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          {/* Vertical Japanese welcome — a noren-style accent on the right */}
          <span
            className="jp absolute right-4 top-4 hidden rounded-xl bg-black px-2.5 py-3 text-sm font-bold tracking-widest text-white sm:block"
            style={{ writingMode: "vertical-rl" }}
            aria-hidden
          >
            日本の文化へようこそ
          </span>
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <p className="jp mb-1 text-xs font-medium text-white/85 sm:text-sm">日本へようこそ ・ Welcome to Japan</p>
            <div className="w-fit max-w-full">
              <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
                Japanese Culture
              </h1>
              <div className="rainbow-bar mt-3" aria-hidden />
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Traditions, festivals, food, arts, philosophy, seasons, history and the wonderfully
              quirky everyday life of Japan — everything that makes 日本 special, all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* ============ COZY QUICK FACTS STRIP ============ */}
      <div className="cozy-card overflow-hidden rounded-3xl">
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {[
            { n: "20", label: "culture topics", jp: "テーマ" },
            { n: "47", label: "prefecture guides", jp: "都道府県" },
            { n: "8", label: "regions", jp: "地域" },
            { n: "3,000+", label: "years of history", jp: "歴史" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-4 text-center",
                i % 2 === 0 && "border-r sm:border-r",
                i === 1 && "sm:border-r",
                i < 2 && "border-b sm:border-b-0",
              )}
              style={{ borderColor: "var(--cozy-border)" }}
            >
              <span className="text-xl font-extrabold text-primary">{s.n}</span>
              <span className="text-xs font-semibold">
                {s.label} <span className="jp text-muted-foreground">{s.jp}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ============ SECTION CHIPS + PAGE PROGRESS PIPELINE ============ */}
      <div className="sticky top-[3.25rem] z-10 -mx-1 px-1 py-1 lg:top-16">
        <nav
          ref={chipsNavRef}
          aria-label="Culture sections"
          className="scrollbar-none overflow-x-auto"
        >
          <div className="flex w-max max-w-full gap-1.5 rounded-2xl border border-border bg-card p-1.5 shadow-sm">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                data-chip={s.id}
                onClick={() => jump(s.id)}
                aria-current={active === s.id ? "true" : undefined}
                className={cn(
                  "shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors",
                  active === s.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {s.label} <span className="jp opacity-70">{s.jp}</span>
              </button>
            ))}
          </div>
        </nav>
        {/* Page-scroll pipeline — the rainbow fill grows from empty to full
            as you read down the page, and the active chip above follows */}
        <div className="chips-pipeline mt-1" aria-hidden>
          <div ref={progressFillRef} className="chips-pipeline-fill" />
        </div>
      </div>

      {/* ============ ABOUT (LONG READ) ============ */}
      <section
        ref={(el) => { sectionRefs.current["about"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="about"
          icon={Landmark}
          title="The Story of Japanese Culture"
          jp="日本文化の物語"
          sub="A long read: what Japanese culture is — and why it works the way it does"
        />
        <div className="cozy-panel rounded-3xl p-5 sm:p-8">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="jp mb-4 text-xs font-semibold text-primary">読み物 ・ a long read — about 8 minutes</p>
              <div className="space-y-5">
                {ABOUT.map((p, i) => (
                  <div key={i} className="space-y-1">
                    <h3 className="text-base font-bold sm:text-lg">{p.head}</h3>
                    <p
                      className={cn(
                        "text-sm leading-relaxed text-muted-foreground sm:text-[15px]",
                        i === 0 &&
                          "first-letter:float-left first-letter:mr-2 first-letter:text-5xl first-letter:font-extrabold first-letter:leading-[0.9] first-letter:text-primary"
                      )}
                    >
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <CozyImg
                src="/images/culture/about-tearoom.png"
                alt="Cozy tatami tea room with matcha set glowing in soft afternoon light"
                className="h-52 w-full lg:h-full"
              />
              <Caption>
                A cozy washitsu tearoom — tatami, shoji light and one warm bowl of matcha. Much of
                Japanese culture is designed around exactly this feeling: もののあはれ, the gentle
                awareness of things.
              </Caption>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRADITIONS ============ */}
      <section
        ref={(el) => { sectionRefs.current["traditions"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="traditions"
          icon={Flower2}
          title="Traditions & Arts"
          jp="伝統と芸術"
          sub="The crafts and stage arts Japan has polished for centuries"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRADITIONS.slice(0, 6).map((t) => (
            <TopicCard key={t.title} {...t} />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2 sm:col-span-2">
            <CozyImg src="/images/culture/tea-ceremony.png" alt="Tea ceremony master whisking matcha on tatami" className="h-48 w-full sm:h-60" />
            <Caption>茶道 sadō — the way of tea. One bowl of matcha, prepared like a small ceremony.</Caption>
          </div>
          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2 lg:col-span-2">
            {TRADITIONS.slice(6, 10).map((t) => (
              <TopicCard key={t.title} {...t} />
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRADITIONS.slice(10, 14).map((t) => (
            <TopicCard key={t.title} {...t} />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <CozyImg src="/images/culture/shodo-calligraphy.png" alt="Calligraphy artist painting kanji with a large brush" className="h-44 w-full" />
            <Caption>書道 shodō — every stroke counts; ink cannot be erased.</Caption>
          </div>
          <div className="space-y-2">
            <CozyImg src="/images/culture/origami-cranes.png" alt="One thousand colorful origami paper cranes" className="h-44 w-full" />
            <Caption>千羽鶴 senbazuru — fold 1,000 cranes and a wish may come true.</Caption>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRADITIONS.slice(14).map((t) => (
            <TopicCard key={t.title} {...t} />
          ))}
        </div>
      </section>

      <div className="cozy-divider" aria-hidden />

      {/* ============ FESTIVALS ============ */}
      <section
        ref={(el) => { sectionRefs.current["festivals"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="festivals"
          icon={Sparkles}
          title="Festivals & Celebrations"
          jp="お祭りと行事"
          sub="Matsuri, fireworks and the holiday calendar"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <CozyImg src="/images/culture/matsuri-festival.png" alt="Summer festival with red lanterns and fireworks" className="h-52 w-full lg:h-full" />
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {FESTIVALS.map((f) => (
              <TopicCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ FOOD ============ */}
      <section
        ref={(el) => { sectionRefs.current["food"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="food"
          icon={UtensilsCrossed}
          title="Food Culture"
          jp="食文化"
          sub="Washoku, street food, sweets and the rules of the table"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {FOOD.map((f) => (
              <TopicCard key={f.title} {...f} />
            ))}
          </div>
          <div className="space-y-2">
            <CozyImg src="/images/culture/washoku.png" alt="Traditional washoku meal spread with sushi, miso soup and side dishes" className="h-52 w-full lg:h-full" />
            <Caption>和食 washoku — balance, seasonality and umami on one table.</Caption>
          </div>
        </div>
      </section>

      {/* ============ MARTIAL ARTS ============ */}
      <section
        ref={(el) => { sectionRefs.current["martial"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="martial"
          icon={Swords}
          title="Martial Arts & Sports"
          jp="武道とスポーツ"
          sub="The 'ways' (dō) that train body, mind and manners"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARTIAL.slice(0, 4).map((m) => (
            <TopicCard key={m.title} {...m} />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {MARTIAL.slice(4).map((m) => (
              <TopicCard key={m.title} {...m} />
            ))}
          </div>
          <div className="space-y-2">
            <CozyImg src="/images/culture/sumo.png" alt="Sumo wrestlers facing off in the dohyo ring" className="h-40 w-full" />
            <Caption>相撲 sumo — salt, ritual and 150 kg of grace.</Caption>
          </div>
        </div>
      </section>

      {/* ============ RELIGION ============ */}
      <section
        ref={(el) => { sectionRefs.current["religion"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="religion"
          icon={Moon}
          title="Religion & Philosophy"
          jp="宗教と哲学"
          sub="Shinto, Buddhism, Zen — and the ideas that shape daily life"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/religion-torii.png" alt="Path of red torii gates at a shrine with a small fox statue" className="h-52 w-full lg:h-full" />
            <Caption>
              鳥居 torii gates — the doorway between everyday life and the sacred. Walk a shrine
              path and you literally leave the ordinary world behind.
            </Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {RELIGION.map((r) => (
              <TopicCard key={r.title} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ MYTHOLOGY ============ */}
      <section
        ref={(el) => { sectionRefs.current["mythology"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="mythology"
          icon={Ghost}
          title="Mythology & Folklore"
          jp="神話と伝説"
          sub="Creation gods, shapeshifters and the ghosts next door"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/kitsune-lanterns.png" alt="Fox statues among glowing red paper lanterns at a night shrine" className="h-52 w-full lg:h-full" />
            <Caption>稲荷の狐 Inari&apos;s foxes — messengers between the gods and the rice fields.</Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {MYTHOLOGY.map((m) => (
              <TopicCard key={m.title} {...m} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ SEASONS ============ */}
      <section
        ref={(el) => { sectionRefs.current["seasons"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="seasons"
          icon={Leaf}
          title="Seasons & Nature"
          jp="四季と自然"
          sub="Sakura fronts, autumn leaves, Fuji and hot springs"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {SEASONS.map((s) => (
              <TopicCard key={s.title} {...s} />
            ))}
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <CozyImg src="/images/culture/onsen.png" alt="Open-air hot spring surrounded by autumn maple leaves" className="h-48 w-full" />
              <Caption>温泉 onsen — steam, mountains and maple leaves.</Caption>
            </div>
            <div className="space-y-2">
              <CozyImg src="/images/culture/sakura-hanami.png" alt="Families picnicking under cherry blossoms" className="h-48 w-full" />
              <Caption>花見 hanami — spring&apos;s biggest picnic.</Caption>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LANGUAGE ============ */}
      <section
        ref={(el) => { sectionRefs.current["language"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="language"
          icon={Languages}
          title="Language & Writing"
          jp="言語と文字"
          sub="Kanji, kana, keigo and the sounds of Japanese"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {LANGUAGE.map((l) => (
              <TopicCard key={l.title} {...l} />
            ))}
          </div>
          <div className="space-y-2">
            <CozyImg src="/images/culture/language-kana.png" alt="Brushes and an ink stone beside hiragana practice sheets" className="h-52 w-full lg:h-full" />
            <Caption>五十音 the gojūon — 46 hiragana, 46 katakana, one doorway.</Caption>
          </div>
        </div>
      </section>

      {/* ============ ARCHITECTURE ============ */}
      <section
        ref={(el) => { sectionRefs.current["architecture"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="architecture"
          icon={Castle}
          title="Architecture & Gardens"
          jp="建築と庭園"
          sub="Castles, temples, tatami — and landscapes as philosophy"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/zen-garden.png" alt="Zen rock garden raked into wave patterns beside a wooden temple" className="h-52 w-full lg:h-full" />
            <Caption>枯山水 karesansui — mountains and waves, drawn in gravel.</Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {ARCHITECTURE.map((a) => (
              <TopicCard key={a.title} {...a} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ MUSIC & STAGE ============ */}
      <section
        ref={(el) => { sectionRefs.current["music"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="music"
          icon={Music2}
          title="Music & the Stage"
          jp="音楽と舞台"
          sub="From gagaku courts and taiko thunder to karaoke boxes"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {MUSIC.map((mu) => (
              <TopicCard key={mu.title} {...mu} />
            ))}
          </div>
          <div className="space-y-2">
            <CozyImg src="/images/culture/taiko-drums.png" alt="Taiko drummers mid-performance with raised bachi sticks" className="h-52 w-full lg:h-full" />
            <Caption>太鼓 taiko — the festival heartbeat.</Caption>
          </div>
        </div>
      </section>

      {/* ============ LITERATURE ============ */}
      <section
        ref={(el) => { sectionRefs.current["literature"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="literature"
          icon={BookOpen}
          title="Literature & Poetry"
          jp="文学と詩"
          sub="From the world's first novel to haiku and light novels"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/literature-books.png" alt="Old Japanese books, a haiku scroll and a warm cup of tea on a desk" className="h-52 w-full lg:h-full" />
            <Caption>
              Haiku — seventeen syllables holding a whole season. Japan&apos;s literature runs
              from court diaries a thousand years old to today&apos;s light novels.
            </Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {LITERATURE.map((li) => (
              <TopicCard key={li.title} {...li} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ FASHION ============ */}
      <section
        ref={(el) => { sectionRefs.current["fashion"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="fashion"
          icon={Shirt}
          title="Fashion & Style"
          jp="ファッション"
          sub="From kimono codes to Harajuku tribes and world designers"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/harajuku-fashion.png" alt="Colorful Harajuku street fashion scene with eclectic styles" className="h-52 w-full lg:h-full" />
            <Caption>原宿 Harajuku — dress first, explain never.</Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {FASHION.map((f) => (
              <TopicCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ POP CULTURE ============ */}
      <section
        ref={(el) => { sectionRefs.current["popculture"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="popculture"
          icon={Gamepad2}
          title="Modern Pop Culture"
          jp="現代のポップカルチャー"
          sub="Anime, manga, games, fashion and kawaii everything"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/anime-pop.png" alt="Neon-lit Akihabara street with anime billboards" className="h-52 w-full lg:h-full" />
            <Caption>秋葉原 Akihabara — from electric town to otaku capital.</Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {POPCULTURE.map((p) => (
              <TopicCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ DAILY LIFE ============ */}
      <section
        ref={(el) => { sectionRefs.current["dailylife"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="dailylife"
          icon={Handshake}
          title="Daily Life & Etiquette"
          jp="日常生活とマナー"
          sub="The little rules that make everything run smoothly"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/daily-street.png" alt="Quiet Japanese neighborhood street at dusk with a glowing convenience store" className="h-52 w-full lg:h-full" />
            <Caption>
              The evening konbini glow — vending machines humming, bicycles parked in neat rows.
              Daily life in Japan is quiet choreography.
            </Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {DAILY.map((d) => (
              <TopicCard key={d.title} {...d} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TECHNOLOGY ============ */}
      <section
        ref={(el) => { sectionRefs.current["technology"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="technology"
          icon={Cpu}
          title="Technology & Innovation"
          jp="技術とイノベーション"
          sub="Shinkansen, robots, gadgets — and kaizen everywhere"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {TECHNOLOGY.map((t) => (
              <TopicCard key={t.title} {...t} />
            ))}
          </div>
          <div className="space-y-2">
            <CozyImg src="/images/culture/shinkansen-tech.png" alt="Shinkansen bullet train speeding past Mount Fuji" className="h-52 w-full lg:h-full" />
            <Caption>新幹線 shinkansen — precision at 300 km/h.</Caption>
          </div>
        </div>
      </section>

      {/* ============ REGIONS ============ */}
      <section
        ref={(el) => { sectionRefs.current["regions"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="regions"
          icon={MapIcon}
          title="Regions of Japan"
          jp="日本の地域"
          sub="Eight directions, eight different Japans"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/shirakawago.png" alt="Thatched gassho farmhouses of Shirakawa-go among autumn hills" className="h-52 w-full lg:h-full" />
            <Caption>白川郷 Shirakawa-gō — hands clasped in prayer, in wood.</Caption>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {REGIONS.map((r) => (
              <TopicCard key={r.title} {...r} />
            ))}
          </div>
        </div>
      </section>

      <div className="cozy-divider" aria-hidden />

      {/* ============ 47 PREFECTURES + HIGHLIGHTED GOOGLE MAP ============ */}
      <section
        ref={(el) => { sectionRefs.current["prefectures"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="prefectures"
          icon={MapPinned}
          title="The 47 Prefectures"
          jp="都道府県"
          sub="Every prefecture from Hokkaido to Okinawa — click one to explore it on the map"
        />

        {/* ---- Highlighted interactive Google Map ---- */}
        <div ref={mapWrapRef}>
          <div className="cozy-panel rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CozyImg
                  src="/images/culture/map-mascot.png"
                  alt="Kawaii Japanese mascot waving beside a map of Japan"
                  className="h-14 w-14 shrink-0"
                />
                <div>
                  <h3 className="text-lg font-extrabold sm:text-xl">
                    Interactive Map of Japan <span className="jp text-primary">日本地図</span>
                  </h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    A real Google Map — pick any prefecture below and it flies to that capital,
                    while a full mini-guide opens with food, festivals and must-sees.
                  </p>
                </div>
              </div>
              {selectedPref && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white"
                  style={{ background: selectedRegion?.tint }}
                >
                  <MapPinned className="h-3.5 w-3.5" />
                  {selectedPref.name} <span className="jp opacity-80">{selectedPref.jp}</span>
                </span>
              )}
            </div>

            {/* Static rainbow frame around the map (opaque, no animation) */}
            <div className="map-frame">
              <div className="overflow-hidden bg-card">
                {mapVisible ? (
                  <iframe
                    src={mapsEmbedUrl(mapQuery, mapZoom)}
                    title={selectedPref ? `Google Map — ${selectedPref.name}` : "Google Map of Japan"}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="block h-[320px] w-full sm:h-[440px]"
                  />
                ) : (
                  <div className="grid h-[320px] w-full place-items-center sm:h-[440px]">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      Warming up the map…
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                {selectedPref
                  ? <>Map centered on <b className="text-foreground">{selectedPref.capital}</b>, {selectedPref.name}</>
                  : <>Interactive Google map of Japan — select a prefecture to zoom in</>}
              </span>
              <a
                href={mapsLinkUrl(mapQuery)}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                Open in Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* ---- Rich prefecture mini-guide (drives the map above) ---- */}
        <div ref={prefDetailRef} className="scroll-mt-28">
          {selectedPref ? (
            <div className="cozy-card overflow-hidden rounded-3xl">
              <div className="h-1.5 w-full" style={{ background: selectedRegion?.tint }} aria-hidden />
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-2xl font-extrabold" style={{ color: selectedRegion?.tint }}>
                        {selectedPref.name}
                      </h3>
                      <span className="jp text-base text-muted-foreground">{selectedPref.jp}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold text-white"
                        style={{ background: selectedRegion?.tint }}
                      >
                        <MapIcon className="h-3 w-3" />
                        {selectedRegion?.label} <span className="jp opacity-80">{selectedRegion?.jp}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Building2 className="h-3.5 w-3.5" /> Capital: <b className="text-foreground">{selectedPref.capital}</b> <span className="jp">{selectedPref.capitalJp}</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {hasPrefPager && (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={prefIdx <= 0}
                          onClick={() => gotoPref(-1)}
                          aria-label="Previous prefecture"
                          title={
                            prefIdx > 0
                              ? `Previous: ${filteredPrefs[prefIdx - 1].name} ${filteredPrefs[prefIdx - 1].jp}`
                              : "Previous prefecture"
                          }
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="min-w-[3.5rem] text-center text-xs font-semibold tabular-nums text-muted-foreground">
                          {prefIdx + 1} / {filteredPrefs.length}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={prefIdx >= filteredPrefs.length - 1}
                          onClick={() => gotoPref(1)}
                          aria-label="Next prefecture"
                          title={
                            prefIdx < filteredPrefs.length - 1
                              ? `Next: ${filteredPrefs[prefIdx + 1].name} ${filteredPrefs[prefIdx + 1].jp}`
                              : "Next prefecture"
                          }
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0"
                      onClick={() => setSelectedPref(null)}
                      aria-label="Clear selected prefecture"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {selectedPref.desc}
                </p>

                {/* Stat tiles */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { icon: Users, label: "Population", jp: "人口", value: selectedPref.population },
                    { icon: CalendarDays, label: "Best season", jp: "見頃", value: selectedPref.bestSeason },
                    { icon: PartyPopper, label: "Big festival", jp: "お祭り", value: selectedPref.festival },
                    { icon: Mountain, label: "Must-see", jp: "名所", value: selectedPref.landmark },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl border border-border bg-background p-3">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                        <s.icon className="h-3.5 w-3.5 text-primary" /> {s.label} <span className="jp">{s.jp}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold leading-snug">{s.value}</p>
                    </div>
                  ))}
                </div>

                {/* Food + famous-for */}
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-background p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                      <Utensils className="h-3.5 w-3.5 text-primary" /> Signature taste <span className="jp">名物</span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold leading-snug">{selectedPref.food}</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                      <Star className="h-3.5 w-3.5 text-primary" /> Famous for <span className="jp">有名</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedPref.famousFor.map((f) => (
                        <span key={f} className="rounded-full border border-border px-2.5 py-1 text-xs font-semibold">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span>
                    The map above is centered on <b className="text-foreground">{selectedPref.capital}</b> — fly there live.
                  </span>
                  <a
                    href={mapsLinkUrl(mapQuery)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Open {selectedPref.name} in Google Maps <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="cozy-card rounded-3xl p-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <CozyImg
                  src="/images/culture/japan-map.png"
                  alt="Illustrated map of the Japanese archipelago with tiny landmarks"
                  className="h-36 w-full sm:col-span-1"
                />
                <div className="sm:col-span-2">
                  <h3 className="text-sm font-bold">
                    Pick a prefecture — there are 47 mini-guides <span className="jp text-muted-foreground">都道府県</span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Tap any prefecture below to open a full guide — population, signature food, the
                    festival to plan around, the must-see landmark — while the Google map flies to
                    its capital. Search by name, capital, food or landmark; filter by region.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ---- Search + region filters ---- */}
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prefectures, capitals, foods, landmarks…"
              aria-label="Search prefectures"
              className="w-full rounded-xl border border-border bg-background py-2 pl-8 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter prefectures by region">
            <button
              onClick={() => setRegionFilter("all")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                regionFilter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              All <span className="opacity-70">(47)</span>
            </button>
            {PREFECTURE_REGIONS.map((r) => {
              const count = regionCounts.get(r.id) ?? 0;
              return (
                <button
                  key={r.id}
                  onClick={() => setRegionFilter(r.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                    regionFilter === r.id
                      ? "text-white"
                      : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                  style={regionFilter === r.id ? { background: r.tint } : undefined}
                >
                  {regionFilter !== r.id && (
                    <span className="h-2 w-2 rounded-full" style={{ background: r.tint }} aria-hidden />
                  )}
                  {r.label} <span className="jp opacity-70">{r.jp}</span> <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground">
            Showing <b className="text-foreground">{filteredPrefs.length}</b> of 47 prefecture guides
            {regionFilter !== "all" && " in this region"}
          </p>
        </div>

        {/* Prefecture cards — region-tinted with capital, population and food.
            Memoized: the whole view re-renders on scroll (active-chip tracking). */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPrefs.map((p) => {
            const region = PREFECTURE_REGIONS.find((r) => r.id === p.region);
            const isSelected = selectedPref?.name === p.name;
            return (
              <PrefectureCard
                key={p.name}
                p={p}
                region={region}
                isSelected={isSelected}
                onSelect={selectPrefecture}
              />
            );
          })}
        </div>

        {filteredPrefs.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No prefectures match &ldquo;{query}&rdquo; — try &ldquo;ramen&rdquo;, &ldquo;castle&rdquo; or &ldquo;onsen&rdquo;.
          </p>
        )}

        <div className="cozy-card rounded-2xl p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <b className="text-foreground">都道府県 todōfuken</b> — the 47 prefectures are Japan&apos;s
            first level of government: 1 metropolis (東京 Tokyo), 1 circuit (道 Hokkaidō), 2 urban
            prefectures (府 Osaka and Kyoto) and 43 rural prefectures (県). Each has its own flag,
            mascot, dialect and stubborn local pride.
          </p>
        </div>
      </section>

      {/* ============ HISTORY ============ */}
      <section
        ref={(el) => { sectionRefs.current["history"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="history"
          icon={Hourglass}
          title="History Timeline"
          jp="日本の歴史"
          sub="From Jōmon pottery to the Reiwa era"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-2 lg:col-span-1">
            <CozyImg src="/images/culture/history-castle.png" alt="White Japanese castle with cherry blossoms and samurai armor" className="h-52 w-full lg:h-full" />
            <Caption>
              Castles like this watched centuries of samurai, shoguns and emperors come and go —
              each era left its own layer on the culture.
            </Caption>
          </div>
          <ol className="relative space-y-4 border-l-2 border-dashed border-primary/40 pl-6 lg:col-span-2">
            {HISTORY.map((h) => (
              <li key={h.era} className="relative">
                <span
                  className="absolute -left-[1.72rem] top-1.5 h-3 w-3 rounded-full border-2 border-card"
                  style={{ background: "linear-gradient(135deg, var(--sakura), var(--coral))" }}
                  aria-hidden
                />
                <div className="cozy-card rounded-2xl p-4">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-bold">{h.era} <span className="jp text-xs text-muted-foreground">時代</span></h3>
                    <span className="jp text-xs font-medium text-primary">{h.years}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ FUN FACTS ============ */}
      <section
        ref={(el) => { sectionRefs.current["facts"] = el; }}
        className="scroll-mt-24 space-y-5 lg:scroll-mt-28"
      >
        <RainbowHeading
          id="facts"
          icon={Lightbulb}
          title="Fun Facts"
          jp="豆知識"
          sub="Little trivia to drop at your next nomikai"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-2">
            <CozyImg src="/images/culture/facts-luckycat.png" alt="White maneki-neko lucky cat with raised paw among gold coins and plum blossoms" className="h-52 w-full lg:h-full" />
            <Caption>
              招き猫 maneki-neko — the beckoning cat. A raised right paw invites money, a raised
              left paw invites customers. Now you know which one to pick.
            </Caption>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
            {FACTS.map((fact, i) => (
              <div
                key={i}
                className="cozy-card flex items-start gap-2.5 rounded-2xl p-3.5 text-sm leading-relaxed"
              >
                <span className="jp mt-0.5 shrink-0 text-xs font-bold text-primary">✦</span>
                <span>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cozy-panel rounded-3xl p-6 text-center sm:p-8">
        <div className="mx-auto w-fit max-w-full">
          <h2 className="rainbow-text text-xl font-extrabold sm:text-2xl">
            Curious about something? <span className="jp">質問があれば！</span>
          </h2>
          <div className="rainbow-bar mt-3" aria-hidden />
        </div>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Nikki AI lives in the bottom-right corner of every page. Ask about any topic on this
          page — or upload a photo of a sign, a menu or your kanji practice and get instant help.
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top <ChevronUp className="ml-1 h-4 w-4" />
        </Button>
      </section>
    </div>
  );
}
