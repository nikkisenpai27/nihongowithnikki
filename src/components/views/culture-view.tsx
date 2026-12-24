"use client";

import { useEffect, useRef, useState } from "react";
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
  { id: "about", label: "About Japan", jp: "概要" },
  { id: "traditions", label: "Traditions", jp: "伝統" },
  { id: "festivals", label: "Festivals", jp: "お祭り" },
  { id: "food", label: "Food", jp: "食文化" },
  { id: "martial", label: "Martial Arts", jp: "武道" },
  { id: "religion", label: "Religion", jp: "宗教" },
  { id: "mythology", label: "Mythology", jp: "神話" },
  { id: "seasons", label: "Seasons", jp: "四季" },
  { id: "language", label: "Language", jp: "言語" },
  { id: "architecture", label: "Architecture", jp: "建築" },
  { id: "music", label: "Music & Stage", jp: "音楽" },
  { id: "literature", label: "Literature", jp: "文学" },
  { id: "fashion", label: "Fashion", jp: "ファッション" },
  { id: "popculture", label: "Pop Culture", jp: "ポップ" },
  { id: "dailylife", label: "Daily Life", jp: "生活" },
  { id: "technology", label: "Technology", jp: "技術" },
  { id: "regions", label: "Regions", jp: "地域" },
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
  { title: "Bonsai", jp: "盆栽", desc: "Growing miniature trees in shallow pots — patience as art. Specimens are trained over decades (some are 400+ years old) with wire, careful pruning and watering rituals, distilling an entire forest into one quiet object." },
  { title: "Kintsugi", jp: "金継ぎ", desc: "'Golden joinery' — repairing broken pottery with lacquer dusted in gold, making the crack part of the object's story instead of hiding it. A philosophy you can hold in your hand: damage and repair are chapters, not endings." },
  { title: "Yabusame", jp: "流鏑馬", desc: "Horseback archery straight from the 12th century: riders in samurai garb gallop down a 250-meter track, shooting at three wooden targets. Performed as a Shinto ritual, most famously at Kamakura's Tsurugaoka Hachimangū." },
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
  { title: "Sapporo Yuki Matsuri", jp: "さっぽろ雪まつり", desc: "Hokkaido's February snow festival: colossal snow sculptures — castles, idols, anime heroes — rise up to 15 meters over Odori Park, with ice carvings, snow slides and steaming ramen stalls." },
  { title: "Kanda Matsuri", jp: "神田祭", desc: "One of Tokyo's three great festivals, held mid-May in odd-numbered years: over 100 decorated mikoshi shrines are carried and shaken through the neighborhoods around Akihabara, blessing every business they pass." },
  { title: "Kishiwada Danjiri", jp: "岸和田だんじり祭", desc: "Osaka's adrenaline festival (September): neighborhood teams haul four-ton wooden floats through 90-degree corners at speed, while a carpenter perched on the roof leans out over the street like a sailor on a mast." },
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
  { title: "Okonomiyaki & Takoyaki", jp: "お好み焼き・たこ焼き", desc: "'Grill it how you like' — the savory pancake, mixed Osaka-style or layered with noodles Hiroshima-style, brushed with sauce, mayo and dancing bonito flakes. Takoyaki: molten octopus-filled balls rolled with picks straight off the griddle." },
  { title: "Soba & Udon", jp: "そば・うどん", desc: "Buckwheat soba (cold zaru soba with dipping sauce, or hot with crisp tempura) and chewy udon in broth — from Sanuki's firm noodles to hearty mountain styles. Slurping cools, seasons and appreciates all at once." },
  { title: "Bento", jp: "弁当", desc: "The packed lunch as art: regional ekiben sold at train stations, character-filled kyaraben for kids, and lacquered makunouchi boxes eaten between kabuki acts — beautiful before you even lift the lid." },
  { title: "Yōshoku", jp: "洋食", desc: "Western food, Japanized over a century: thick-sweet curry rice (weekly in every school), omurice (ketchup rice wrapped in an omelet), tonkatsu cutlets and hambāgu steaks — comfort food with its own proud identity." },
];

