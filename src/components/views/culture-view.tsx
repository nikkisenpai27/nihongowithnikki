"use client";

import { useEffect, useRef, useState } from "react";
import {
  Landmark,
  Flower2,
  Sparkles,
  UtensilsCrossed,
  Swords,
  Moon,
  Leaf,
  Gamepad2,
  Handshake,
  Hourglass,
  Lightbulb,
  ChevronUp,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/asset";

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

function TopicCard({
  title,
  jp,
  desc,
  tint,
}: {
  title: string;
  jp: string;
  desc: string;
  tint?: string;
}) {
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

const SECTIONS = [
  { id: "traditions", label: "Traditions", jp: "伝統" },
  { id: "festivals", label: "Festivals", jp: "お祭り" },
  { id: "food", label: "Food", jp: "食文化" },
  { id: "martial", label: "Martial Arts", jp: "武道" },
  { id: "religion", label: "Religion", jp: "宗教" },
  { id: "seasons", label: "Seasons", jp: "四季" },
  { id: "popculture", label: "Pop Culture", jp: "ポップ" },
  { id: "dailylife", label: "Daily Life", jp: "生活" },
  { id: "history", label: "History", jp: "歴史" },
  { id: "facts", label: "Fun Facts", jp: "豆知識" },
];

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const TRADITIONS = [
  { title: "Tea Ceremony", jp: "茶道 sadō", desc: "The art of preparing and serving matcha with grace. Perfected by Sen no Rikyū in the 1500s and rooted in Zen, it turns a simple bowl of tea into a meditation on hospitality — every gesture, bowl and season is chosen with care (ichi-go ichi-e: one time, one meeting)." },
  { title: "Ikebana", jp: "華道 kadō", desc: "Japanese flower arrangement — less bouquet, more sculpture. Stems are trimmed and angled to express line, balance and the seasons. The Ikenobō school goes back 1,400 years; modern schools like Sōgetsu embrace free-form creativity." },
  { title: "Shodō", jp: "書道 calligraphy", desc: "The way of the brush. With ink, brush and paper you write kanji and kana in styles from blocky kaisho to flowing sōsho. Each stroke is final — there is no correcting ink — which makes it a lesson in focus and acceptance." },
  { title: "Origami", jp: "折り紙", desc: "Paper folding turned art form. From paper cranes (senbazuru — 1,000 cranes grant a wish) to astonishing geometric dragons by masters like Akira Yoshizawa. Traditionally done with a single sheet, no cuts, no glue." },
  { title: "Ukiyo-e", jp: "浮世絵", desc: "'Pictures of the floating world' — woodblock prints of actors, beauties and landscapes. Hokusai's Great Wave off Kanagawa and Hiroshige's print series reshaped Western art in the 19th century (Japonisme — hello, Van Gogh)." },
  { title: "Kabuki", jp: "歌舞伎", desc: "Lavish, loud, unforgettable: kabuki combines song (ka), dance (bu) and skill (ki). Famous for dramatic poses (mie), bold kumadori face paint and all-male casts — the onnagata actors specialize in playing women. See it at Tokyo's Kabuki-za." },
  { title: "Noh & Kyōgen", jp: "能・狂言", desc: "The world's oldest major stage art still regularly performed (14th century). Masked actors glide across a pine-painted stage to flute and drums; comic kyōgen interludes keep the mood light. UNESCO-listed together with bunraku puppet theater." },
  { title: "Kimono & Yukata", jp: "着物・浴衣", desc: "The iconic T-shaped robe wrapped left-over-right and tied with a wide obi. Silk kimono for ceremonies, cotton yukata for summer festivals and ryokan stays. Long-sleeved furisode signals an unmarried woman." },
  { title: "Geisha & Maiko", jp: "芸者・舞妓", desc: "Professional artists of music, dance and conversation — not 'fancy escorts'. Trainee maiko with trailing kimono and elaborate hair still walk the lanes of Kyoto's Gion district, where the teahouse tradition continues today." },
];

const FESTIVALS = [
  { title: "Gion Matsuri", jp: "祇園祭", desc: "Kyoto's month-long July festival, running since 869. Enormous yamaboko floats — some two stories tall — are pulled through the streets, and families display treasured folding screens." },
  { title: "Tenjin Matsuri", jp: "天神祭", desc: "Osaka's July spectacular: a river procession of illuminated boats, drummers on horseback and 1,000+ fireworks over the Ōkawa river." },
  { title: "Nebuta Matsuri", jp: "ねぶた祭", desc: "Aomori, August 2–7: gigantic illuminated warrior floats charge through the night streets while dancers in haneto costumes shout 'Rassera!'." },
  { title: "Awa Odori", jp: "阿波踊り", desc: "Tokushima's 400-year-old dance festival each August. The whole city dances to the rhythm of 'the fools who dance and the fools who watch — both are fools, so dance!'" },
  { title: "Tanabata", jp: "七夕", desc: "On July 7 (August in Sendai), wishes are written on colorful tanzaku strips and hung on bamboo. It honors the star-crossed lovers Orihime and Hikoboshi, who may meet just once a year across the Milky Way." },
  { title: "O-Bon", jp: "お盆", desc: "Mid-August homecoming for spirits — families greet returning ancestors with lanterns and fires (Kyoto's five giant Daimonji characters blaze on mountains) and everyone dances Bon Odori." },
  { title: "Shōgatsu", jp: "正月", desc: "New Year, Japan's biggest holiday: hatsumōde shrine visits, lucky omikuji fortunes, ornate osechi food boxes, mochi, nengajō cards and otoshidama cash envelopes for kids." },
  { title: "Setsubun", jp: "節分", desc: "February 3: throw roasted soybeans out the door shouting 'Oni wa soto! Fuku wa uchi!' (Demons out! Fortune in!) — then eat one bean per year of your life for luck." },
  { title: "Hina Matsuri", jp: "ひな祭り", desc: "March 3, Girls' Day. Tiered platforms display heirloom dolls of the imperial court, praying for daughters' health and happiness." },
  { title: "Kodomo no Hi", jp: "こどもの日", desc: "May 5, Children's Day: carp streamers (koinobori) flutter from poles — carp swim upstream, symbolizing strength and perseverance." },
  { title: "Hanabi", jp: "花火大会", desc: "Summer fireworks festivals, best enjoyed in yukata with a paper fan and street food. Sumida River (Tokyo) and Nagaoka (Niigata) draw hundreds of thousands." },
  { title: "Christmas in Japan", jp: "クリスマス", desc: "Less religion, more romance: couples book dinner dates, strawberry shortcake sells out, and families queue for Kentucky Fried Chicken — a nationwide KFC tradition since 1974." },
];

const FOOD = [
  { title: "Washoku", jp: "和食", desc: "Japanese home cooking is UNESCO heritage (2013): rice, soup and seasonal sides in the 'one soup, three dishes' balance. The secret weapon is umami — discovered here by chemist Kikunae Ikeda in 1908." },
  { title: "Sushi", jp: "寿司", desc: "Born as Edo fast food — fresh nigiri pressed over vinegared rice. Today you can splurge at a counter or grab plates from a conveyor belt (kaiten-zushi). Sushi rice, not the fish, is the soul of it." },
  { title: "Ramen", jp: "ラーメン", desc: "A national obsession with regional pride: Sapporo miso, Hakata tonkotsu, Tokyo shōyu. Slurping is encouraged — it cools the noodles and shows appreciation. Instant ramen was invented here in 1958 (thank you, Momofuku Ando)." },
  { title: "Tempura", jp: "天ぷら", desc: "Seafood and vegetables in an impossibly light batter — a technique that arrived with Portuguese missionaries in the 1500s and was perfected in Edo. Dip in tentsuyu sauce, or salt if you're a purist." },
  { title: "Kaiseki", jp: "懐石料理", desc: "The haute cuisine of Japan: a multi-course procession of tiny seasonal artworks that grew out of tea ceremony cuisine. Plates, colors and even garnishes follow the season." },
  { title: "Izakaya", jp: "居酒屋", desc: "The friendly neighborhood pub: otōshi appetizer arrives automatically, beer comes as draught (nama), and plates like karaage and edamame fuel long, lively evenings." },
  { title: "Wagashi", jp: "和菓子", desc: "Confectionery as art: mochi, dango, anmitsu, taiyaki and namagashi shaped like season flowers, served alongside tea. Department store basement food halls (depachika) are candy wonderlands." },
  { title: "Matcha & Tea", jp: "抹茶・煎茶", desc: "Japan drinks tea everywhere: everyday sencha, luxury gyokuro, roasted hōjicha, popcorn-y genmaicha, and powdered matcha — famously grown in Uji, Kyoto." },
  { title: "Sake & Shōchū", jp: "日本酒・焼酎", desc: "Rice wine brewed since ancient times; 'ginjō' grades describe how much the rice is polished. Served warm or chilled in ochoko cups. Shōchū, its distilled cousin, packs more punch." },
  { title: "Konbini", jp: "コンビニ", desc: "7-Eleven, Lawson and FamilyMart are Japan's life support: fresh onigiri, karaage-kun, quality coffee, ATMs, bill payment and even costume rentals — open 24/7." },
  { title: "Vending Machines", jp: "自販機", desc: "Around 4 million machines sell hot corn soup in winter, ice-cold coffee in summer, umbrellas, and ice cream — one for roughly every 30 people." },
  { title: "Table Manners", jp: "テーブルマナー", desc: "Say 'itadakimasu' before and 'gochisōsama' after. Never stick chopsticks upright in rice (funeral ritual) or pass food chopstick-to-chopstick. Slurping noodles is polite; tipping is not done anywhere." },
];

const MARTIAL = [
  { title: "Sumo", jp: "相撲", desc: "Japan's national sport, dripping with Shinto ritual — salt purification, ring-entering ceremonies and topknots. Six grand tournaments a year; the top rank yokozuna is sport's highest honor." },
  { title: "Judo", jp: "柔道", desc: "'The gentle way' — founded by Jigorō Kanō in 1882, turning jujutsu into a philosophy of maximum efficiency and mutual welfare. It debuted as an Olympic sport at Tokyo 1964." },
  { title: "Kendo", jp: "剣道", desc: "Swordsmanship of the samurai, lived on with bamboo shinai and armor (bōgu). Matches are screamed as well as struck — the shout (kakegoe) is part of the point." },
  { title: "Karate", jp: "空手道", desc: "'Empty hand' — born in Okinawa from blending local te with Chinese arts, spread nationwide in the 20th century, and finally became an Olympic sport at Tokyo 2020." },
  { title: "Aikido", jp: "合気道", desc: "Ueshiba Morihei's art of harmony: instead of clashing, you blend with an attack and redirect it. No competitions — practice is cooperative." },
  { title: "Kyūdō", jp: "弓道", desc: "Japanese archery as meditation: a two-meter bow, a precise eight-stage shooting sequence, and a 28-meter walk toward the target. Hitting the target matters less than shooting beautifully." },
  { title: "Baseball", jp: "野球", desc: "Japan's most-watched sport since the Meiji era. The pro NPB league, cheer squads with trumpets, and the summer high-school Koshien tournament — a national rite of passage." },
];

const RELIGION = [
  { title: "Shinto", jp: "神道", desc: "Japan's indigenous faith: nature and ancestors are honored as kami — 'eight million' of them. Marked by red torii gates, purification fountains and shimenawa ropes. No founder, no scripture, and it's lived rather than preached." },
  { title: "Buddhism", jp: "仏教", desc: "Arrived from Korea in the 6th century. Temples (o-tera) hold great Buddhas — like Kamakura's 13-meter bronze — while home butsudan altars care for ancestors." },
  { title: "Zen", jp: "禅", desc: "The meditation school that shaped tea, gardens, ink painting and the samurai mind. Zazen sitting, koan riddles, and rock gardens like Kyoto's Ryōan-ji, where 15 stones are arranged so only 14 are ever visible." },
  { title: "Shrine vs Temple", jp: "神社と寺", desc: "Shrine (jinja) = Shinto, with torii gates; clap twice when praying. Temple (o-tera) = Buddhist, with incense burner and cemetery; no clapping. Visit New Year for hatsumōde and you'll queue with millions." },
  { title: "Ema & Omikuji", jp: "絵馬・おみくじ", desc: "Buy a small wooden plaque (ema), write a wish, hang it up. Draw omikuji fortune paper — tie the bad ones to the rack and keep the good ones in your wallet." },
  { title: "Life Milestones", jp: "通過儀礼", desc: "The famous rhythm: 'born Shinto, married Christian, buried Buddhist' — shrine blessing for babies, church weddings for style, Buddhist funerals for tradition. All coexist comfortably." },
  { title: "Wabi-Sabi", jp: "侘寂", desc: "The aesthetic of imperfect, impermanent things — a chipped tea bowl, mossy stone, seasonal decay. Related ideas: mono no aware (the gentle sadness of transience) and ichi-go ichi-e (each meeting happens only once)." },
  { title: "Omotenashi", jp: "おもてなし", desc: "Anticipatory hospitality — service that notices what you need before you ask, given wholeheartedly and without expectation of thanks. It's why taxi doors open for you." },
];

const SEASONS = [
  { title: "The Four Seasons", jp: "四季", desc: "Seasons rule Japanese culture: the old calendar even divided the year into 72 microseasons. Food, kimono motifs, haiku and greetings all follow the season — mentioning the season is politeness." },
  { title: "Sakura & Hanami", jp: "桜・花見", desc: "The cherry blossom front (sakura zensen) sweeps from Okinawa in January to Hokkaido in May. Millions picnic under the trees; TV maps forecast the bloom like weather. Beauty + brevity = why it matters." },
  { title: "Momijigari", jp: "紅葉狩り", desc: "Autumn's answer to hanami — 'hunting' fiery maples in temple gardens and gorges. The koyo front travels north-to-south, opposite of the sakura's." },
  { title: "Mount Fuji", jp: "富士山", desc: "3,776 m, perfectly conical, UNESCO-listed, and still an active stratovolcano (last eruption: 1707). It has inspired artists for centuries — climbing season runs July to early September." },
  { title: "Onsen", jp: "温泉", desc: "Some 3,000 volcanic hot springs: steamy outdoor rotenburo with mountain views, famous towns like Kusatsu, Hakone and Dogo, and strict etiquette (wash first! no swimsuits! tattoos often covered)." },
  { title: "Nature Islands", jp: "島国", desc: "Japan recounts 14,125 islands (2023). From Hokkaido's snow country to Okinawa's coral reefs, plus beaches, gorges, cedar forests and the famous cherry trees of Yoshino." },
];

const POPCULTURE = [
  { title: "Anime", jp: "アニメ", desc: "From Osamu Tezuka's Astro Boy (1963) to Ghibli's Oscar-winning Spirited Away, Demon Slayer and One Piece. Anime is now a global language — and Japan its homeland, with the whole pipeline of studios, seiyuu voice actors and fandom." },
  { title: "Manga", jp: "漫画", desc: "Serialized in giants like Weekly Shōnen Jump since 1968, read right-to-left, everywhere from trains to manga cafés. Every genre has its shelf — shōnen, shōjo, seinen, josei." },
  { title: "Studio Ghibli", jp: "ジブリ", desc: "Hayao Miyazaki's hand-drawn worlds — Totoro, Kiki, Chihiro. The Ghibli Museum in Mitaka and theme park Ghibli Park in Aichi are pilgrimages for fans." },
  { title: "Games", jp: "ゲーム", desc: "Nintendo (a playing-card company since 1889!), Sony PlayStation, Pokémon (1996–) and the arcades of Akihabara. Japan built much of the gaming world — and still plays its own way, from rhythm games to gacha." },
  { title: "J-Pop & Idols", jp: "J-POP", desc: "City pop goes viral worldwide decades later; idol groups like AKB48 fill theaters; Hatsune Miku, a singing hologram, headlines 'real' concerts. Enka's nostalgic ballads still move grandmas." },
  { title: "Kawaii Culture", jp: "かわいい", desc: "Cuteness is an industry: Hello Kitty (1974), Pikachu mascots, character stationery, maid cafés and purikura photo booths. Even government offices have mascots (yuru-chara)." },
  { title: "Harajuku & Shibuya", jp: "原宿・渋谷", desc: "Takeshita Street for Lolita and decora fashion, Shibuya's Scramble Crossing for the world's busiest pedestrian chaos — plus the loyal dog Hachikō's statue waiting outside the station." },
  { title: "Akihabara", jp: "秋葉原", desc: "From electronics black-market town to otaku capital: multi-floor anime shops, retro game stores, arcades and maid cafés under neon." },
  { title: "Cosplay", jp: "コスプレ", desc: "Costume play was coined in Japan and perfected here — Comiket (Comic Market) in Tokyo is the world's largest fan convention, drawing half a million people twice a year." },
];

const DAILY = [
  { title: "Bowing", jp: "お辞儀", desc: "The bow does the work of hello, sorry, thank you and goodbye: a casual 15° nod, a businesslike 30° keirei, or the deep 45° saikeirei for real respect. No touching required." },
  { title: "Shoes Off", jp: "靴を脱ぐ", desc: "Shoes come off at the genkan of homes, schools, temples, clinics and many restaurants — slippers appear; separate toilet slippers too. Sock integrity matters." },
  { title: "Gifts & Omiyage", jp: "お土産", desc: "Gift-giving is ritualized: omiyage (regionally famous snacks) for coworkers after trips, beautifully wrapped boxes for seasons (ochūgen/oseibo). Giving and receiving both use two hands." },
  { title: "Meishi", jp: "名刺交換", desc: "Business cards are exchanged like tiny treasures: two hands, slight bow, careful reading, never pocketing one on the spot. Status order matters — start with the most senior person." },
  { title: "Trains & Punctuality", jp: "電車", desc: "Trains run to the minute, queues form neatly on platform marks, and rush hour has famous platform pushers. The shinkansen averages delays under a minute — apologies are issued for 5." },
  { title: "No Tipping", jp: "チップ不要", desc: "Tipping can be confusing or even slightly insulting — great service is simply the standard (omotenashi). A smile and 'gochisōsama' is the right tip." },
  { title: "Trash & Cleanliness", jp: "ゴミ分別", desc: "Sorting trash is a civic religion — burnable, plastic, cans, glass, oversized — with collection days by category. Streets stay spotless partly because people carry their trash home; there are few public bins." },
  { title: "Queuing & Quiet", jp: "並ぶ", desc: "Orderly lines everywhere; phone calls on trains are hushed, phones set to manner mode. Loudness is reserved for izakaya and festivals." },
  { title: "Number Superstitions", jp: "数字の縁起", desc: "4 (shi = death) and 9 (ku = suffering) get skipped in hospitals and hotels; 8 is lucky for its spreading shape. Some buildings have no 4th floor." },
  { title: "Work Culture", jp: "働き方", desc: "Nomikai after-work drinks build team bonds; the brief inemuri nap at your desk signals diligence rather than laziness. Habits are changing fast — 'work-style reform' is official policy." },
  { title: "Masks & Health", jp: "マスク", desc: "Wearing a mask when sick is ordinary courtesy, long before 2020. Onsen and pools may still ask visible-tattoo guests to cover up — small towels are onsen currency." },
  { title: "Emergency Words", jp: "困った時に", desc: "Handy everywhere: 'sumimasen' (sorry/excuse me/thank you), 'arigatō gozaimasu', 'eigo ga hanasemasu ka?' (do you speak English?) and koban police boxes if lost." },
];

const HISTORY = [
  { era: "Jōmon", years: "c. 13,000 BCE – 300 BCE", desc: "Hunter-gatherers with some of the world's oldest pottery and cord-marked ceramics (dogū figurines)." },
  { era: "Yayoi", years: "300 BCE – 250 CE", desc: "Rice farming, bronze and iron arrive from the continent; villages grow into chiefdoms." },
  { era: "Kofun", years: "250 – 538", desc: "Giant keyhole-shaped burial mounds; the Yamato state emerges — ancestor of the imperial line." },
  { era: "Asuka", years: "538 – 710", desc: "Buddhism arrives (552); Prince Shōtoku's reforms and the Taika Reforms set the template of statecraft." },
  { era: "Nara", years: "710 – 794", desc: "First permanent capital; Japan's oldest books (Kojiki, Man'yōshū) and the Great Buddha of Tōdai-ji." },
  { era: "Heian", years: "794 – 1185", desc: "Kyoto becomes home of the court. Murasaki Shikibu writes The Tale of Genji (c. 1008) — often called the world's first novel — while kana script blooms." },
  { era: "Kamakura", years: "1185 – 1333", desc: "Samurai take power: Minamoto no Yoritomo becomes shogun; Zen spreads; Mongol invasions meet famous typhoons — 'kamikaze'." },
  { era: "Muromachi & Sengoku", years: "1336 – 1573", desc: "Ashikaga culture — Noh theater, ink painting, golden pavilions — then civil war (Sengoku) as warlords (daimyō) battle for Japan." },
  { era: "Azuchi-Momoyama", years: "1573 – 1603", desc: "Unifiers Oda Nobunaga and Toyotomi Hideyoshi; castle building, tea ceremony refinement, first contact with Europeans." },
  { era: "Edo", years: "1603 – 1868", desc: "250 years of Tokugawa peace: isolation (sakoku), kabuki and ukiyo-e flourish, Edo becomes the world's largest city. Perry's black ships end it in 1853." },
  { era: "Meiji", years: "1868 – 1912", desc: "Imperial restoration and whirlwind modernization: railroads, western dress, a constitution and victory over a European power." },
  { era: "Taishō", years: "1912 – 1926", desc: "A short, jazzy era of democracy, cafés and cinema — ended by the Great Kantō Earthquake (1923)." },
  { era: "Shōwa", years: "1926 – 1989", desc: "The extremes: wartime devastation including Hiroshima and Nagasaki (1945), then the economic miracle, shinkansen (1964) and Tokyo Olympics." },
  { era: "Heisei", years: "1989 – 2019", desc: "Bubble economy bursts, Pokémon conquers the world, the 2011 Tōhoku earthquake and tsunami test national resilience." },
  { era: "Reiwa", years: "2019 – now", desc: "The current era — its name comes from Japan's own Man'yōshū poetry, a first. A new era of tradition-meets-innovation." },
];

const FACTS = [
  "Japan has 14,125 islands (recounted in 2023) — and around 100 active volcanoes.",
  "The world's oldest continuously operating company, Kongō Gumi, was founded in Osaka in 578 AD — a temple builder.",
  "Trains during rush hour have employed official 'pushers' (oshiya) to fit everyone aboard.",
  "Kit Kats come in 300+ flavors — wasabi, matcha, sweet potato and sakura among them.",
  "Square watermelons exist: grown in boxes for easy stacking (and, at first, fridge space).",
  "Japan's cat island Aoshima has cats outnumbering humans six to one; Ōkunoshima is a rabbit island.",
  "There are roughly 4 million vending machines — one per ~30 people.",
  "Shibuya's Scramble Crossing lets up to ~3,000 people cross at once in every direction.",
  "Instant ramen (1958) and cup noodles (1971) were both invented by one man: Momofuku Ando.",
  "The number 4 is skipped in many hospitals and hotels because 'shi' also means death.",
  "Japan uses its own era calendar: 2025 is Reiwa 7 — the name comes from 8th-century poetry.",
  "There's a Guinness-record deepest post box in a undersea tunnel, and anime-themed trains across the country.",
];

/* ------------------------------------------------------------------ */
/* View                                                                */
/* ------------------------------------------------------------------ */

export function CultureView() {
  const [active, setActive] = useState("traditions");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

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
            {TRADITIONS.slice(6).map((t) => (
              <TopicCard key={t.title} {...t} />
            ))}
          </div>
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
          {MARTIAL.slice(4).map((m) => (
            <TopicCard key={m.title} {...m} />
          ))}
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
          {RELIGION.map((r) => (
            <TopicCard key={r.title} {...r} />
          ))}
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
