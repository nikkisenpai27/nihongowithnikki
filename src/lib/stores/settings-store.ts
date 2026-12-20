"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { assetUrl } from "@/lib/asset";

export type ColorTheme =
  | "sakura"
  | "matcha"
  | "ocean"
  | "minimal"
  | "night"
  | "tokyo-night"
  | "lavender"
  | "rainbow";
export type Mode = "light" | "dark" | "auto";

/** Kanji sheet box density: compact grid or expanded (readable) tiles. */
export type KanjiTileMode = "compact" | "expanded";
export type JpFont = "notojp" | "rounded" | "klee" | "mincho" | "gothic" | "yuji" | "hina" | "dot";

/** Background mode controls whether a wallpaper is shown and where it comes from. */
export type BackgroundMode = "none" | "preset" | "custom";

/** Built-in wallpaper presets. The actual image lives in /public/wallpapers/. */
export type BackgroundPreset =
  | "japan-city"
  | "sakura-garden"
  | "fuji-sunset"
  | "tokyo-night"
  | "lavender-field"
  | "wave"
  | "autumn-maple"
  | "bamboo-forest"
  | "snowy-fuji"
  | "zen-garden"
  | "starry-night"
  | "ocean-sunset"
  | "sakura-night"
  | "kyoto-street"
  | "upload-1"
  | "upload-2"
  | "upload-3-onepiece"
  | "upload-4-reze"
  | "upload-5-reze-bw"
  | "upload-6-onepiece-hd"
  | "upload-7"
  | "upload-8"
  | "upload-9"
  | "upload-10"
  | "upload-11"
  | "upload-12"
  | "upload-13"
  | "upload-14"
  | "upload-15"
  | "upload-16-fate"
  | "upload-17-fox-girl"
  | "upload-18-anime-girl"
  | "upload-19-cat-girl"
  | "upload-20-fox-vtuber"
  | "upload-21-anime-girl-4k"
  | "upload-22-in-bed"
  | "upload-23-night-room"
  | "upload-24-summer-room"
  | "upload-25-torii-gate"
  | "upload-26-wink-katana"
  | "upload-27-long-hair-ears"
  | "upload-28-hatsune-miku"
  | "upload-29-chainsaw-man"
  | "upload-30-cherry-blossom"
  | "upload-31-belmode"
  | "upload-32-gxplas"
  | "upload-33-anime-bed"
  | "anime-girl-1" | "anime-girl-2" | "anime-girl-3" | "anime-girl-4" | "anime-girl-5"
  | "anime-girl-6" | "anime-girl-7" | "anime-girl-8" | "anime-girl-9" | "anime-girl-10"
  | "anime-girl-11" | "anime-girl-12" | "anime-girl-13" | "anime-girl-14" | "anime-girl-15"
  | "anime-girl-16" | "anime-girl-17" | "anime-girl-18" | "anime-girl-19" | "anime-girl-20"
  | "anime-girl-21" | "anime-girl-22" | "anime-girl-23" | "anime-girl-24" | "anime-girl-25"
  | "anime-girl-26" | "anime-girl-27" | "anime-girl-28" | "anime-girl-29" | "anime-girl-30"
  | "anime-girl-31" | "anime-girl-32" | "anime-girl-33" | "anime-girl-34" | "anime-girl-35"
  | "anime-girl-36" | "anime-girl-37" | "anime-girl-38" | "anime-girl-39" | "anime-girl-40"
  | "upload-34-frieren" | "upload-35-pc-girl" | "upload-36-violet-evergarden"
  | "upload-37-yoru" | "upload-38-discord-gg" | "upload-39-dubstepgutter"
  | "upload-40-fubuki-opm" | "upload-41-gojo-jjk" | "upload-42-wallpaperflare"
  | "upload-43-wp-girl1" | "upload-44-wp-girl2" | "upload-45-ykjsd"
  | "upload-46-yuki-jjk"

// Self-hosted fonts (loaded via next/font in layout.tsx) use CSS variables.
// On-demand fonts use their real font-family name — a <link> to Google
// Fonts is injected by FontLoader (theme-provider) only when the user
// selects one of these, so they add zero cost to the initial page load.
export const JP_FONT_STACKS: Record<JpFont, string> = {
  notojp: "var(--font-notojp)",
  rounded: "var(--font-rounded)",
  klee: "'Klee One', var(--font-notojp)",
  mincho: "'Shippori Mincho', var(--font-notojp)",
  gothic: "'Zen Kaku Gothic New', var(--font-notojp)",
  yuji: "'Yuji Syuku', var(--font-notojp)",
  hina: "'Hina Mincho', var(--font-notojp)",
  dot: "'DotGothic16', var(--font-notojp)",
};

