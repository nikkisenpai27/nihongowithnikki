/**
 * All 47 prefectures of Japan (都道府県) with capitals, regions and notes.
 * Used by the Culture section's interactive prefecture explorer + Google Map.
 *
 * Region layout follows the standard eight-block convention:
 * 1 + 6 + 7 + 9 + 7 + 5 + 4 + 8 = 47.
 */

export type PrefectureRegionId =
  | "hokkaido"
  | "tohoku"
  | "kanto"
  | "chubu"
  | "kansai"
  | "chugoku"
  | "shikoku"
  | "kyushu";

export interface PrefectureRegionMeta {
  id: PrefectureRegionId;
  label: string;
  jp: string;
  /** Card tint color (kept out of blue/indigo on purpose). */
  tint: string;
  blurb: string;
}

export interface Prefecture {
  name: string;
  jp: string;
  capital: string;
  capitalJp: string;
  region: PrefectureRegionId;
  desc: string;
}

export const PREFECTURE_REGIONS: PrefectureRegionMeta[] = [
  { id: "hokkaido", label: "Hokkaidō", jp: "北海道", tint: "#0f9d76", blurb: "The northern frontier" },
  { id: "tohoku", label: "Tōhoku", jp: "東北", tint: "#c2410c", blurb: "Snow, festivals and samurai north" },
  { id: "kanto", label: "Kantō", jp: "関東", tint: "#be185d", blurb: "Tokyo and its neighbors" },
  { id: "chubu", label: "Chūbu", jp: "中部", tint: "#b45309", blurb: "Mount Fuji and the mountain heart" },
  { id: "kansai", label: "Kansai", jp: "関西", tint: "#7c3aed", blurb: "The cultural soul: Kyoto, Osaka, Nara" },
  { id: "chugoku", label: "Chūgoku", jp: "中国", tint: "#15803d", blurb: "Peace, shrines and limestone west" },
  { id: "shikoku", label: "Shikoku", jp: "四国", tint: "#ca8a04", blurb: "Pilgrimage island of the 88 temples" },
  { id: "kyushu", label: "Kyūshū & Okinawa", jp: "九州・沖縄", tint: "#e11d48", blurb: "Volcanoes, beaches and the Ryukyu kingdom" },
];

