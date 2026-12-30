"use client";

import { useProgress, type QuizResult } from "@/lib/stores/progress-store";
import { useMarks } from "@/lib/stores/marks-store";
import { useActivity } from "@/lib/stores/activity-store";
import { useJlptHistory } from "@/lib/stores/jlpt-history-store";
import type { AttemptSummary } from "@/lib/jlpt/types";

/**
 * Account data sync — "sign up / log in saves your account and data".
 *
 * When the user has a real (non-guest) account and the site is served by
 * the Node backend, every learning store is merged with the server copy:
 *
 *  - on login          → pull server data, merge into local stores
 *  - while studying    → debounced push of the merged snapshot
 *  - tab hidden/closed → final push (sendBeacon-style keepalive fetch)
 *
 * All endpoints ride the httpOnly session cookie, so no token handling
 * ever happens in JS (XSS-safe by construction).
 */

interface CloudBlob {
  v: 1;
  progress?: Partial<{
    kanji: Record<string, "new" | "learning" | "mastered">;
    vocab: Record<string, "new" | "learning" | "mastered">;
    grammar: Record<string, "new" | "learning" | "mastered">;
    storiesRead: string[];
    quizHistory: QuizResult[];
    xp: number;
    streak: number;
    lastStudyDate: string | null;
    dailyGoalMinutes: number;
    studiedTodayMinutes: number;
  }>;
  marks?: {
    bookmarks?: Record<string, unknown>;
    done?: Record<string, unknown>;
  };
  activity?: Record<string, number>;
  jlptHistory?: { attempts?: AttemptSummary[] };
}

function isGuest(user: { id: string; email: string; name: string } | null): boolean {
  return !user || user.id === "guest" || !user.email;
}

/* ------------------------------------------------------------------ */
/* Snapshot + merge helpers                                            */
/* ------------------------------------------------------------------ */

function snapshot(): CloudBlob {
  const p = useProgress.getState();
  const m = useMarks.getState();
  const a = useActivity.getState();
  const j = useJlptHistory.getState();
  return {
    v: 1,
    progress: {
      kanji: p.kanji,
      vocab: p.vocab,
      grammar: p.grammar,
      storiesRead: p.storiesRead,
      quizHistory: p.quizHistory,
      xp: p.xp,
      streak: p.streak,
      lastStudyDate: p.lastStudyDate,
      dailyGoalMinutes: p.dailyGoalMinutes,
      studiedTodayMinutes: p.studiedTodayMinutes,
    },
    marks: { bookmarks: m.bookmarks, done: m.done },
    activity: a.days,
    jlptHistory: { attempts: j.attempts },
  };
}

/** Union arrays of {id}-shaped records, newest first, capped. */
function mergeListById<T extends { id: string }>(local: T[], server: T[] | undefined, cap: number): T[] {
  if (!Array.isArray(server)) return local;
  const byId = new Map<string, T>();
  for (const item of server) if (item?.id) byId.set(item.id, item);
  for (const item of local) if (item?.id) byId.set(item.id, item);
  return [...byId.values()].slice(0, cap);
}

/** Merge a server blob INTO the local stores (per-item union; server
 *  wins on direct conflicts, local-only items are always kept). */