/** Google Fonts CSS URL for each on-demand font (empty = self-hosted). */
export const JP_FONT_GOOGLE_URL: Record<JpFont, string> = {
  notojp: "",
  rounded: "",
  klee: "https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&display=swap",
  mincho: "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;700&display=swap",
  gothic: "https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap",
  yuji: "https://fonts.googleapis.com/css2?family=Yuji+Syuku&display=swap",
  hina: "https://fonts.googleapis.com/css2?family=Hina+Mincho&display=swap",
  dot: "https://fonts.googleapis.com/css2?family=DotGothic16&display=swap",
};

export const JP_FONT_OPTIONS: { id: JpFont; label: string; jp: string; sample: string }[] = [
  { id: "notojp", label: "Noto Sans JP", jp: "のと", sample: "日本語" },
  { id: "rounded", label: "M PLUS Rounded", jp: "まる", sample: "日本語" },
  { id: "klee", label: "Klee One", jp: "くりー", sample: "日本語" },
  { id: "gothic", label: "Zen Kaku Gothic", jp: "ごしっく", sample: "日本語" },
  { id: "mincho", label: "Shippori Mincho", jp: "みんちょう", sample: "日本語" },
  { id: "hina", label: "Hina Mincho", jp: "ひな", sample: "日本語" },
  { id: "yuji", label: "Yuji Syuku", jp: "ゆうじ", sample: "日本語" },
  { id: "dot", label: "DotGothic16", jp: "どっと", sample: "日本語" },
];

/** Metadata for each wallpaper preset (used by the picker UI). */