const MARTIAL = [
  { title: "Sumo", jp: "相撲", desc: "Japan's national sport, dripping with Shinto ritual — salt purification, ring-entering ceremonies and topknots. Six grand tournaments a year; the top rank yokozuna is sport's highest honor." },
  { title: "Judo", jp: "柔道", desc: "'The gentle way' — founded by Jigorō Kanō in 1882, turning jujutsu into a philosophy of maximum efficiency and mutual welfare. It debuted as an Olympic sport at Tokyo 1964." },
  { title: "Kendo", jp: "剣道", desc: "Swordsmanship of the samurai, lived on with bamboo shinai and armor (bōgu). Matches are screamed as well as struck — the shout (kakegoe) is part of the point." },
  { title: "Karate", jp: "空手道", desc: "'Empty hand' — born in Okinawa from blending local te with Chinese arts, spread nationwide in the 20th century, and finally became an Olympic sport at Tokyo 2020." },
  { title: "Aikido", jp: "合気道", desc: "Ueshiba Morihei's art of harmony: instead of clashing, you blend with an attack and redirect it. No competitions — practice is cooperative." },
  { title: "Kyūdō", jp: "弓道", desc: "Japanese archery as meditation: a two-meter bow, a precise eight-stage shooting sequence, and a 28-meter walk toward the target. Hitting the target matters less than shooting beautifully." },
  { title: "Baseball", jp: "野球", desc: "Japan's most-watched sport since the Meiji era. The pro NPB league, cheer squads with trumpets, and the summer high-school Koshien tournament — a national rite of passage." },
  { title: "Naginata", jp: "薙刀", desc: "The curved glaive of the samurai — and for centuries the martial art of samurai women, who kept it at home to defend the household. Today men and women compete side by side in armor, scoring elegant strikes." },
  { title: "Ekiden", jp: "駅伝", desc: "Long-distance relay racing, born in 1917 to recreate the old Tōkaidō mail route. The New Year Hakone Ekiden stops the nation: ten college runners pass a sash (tasuki) between Tokyo and Hakone over 200+ km." },
  { title: "Soccer & J-League", jp: "サッカー", desc: "The J-League kicked off in 1993 and filled stadiums overnight — home towns are passionate, derbies loud, and the Samurai Blue now reach World Cup knockout rounds. The women's team, Nadeshiko, won the 2011 World Cup." },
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
  { title: "Inari & the Fox Shrines", jp: "稲荷と狐", desc: "Inari, kami of rice, business and prosperity, is served by some 30,000 shrines — Japan's most common. Fox statues stand as messengers holding granary keys; Kyoto's Fushimi Inari climbs through thousands of vermilion torii gates." },
  { title: "Honne & Tatemae", jp: "本音と建前", desc: "A national psychology rather than a faith: honne (true feelings) and tatemae (public face) coexist politely. Related habits — reading the air (kūki wo yomu) and avoiding meiwaku (trouble for others) — explain half of Japanese small talk." },
];

const MYTHOLOGY = [
  { title: "The Creation Myth", jp: "国生み kuniumi", desc: "In the Kojiki (712 CE), gods Izanagi and Izanami stir the young sea with a jeweled spear; drops from its tip become the islands of Japan. The imperial family traditionally descends from their granddaughter — sun goddess Amaterasu." },
  { title: "Amaterasu & the Cave", jp: "天岩戸", desc: "Offended by her brother, the sun goddess hid in a cave and the world went dark. The gods threw a party outside; hearing laughter, she peeked out and was gently drawn back by a mirror. The myth still anchors Japan's grandest ritual dances (kagura)." },
  { title: "Yōkai", jp: "妖怪", desc: "Japan's supernatural ecology: kappa river imps that love cucumbers, long-nosed tengu goblins, yuki-onna the snow woman, and hundreds more catalogued in Edo-era scrolls by artists like Toriyama Sekien — now beloved anime and game stars." },
  { title: "Kitsune & Tanuki", jp: "狐と狸", desc: "Shapeshifting foxes: clever tricksters, messengers of the god Inari, honored with statues at shrines everywhere. The tanuki (raccoon dog) is jolly and big-bellied, famous for transforming into a teapot in the tale Bunbuku Chagama." },
  { title: "Oni", jp: "鬼", desc: "Horned, tiger-skinned demons of mountains and hell. Warded off at Setsubun by thrown beans — 'Oni wa soto!' — and famously beaten by Momotarō with his monkey, pheasant and dog crew. Glaring oni-gawara roof tiles guard houses." },
  { title: "Yūrei & Kaidan", jp: "幽霊と怪談", desc: "Ghosts in white burial kimono, long black hair, no feet. Classic ghost-story plays like Yotsuya Kaidan (1759) still thrill on stage and screen; August's O-Bon welcomes ancestral spirits home — spooky season and family season in one." },
  { title: "Urban Legends", jp: "都市伝説", desc: "Folklore updates itself: Kuchisake-onna, the masked 'slit-mouthed woman' who asks 'Am I pretty?', Hanako-san in the school toilet stall, cursed video chains — campfire stories now spread by smartphone instead of flame." },
  { title: "Lucky Charms", jp: "縁起物", desc: "Maneki-neko cats beckoning customers, daruma dolls — fill in one eye when you set a goal, the other when you reach it, then burn them at New Year — plus shrine omamori amulets and little jizō statues guarding travelers and children." },
];