function applyCloudBlob(blob: CloudBlob | null | undefined) {
  if (!blob || typeof blob !== "object") return;

  // ---- progress ----
  const sp = blob.progress;
  if (sp && typeof sp === "object") {
    useProgress.setState((s) => {
      const mergeMap = (
        local: Record<string, "new" | "learning" | "mastered">,
        remote?: Record<string, "new" | "learning" | "mastered">
      ) => {
        if (!remote || typeof remote !== "object") return local;
        const out = { ...local };
        for (const [k, v] of Object.entries(remote)) {
          if (v === "new" || v === "learning" || v === "mastered") out[k] = v;
        }
        return out;
      };
      const localStories = new Set(s.storiesRead);
      if (Array.isArray(sp.storiesRead)) for (const id of sp.storiesRead) localStories.add(id);
      return {
        kanji: mergeMap(s.kanji, sp.kanji),
        vocab: mergeMap(s.vocab, sp.vocab),
        grammar: mergeMap(s.grammar, sp.grammar),
        storiesRead: [...localStories],
        quizHistory: mergeListById<QuizResult>(s.quizHistory, sp.quizHistory, 50),
        xp: Math.max(s.xp, Number(sp.xp) || 0),
        streak: Math.max(s.streak, Number(sp.streak) || 0),
        lastStudyDate:
          typeof sp.lastStudyDate === "string" && sp.lastStudyDate > (s.lastStudyDate ?? "")
            ? sp.lastStudyDate
            : s.lastStudyDate,
        dailyGoalMinutes: Number(sp.dailyGoalMinutes) > 0 ? Number(sp.dailyGoalMinutes) : s.dailyGoalMinutes,
        studiedTodayMinutes: Math.max(s.studiedTodayMinutes, Number(sp.studiedTodayMinutes) || 0),
      };
    });
  }

  // ---- marks (bookmarks + done) ----
  const sm = blob.marks;
  if (sm && typeof sm === "object") {
    useMarks.setState((s) => {
      const mergeRecords = <T,>(local: Record<string, T>, remote?: Record<string, T>) => {
        if (!remote || typeof remote !== "object") return local;
        return { ...local, ...remote };
      };
      return {
        bookmarks: mergeRecords(s.bookmarks, sm.bookmarks as Record<string, (typeof s.bookmarks)[string]>),
        done: mergeRecords(s.done, sm.done as Record<string, (typeof s.done)[string]>),
      };
    });
  }

  // ---- activity (daily counts: take the max per day) ----
  const sa = blob.activity;
  if (sa && typeof sa === "object") {
    useActivity.setState((s) => {
      const days = { ...s.days };
      for (const [k, v] of Object.entries(sa)) {
        const n = Number(v);
        if (Number.isFinite(n) && n >= 0) days[k] = Math.max(days[k] ?? 0, n);
      }
      return { days };
    });
  }

  // ---- JLPT attempts ----
  const attempts = blob.jlptHistory?.attempts;
  if (Array.isArray(attempts)) {
    useJlptHistory.setState((s) => ({
      attempts: mergeListById<AttemptSummary>(s.attempts, attempts, 200),
    }));
  }
}

/* ------------------------------------------------------------------ */
/* Network calls                                                       */
/* ------------------------------------------------------------------ */

/** Pull the server copy and merge it into the local stores. */
export async function pullUserData(): Promise<boolean> {
  try {
    const res = await fetch("/api/user/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ op: "load" }),
      cache: "no-store",
    });
    if (res.status === 401) return false; // not signed in / offline mode
    if (!res.ok) return false;
    const json = await res.json();
    if (json?.ok && typeof json.data === "string") {
      applyCloudBlob(JSON.parse(json.data) as CloudBlob);
      return true;
    }
    return false;
  } catch {
    return false; // static deployment or network error → local-only mode
  }
}

let pushTimer: number | null = null;
let lastPush = 0;

async function doPush(): Promise<void> {
  const body = JSON.stringify({ op: "save", data: JSON.stringify(snapshot()) });
  try {
    await fetch("/api/user/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
    lastPush = Date.now();
  } catch {
    /* offline — local stores keep the truth; next push retries */
  }
}

/** Debounced push (called on every learning action while signed in). */
export function pushUserDataDebounced(): void {
  if (typeof window === "undefined") return;
  if (pushTimer) window.clearTimeout(pushTimer);
  // Never spread pushes closer than 2s apart; always eventual within 8s.
  const since = Date.now() - lastPush;
  const delay = since < 2000 ? 8000 : 3000;
  pushTimer = window.setTimeout(() => {
    pushTimer = null;
    doPush();
  }, delay);
}

/** Immediate push — used on logout / tab hide. */
export function pushUserDataNow(): void {
  if (pushTimer) {
    window.clearTimeout(pushTimer);
    pushTimer = null;
  }
  doPush();
}

/* ------------------------------------------------------------------ */
/* Auto-sync bootstrap                                                 */
/* ------------------------------------------------------------------ */

let started = false;

/**
 * Start auto-sync for a signed-in user. Safe to call on every login;
 * subscribes once. Guest users never hit the network.
 */
export function startCloudSync(user: { id: string; email: string; name: string }): void {
  if (typeof window === "undefined" || isGuest(user)) return;

  // Pull once per login: merge the server copy into local stores.
  pullUserData().then((ok) => {
    if (!ok) return; // offline/static → stay local-only

    // Push a first snapshot so brand-new accounts get their local data saved.
    pushUserDataDebounced();

    if (started) return;
    started = true;

    // Any learning action while signed in → schedule a push.
    const schedule = () => pushUserDataDebounced();
    useProgress.subscribe(schedule);
    useMarks.subscribe(schedule);
    useActivity.subscribe(schedule);
    useJlptHistory.subscribe(schedule);

    // Flush before the tab goes away.
    const flush = () => {
      if (document.visibilityState === "hidden") pushUserDataNow();
    };
    document.addEventListener("visibilitychange", flush);
  });
}