export const BACKGROUND_PRESETS: {
  id: BackgroundPreset;
  label: string;
  jp: string;
  url: string;
}[] = [
  { id: "japan-city", label: "Japan City", jp: "街", url: assetUrl("/japan-city-bg.jpeg") },
  { id: "sakura-garden", label: "Sakura Garden", jp: "桜", url: assetUrl("/wallpapers/sakura-garden.jpg") },
  { id: "fuji-sunset", label: "Fuji Sunset", jp: "富士", url: assetUrl("/wallpapers/fuji-sunset.jpg") },
  { id: "tokyo-night", label: "Tokyo Night", jp: "夜", url: assetUrl("/wallpapers/tokyo-night.jpg") },
  { id: "lavender-field", label: "Lavender Field", jp: "薫衣草", url: assetUrl("/wallpapers/lavender-field.jpg") },
  { id: "wave", label: "Great Wave", jp: "波", url: assetUrl("/wallpapers/wave.jpg") },
  { id: "autumn-maple", label: "Autumn Maple", jp: "紅葉", url: assetUrl("/wallpapers/autumn-maple.jpg") },
  { id: "bamboo-forest", label: "Bamboo Forest", jp: "竹", url: assetUrl("/wallpapers/bamboo-forest.jpg") },
  { id: "snowy-fuji", label: "Snowy Fuji", jp: "雪富士", url: assetUrl("/wallpapers/snowy-fuji.jpg") },
  { id: "zen-garden", label: "Zen Garden", jp: "庭園", url: assetUrl("/wallpapers/zen-garden.jpg") },
  { id: "starry-night", label: "Starry Night", jp: "星空", url: assetUrl("/wallpapers/starry-night.jpg") },
  { id: "ocean-sunset", label: "Ocean Sunset", jp: "海", url: assetUrl("/wallpapers/ocean-sunset.jpg") },
  { id: "sakura-night", label: "Sakura Night", jp: "夜桜", url: assetUrl("/wallpapers/sakura-night.jpg") },
  { id: "kyoto-street", label: "Kyoto Street", jp: "京都", url: assetUrl("/wallpapers/kyoto-street.jpg") },
  // User-uploaded wallpapers
  { id: "upload-1", label: "Custom Wallpaper 1", jp: "壁紙1", url: assetUrl("/wallpapers/uploaded-1.jpeg") },
  { id: "upload-2", label: "Custom Wallpaper 2", jp: "壁紙2", url: assetUrl("/wallpapers/uploaded-2.jpeg") },
  { id: "upload-3-onepiece", label: "One Piece", jp: "アニメ", url: assetUrl("/wallpapers/uploaded-3-onepiece.jpeg") },
  { id: "upload-4-reze", label: "Reze", jp: "リゼ", url: assetUrl("/wallpapers/uploaded-4-reze.jpeg") },
  { id: "upload-5-reze-bw", label: "Reze B&W", jp: "白黒", url: assetUrl("/wallpapers/uploaded-5-reze-bw.jpeg") },
  { id: "upload-6-onepiece-hd", label: "One Piece HD", jp: "HD", url: assetUrl("/wallpapers/uploaded-6-onepiece-hd.jpeg") },
  { id: "upload-7", label: "Custom Wallpaper 7", jp: "壁紙7", url: assetUrl("/wallpapers/uploaded-7.jpeg") },
  { id: "upload-8", label: "Custom Wallpaper 8", jp: "壁紙8", url: assetUrl("/wallpapers/uploaded-8.jpeg") },
  { id: "upload-9", label: "Custom Wallpaper 9", jp: "壁紙9", url: assetUrl("/wallpapers/uploaded-9.jpeg") },
  { id: "upload-10", label: "Custom Wallpaper 10", jp: "壁紙10", url: assetUrl("/wallpapers/uploaded-10.jpeg") },
  { id: "upload-11", label: "Custom Wallpaper 11", jp: "壁紙11", url: assetUrl("/wallpapers/uploaded-11.jpeg") },
  { id: "upload-12", label: "Custom Wallpaper 12", jp: "壁紙12", url: assetUrl("/wallpapers/uploaded-12.jpeg") },
  { id: "upload-13", label: "Custom Wallpaper 13", jp: "壁紙13", url: assetUrl("/wallpapers/uploaded-13.jpeg") },
  { id: "upload-14", label: "Custom Wallpaper 14", jp: "壁紙14", url: assetUrl("/wallpapers/uploaded-14.jpeg") },
  { id: "upload-15", label: "Custom Wallpaper 15", jp: "壁紙15", url: assetUrl("/wallpapers/uploaded-15.jpeg") },
  { id: "upload-16-fate", label: "Fate Anime", jp: "運命", url: assetUrl("/wallpapers/uploaded-16-fate.jpeg") },
  { id: "upload-17-fox-girl", label: "Fox Girl", jp: "狐娘", url: assetUrl("/wallpapers/uploaded-17-fox-girl.jpg") },
  { id: "upload-18-anime-girl", label: "Anime Girl", jp: "美少女", url: assetUrl("/wallpapers/uploaded-18-anime-girl.jpg") },
  { id: "upload-19-cat-girl", label: "Cat Girl", jp: "猫娘", url: assetUrl("/wallpapers/uploaded-19-cat-girl.jpg") },
  { id: "upload-20-fox-vtuber", label: "Fox VTuber", jp: "狐配信者", url: assetUrl("/wallpapers/uploaded-20-fox-vtuber.jpg") },
  { id: "upload-21-anime-girl-4k", label: "Anime Girl 4K", jp: "美少女4K", url: assetUrl("/wallpapers/uploaded-21-anime-girl-4k.jpg") },
  { id: "upload-22-in-bed", label: "Cozy Room", jp: "部屋", url: assetUrl("/wallpapers/uploaded-22-in-bed.jpg") },
  { id: "upload-23-night-room", label: "Night Room", jp: "夜部屋", url: assetUrl("/wallpapers/uploaded-23-night-room.jpg") },
  { id: "upload-24-summer-room", label: "Summer Room", jp: "夏部屋", url: assetUrl("/wallpapers/uploaded-24-summer-room.jpg") },
  { id: "upload-25-torii-gate", label: "Torii Gate", jp: "鳥居", url: assetUrl("/wallpapers/uploaded-25-torii-gate.jpg") },
  { id: "upload-26-wink-katana", label: "Wink Katana", jp: "刀", url: assetUrl("/wallpapers/uploaded-26-wink-katana.jpg") },
  { id: "upload-27-long-hair-ears", label: "Animal Ears", jp: "獣耳", url: assetUrl("/wallpapers/uploaded-27-long-hair-ears.jpg") },
  { id: "upload-28-hatsune-miku", label: "Hatsune Miku", jp: "初音ミク", url: assetUrl("/wallpapers/uploaded-28-hatsune-miku.jpg") },
  { id: "upload-29-chainsaw-man", label: "Chainsaw Man", jp: "チェンソー", url: assetUrl("/wallpapers/uploaded-29-chainsaw-man.jpg") },
  { id: "upload-30-cherry-blossom", label: "Cherry Blossom Girl", jp: "桜少女", url: assetUrl("/wallpapers/uploaded-30-cherry-blossom.jpg") },
  { id: "upload-31-belmode", label: "Belmode", jp: "ベルモード", url: assetUrl("/wallpapers/uploaded-31-belmode.jpeg") },
  { id: "upload-32-gxplas", label: "GX Plas", jp: "壁紙", url: assetUrl("/wallpapers/uploaded-32-gxplas.jpg") },
  { id: "upload-33-anime-bed", label: "Cozy Bed", jp: "ベッド", url: assetUrl("/wallpapers/uploaded-33-anime-bed.jpg") },
  // AI-generated anime girl wallpapers
  { id: "anime-girl-1", label: "Anime Girl 1", jp: "美少女1", url: assetUrl("/wallpapers/anime-girl-1.jpg") },
  { id: "anime-girl-2", label: "Anime Girl 2", jp: "美少女2", url: assetUrl("/wallpapers/anime-girl-2.jpg") },
  { id: "anime-girl-3", label: "Anime Girl 3", jp: "美少女3", url: assetUrl("/wallpapers/anime-girl-3.jpg") },
  { id: "anime-girl-4", label: "Anime Girl 4", jp: "美少女4", url: assetUrl("/wallpapers/anime-girl-4.jpg") },
  { id: "anime-girl-5", label: "Anime Girl 5", jp: "美少女5", url: assetUrl("/wallpapers/anime-girl-5.jpg") },
  { id: "anime-girl-6", label: "Anime Girl 6", jp: "美少女6", url: assetUrl("/wallpapers/anime-girl-6.jpg") },
  { id: "anime-girl-7", label: "Anime Girl 7", jp: "美少女7", url: assetUrl("/wallpapers/anime-girl-7.jpg") },
  { id: "anime-girl-8", label: "Anime Girl 8", jp: "美少女8", url: assetUrl("/wallpapers/anime-girl-8.jpg") },
  { id: "anime-girl-9", label: "Anime Girl 9", jp: "美少女9", url: assetUrl("/wallpapers/anime-girl-9.jpg") },
  { id: "anime-girl-10", label: "Anime Girl 10", jp: "美少女10", url: assetUrl("/wallpapers/anime-girl-10.jpg") },
  { id: "anime-girl-11", label: "Anime Girl 11", jp: "美少女11", url: assetUrl("/wallpapers/anime-girl-11.jpg") },
  { id: "anime-girl-12", label: "Anime Girl 12", jp: "美少女12", url: assetUrl("/wallpapers/anime-girl-12.jpg") },
  { id: "anime-girl-13", label: "Anime Girl 13", jp: "美少女13", url: assetUrl("/wallpapers/anime-girl-13.jpg") },
  { id: "anime-girl-14", label: "Anime Girl 14", jp: "美少女14", url: assetUrl("/wallpapers/anime-girl-14.jpg") },
  { id: "anime-girl-15", label: "Anime Girl 15", jp: "美少女15", url: assetUrl("/wallpapers/anime-girl-15.jpg") },
  { id: "anime-girl-16", label: "Anime Girl 16", jp: "美少女16", url: assetUrl("/wallpapers/anime-girl-16.jpg") },
  { id: "anime-girl-17", label: "Anime Girl 17", jp: "美少女17", url: assetUrl("/wallpapers/anime-girl-17.jpg") },
  { id: "anime-girl-18", label: "Anime Girl 18", jp: "美少女18", url: assetUrl("/wallpapers/anime-girl-18.jpg") },
  { id: "anime-girl-19", label: "Anime Girl 19", jp: "美少女19", url: assetUrl("/wallpapers/anime-girl-19.jpg") },
  { id: "anime-girl-20", label: "Anime Girl 20", jp: "美少女20", url: assetUrl("/wallpapers/anime-girl-20.jpg") },
  { id: "anime-girl-21", label: "Anime Girl 21", jp: "美少女21", url: assetUrl("/wallpapers/anime-girl-21.jpg") },
  { id: "anime-girl-22", label: "Anime Girl 22", jp: "美少女22", url: assetUrl("/wallpapers/anime-girl-22.jpg") },
  { id: "anime-girl-23", label: "Anime Girl 23", jp: "美少女23", url: assetUrl("/wallpapers/anime-girl-23.jpg") },
  { id: "anime-girl-24", label: "Anime Girl 24", jp: "美少女24", url: assetUrl("/wallpapers/anime-girl-24.jpg") },
  { id: "anime-girl-25", label: "Anime Girl 25", jp: "美少女25", url: assetUrl("/wallpapers/anime-girl-25.jpg") },
  { id: "anime-girl-26", label: "Anime Girl 26", jp: "美少女26", url: assetUrl("/wallpapers/anime-girl-26.jpg") },
  { id: "anime-girl-27", label: "Anime Girl 27", jp: "美少女27", url: assetUrl("/wallpapers/anime-girl-27.jpg") },
  { id: "anime-girl-28", label: "Anime Girl 28", jp: "美少女28", url: assetUrl("/wallpapers/anime-girl-28.jpg") },
  { id: "anime-girl-29", label: "Anime Girl 29", jp: "美少女29", url: assetUrl("/wallpapers/anime-girl-29.jpg") },
  { id: "anime-girl-30", label: "Anime Girl 30", jp: "美少女30", url: assetUrl("/wallpapers/anime-girl-30.jpg") },
  { id: "anime-girl-31", label: "Anime Girl 31", jp: "美少女31", url: assetUrl("/wallpapers/anime-girl-31.jpg") },
  { id: "anime-girl-32", label: "Anime Girl 32", jp: "美少女32", url: assetUrl("/wallpapers/anime-girl-32.jpg") },
  { id: "anime-girl-33", label: "Anime Girl 33", jp: "美少女33", url: assetUrl("/wallpapers/anime-girl-33.jpg") },
  { id: "anime-girl-34", label: "Anime Girl 34", jp: "美少女34", url: assetUrl("/wallpapers/anime-girl-34.jpg") },
  { id: "anime-girl-35", label: "Anime Girl 35", jp: "美少女35", url: assetUrl("/wallpapers/anime-girl-35.jpg") },
  { id: "anime-girl-36", label: "Anime Girl 36", jp: "美少女36", url: assetUrl("/wallpapers/anime-girl-36.jpg") },
  { id: "anime-girl-37", label: "Anime Girl 37", jp: "美少女37", url: assetUrl("/wallpapers/anime-girl-37.jpg") },
  { id: "anime-girl-38", label: "Anime Girl 38", jp: "美少女38", url: assetUrl("/wallpapers/anime-girl-38.jpg") },
  { id: "anime-girl-39", label: "Anime Girl 39", jp: "美少女39", url: assetUrl("/wallpapers/anime-girl-39.jpg") },
  { id: "anime-girl-40", label: "Anime Girl 40", jp: "美少女40", url: assetUrl("/wallpapers/anime-girl-40.jpg") },
  // Additional user-uploaded wallpapers
  { id: "upload-34-frieren", label: "Frieren", jp: "フリーレン", url: assetUrl("/wallpapers/uploaded-34-frieren.jpg") },
  { id: "upload-35-pc-girl", label: "PC Girl 4K", jp: "美少女", url: assetUrl("/wallpapers/uploaded-35-pc-girl.jpg") },
  { id: "upload-36-violet-evergarden", label: "Violet Evergarden", jp: "ヴァイオレット", url: assetUrl("/wallpapers/uploaded-36-violet-evergarden.jpg") },
  { id: "upload-37-yoru", label: "Yoru", jp: "夜", url: assetUrl("/wallpapers/uploaded-37-yoru.jpg") },
  { id: "upload-38-discord-gg", label: "Discord Girl", jp: "美少女", url: assetUrl("/wallpapers/uploaded-38-discord-gg.jpg") },
  { id: "upload-39-dubstepgutter", label: "Dubstepgutter", jp: "美少女", url: assetUrl("/wallpapers/uploaded-39-dubstepgutter.jpg") },
  { id: "upload-40-fubuki-opm", label: "Fubuki OPM", jp: "吹雪", url: assetUrl("/wallpapers/uploaded-40-fubuki-opm.jpg") },
  { id: "upload-41-gojo-jjk", label: "Gojo JJK", jp: "五条", url: assetUrl("/wallpapers/uploaded-41-gojo-jjk.jpg") },
  { id: "upload-42-wallpaperflare", label: "Wallpaperflare", jp: "壁紙", url: assetUrl("/wallpapers/uploaded-42-wallpaperflare.jpg") },
  { id: "upload-43-wp-girl1", label: "Anime Girl WP1", jp: "美少女1", url: assetUrl("/wallpapers/uploaded-43-wp-girl1.jpg") },
  { id: "upload-44-wp-girl2", label: "Anime Girl WP2", jp: "美少女2", url: assetUrl("/wallpapers/uploaded-44-wp-girl2.jpg") },
  { id: "upload-45-ykjsd", label: "Anime Art", jp: "アニメ", url: assetUrl("/wallpapers/uploaded-45-ykjsd.jpg") },
  { id: "upload-46-yuki-jjk", label: "Yuki JJK", jp: "雪", url: assetUrl("/wallpapers/uploaded-46-yuki-jjk.jpg") },
];