const SEASONS = [
  { title: "The Four Seasons", jp: "四季", desc: "Seasons rule Japanese culture: the old calendar even divided the year into 72 microseasons. Food, kimono motifs, haiku and greetings all follow the season — mentioning the season is politeness." },
  { title: "Sakura & Hanami", jp: "桜・花見", desc: "The cherry blossom front (sakura zensen) sweeps from Okinawa in January to Hokkaido in May. Millions picnic under the trees; TV maps forecast the bloom like weather. Beauty + brevity = why it matters." },
  { title: "Momijigari", jp: "紅葉狩り", desc: "Autumn's answer to hanami — 'hunting' fiery maples in temple gardens and gorges. The koyo front travels north-to-south, opposite of the sakura's." },
  { title: "Mount Fuji", jp: "富士山", desc: "3,776 m, perfectly conical, UNESCO-listed, and still an active stratovolcano (last eruption: 1707). It has inspired artists for centuries — climbing season runs July to early September." },
  { title: "Onsen", jp: "温泉", desc: "Some 3,000 volcanic hot springs: steamy outdoor rotenburo with mountain views, famous towns like Kusatsu, Hakone and Dogo, and strict etiquette (wash first! no swimsuits! tattoos often covered)." },
  { title: "Nature Islands", jp: "島国", desc: "Japan recounts 14,125 islands (2023). From Hokkaido's snow country to Okinawa's coral reefs, plus beaches, gorges, cedar forests and the famous cherry trees of Yoshino." },
  { title: "Tsuyu — Rainy Season", jp: "梅雨", desc: "Early June to mid-July, weather fronts drench the archipelago: umbrellas bloom, hydrangeas (ajisai) blaze purple and blue, and temples turn misty, moody and wonderfully empty. Plum-based comfort food appears everywhere." },
  { title: "Typhoon Season", jp: "台風", desc: "August–September typhoons sweep up from the Pacific. Trains stop preemptively, konbini shelves empty, and families hold cozy 'typhoon parties'. Japan's preparedness culture — drills, alert apps, sea walls — is among the world's best." },
  { title: "Snow Country", jp: "雪国 yukiguni", desc: "The Sea of Japan side buries towns under meters of powder: roof-shoveling rituals, candle-lit kamakura snow huts in Akita, and ski fields like Niseko. Kawabata's novel Snow Country opens with one of Japanese literature's most famous lines." },
];

const LANGUAGE = [
  { title: "Kanji", jp: "漢字", desc: "Logographic characters adopted from China from the 5th century. Schools teach 2,136 'jōyō' kanji — enough for newspapers. Each has Chinese-style on'yomi and native kun'yomi readings: 食 is both 'shoku' and 'ta-beru'. This very site drills 2,426 of them." },
  { title: "Kana", jp: "かな", desc: "Two phonetic scripts: hiragana's flowing curves write native words and grammar; katakana's angular signs handle loanwords, robot voices and emphasis. Furigana — baby kana printed beside hard kanji — help kids and learners read along." },
  { title: "Keigo", jp: "敬語", desc: "Honorific language in three registers — polite teineigo, respect-raising sonkeigo, humble kenjōgo — where whole verbs transform (いる → いらっしゃる). JLPT drills it from N4 up; office workers re-learn it for business calls." },
  { title: "Dialects", jp: "方言 hōgen", desc: "Kansai-ben's friendly rollercoaster ('nandeyanen!'), Tōhoku's quiet drawl, Kyūshū's 'bai' endings, and Okinawan tongues so distinct UNESCO calls them endangered. Tokyo-standard hyōjungo — what NHK speaks — is what textbooks teach." },
  { title: "Wasei-Eigo", jp: "和製英語", desc: "'Japanese-made English': sararīman (office worker), skinship (bonding touch), handle (steering wheel). Sounds English, means something brand new — a whole category of false friends to watch for." },
  { title: "Onomatopoeia", jp: "オノマトペ", desc: "Japanese overflows with sound-and-feel words: kirakira (sparkle), doki doki (heart thump), fuwa fuwa (fluffy), gara gara (rattling empty). Manga panels live on them, and daily speech uses them constantly — learn twenty and sound instantly natural." },
  { title: "Counters", jp: "助数詞", desc: "Counting changes with shape: one flat thing = ichi-mai, one long thing = ip-pon, one small animal = ip-piki, one person = hitori. Books count in satsu, buildings in ken. Everyone starts with the famous dozen and grows from there." },
  { title: "Names & Honorifics", jp: "名前と敬称", desc: "Family name comes first (Yamada Tarō). Suffixes do the polite work: -san for everyone, -kun and -chan for juniors and kids, -sama for customers and gods. Calling a stranger by bare given name is nearly unthinkable." },
  { title: "Writing Directions", jp: "縦書き・横書き", desc: "Novels run top-to-bottom, right-to-left (tategaki); screens and textbooks run left-to-right (yokogaki); manga spines open 'backwards' from Western eyes. Both systems share pages happily — even in the same magazine." },
];

