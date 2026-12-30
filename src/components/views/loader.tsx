// Lazy-loaded views — each view (and its data) only loads when navigated to
// This prevents loading 12MB of data on the initial page load
import dynamic from "next/dynamic";

const LoadingSpinner = () => (
  <div className="flex min-h-[400px] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  </div>
);

export const DashboardView = dynamic(() => import("./dashboard-view").then(m => m.DashboardView), { loading: LoadingSpinner });
export const KanjiView = dynamic(() => import("./kanji-view").then(m => m.KanjiView), { loading: LoadingSpinner });
export const KanaView = dynamic(() => import("./kana-view").then(m => m.KanaView), { loading: LoadingSpinner });
export const VocabView = dynamic(() => import("./vocab-view").then(m => m.VocabView), { loading: LoadingSpinner });
export const GrammarView = dynamic(() => import("./grammar-view").then(m => m.GrammarView), { loading: LoadingSpinner });
export const ReadingView = dynamic(() => import("./reading-view").then(m => m.ReadingView), { loading: LoadingSpinner });
export const ListeningView = dynamic(() => import("./listening-view").then(m => m.ListeningView), { loading: LoadingSpinner });
export const StoriesView = dynamic(() => import("./stories-view").then(m => m.StoriesView), { loading: LoadingSpinner });
export const QuizView = dynamic(() => import("./quiz-view").then(m => m.QuizView), { loading: LoadingSpinner });
export const CultureView = dynamic(() => import("./culture-view").then(m => m.CultureView), { loading: LoadingSpinner });
export const JlptTestView = dynamic(() => import("./jlpt-test/jlpt-test-view").then(m => m.JlptTestView), { loading: LoadingSpinner });
export const DriveView = dynamic(() => import("./drive-view").then(m => m.DriveView), { loading: LoadingSpinner });
export const SavedView = dynamic(() => import("./saved-view").then(m => m.SavedView), { loading: LoadingSpinner });
export const AccountView = dynamic(() => import("./account-view").then(m => m.AccountView), { loading: LoadingSpinner });
export const SettingsView = dynamic(() => import("./settings-view").then(m => m.SettingsView), { loading: LoadingSpinner });