/** Ambient particle effect modes — rendered behind the app content. */
export type EffectMode =
  | "none"
  | "snow"
  | "maple"
  | "sakura"
  | "bubbles"
  | "stars"
  | "matrix"
  | "plexus";

/**
 * Animated wallpapers — the vendored beautiful-backgrounds canvas scenes
 * (see src/lib/bb/), rendered as full-screen living wallpapers behind the
 * app content. Each id maps to a <bb-{id}> web component. The last three
 * ids are React scenes instead: the WebGL fluid simulation, the shader
 * particles field and the CSS grid pattern.
 */
export type AnimatedWallpaperMode =
  | "none"
  | "ambient-ribbon"
  | "contour-flow"
  | "digital-glitch"
  | "digital-rain"
  | "drifting-orbs"
  | "fluid-morph"
  | "glow-swirl"
  | "gradient-slats"
  | "hexagon-wave"
  | "light-shafts"
  | "liquid-lines"
  | "neon-rails"
  | "silk-waves"
  | "smoke-ring"
  | "star-trail"
  | "fluid-ink"
  | "fluid-swirl"
  | "fluid-azure"
  | "particles"
  | "grid-pattern";

/** Metadata for each animated wallpaper (used by the picker UIs). */
export const ANIMATED_WALLPAPERS: {
  id: AnimatedWallpaperMode;
  label: string;
  jp: string;
  desc: string;
  swatch: string;
}[] = [
  { id: "none", label: "None", jp: "なし", desc: "No animated wallpaper", swatch: "transparent" },
  { id: "ambient-ribbon", label: "Ambient Ribbon", jp: "リボン", desc: "Warm ribbons of light flowing across the dark", swatch: "linear-gradient(135deg,#120a06,#e8792f,#b33a1f)" },
  { id: "contour-flow", label: "Contour Flow", jp: "等高線", desc: "Topographic moss lines drifting like a living map", swatch: "linear-gradient(135deg,#0e1008,#89964e,#41501f)" },
  { id: "digital-glitch", label: "Digital Glitch", jp: "グリッチ", desc: "Retro glitch text flickering with static noise", swatch: "linear-gradient(135deg,#0a0a0a,#9acd32,#e04b3a)" },
  { id: "digital-rain", label: "Digital Rain", jp: "電子雨", desc: "Falling katakana code, straight from the matrix", swatch: "linear-gradient(135deg,#020604,#0f8a3c,#041008)" },
  { id: "drifting-orbs", label: "Drifting Orbs", jp: "光球", desc: "Soft muted orbs wandering and blurring together", swatch: "linear-gradient(135deg,#0d0d0d,#1f3d7a,#7a1f3d)" },
  { id: "fluid-morph", label: "Fluid Morph", jp: "流体", desc: "Teal liquid blobs slowly melting into each other", swatch: "linear-gradient(135deg,#042f2e,#14b8a6,#99f6e4)" },
  { id: "glow-swirl", label: "Glow Swirl", jp: "渦光", desc: "A swirling galaxy of blue and violet glow", swatch: "linear-gradient(135deg,#0c0a12,#3377ff,#ff33cc)" },
  { id: "gradient-slats", label: "Gradient Slats", jp: "スラット", desc: "A crimson to golden wash glowing through slats", swatch: "linear-gradient(135deg,#c41e3a,#6a2c9e,#f5c800)" },
  { id: "hexagon-wave", label: "Hexagon Wave", jp: "蜂巣", desc: "A pulsing honeycomb rolling through the hues", swatch: "linear-gradient(135deg,#1a0520,#c026d3,#0891b2)" },
  { id: "light-shafts", label: "Light Shafts", jp: "光柱", desc: "Crystal shafts of teal and violet light", swatch: "linear-gradient(135deg,#08090d,#47d1d1,#a347d1)" },
  { id: "liquid-lines", label: "Liquid Lines", jp: "液線", desc: "Serpentine neon lines flowing like silk currents", swatch: "linear-gradient(135deg,#05070d,#3b82f6,#8b5cf6)" },
  { id: "neon-rails", label: "Neon Rails", jp: "ネオン", desc: "Trains of light racing along a cyber grid", swatch: "linear-gradient(135deg,#05010f,#ff2fd6,#00e5ff)" },
  { id: "silk-waves", label: "Silk Waves", jp: "絹波", desc: "Ocean silk rippling in slow motion", swatch: "linear-gradient(135deg,#04101c,#005588,#0099cc)" },
  { id: "smoke-ring", label: "Smoke Ring", jp: "煙輪", desc: "A rainbow nebula of smoke breathing in and out", swatch: "linear-gradient(135deg,#070310,#b24c8b,#156aff)" },
  { id: "star-trail", label: "Star Trail", jp: "星痕", desc: "Streaking stars orbiting a glowing vortex", swatch: "linear-gradient(135deg,#0b0805,#f59e0b,#ef4444)" },
  { id: "fluid-ink", label: "Fluid Ink", jp: "墨流し", desc: "Marbled ink that swirls and follows your pointer", swatch: "linear-gradient(135deg,#101018,#f43f5e,#22d3ee)" },
  { id: "fluid-swirl", label: "Fluid Swirl", jp: "渦潮", desc: "High-vorticity ink curling into spiral eddies", swatch: "linear-gradient(135deg,#0d0d14,#a855f7,#f43f5e)" },
  { id: "fluid-azure", label: "Azure Flow", jp: "青流", desc: "Deep-blue ink pooling like liquid glass", swatch: "linear-gradient(135deg,#020610,#0369a1,#38bdf8)" },
  { id: "particles", label: "Particles", jp: "粒子", desc: "Layers of drifting luminous dots with a pointer lens", swatch: "radial-gradient(circle at 30% 35%, #f9a8d4 1.5px, transparent 3px), radial-gradient(circle at 68% 60%, #e4e4e7 1.5px, transparent 3px), linear-gradient(135deg,#0d0d12,#26262e)" },
  { id: "grid-pattern", label: "Grid Pattern", jp: "格子", desc: "A living grid with a glow that trails your pointer", swatch: "linear-gradient(135deg,#0a0a0c,#3f3f46 40%,#f4f4f5 90%)" },
];