const ARCHITECTURE = [
  { title: "Castles", jp: "城 shiro", desc: "Wood-and-stone fortresses with soaring tenshu donjons and curved 'musha-gaeshi' walls built to topple attackers. Himeji, the 'White Heron', is the grandest survivor (UNESCO); Matsumoto's black 'Crow' and Inuyama keep original interiors; Osaka's is a 1931 reconstruction." },
  { title: "Shrines", jp: "神社 jinja", desc: "Timber, cedar bark and unpainted honesty — with famous vermilion exceptions. Ise Grand Shrine is rebuilt every 20 years (shikinen sengū, next in 2033) so carpentry skills never die: a 1,300-year tradition of starting fresh." },
  { title: "Temples & Pagodas", jp: "寺と塔", desc: "Buddhist architecture that arrived via Korea and China in the 6th century. Five-story pagodas hide a central shinbashira pillar that swings like a pendulum — earthquake engineering centuries early. Hōryū-ji (607) ranks among the world's oldest wooden buildings." },
  { title: "Machiya & Farmhouses", jp: "町家・民家", desc: "Kyoto's wooden townhouses: lattice windows, earthen toriniwa corridors and hidden inner gardens. In the mountains, the thatched gasshō-zukuri farmhouses of Shirakawa-gō and Gokayama (UNESCO) raise roofs 'like hands in prayer'." },
  { title: "Gardens", jp: "庭園 teien", desc: "Landscape as philosophy: Ryōan-ji's dry karesansui arranges 15 stones so one is always hidden; Kenroku-en builds stroll paths that look perfect every season; 'borrowed scenery' (shakkei) frames distant mountains as living backdrop." },
  { title: "Tea Houses", jp: "茶室 chashitsu", desc: "Intimate two-tatami rooms entered through the nijiriguchi crawl-door — everyone bows and stoops, making all guests equal. Katsura Imperial Villa's pavilions are the pinnacle of sukiya style; even Frank Lloyd Wright borrowed its lines." },
  { title: "Tatami Rooms", jp: "畳", desc: "Rooms measured in mat counts ('a six-jō room'), with a tokonoma alcove for one hanging scroll and seasonal flowers — the room's artwork changes weekly. Etiquette: avoid stepping on tatami edges; sit seiza on cushions when formal." },
  { title: "Modern Architecture", jp: "現代建築", desc: "Tadao Ando's concrete-and-light (Church of the Light), Kengo Kuma's wooden lattices (National Stadium), and the Metabolists' bold 1960s megastructures. Behind it all: seismic engineering — base isolators and dampers — that quietly leads the world." },
  { title: "Stations & Megastructures", jp: "駅", desc: "Shinjuku Station moves about 3.5 million riders a day — the busiest on Earth — with department stores stacked on top and malls below. Kyoto Station's 15-story steel 'canyon' and Tokyo Skytree make infrastructure into civic monuments." },
];

const MUSIC = [
  { title: "Taiko", jp: "太鼓", desc: "Ensemble drumming as sport and prayer — cedar trunks hollowed into drums weighing up to a ton. Festival chants go back centuries; groups like Kodō on Sado Island tour the world playing with full-body, martial precision." },
  { title: "Koto & Shakuhachi", jp: "箏・尺八", desc: "The 13-string koto zither plucks silver glides; the bamboo shakuhachi breathes airy, meditative tones — once carried by wandering Zen monks as 'blowing Zen', a spiritual practice in itself." },
  { title: "Gagaku", jp: "雅楽", desc: "The imperial court's music and dance, performed continuously for over 1,200 years — the world's oldest orchestral tradition (UNESCO). Sho mouth organs shimmer like halos; bugaku masks glare across the stage." },
  { title: "Shamisen", jp: "三味線", desc: "The three-string lute that drives geisha parties, kabuki entrances and puppet plays. Tsugaru-jamisen from Aomori plays it wild and bluesy — today amplified and rock-infused by the Yoshida Brothers." },
  { title: "Rakugo", jp: "落語", desc: "400-year-old comic storytelling: one performer on a cushion, playing every character with just a fan and a hand towel. The punchline (ochi) 'drops' at the end — hence the name. Still a TV and radio staple." },
  { title: "Manzai", jp: "漫才", desc: "Two-person stand-up: the boke says the absurd thing, the tsukkomi fires back 'That makes no sense!'. Comedy duos rule Japanese variety TV, and Kansai comedy agencies like Yoshimoto are entertainment empires." },
  { title: "Karaoke", jp: "カラオケ", desc: "Invented in Japan (Daisuke Inoue, 1971) because he couldn't play trumpet on demand. All-night box rooms, drink orders, tambourines and scoring software that flatters everyone — group bonding by microphone." },
  { title: "Enka", jp: "演歌", desc: "Nostalgic ballads of love, harbors and sake, sung with trembling kobushi vibrato. Once radio kings, now the beloved territory of karaoke grandmas — Misora Hibari remains the genre's eternal queen." },
  { title: "Matsuri Bayashi", jp: "祭り囃子", desc: "The festival soundtrack: shinobue flutes, drums, gongs and hand-claps anyone can join. Bon Odori and Awa Odori tunes are so catchy that whole cities dance the same steps every August." },
];

