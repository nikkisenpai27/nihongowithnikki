"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  Map,
  MapPinned,
  Handshake,
  Hourglass,
  Lightbulb,
  ChevronUp,
  Search,
  ExternalLink,
  Building2,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/asset";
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

function CultureImg({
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
      className={cn("rounded-2xl border border-border object-cover shadow-sm", className)}
    />
  );
}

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
    <div id={id} className="scroll-mt-24">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h2 className="rainbow-text text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title} <span className="jp">・{jp}</span>
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">{sub}</p>
        </div>
      </div>
    </div>
  );
}

function TopicCard({ title, jp, desc, tint }: Topic) {
  return (
    <Card className="rainbow-border relative z-0 gap-2 rounded-2xl border-border/70 p-4 transition-transform hover:-translate-y-0.5">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-bold leading-tight" style={tint ? { color: tint } : undefined}>
          {title}
        </h3>
        <span className="jp shrink-0 text-xs text-muted-foreground">{jp}</span>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* View                                                                */
/* ------------------------------------------------------------------ */

export function CultureView() {
  const [active, setActive] = useState("traditions");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  /* ---- Prefecture explorer state ---- */
  const [selectedPref, setSelectedPref] = useState<Prefecture | null>(null);
  const [regionFilter, setRegionFilter] = useState<PrefectureRegionId | "all">("all");
  const [query, setQuery] = useState("");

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
        p.desc.toLowerCase().includes(q)
      );
    });
  }, [regionFilter, query]);

  const mapQuery = prefectureMapQuery(selectedPref);
  const mapZoom = selectedPref ? 9 : 5;
  const selectedRegion = selectedPref
    ? PREFECTURE_REGIONS.find((r) => r.id === selectedPref.region)
    : null;

  // Highlight the chip of the section currently in view (scroll-based:
  // robust for sections of any height).
  useEffect(() => {
    function onScroll() {
      const line = window.innerHeight * 0.35;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = sectionRefs.current[s.id];
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = s.id;
      }
      // At the very bottom of the page, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }
      setActive(current);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function jump(id: string) {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  }

  return (
    <div className="space-y-10 pb-4">
      {/* ============ HERO ============ */}
      <section className="overflow-hidden rounded-3xl border border-border shadow-sm">
        <div className="relative">
          <CultureImg
            src="/images/culture/hero-torii.png"
            alt="Red torii gate at sunrise with Mount Fuji and sakura petals"
            eager
            className="h-56 w-full sm:h-80 lg:h-96"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <p className="jp mb-1 text-xs font-medium text-white/85 sm:text-sm">日本へようこそ ・ Welcome to Japan</p>
            <h1 className="rainbow-text text-3xl font-extrabold tracking-tight drop-shadow-sm sm:text-4xl lg:text-5xl">
              Japanese Culture
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Traditions, festivals, food, arts, philosophy, seasons, history and the wonderfully
              quirky everyday life of Japan — everything that makes 日本 special, all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* ============ SECTION CHIPS ============ */}
      <nav aria-label="Culture sections" className="sticky top-[3.25rem] z-10 -mx-1 overflow-x-auto scroll-pretty px-1 py-1 lg:top-16">
        <div className="flex w-max max-w-full gap-1.5 rounded-2xl border border-border bg-card/85 p-1.5 backdrop-blur-md">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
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

      {/* ============ ABOUT (LONG READ) ============ */}
      <section
        ref={(el) => { sectionRefs.current["about"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="about"
          icon={Landmark}
          title="The Story of Japanese Culture"
          jp="日本文化の物語"
          sub="A long read: what Japanese culture is — and why it works the way it does"
        />
        <div className="rainbow-border relative z-0 rounded-3xl border-border/70 bg-gradient-to-br from-primary/5 via-card to-coral/5 p-5 sm:p-8">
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
      </section>

      {/* ============ TRADITIONS ============ */}
      <section
        ref={(el) => { sectionRefs.current["traditions"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/tea-ceremony.png" alt="Tea ceremony master whisking matcha on tatami" className="h-48 w-full sm:h-60" />
            <p className="text-xs text-muted-foreground">
              茶道 sadō — the way of tea. One bowl of matcha, prepared like a small ceremony.
            </p>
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
            <CultureImg src="/images/culture/shodo-calligraphy.png" alt="Calligraphy artist painting kanji with a large brush" className="h-44 w-full" />
            <p className="text-xs text-muted-foreground">書道 shodō — every stroke counts; ink cannot be erased.</p>
          </div>
          <div className="space-y-2">
            <CultureImg src="/images/culture/origami-cranes.png" alt="One thousand colorful origami paper cranes" className="h-44 w-full" />
            <p className="text-xs text-muted-foreground">千羽鶴 senbazuru — fold 1,000 cranes and a wish may come true.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRADITIONS.slice(14).map((t) => (
            <TopicCard key={t.title} {...t} />
          ))}
        </div>
      </section>

      {/* ============ FESTIVALS ============ */}
      <section
        ref={(el) => { sectionRefs.current["festivals"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="festivals"
          icon={Sparkles}
          title="Festivals & Celebrations"
          jp="お祭りと行事"
          sub="Matsuri, fireworks and the holiday calendar"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <CultureImg src="/images/culture/matsuri-festival.png" alt="Summer festival with red lanterns and fireworks" className="h-52 w-full lg:h-full" />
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
        className="space-y-5"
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
            <CultureImg src="/images/culture/washoku.png" alt="Traditional washoku meal spread with sushi, miso soup and side dishes" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">
              和食 washoku — balance, seasonality and umami on one table.
            </p>
          </div>
        </div>
      </section>

      {/* ============ MARTIAL ARTS ============ */}
      <section
        ref={(el) => { sectionRefs.current["martial"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/sumo.png" alt="Sumo wrestlers facing off in the dohyo ring" className="h-40 w-full" />
            <p className="text-xs text-muted-foreground">相撲 sumo — salt, ritual and 150 kg of grace.</p>
          </div>
        </div>
      </section>

      {/* ============ RELIGION ============ */}
      <section
        ref={(el) => { sectionRefs.current["religion"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="religion"
          icon={Moon}
          title="Religion & Philosophy"
          jp="宗教と哲学"
          sub="Shinto, Buddhism, Zen — and the ideas that shape daily life"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELIGION.slice(0, 4).map((r) => (
            <TopicCard key={r.title} {...r} />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELIGION.slice(4).map((r) => (
            <TopicCard key={r.title} {...r} />
          ))}
        </div>
      </section>

      {/* ============ MYTHOLOGY ============ */}
      <section
        ref={(el) => { sectionRefs.current["mythology"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/kitsune-lanterns.png" alt="Fox statues among glowing red paper lanterns at a night shrine" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">稲荷の狐 Inari&apos;s foxes — messengers between the gods and the rice fields.</p>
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
        className="space-y-5"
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
              <CultureImg src="/images/culture/onsen.png" alt="Open-air hot spring surrounded by autumn maple leaves" className="h-48 w-full" />
              <p className="text-xs text-muted-foreground">温泉 onsen — steam, mountains and maple leaves.</p>
            </div>
            <div className="space-y-2">
              <CultureImg src="/images/culture/sakura-hanami.png" alt="Families picnicking under cherry blossoms" className="h-48 w-full" />
              <p className="text-xs text-muted-foreground">花見 hanami — spring's biggest picnic.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LANGUAGE ============ */}
      <section
        ref={(el) => { sectionRefs.current["language"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/language-kana.png" alt="Brushes and an ink stone beside hiragana practice sheets" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">五十音 the gojūon — 46 hiragana, 46 katakana, one doorway.</p>
          </div>
        </div>
      </section>

      {/* ============ ARCHITECTURE ============ */}
      <section
        ref={(el) => { sectionRefs.current["architecture"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/zen-garden.png" alt="Zen rock garden raked into wave patterns beside a wooden temple" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">枯山水 karesansui — mountains and waves, drawn in gravel.</p>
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
        className="space-y-5"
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
            <CultureImg src="/images/culture/taiko-drums.png" alt="Taiko drummers mid-performance with raised bachi sticks" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">太鼓 taiko — the festival heartbeat.</p>
          </div>
        </div>
      </section>

      {/* ============ LITERATURE ============ */}
      <section
        ref={(el) => { sectionRefs.current["literature"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="literature"
          icon={BookOpen}
          title="Literature & Poetry"
          jp="文学と詩"
          sub="From the world's first novel to haiku and light novels"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LITERATURE.map((li) => (
            <TopicCard key={li.title} {...li} />
          ))}
        </div>
      </section>

      {/* ============ FASHION ============ */}
      <section
        ref={(el) => { sectionRefs.current["fashion"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/harajuku-fashion.png" alt="Colorful Harajuku street fashion scene with eclectic styles" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">原宿 Harajuku — dress first, explain never.</p>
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
        className="space-y-5"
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
            <CultureImg src="/images/culture/anime-pop.png" alt="Neon-lit Akihabara street with anime billboards" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">
              秋葉原 Akihabara — from electric town to otaku capital.
            </p>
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
        className="space-y-5"
      >
        <RainbowHeading
          id="dailylife"
          icon={Handshake}
          title="Daily Life & Etiquette"
          jp="日常生活とマナー"
          sub="The little rules that make everything run smoothly"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DAILY.map((d) => (
            <TopicCard key={d.title} {...d} />
          ))}
        </div>
      </section>

      {/* ============ TECHNOLOGY ============ */}
      <section
        ref={(el) => { sectionRefs.current["technology"] = el; }}
        className="space-y-5"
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
            <CultureImg src="/images/culture/shinkansen-tech.png" alt="Shinkansen bullet train speeding past Mount Fuji" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">新幹線 shinkansen — precision at 300 km/h.</p>
          </div>
        </div>
      </section>

      {/* ============ REGIONS ============ */}
      <section
        ref={(el) => { sectionRefs.current["regions"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="regions"
          icon={Map}
          title="Regions of Japan"
          jp="日本の地域"
          sub="Eight directions, eight different Japans"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2">
            <CultureImg src="/images/culture/shirakawago.png" alt="Thatched gassho farmhouses of Shirakawa-go among autumn hills" className="h-52 w-full lg:h-full" />
            <p className="text-xs text-muted-foreground">白川郷 Shirakawa-gō — hands clasped in prayer, in wood.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {REGIONS.map((r) => (
              <TopicCard key={r.title} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 47 PREFECTURES + GOOGLE MAP ============ */}
      <section
        ref={(el) => { sectionRefs.current["prefectures"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="prefectures"
          icon={MapPinned}
          title="The 47 Prefectures"
          jp="都道府県"
          sub="Every prefecture from Hokkaido to Okinawa — click one to explore it on the map"
        />

        {/* Map + selected detail */}
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="space-y-2 lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted/30">
              <iframe
                key={`${mapQuery}-${mapZoom}`}
                src={mapsEmbedUrl(mapQuery, mapZoom)}
                title={selectedPref ? `Google Map — ${selectedPref.name}` : "Google Map of Japan"}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[300px] w-full sm:h-[400px]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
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

          <div className="flex flex-col gap-3 lg:col-span-2">
            {/* Selected prefecture detail */}
            {selectedPref ? (
              <Card className="rounded-2xl border-primary/40 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-lg font-extrabold" style={{ color: selectedRegion?.tint }}>
                      {selectedPref.name}
                    </h3>
                    <span className="jp text-sm text-muted-foreground">{selectedPref.jp}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 shrink-0"
                    onClick={() => setSelectedPref(null)}
                    aria-label="Clear selected prefecture"
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" /> Capital: <b className="text-foreground">{selectedPref.capital}</b> <span className="jp">{selectedPref.capitalJp}</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-semibold"
                    style={{ background: `${selectedRegion?.tint}18`, color: selectedRegion?.tint }}
                  >
                    {selectedRegion?.label} <span className="jp">{selectedRegion?.jp}</span>
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{selectedPref.desc}</p>
              </Card>
            ) : (
              <Card className="rounded-2xl border-dashed p-4">
                <CultureImg
                  src="/images/culture/japan-map.png"
                  alt="Illustrated map of the Japanese archipelago with tiny landmarks"
                  className="mb-3 h-36 w-full"
                />
                <h3 className="text-sm font-bold">
                  Japan is divided into 47 prefectures <span className="jp text-muted-foreground">都道府県</span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Click any prefecture below to center the Google map on its capital and read
                  what it&apos;s famous for. Filter by region or search by name, capital or food.
                </p>
              </Card>
            )}

            {/* Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prefectures, capitals, foods…"
                aria-label="Search prefectures"
                className="w-full rounded-xl border border-border bg-background py-2 pl-8 pr-3 text-sm outline-none focus:border-primary"
              />
            </div>

            {/* Region filter chips */}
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
                const count = PREFECTURES.filter((p) => p.region === r.id).length;
                return (
                  <button
                    key={r.id}
                    onClick={() => setRegionFilter(r.id)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                      regionFilter === r.id
                        ? "text-white"
                        : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                    style={regionFilter === r.id ? { background: r.tint } : undefined}
                  >
                    {r.label} <span className="jp opacity-70">{r.jp}</span> <span className="opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Prefecture cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPrefs.map((p) => {
            const region = PREFECTURE_REGIONS.find((r) => r.id === p.region);
            const isSelected = selectedPref?.name === p.name;
            return (
              <button
                key={p.name}
                onClick={() => setSelectedPref(p)}
                className={cn(
                  "rainbow-border relative z-0 rounded-2xl border bg-card p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
                  isSelected ? "border-primary ring-2 ring-primary/40" : "border-border/70"
                )}
                aria-pressed={isSelected}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold leading-tight" style={{ color: region?.tint }}>{p.name}</span>
                  <span className="jp shrink-0 text-xs text-muted-foreground">{p.jp}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3 w-3" /> {p.capital}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full" style={{ background: region?.tint }} aria-hidden />
                    {region?.label}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
              </button>
            );
          })}
        </div>

        {filteredPrefs.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No prefectures match &ldquo;{query}&rdquo; — try &ldquo;ramen&rdquo;, &ldquo;castle&rdquo; or &ldquo;onsen&rdquo;.
          </p>
        )}

        <p className="text-xs leading-relaxed text-muted-foreground">
          都道府県 todōfuken — the 47 prefectures are Japan&apos;s first level of government: 1
          metropolis (東京 Tokyo), 1 circuit (道 Hokkaidō), 2 urban prefectures (府 Osaka and
          Kyoto) and 43 rural prefectures (県). Each has its own flag, mascot, dialect and
          stubborn local pride.
        </p>
      </section>

      {/* ============ HISTORY ============ */}
      <section
        ref={(el) => { sectionRefs.current["history"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="history"
          icon={Hourglass}
          title="History Timeline"
          jp="日本の歴史"
          sub="From Jōmon pottery to the Reiwa era"
        />
        <ol className="relative space-y-4 border-l-2 border-dashed border-primary/30 pl-6">
          {HISTORY.map((h) => (
            <li key={h.era} className="relative">
              <span
                className="absolute -left-[1.72rem] top-1.5 h-3 w-3 rounded-full border-2 border-card"
                style={{ background: "linear-gradient(135deg, var(--sakura), var(--coral))" }}
                aria-hidden
              />
              <Card className="rounded-2xl p-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-bold">{h.era} <span className="jp text-xs text-muted-foreground">時代</span></h3>
                  <span className="jp text-xs font-medium text-primary">{h.years}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* ============ FUN FACTS ============ */}
      <section
        ref={(el) => { sectionRefs.current["facts"] = el; }}
        className="space-y-5"
      >
        <RainbowHeading
          id="facts"
          icon={Lightbulb}
          title="Fun Facts"
          jp="豆知識"
          sub="Little trivia to drop at your next nomikai"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FACTS.map((fact, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 rounded-2xl border border-border/70 bg-card p-3.5 text-sm leading-relaxed"
            >
              <span className="jp mt-0.5 shrink-0 text-xs font-bold text-primary">✦</span>
              <span>{fact}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="rainbow-border relative z-0 rounded-3xl border-border/70 bg-gradient-to-br from-primary/10 via-card to-coral/10 p-6 text-center sm:p-8">
        <h2 className="rainbow-text text-xl font-extrabold sm:text-2xl">
          Curious about something? <span className="jp">質問があれば！</span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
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
