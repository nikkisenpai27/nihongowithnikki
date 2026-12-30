"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { AppShell } from "@/components/nikki/app-shell";
import { AuthPage } from "@/components/views/auth-page";
import { ParticleEffects } from "@/components/nikki/particle-effects";
import { AnimatedWallpaper } from "@/components/nikki/animated-wallpaper";
import { useNav } from "@/lib/stores/nav-store";
import type { ViewKey } from "@/lib/types";
import {
  DashboardView, KanjiView, KanaView, VocabView, GrammarView,
  ReadingView, ListeningView, StoriesView, QuizView, JlptTestView, CultureView, DriveView, SavedView, AccountView, SettingsView,
} from "@/components/views/loader";
import { useSettings } from "@/lib/stores/settings-store";
import { startCloudSync, pushUserDataNow } from "@/lib/user-sync";
import { createContext, useContext, type ReactNode } from "react";

// Lazy-load GlobalSearchResults — it imports ALL study data (kanji, vocab,
// grammar, stories, reading ≈ 13MB). Loading it eagerly would force the
// browser to download the entire dataset on the very first page visit even
// though search only appears when the user types a query. With dynamic()
// the data chunk is fetched on-demand the first time the user searches.
const GlobalSearchResults = dynamic(
  () => import("@/components/nikki/global-search").then((m) => m.GlobalSearchResults),
  {
    loading: () => (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    ),
  }
);

interface UserCtx { id: string; email: string; name: string; }
const UserContext = createContext<UserCtx | null>(null);
export function useCurrentUser() { return useContext(UserContext); }

export default function Home() {
  // Use a ref + state pattern to read localStorage after hydration.
  // Server renders with user=null (auth page). After mount on client,
  // we check localStorage and update — this is the standard React
  // pattern for browser-only data, and the eslint-disable is warranted.
  const [user, setUser] = useState<UserCtx | null>(null);
  useEffect(() => {
    try {
      const stored = localStorage.getItem("nikki-user");
      if (stored) {
        const u = JSON.parse(stored);
        if (u && u.id) {
          setUser(u);
          // Returning session: restore the saved account data from the server
          // (no-op for guests and offline/static mode).
          startCloudSync(u);
        }
      }
    } catch { /* ignore */ }
  }, []);

  function handleAuth(u: UserCtx) {
    setUser(u);
    // Sign up / log in: pull the saved account data and start auto-sync.
    startCloudSync(u);
  }

  function handleLogout() {
    localStorage.removeItem("nikki-user");
    // Best-effort: flush the latest learning data to the account, then
    // clear the server session cookie.
    pushUserDataNow();
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
  }

  if (!user) {
    return <AuthPage onAuth={handleAuth} />;
  }

  return (
    <>
      {/* Animated wallpaper layer (aurora / galaxy / neon rain / …) —
          sits at z -1 behind everything, chosen via the wallpaper button. */}
      <AnimatedWallpaper />
      {/* Ambient particle layer (snow / maple / sakura / bubbles) — sits
          behind the app UI, controlled by the ✦ button in the header. */}
      <ParticleEffects />
      <UserContext.Provider value={user}>
        <AppShell>
          <RouterView />
        </AppShell>
      </UserContext.Provider>
    </>
  );
}

const VIEWS: Record<string, () => React.ReactNode> = {
  dashboard: () => <DashboardView />,
  kanji: () => <KanjiView />,
  kana: () => <KanaView />,
  vocab: () => <VocabView />,
  grammar: () => <GrammarView />,
  reading: () => <ReadingView />,
  listening: () => <ListeningView />,
  stories: () => <StoriesView />,
  quiz: () => <QuizView />,
  test: () => <JlptTestView />,
  culture: () => <CultureView />,
  drive: () => <DriveView />,
  saved: () => <SavedView />,
  account: () => <AccountView />,
  settings: () => <SettingsView />,
};

const KEY_TO_VIEW: Record<string, string> = {
  "1": "dashboard", "2": "kanji", "3": "kana", "4": "vocab", "5": "grammar",
  "6": "reading", "7": "listening", "8": "stories", "9": "quiz", "0": "settings",
};

function RouterView() {
  const view = useNav((s) => s.view);
  const search = useNav((s) => s.search);
  const setView = useNav((s) => s.setView);
  const setSearch = useNav((s) => s.setSearch);
  const toggleFurigana = useSettings((s) => s.toggle);
  const openKanji = useNav((s) => s.openKanji);
  const openGrammar = useNav((s) => s.openGrammar);
  const openStory = useNav((s) => s.openStory);
  const openReading = useNav((s) => s.openReading);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (KEY_TO_VIEW[e.key]) { setView(KEY_TO_VIEW[e.key] as ViewKey); return; }
      if (e.key.toLowerCase() === "f") { e.preventDefault(); toggleFurigana("showFurigana"); }
      if (e.key === "/") { e.preventDefault(); document.querySelector<HTMLInputElement>('input[aria-label="Global search"]')?.focus(); }
      if (e.key === "Escape") setSearch("");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setView, toggleFurigana, setSearch]);

  const showingSearch = search.trim().length > 0;

  return (
    <>
      {showingSearch ? (
        <GlobalSearchResults
          query={search}
          onSelectKanji={(id) => { setSearch(""); setView("kanji"); openKanji(id); }}
          onSelectVocab={() => { setSearch(""); setView("vocab"); }}
          onSelectGrammar={(id) => { setSearch(""); setView("grammar"); openGrammar(id); }}
          onSelectStory={(id) => { setSearch(""); setView("stories"); openStory(id); }}
          onSelectReading={(id) => { setSearch(""); setView("reading"); openReading(id); }}
          onClear={() => setSearch("")}
        />
      ) : (
        VIEWS[view]?.() ?? <DashboardView />
      )}
    </>
  );
}