interface SettingsState {
  colorTheme: ColorTheme;
  mode: Mode;
  jpFont: JpFont;
  showFurigana: boolean;
  showRomaji: boolean;
  // Kanji sheet tile density (compact grid vs expanded readable boxes)
  kanjiTileMode: KanjiTileMode;
  studyMode: boolean;
  soundEnabled: boolean;
  onboarded: boolean;
  // Ambient particle effect (falling snow / maple / sakura / bubbles)
  effectMode: EffectMode;
  // Animated wallpaper scene (aurora / galaxy / neon-rain / …)
  animatedWallpaper: AnimatedWallpaperMode;
  // Background wallpaper
  backgroundMode: BackgroundMode;
  backgroundPreset: BackgroundPreset;
  customBackground: string | null;
  backgroundOpacity: number; // 0..100
  backgroundBlur: number; // 0..20 (px)
  set: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  toggle: (key: "showFurigana" | "showRomaji" | "studyMode" | "soundEnabled") => void;
  applyTheme: () => void;
}

function resolveJpFont(jpFont: JpFont): string {
  if (typeof document === "undefined" || !document.body) return JP_FONT_STACKS[jpFont];
  const varName = JP_FONT_STACKS[jpFont].match(/var\((--[^)]+)\)/)?.[1] ?? "--font-notojp";
  const fam = getComputedStyle(document.body).getPropertyValue(varName).trim();
  return fam || JP_FONT_STACKS.notojp;
}

