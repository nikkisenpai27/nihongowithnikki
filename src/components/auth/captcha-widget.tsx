"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Loader2, RefreshCw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Human verification widget for the signup / login screens.
 *
 * Server mode  — challenges come from GET /api/auth/captcha and are
 *                verified server-side (signed token, single-use, 5-minute
 *                expiry). Bots can't script an account creation.
 * Local mode   — when the site is served statically (GitHub Pages) there
 *                is no backend, so a locally-generated challenge is used
 *                as a lightweight bot speed-bump instead.
 */

export interface CaptchaValue {
  /** Signed server token, or "local" in local mode. */
  token: string;
  /** The user's typed answer. */
  answer: string;
  /** Local mode only: the expected answer so the client can self-verify. */
  expectedAnswer?: string;
}

export interface CaptchaWidgetHandle {
  /** Fetch a fresh challenge (or re-roll the local one). */
  refresh: () => void;
}

interface Props {
  /** true = server challenges, false = local fallback challenge. */
  serverMode: boolean;
  onChange: (value: CaptchaValue | null) => void;
  className?: string;
}

/* ------------------------------------------------------------------ */
/* Local (fallback) challenge — no backend needed                      */
/* ------------------------------------------------------------------ */

function randInt(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function makeLocalProblem(): { text: string; answer: string; svg: string } {
  const ops = ["+", "−", "×"] as const;
  const op = ops[randInt(0, 2)];
  let a: number, b: number, r: number;
  if (op === "+") { a = randInt(2, 9); b = randInt(2, 9); r = a + b; }
  else if (op === "−") { a = randInt(5, 15); b = randInt(1, a - 1); r = a - b; }
  else { a = randInt(2, 6); b = randInt(2, 6); r = a * b; }

  const chars = `${a} ${op} ${b} =`.split("");
  const glyphs = chars
    .map((ch, i) => {
      const x = 26 + i * 30;
      const y = 40 + randInt(-4, 4);
      const rot = randInt(-20, 20);
      const size = randInt(22, 28);
      return `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="#1f2937" fill-opacity="${(70 + randInt(0, 30)) / 100}" text-anchor="middle">${ch}</text>`;
    })
    .join("");
  const dots = Array.from({ length: 80 }, () => {
    return `<circle cx="${randInt(2, 238)}" cy="${randInt(2, 58)}" r="${randInt(1, 2)}" fill="#6b7280" fill-opacity="${randInt(8, 30) / 100}"/>`;
  }).join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="60" viewBox="0 0 240 60">` +
    `<rect width="240" height="60" rx="10" fill="#f3f4f6"/>` + dots + glyphs + `</svg>`;

  return { text: `${a} ${op} ${b} =`, answer: String(r), svg };
}

/* ------------------------------------------------------------------ */

export const CaptchaWidget = forwardRef<CaptchaWidgetHandle, Props>(
  function CaptchaWidget({ serverMode, onChange, className }, ref) {
    const [svg, setSvg] = useState<string | null>(null);
    const [loading, setLoading] = useState(serverMode);
    const [localAnswer, setLocalAnswer] = useState("");
    const [token, setToken] = useState("");
    const [answer, setAnswer] = useState("");
    const dead = useRef(false);

    const emit = useCallback(
      (nextToken: string, nextAnswer: string, expected?: string) => {
        onChange({ token: nextToken, answer: nextAnswer, expectedAnswer: expected });
      },
      [onChange]
    );

    const fetchChallenge = useCallback(async () => {
      setLoading(true);
      setAnswer("");
      try {
        const res = await fetch("/api/auth/captcha", { method: "POST", cache: "no-store" });
        if (!res.ok) throw new Error("captcha unavailable");
        const data = await res.json();
        if (dead.current) return;
        if (!data?.ok || typeof data.svg !== "string") throw new Error("bad challenge");
        setSvg(data.svg);
        setToken(data.token);
        emit(data.token, "");
      } catch {
        // Static deployment (no backend) → switch to a local challenge.
        if (dead.current) return;
        const p = makeLocalProblem();
        setSvg(p.svg);
        setLocalAnswer(p.answer);
        setToken("local");
        emit("local", "", p.answer);
      } finally {
        if (!dead.current) setLoading(false);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const rollLocal = useCallback(() => {
      const p = makeLocalProblem();
      setSvg(p.svg);
      setLocalAnswer(p.answer);
      setToken("local");
      setAnswer("");
      emit("local", "", p.answer);
    }, [emit]);

    useEffect(() => {
      dead.current = false;
      if (serverMode) fetchChallenge();
      else rollLocal();
      return () => {
        dead.current = true;
      };
    }, [serverMode, fetchChallenge, rollLocal]);

    useImperativeHandle(ref, () => ({
      refresh: () => {
        if (serverMode) fetchChallenge();
        else rollLocal();
      },
    }));

    return (
      <div className={cn("space-y-2", className)}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/55">
            <ShieldCheck className="h-3.5 w-3.5 text-matcha" />
            Human check
          </span>
          <button
            type="button"
            onClick={() => (serverMode ? fetchChallenge() : rollLocal())}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-white/55 transition-colors hover:text-white"
            title="New challenge"
            aria-label="Get a new challenge"
          >
            <RefreshCw className={cn("h-3 w-3", loading && "animate-spin")} />
            New
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Challenge image (SVG from the server, or local fallback) */}
          <div
            className="flex h-[60px] w-[240px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/90"
            aria-label="Human verification challenge"
            role="img"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin text-gray-500" />
            ) : svg ? (
              <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
            ) : (
              <span className="text-xs text-gray-500">—</span>
            )}
          </div>

          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={answer}
            onChange={(e) => {
              const v = e.target.value.replace(/[^\d]/g, "").slice(0, 4);
              setAnswer(v);
              emit(token, v);
            }}
            placeholder="Answer"
            required
            aria-label="Your answer to the human check"
            className="h-[60px] w-full min-w-0 rounded-xl border border-white/20 bg-white/10 text-center text-lg font-bold tracking-widest text-white placeholder:text-white/35"
          />
        </div>

        <p className="text-[11px] leading-relaxed text-white/45">
          {serverMode
            ? "Solve the quick math check so we know you're human — bots can't create accounts."
            : "Quick math check (offline mode) — keeps simple bots out."}
        </p>
      </div>
    );
  }
);
