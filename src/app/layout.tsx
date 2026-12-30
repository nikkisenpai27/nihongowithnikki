import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_JP, M_PLUS_Rounded_1c } from "next/font/google";
import "./globals.css";
import { assetUrl } from "@/lib/asset";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/nikki/theme-provider";

// ── Font strategy ──────────────────────────────────────────────────────
// Only 3 fonts are self-hosted at build time (down from 10). Japanese
// Google Fonts are split into hundreds of unicode-range subsets — 10
// families with multiple weights produced 45MB of font files and a huge
// inlined CSS payload. Keeping just the 3 essentials (Inter for Latin,
// Noto Sans JP as the default Japanese face, M PLUS Rounded for the
// Nikki brand headings) cuts that to a fraction.
//
// The remaining decorative font options (Klee, Shippori Mincho, Zen Kaku
// Gothic, Yuji, Hina, DotGothic) are loaded on-demand via a Google Fonts
// <link> injected only when the user picks that font in Settings — see
// FontLoader in theme-provider. The browser never downloads them unless
// they are actually selected, so they add zero cost to the initial load.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const notojp = Noto_Sans_JP({ variable: "--font-notojp", subsets: ["latin"], weight: ["400", "700"], display: "swap" });
const rounded = M_PLUS_Rounded_1c({ variable: "--font-rounded", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jlptnikki.com"),
  title: "Nihongo with Nikki — Learn JLPT N5 to N1 with Nikki",
  description:
    "Learn Japanese with Nikki — a cozy JLPT N5 to N1 platform: 2,426-kanji heatmap, 10,000 vocabulary, 720 grammar points, 500 reading passages, 500 listening exercises, 400 stories, quizzes, 155 full mock exams with instant report cards, a 20-chapter Japanese culture guide covering all 47 prefectures, and an AI tutor on every page.",
  keywords: [
    "Japanese",
    "JLPT",
    "N5",
    "N4",
    "N3",
    "N2",
    "N1",
    "kanji",
    "kanji heatmap",
    "vocabulary",
    "grammar",
    "reading",
    "listening",
    "hiragana",
    "katakana",
    "quiz",
    "mock test",
    "Nikki",
    "learn Japanese",
    "japanese culture",
    "prefectures",
    "AI tutor",
  ],
  authors: [{ name: "Nikki" }],
  icons: {
    icon: assetUrl("/nikki-logo.png"),
    apple: assetUrl("/nikki-logo.png"),
  },
  openGraph: {
    title: "Nihongo with Nikki",
    description:
      "Learn JLPT N5 to N1 Japanese with Nikki — kanji heatmap, 10,000 vocabulary, 720 grammar, reading, listening, stories, quizzes, 155 full mock exams with report cards, a 20-chapter culture guide with all 47 prefectures, and an AI tutor on every page.",
    type: "website",
    images: [
      {
        url: assetUrl("/nikki-logo.png"),
        width: 512,
        height: 512,
        alt: "Nihongo with Nikki — Nikki's mascot logo",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#ff8fab",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Page-level protection (works even on static hosting, where no
            server headers exist). Mirrors the API-layer CSP — see
            src/lib/server/security-headers.ts. */}
        <meta
          httpEquiv="Content-Security-Policy"
          content={[
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval'",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "img-src 'self' data: blob: https:",
            "media-src 'self' blob: data:",
            "font-src 'self' data: https://fonts.gstatic.com",
            "connect-src 'self' https:",
            "frame-src 'self' https://www.google.com https://maps.google.com",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
          ].join("; ")}
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body
        className={`${inter.variable} ${notojp.variable} ${rounded.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
        <SonnerToaster position="top-center" richColors />
      </body>
    </html>
  );
}