const LITERATURE = [
  { title: "The Tale of Genji", jp: "源氏物語", desc: "Written around 1008 by court lady Murasaki Shikibu — often called the world's first novel. A thousand pages of Heian romance, poetry and palace intrigue, still read and loved a millennium later." },
  { title: "Haiku & Bashō", jp: "俳句", desc: "Seventeen syllables (5-7-5) holding a season word (kigo) and a twist. The wandering master Matsuo Bashō wrote 'old pond — a frog jumps in, the sound of water' and turned travel journals into classics (Oku no Hosomichi)." },
  { title: "Man'yōshū", jp: "万葉集", desc: "Japan's oldest poetry anthology (c. 759): some 4,500 poems by emperors and farmers alike, written in man'yōgana — the script that evolved into kana. The current era name 'Reiwa' was plucked from its verses." },
  { title: "Modern Classics", jp: "近代文学", desc: "Natsume Sōseki (I Am a Cat; his face is on the 1,000-yen note), Ryūnosuke Akutagawa (Rashōmon — Japan's top literary prize carries his name) and Osamu Dazai (No Longer Human, a perpetual bestseller)." },
  { title: "Nobel Writers", jp: "ノーベル文学賞", desc: "Yasunari Kawabata won Japan's first Literature Nobel (1968) with snow-quiet novels; Kenzaburō Ōe followed (1994); Kazuo Ishiguro, born in Nagasaki, won in 2017 writing in English. Murakami fans keep the waiting room busy." },
  { title: "Murakami & the World", jp: "村上春樹", desc: "Haruki Murakami's jazz-soaked surrealism (Norwegian Wood, Kafka on the Shore, 1Q84) made him the most-translated Japanese novelist alive — cats, jazz bars and 'little people' went global." },
  { title: "Light Novels", jp: "ラノベ", desc: "Fast-read pulp with anime covers: descendants of prewar pulp magazines, now powering the isekai boom ('reborn in another world'). The pipeline pulp → light novel → manga → anime drives the whole industry." },
  { title: "Manga Storytelling", jp: "漫画", desc: "Osamu Tezuka, 'the god of manga', gave comics cinematic depth (Phoenix, Buddha). Today's shelves run from Vagabond's ink-brush samurai to literary essay manga — serialized now more on phone apps than paper." },
];

const FASHION = [
  { title: "Harajuku Street Tribes", jp: "原宿系", desc: "Takeshita Street is a runway: decora's rainbow clips, fairy-kei pastels, goth-lace punks and handmade everything. In the '90s, Yoyogi Park's rockabillies and cosplayers turned Sundays into open-air fashion TV." },
  { title: "Lolita Fashion", jp: "ロリータ", desc: "Bell skirts, petticoats and lace — not costume but a full subculture with its own etiquette and magazines. Streams split into sweet, gothic and classic; brands like Angelic Pretty ship worldwide from Tokyo." },
  { title: "Gyaru", jp: "ギャル", desc: "The 1990s rebellion: bleached hair, dramatic nails, school uniforms worn their own way — ganguro's deep tans shocked the nation. Today's layered 'ryōsangata' style carries the free spirit forward." },
  { title: "Uniform Culture", jp: "制服 seifuku", desc: "School uniforms (sailor collar to blazer) became fashion and cosplay categories of their own. Add salaryman dark suits and conbini staff uniforms worn with pride — dressing 'as your role' is part of harmony." },
  { title: "Denim & Ametora", jp: "デニム", desc: "Okayama's Kojima district makes the world's most revered selvedge denim — 'Japan blue'. After WWII, 'Ametora' (American trad) reshaped menswear: ivy jackets, navy blazers and jeans became Japanese classics." },
  { title: "Designer Revolution", jp: "デザイナー", desc: "In early-1980s Paris, Issey Miyake, Yohji Yamamoto and Rei Kawakubo (Comme des Garçons) redefined beauty with black, asymmetry and deconstruction. Today's Uniqlo — plus Nigo at Kenzo, Sacai, Visvim — carries the wave global." },
  { title: "Kawaii & Characters", jp: "キャラもの", desc: "Cuteness is worn: Hello Kitty bags, Rilakkuma plush, gacha-capsule jewelry and character collabs on every corner. City mascots (yuru-chara) even follow official conduct codes." },
  { title: "Vintage Hunting", jp: "古着 furugi", desc: "Koenji and Shimokitazawa in Tokyo, Amemura in Osaka: recycle shops packed with band tees, '80s preppy and deadstock. What began as thrift became treasure hunting — some vintage now sells above retail." },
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
  { title: "Tokusatsu", jp: "特撮", desc: "Special-effects heroes: Godzilla (1954) stomped into movie history, Ultraman (1966) and Kamen Rider (1971) still fight weekly, and Super Sentai became Power Rangers. Miniature cities and suit actors remain a proud craft." },
  { title: "VTubers & Streamers", jp: "Vtuber", desc: "Motion-captured avatars with millions of fans: Kizuna AI coined the form (2016), and agencies like Hololive and Nijisanji now fill arenas — 'virtual idols' touring as real concerts." },
  { title: "Gachapon & Pachinko", jp: "ガチャ・パチンコ", desc: "Capsule toy machines line every station — collectible miniatures for a couple hundred yen. Pachinko parlors, meanwhile, hum with pinball-derived machines that turned a legal gray zone into a multi-billion-yen pastime." },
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
  { title: "School Life", jp: "学校生活", desc: "Students clean their own classrooms (sōji), eat lunch from steel kyūshoku trolleys, and pour afternoons into bukatsu club activities — baseball, band, go club — which many adults remember as life's main stage." },
  { title: "Hanko & Paperwork", jp: "印鑑", desc: "Registered personal seals (jitsuin) still sign contracts, bank accounts and apartment leases alongside (or instead of) signatures. Digital reform is slowly retiring them — but the little red stamp remains mighty." },
  { title: "Ryokan Stays", jp: "旅館", desc: "The classic inn: tatami rooms, yukata robes, tea on arrival, kaiseki dinner, and futons laid out by staff while you bathe. Rules are simple — onsen first, dinner in yukata, breakfast early. Unforgettable either way." },
];