export const PREFECTURES: Prefecture[] = [
  /* ---------------- Hokkaidō (1) ---------------- */
  {
    name: "Hokkaido",
    jp: "北海道",
    capital: "Sapporo",
    capitalJp: "札幌",
    region: "hokkaido",
    desc: "Japan's wild northern frontier: powder-snow ski fields, lavender fields in Furano, dairy and miso ramen, the Sapporo Snow Festival — and the homeland of the indigenous Ainu.",
  },

  /* ---------------- Tōhoku (6) ---------------- */
  {
    name: "Aomori",
    jp: "青森県",
    capital: "Aomori",
    capitalJp: "青森市",
    region: "tohoku",
    desc: "Famous for the Nebuta Matsuri's giant illuminated floats, crisp apples and bluefin tuna, the Oirase Gorge, and the Shirakami-Sanchi beech forest (UNESCO).",
  },
  {
    name: "Iwate",
    jp: "岩手県",
    capital: "Morioka",
    capitalJp: "盛岡市",
    region: "tohoku",
    desc: "Tōhoku's largest prefecture: the UNESCO temple gardens of Hiraizumi, Morioka's ironware and wagashi sweets, and the dramatic Sanriku ria coast.",
  },
  {
    name: "Miyagi",
    jp: "宮城県",
    capital: "Sendai",
    capitalJp: "仙台市",
    region: "tohoku",
    desc: "Home of samurai lord Date Masamune's city Sendai, Matsushima — one of Japan's Three Views — gyutan beef tongue and zunda-mochi edamame sweets.",
  },
  {
    name: "Akita",
    jp: "秋田県",
    capital: "Akita",
    capitalJp: "秋田市",
    region: "tohoku",
    desc: "Namahage ogre visits at New Year, candle-lit kamakura snow huts in Yokote, the Kanto pole festival, loyal Akita dogs and milky mountain onsen like Nyūtō.",
  },
  {
    name: "Yamagata",
    jp: "山形県",
    capital: "Yamagata",
    capitalJp: "山形市",
    region: "tohoku",
    desc: "Zao's 'snow monsters' (juhyō), the three sacred Dewa Sanzan mountains, Yamadera's cliffside temple, and top-class cherries and pears.",
  },
  {
    name: "Fukushima",
    jp: "福島県",
    capital: "Fukushima",
    capitalJp: "福島市",
    region: "tohoku",
    desc: "Aizu-Wakamatsu's samurai Tsuruga Castle, the thatched post town of Ouchi-juku, Kitakata ramen — and a hopeful, rebuilding 2011-coast story.",
  },

  /* ---------------- Kantō (7) ---------------- */
  {
    name: "Ibaraki",
    jp: "茨城県",
    capital: "Mito",
    capitalJp: "水戸市",
    region: "kanto",
    desc: "Kairaku-en garden's 3,000 plum trees, Hitachi Seaside Park's seasonal flower hills, Japan's natto fermentation capital and Lake Kasumigaura.",
  },
  {
    name: "Tochigi",
    jp: "栃木県",
    capital: "Utsunomiya",
    capitalJp: "宇都宮市",
    region: "kanto",
    desc: "Nikkō's gold-leaf Tōshōgū shrine (UNESCO), Edo Wonderland, gyoza-crazy Utsunomiya and Japan's top strawberry fields.",
  },
  {
    name: "Gunma",
    jp: "群馬県",
    capital: "Maebashi",
    capitalJp: "前橋市",
    region: "kanto",
    desc: "Legendary onsen towns Kusatsu and Ikaho, the Tomioka Silk Mill (UNESCO), and Takasaki — Japan's daruma doll capital.",
  },
  {
    name: "Saitama",
    jp: "埼玉県",
    capital: "Saitama",
    capitalJp: "さいたま市",
    region: "kanto",
    desc: "Tokyo's northern neighbor: Omiya's bonsai village, the Railway Museum, Chichibu's night festival and Kawagoe's 'Little Edo' warehouse streets.",
  },
  {
    name: "Chiba",
    jp: "千葉県",
    capital: "Chiba",
    capitalJp: "千葉市",
    region: "kanto",
    desc: "Tokyo Disneyland, Narita's airport and temple town, long Kujukuri beaches, peanut farms and Chōshi's soy-sauce breweries.",
  },
  {
    name: "Tokyo",
    jp: "東京都",
    capital: "Shinjuku",
    capitalJp: "新宿",
    region: "kanto",
    desc: "The 37-million-person capital: Shibuya's scramble, Asakusa's Sensō-ji, world museums and food, plus its own tropical islands — the Izu and Ogasawara chains.",
  },
  {
    name: "Kanagawa",
    jp: "神奈川県",
    capital: "Yokohama",
    capitalJp: "横浜市",
    region: "kanto",
    desc: "Kamakura's Great Buddha, Hakone onsen with Fuji views, Yokohama's Chinatown and harbor, and the Enoshima surf coast — the classic day-trip prefecture.",
  },

  /* ---------------- Chūbu (9) ---------------- */
  {
    name: "Niigata",
    jp: "新潟県",
    capital: "Niigata",
    capitalJp: "新潟市",
    region: "chubu",
    desc: "Japan's rice-and-sake heartland, Sado Island's taiko drummers and historic gold mines, Nagaoka's giant fireworks and deep snow-country onsen.",
  },
  {
    name: "Toyama",
    jp: "富山県",
    capital: "Toyama",
    capitalJp: "富山市",
    region: "chubu",
    desc: "Gateway to the Tateyama Kurobe Alpine Route's giant snow walls, Toyama Bay's glowing firefly squid, and a 300-year pharmaceutical tradition.",
  },
  {
    name: "Ishikawa",
    jp: "石川県",
    capital: "Kanazawa",
    capitalJp: "金沢市",
    region: "chubu",
    desc: "Kanazawa's Kenroku-en garden, samurai and geisha districts, 99% of Japan's gold leaf, Kutani porcelain and Noto's Wajima lacquer.",
  },
  {
    name: "Fukui",
    jp: "福井県",
    capital: "Fukui",
    capitalJp: "福井市",
    region: "chubu",
    desc: "Eihei-ji, the head temple of Sōtō Zen, one of the world's great dinosaur museums, Tōjinbō's cliffs, Echizen washi paper and winter crab.",
  },
  {
    name: "Yamanashi",
    jp: "山梨県",
    capital: "Kofu",
    capitalJp: "甲府市",
    region: "chubu",
    desc: "Fuji's northern lakes — the turquoise Fuji Five Lakes — wine and peach orchards, Shōsenkyō gorge and steaming hōtō noodle pots.",
  },
  {
    name: "Nagano",
    jp: "長野県",
    capital: "Nagano",
    capitalJp: "長野市",
    region: "chubu",
    desc: "1998 Winter Olympics host: Zenkō-ji temple, snow monkeys bathing in onsen, the Kamikōchi alpine valley, soba heartland and Matsumoto's black 'Crow Castle'.",
  },
  {
    name: "Gifu",
    jp: "岐阜県",
    capital: "Gifu",
    capitalJp: "岐阜市",
    region: "chubu",
    desc: "Cormorant fishing (ukai) on the Nagara River, Takayama's preserved old town, the UNESCO thatched village of Shirakawa-gō and Gujō's all-night dance.",
  },
  {
    name: "Shizuoka",
    jp: "静岡県",
    capital: "Shizuoka",
    capitalJp: "静岡市",
    region: "chubu",
    desc: "Fuji's southern face, Japan's green-tea capital, the deep Suruga Bay, Izu's onsen coastline, and Hamamatsu — home of Yamaha, Suzuki and Kawai.",
  },
  {
    name: "Aichi",
    jp: "愛知県",
    capital: "Nagoya",
    capitalJp: "名古屋市",
    region: "chubu",
    desc: "Land of the unifier samurai (Oda, Toyotomi, Tokugawa were all born here): Nagoya Castle, hitsumabushi eel and miso katsu, Inuyama Castle and Toyota's global HQ.",
  },

  /* ---------------- Kansai (7) ---------------- */
  {
    name: "Mie",
    jp: "三重県",
    capital: "Tsu",
    capitalJp: "津市",
    region: "kansai",
    desc: "Ise Grand Shrine — Japan's holiest — the pearl-diving ama women of Toba, Matsusaka beef and the Iga ninja museum.",
  },
  {
    name: "Shiga",
    jp: "滋賀県",
    capital: "Otsu",
    capitalJp: "大津市",
    region: "kansai",
    desc: "Lake Biwa, Japan's largest, Enryaku-ji's warrior-monks on Mount Hiei (UNESCO), Hikone Castle and Ōmi beef.",
  },
  {
    name: "Kyoto",
    jp: "京都府",
    capital: "Kyoto",
    capitalJp: "京都市",
    region: "kansai",
    desc: "Japan's thousand-year capital: some 1,600 temples and 400 shrines, the geisha of Gion, kaiseki cuisine, Arashiyama's bamboo and Fushimi Inari's thousand torii.",
  },
  {
    name: "Osaka",
    jp: "大阪府",
    capital: "Osaka",
    capitalJp: "大阪市",
    region: "kansai",
    desc: "The nation's kitchen: kuidaore food culture — takoyaki, okonomiyaki, kushikatsu — Dōtonbori's neon, Osaka Castle, comedy clubs and America-mura street style.",
  },
  {
    name: "Hyogo",
    jp: "兵庫県",
    capital: "Kobe",
    capitalJp: "神戸市",
    region: "kansai",
    desc: "Kobe beef and harbor chic, the UNESCO White Heron Castle of Himeji, the Nada sake district, Kinosaki's seven public baths and Awaji Island.",
  },
  {
    name: "Nara",
    jp: "奈良県",
    capital: "Nara",
    capitalJp: "奈良市",
    region: "kansai",
    desc: "Japan's first permanent capital: bowing deer, Tōdai-ji's Great Buddha, Kasuga's lantern-lined paths, Hōryū-ji — the world's oldest wooden building — and Miwa sōmen noodles.",
  },
  {
    name: "Wakayama",
    jp: "和歌山県",
    capital: "Wakayama",
    capitalJp: "和歌山市",
    region: "kansai",
    desc: "The Kumano Kodō pilgrimage routes (UNESCO), the monasteries and graveyard of Kōyasan, Shirahama's beaches and umeboshi-and-mandarin groves.",
  },

  /* ---------------- Chūgoku (5) ---------------- */
  {
    name: "Tottori",
    jp: "鳥取県",
    capital: "Tottori",
    capitalJp: "鳥取市",
    region: "chugoku",
    desc: "Japan's only sand dunes and the Sand Museum, the sacred volcano Daisen, matsuba crab feasts — and Hokuei, hometown of Detective Conan.",
  },
  {
    name: "Shimane",
    jp: "島根県",
    capital: "Matsue",
    capitalJp: "松江市",
    region: "chugoku",
    desc: "Izumo Taisha, where all eight million gods are said to meet each October, Matsue Castle and its tea culture, the Adachi Museum garden and the Iwami Ginzan silver mine (UNESCO).",
  },
  {
    name: "Okayama",
    jp: "岡山県",
    capital: "Okayama",
    capitalJp: "岡山市",
    region: "chugoku",
    desc: "The 'Land of Sunshine': Kōraku-en garden and black Okayama Castle, Momotarō legend territory, Kurashiki's canal district and Kojima's world-famous denim.",
  },
  {
    name: "Hiroshima",
    jp: "広島県",
    capital: "Hiroshima",
    capitalJp: "広島市",
    region: "chugoku",
    desc: "Peace Memorial Park and the Atomic Bomb Dome (UNESCO), Miyajima's floating torii — one of Japan's Three Views — okonomiyaki layers, oysters and Carp baseball.",
  },
  {
    name: "Yamaguchi",
    jp: "山口県",
    capital: "Yamaguchi",
    capitalJp: "山口市",
    region: "chugoku",
    desc: "Akiyoshidō, Japan's biggest limestone cave, the 123 red torii of Motonosumi Shrine, Tsunoshima's turquoise bridge and Hagi — nursery town of the Meiji Restoration.",
  },

  /* ---------------- Shikoku (4) ---------------- */
  {
    name: "Tokushima",
    jp: "徳島県",
    capital: "Tokushima",
    capitalJp: "徳島市",
    region: "shikoku",
    desc: "The Awa Odori dance festival, the Naruto whirlpools, Iya Valley's vine bridges and a 400-year indigo-dyeing (aizome) heritage.",
  },
  {
    name: "Kagawa",
    jp: "香川県",
    capital: "Takamatsu",
    capitalJp: "高松市",
    region: "shikoku",
    desc: "Japan's smallest prefecture: Sanuki udon pilgrimages, Kotohira-gū shrine, Ritsurin Garden, Seto Inland Sea islands and the art island of Naoshima.",
  },
  {
    name: "Ehime",
    jp: "愛媛県",
    capital: "Matsuyama",
    capitalJp: "松山市",
    region: "shikoku",
    desc: "Dōgo Onsen — among Japan's oldest baths and a Spirited Away inspiration — hilltop Matsuyama Castle, mikan mandarins and the Shimanami Kaidō cycling route.",
  },
  {
    name: "Kochi",
    jp: "高知県",
    capital: "Kochi",
    capitalJp: "高知市",
    region: "shikoku",
    desc: "Sakamoto Ryōma's home turf, Katsurahama beach, seared bonito (katsuo no tataki), the clear Shimanto River and the Yosakoi festival's wooden clappers.",
  },

  /* ---------------- Kyūshū & Okinawa (8) ---------------- */
  {
    name: "Fukuoka",
    jp: "福岡県",
    capital: "Fukuoka",
    capitalJp: "福岡市",
    region: "kyushu",
    desc: "Gateway to Asia: riverside yatai ramen stalls (birthplace of tonkotsu), mentaiko, Dazaifu Tenmangū shrine and Yanagawa's canal boats.",
  },
  {
    name: "Saga",
    jp: "佐賀県",
    capital: "Saga",
    capitalJp: "佐賀市",
    region: "kyushu",
    desc: "The porcelain towns of Arita and Imari (400 years of export history), Karatsu ware, Yutoku Inari's hillside gates and nori seaweed farms in the Ariake Sea.",
  },
  {
    name: "Nagasaki",
    jp: "長崎県",
    capital: "Nagasaki",
    capitalJp: "長崎市",
    region: "kyushu",
    desc: "Centuries of international port history — Dutch, Chinese and Christian heritage — Glover Garden, hidden-Christian sites (UNESCO), champon noodles, castella cake and the Peace Park.",
  },
  {
    name: "Kumamoto",
    jp: "熊本県",
    capital: "Kumamoto",
    capitalJp: "熊本市",
    region: "kyushu",
    desc: "Mighty Kumamoto Castle, Mount Aso's enormous caldera, mascot superstar Kumamon, Suizen-ji's garden and horse-meat basashi.",
  },
  {
    name: "Oita",
    jp: "大分県",
    capital: "Oita",
    capitalJp: "大分市",
    region: "kyushu",
    desc: "Japan's onsen capital: Beppu's steaming 'hells', boutique baths in Yufuin, the temple valleys of Kunisaki and chicken tempura (toriten).",
  },
  {
    name: "Miyazaki",
    jp: "宮崎県",
    capital: "Miyazaki",
    capitalJp: "宮崎市",
    region: "kyushu",
    desc: "Sun-soaked surf beaches, Aoshima's island shrine, Takachiho Gorge's mythology and waterfalls, chicken nanban and the easygoing 'Miyazaki boogie'.",
  },
  {
    name: "Kagoshima",
    jp: "鹿児島県",
    capital: "Kagoshima",
    capitalJp: "鹿児島市",
    region: "kyushu",
    desc: "Sakurajima volcano glowing over the city, Satsuma samurai legend (Saigō Takamori), Sengan-en garden, kurobuta pork, shōchū and the UNESCO cedar forests of Yakushima.",
  },
  {
    name: "Okinawa",
    jp: "沖縄県",
    capital: "Naha",
    capitalJp: "那覇市",
    region: "kyushu",
    desc: "The former Ryukyu Kingdom: Shuri Castle, the Churaumi Aquarium, coral reefs and diving, goya champuru, awamori, sanshin music and Japan's famously long-lived island culture.",
  },
];

/** Build the Google Maps embed query for a prefecture (or all of Japan). */
export function prefectureMapQuery(pref?: Prefecture | null): string {
  if (!pref) return "Japan";
  if (pref.name === "Tokyo") return "Shinjuku, Tokyo, Japan";
  return `${pref.capital}, ${pref.name} Prefecture, Japan`;
}

export function mapsEmbedUrl(query: string, zoom: number): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&hl=en&output=embed`;
}

export function mapsLinkUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