function applyToDocument(colorTheme: ColorTheme, mode: Mode, jpFont: JpFont) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", colorTheme);
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = mode === "dark" || (mode === "auto" && prefersDark);
  root.classList.toggle("dark", isDark);
  // Resolve the actual font-family name (the next/font vars live on <body>,
  // so we read the resolved value and set a concrete family on :root).
  root.style.setProperty("--font-jp", resolveJpFont(jpFont));
}

/** Applies the wallpaper to <body> via CSS variables consumed in globals.css. */
export function applyBackground(s: Pick<SettingsState, "backgroundMode" | "backgroundPreset" | "customBackground" | "backgroundOpacity" | "backgroundBlur">) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const body = document.body;
  if (!body) return;

  let imageUrl: string | null = null;
  if (s.backgroundMode === "custom" && s.customBackground) {
    // Custom uploaded wallpapers are data URLs (base64) — no basePath needed
    imageUrl = s.customBackground;
  } else if (s.backgroundMode === "preset") {
    const preset = BACKGROUND_PRESETS.find((p) => p.id === s.backgroundPreset);
    imageUrl = preset ? preset.url : null;
  }

  root.style.setProperty("--bg-image", imageUrl ? `url("${imageUrl}")` : "none");
  root.style.setProperty("--bg-opacity", String(s.backgroundOpacity / 100));
  root.style.setProperty("--bg-blur", `${s.backgroundBlur}px`);
  body.classList.toggle("has-wallpaper", !!imageUrl);
}