const TECHNOLOGY = [
  { title: "Shinkansen", jp: "新幹線", desc: "The 1964 bullet train invented high-speed rail and, in nearly 60 years, has carried billions with zero passenger fatalities. Nozomi services run at 300 km/h to the minute; the maglev Chūō line under construction has hit 603 km/h in tests." },
  { title: "Robotics", jp: "ロボット", desc: "From Honda's dancing ASIMO to Hiroshi Ishiguro's eerily lifelike androids and PARO, the fluffy therapeutic robot seal. Offstage, Japan builds roughly half the world's industrial robots — FANUC's famous factories use robots to make robots." },
  { title: "The Washlet", jp: "温水洗浄便座", desc: "TOTO's 1980 toilet transformed bathrooms worldwide: heated seats, warm-water spray, sound-masking music. Shrine lore even honors toilet gods for cleanliness — the 'super toilet' is a point of national pride." },
  { title: "Gadget Inventions", jp: "ガジェット", desc: "The Sony Walkman (1979) untethered music; Seiko's Astron (1969) launched quartz watches; Tamagotchi, Game Boy, the blue LED (Nobel, 2014) and instant ramen (1958) all trace here. Every tech museum is a victory lap." },
  { title: "IC Cards & Cashless", jp: "ICカード", desc: "Tap-and-go Suica/Pasmo cards pay for trains, konbini runs, lockers and vending machines. Mobile Suica lives in every phone wallet, and QR payments keep pushing the 'seamless city' further along." },
  { title: "Content Craft", jp: "コンテンツ技術", desc: "Anime pipelines went digital but keep hand-drawn souls (Ghibli still inks by hand); game studios build engines and iconic consoles; Hatsune Miku's holograms sell out real arenas. Content now exports alongside cars and steel." },
  { title: "Space & Supercomputing", jp: "宇宙と計算", desc: "JAXA's Hayabusa2 brought asteroid dust home (2020); the Fugaku supercomputer topped world rankings for weather and drug research; astronauts rotate through the ISS while a Toyota-built lunar rover takes shape." },
  { title: "Monozukuri & Kaizen", jp: "ものづくり・改善", desc: "'Making things' as craft and character: Toyota's kaizen — continuous, small, forever — reshaped global industry. The same obsession with the last 1% runs through sushi knives, cameras and violin strings." },
];

const REGIONS = [
  { title: "Hokkaido", jp: "北海道", desc: "Japan's wild north: powder-snow ski fields, Sapporo's miso ramen and Snow Festival, lavender fields in Furano, dairy everything — and the Ainu, the islands' indigenous people, officially recognized in 2019." },
  { title: "Tōhoku", jp: "東北", desc: "The snow-deep, festival-proud north: Aomori's Nebuta floats, Akita's candle-lit kamakura snow huts, samurai city Sendai, Nyūtō onsen's milky baths — and the visible, hopeful recovery of the 2011 tsunami coast." },
  { title: "Kantō & Tokyo", jp: "関東・東京", desc: "The world's largest metro area (~37 million): Tokyo's neon, museums and endless food, plus day trips to Kamakura's Great Buddha, Nikkō's gold-leaf shrines and Yokohama's harbor Chinatown." },
  { title: "Chūbu", jp: "中部", desc: "Mount Fuji presides over the middle: Nagoya's miso katsu and hitsumabushi eel, Kanazawa's gold leaf and Kenroku-en garden, Takayama's preserved old town and the thatched village of Shirakawa-gō." },
  { title: "Kansai", jp: "関西", desc: "The cultural heart: Kyoto's 1,600 temples, Nara's bowing deer and Great Buddha, Osaka's 'kuidaore' eat-til-you-drop swagger and comedy stages, Kobe's beef and sake breweries — all spoken in the beloved Kansai dialect." },
  { title: "Chūgoku & Shikoku", jp: "中国・四国", desc: "Hiroshima's Peace Park and okonomiyaki, Miyajima's floating torii, and Shikoku's 88-temple pilgrimage walked by white-clad henro. The Seto Inland Sea adds art islands — Naoshima's Ando museums draw design pilgrims." },
  { title: "Kyūshū", jp: "九州", desc: "Volcano country: steaming Beppu and Yufuin onsen, ash-dusted Sakurajima over Kagoshima, Fukuoka's riverside yatai ramen stalls and Nagasaki's cosmopolitan, Portuguese-and-Dutch-flavored past." },
  { title: "Okinawa", jp: "沖縄", desc: "The former Ryukyu Kingdom: gusuku castle ruins (UNESCO), shisa lion guardians, awamori liquor, long-life goya and tofu cuisine, coral reefs — and an unmistakable soundtrack of sanshin strings." },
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
  "Godzilla holds a residence certificate in Shinjuku, where he serves as special resident and tourism ambassador.",
  "Japanese gave the world 'emoji', 'tsunami', 'karaoke' and 'tycoon' (from taikun, 'great lord').",
  "Ise Grand Shrine has been torn down and rebuilt every 20 years for some 1,300 years — the next rebuild is 2033.",
  "Japan's anime industry moves over ¥3 trillion a year — roughly the entire GDP of Malta.",
  "Karaoke inventor Daisuke Inoue never patented his machine; he won an Ig Nobel Peace Prize instead, for 'teaching people to tolerate each other'.",
];