export const useSettings = create<SettingsState>()(
  persist(
    (set, get) => ({
      colorTheme: "sakura",
      mode: "auto",
      jpFont: "notojp",
      showFurigana: true,
      showRomaji: true,
      kanjiTileMode: "expanded",
      studyMode: false,
      soundEnabled: true,
      onboarded: false,
      effectMode: "none",
      animatedWallpaper: "none",
      backgroundMode: "none",
      backgroundPreset: "japan-city",
      customBackground: null,
      backgroundOpacity: 40,
      backgroundBlur: 0,
      set: (key, value) => {
        set({ [key]: value } as Partial<SettingsState>);
        const s = get();
        applyToDocument(s.colorTheme, s.mode, s.jpFont);
        applyBackground(s);
      },
      toggle: (key) => {
        set({ [key]: !get()[key] } as Partial<SettingsState>);
      },
      applyTheme: () => {
        const s = get();
        applyToDocument(s.colorTheme, s.mode, s.jpFont);
        applyBackground(s);
      },
    }),
    {
      name: "nikki-settings",
      partialize: (s) => ({
        colorTheme: s.colorTheme,
        mode: s.mode,
        jpFont: s.jpFont,
        showFurigana: s.showFurigana,
        showRomaji: s.showRomaji,
        kanjiTileMode: s.kanjiTileMode,
        studyMode: s.studyMode,
        soundEnabled: s.soundEnabled,
        onboarded: s.onboarded,
        effectMode: s.effectMode,
        animatedWallpaper: s.animatedWallpaper,
        backgroundMode: s.backgroundMode,
        backgroundPreset: s.backgroundPreset,
        customBackground: s.customBackground,
        backgroundOpacity: s.backgroundOpacity,
        backgroundBlur: s.backgroundBlur,
      }),
    }
  )
);

// Global subscription: keep the DOM theme + font in sync with the store.
// Delay until after hydration to avoid SSR mismatch — React hydrates
// the <html> element first, and modifying its attributes during hydration
// causes a mismatch error. Using requestAnimationFrame ensures the
// subscription fires AFTER React has finished hydrating.
if (typeof window !== "undefined") {
  let hydrated = false;
  // Mark as hydrated after the first paint (React hydration complete)
  requestAnimationFrame(() => { hydrated = true; });
  useSettings.subscribe((state) => {
    if (hydrated) {
      applyToDocument(state.colorTheme, state.mode, state.jpFont);
      applyBackground(state);
    }
  });
}