const ABOUT: { head: string; body: string }[] = [
  {
    head: "An archipelago that raised a culture",
    body: "Japan is a long arc of 14,125 islands off the east coast of Asia, stitched from four main islands — Honshu, Hokkaido, Kyushu and Shikoku — plus thousands of smaller ones. About three-quarters of the land is mountainous forest, most people live on narrow coastal plains, and the earth itself is alive here: over 100 active volcanoes, thousands of earthquakes a year, steam rising from some 3,000 hot springs. Culture in Japan grew directly out of this geography. Seasons are sharp and dramatic, the sea provides, the mountains are sacred — and nature, generous and dangerous at once, is met with respect, preparation and gratitude rather than bravado.",
  },
  {
    head: "Borrow, absorb, refine — make it Japanese",
    body: "Japan's signature cultural move is borrowing something, mastering it completely, then refining it until it becomes unmistakably Japanese. Writing came from China and grew the unique kana syllabaries; Buddhism arrived in the 6th century and rooted itself into Shinto ground; tea crossed over from Chinese monasteries and became the chadō tea ceremony; tempura arrived with Portuguese missionaries and was perfected in Edo; baseball, denim and jazz sailed in and were adopted with obsessive craft. Japan rarely erases what came before — it layers. The old shrine still stands beside the glass tower, and both feel inevitable.",
  },
  {
    head: "Wa — harmony as the social engine",
    body: "The character 和 (wa, harmony) hides in plain sight everywhere: washoku (Japanese food), wafū (Japanese style), wagashi (Japanese sweets). Beneath those words sits a deep social instinct — keep the group flowing, don't force your ego into the room, notice how others are doing. It shows up as kūki wo yomu ('reading the air'), as meiwaku shinaide ('don't cause trouble for others') drilled into children, and as the famously quiet trains and spotless streets visitors always mention. It also explains honne and tatemae — true feelings and public face — two registers of honesty that coexist politely.",
  },
  {
    head: "Two faiths, zero conflict",
    body: "Japan runs on two religions at once, comfortably. Shinto, the indigenous faith, honors kami — spirits of mountains, rivers, trees and ancestors — with purification, festivals and millions of shrine visits. Buddhism, arriving from the continent, contributes temples, philosophy and care for the dead. The famous rhythm says it all: born Shinto (a baby's first shrine visit), married Western-style (chapel and white dress), buried Buddhist (grave and ancestors). Nobody finds the contradiction. Faith here is practice and vocabulary, not membership.",
  },
  {
    head: "Nature as art director",
    body: "The four seasons are not just weather in Japan — they are the calendar of taste. Menus change monthly, kimono patterns and haiku must carry a seasonal word (kigo), and greetings mention the plum rain or the autumn moon; the old calendar counted 72 microseasons with names like 'east wind melts the ice'. From this comes mono no aware — the bittersweet awareness that beautiful things pass, felt most sharply under cherry blossoms — plus wabi-sabi, the love of weathered, imperfect, quiet things, and ma, the expressive power of empty space.",
  },
  {
    head: "The craftsman's way",
    body: "Shokunin (artisan) is less a job title than a way of walking through the world: the sushi master who spends years on rice alone, the swordsmith folding steel by hand, the indigo dyer who runs the same vat for forty years. Its industrial descendant is kaizen — continuous small improvements — the method that rebuilt Toyota and reshaped factories worldwide. The same spirit keeps the world's oldest companies alive: temple builder Kongō Gumi (578 CE) and ryokan like Hōshi (718) have handed down one trade for over a millennium.",
  },
  {
    head: "Etiquette is empathy, made visible",
    body: "Visitors often read Japanese manners as a rulebook. Locals experience them as empathy practice. You take off your shoes because the threshold divides the dusty world from someone's clean home. You bow instead of shaking hands because it keeps distance and respect adjustable with millimeter precision. You carry your trash home because the street belongs to everyone. Gifts come wrapped because the wrapping is the thought made visible. Learn one rule and you learn a relationship, not just a behavior.",
  },
  {
    head: "Food as a worldview",
    body: "Washoku is UNESCO-listed heritage not just because Japan eats well (it does) but because the meal encodes the culture: ichijū-sansai, the 'one soup, three dishes' balance; seasonality on every plate; umami — identified here by chemist Kikunae Ikeda in 1908 — as the fifth taste; and the rituals of itadakimasu ('I humbly receive — this meal took life and labor') and gochisōsama ('thank you for the feast'). Even a konbini onigiri carries that grammar: rice shaped, wrapped and offered.",
  },
  {
    head: "Tradition and future, same frame",
    body: "Japan refuses the choice between old and new. A bride may wear shiromuku at the shrine while the reception rents a robot emcee. Kyoto machiya townhouses become third-wave cafés; shrines sell goshuin stamps and QR-code prayers; Awa Odori dancers spin beside LED billboards. The culture does not preserve itself under glass — it keeps living, updating like software while keeping its source code intact. That duality is exactly what makes any Japanese street so fascinating to walk.",
  },
  {
    head: "Not one Japan — many",
    body: "Tokyo's 37 million people move at one speed; Kyoto's lanes at another; Okinawa's islands at yet another. Kansai speaks louder, jokes harder, and claims its dialect as the true language of comedy. Tōhoku buries itself in snow; Hokkaido farms on a frontier scale and remembers its Ainu heritage; Kyūshū steams with volcanoes; Okinawa carries the distinct Ryukyu kingdom's music, food and architecture. Even noodles obey borders — Sapporo miso, Hakata tonkotsu, Tokyo shōyu. Japan is a bundle of micro-cultures wearing one flag.",
  },
  {
    head: "Language is the doorway",
    body: "Japanese is not just a tool the culture uses — it is the culture's operating system. Keigo encodes hierarchy and care. Onomatopoeia carries feeling (doki doki, kirakira). Aizuchi — the little hai, ee and naruhodo sprinkled while someone else speaks — makes conversation teamwork. Indirectness ('chotto muzukashii…' — 'that's a bit difficult…' — often means 'no') protects everyone's face. Learning Japanese therefore teaches manners, humor and history at the same time. It is hard, it is slow, and that is exactly the point of this site.",
  },
  {
    head: "The long continuity",
    body: "Few cultures run this unbroken. The imperial line traces (in tradition) to 660 BCE; the Man'yōshū anthology from the 8th century is still quoted for era names; Ise Grand Shrine has been rebuilt every 20 years for some 1,300 years so that carpentry knowledge never dies; families still tend graves their ancestors carved centuries ago. Continuity here is not nostalgia — it is infrastructure. Festivals older than most countries are still funded, trained and danced by neighborhood associations, with teenagers learning the steps their great-great-grandparents danced.",
  },
  {
    head: "Start exploring",
    body: "Everything below is a doorway: traditions and their crafts, festivals through the year, food as philosophy, martial arts as discipline, religion and mythology, language, architecture, music, literature, fashion, pop culture, daily etiquette, technology, regions, history and a shelf of fun facts. And whenever curiosity strikes — Nikki AI lives in the bottom-right corner of every page. Ask in any language, upload a photo of a menu or a sign, and keep going: がんばって！",
  },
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
          <p className="jp mb-4 text-xs font-semibold text-primary">読み物 ・ a long read — about 5 minutes</p>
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
