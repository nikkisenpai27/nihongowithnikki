"use client";

import { useState, useEffect, useRef } from "react";
import {
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Check,
  X,
  Sparkles,
  CloudCog,
  CloudOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NikkiAvatar } from "../nikki/nikki-avatar";
import { KanaGalaxy } from "../auth/kana-galaxy";
import { CaptchaWidget, type CaptchaWidgetHandle, type CaptchaValue } from "../auth/captcha-widget";
import { cn } from "@/lib/utils";

interface AuthPageProps {
  onAuth: (user: { id: string; email: string; name: string }) => void;
}

interface ServerUser {
  id: string;
  username: string;
  name: string;
}

/** Probe once whether the site has a live backend (accounts server).
 *  Static GitHub Pages builds have no backend — the auth then falls back
 *  to the offline local-account mode. */
function useServerAvailability(): boolean | null {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 4000);
        const res = await fetch("/api/auth/captcha", { method: "POST", cache: "no-store", signal: ctrl.signal });
        clearTimeout(t);
        if (!dead) setAvailable(res.ok);
      } catch {
        if (!dead) setAvailable(false);
      }
    })();
    return () => {
      dead = true;
    };
  }, []);
  return available;
}

export function AuthPage({ onAuth }: AuthPageProps) {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Human verification
  const serverAvailable = useServerAvailability();
  const [captcha, setCaptcha] = useState<CaptchaValue | null>(null);
  const captchaRef = useRef<CaptchaWidgetHandle>(null);

  // Whether the two password fields match (for live visual feedback)
  const passwordsMatch = mode === "signup" && confirmPassword.length > 0 && password === confirmPassword;
  const passwordsMismatch = mode === "signup" && confirmPassword.length > 0 && password !== confirmPassword;

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  // 3D tilt effect on mouse move
  function handleMouseMove(e: React.MouseEvent) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }

  function handleMouseLeave() {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // Validate passwords match on signup
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match. Please double-check and try again.");
      return;
    }

    // Human verification must be answered before anything else
    if (!captcha || !captcha.answer) {
      setError("Please solve the human check first.");
      return;
    }

    setLoading(true);
    try {
      if (serverAvailable) {
        // ---------- real backend: accounts live on the server ----------
        const payload: Record<string, unknown> =
          mode === "signup"
            ? { username: email, password, name, captchaToken: captcha.token, captchaAnswer: captcha.answer }
            : { username: email, password, captchaToken: captcha.token, captchaAnswer: captcha.answer };
        const res = await fetch(`/api/auth/${mode}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) {
          if (data?.error === "captcha_failed" || data?.error === "captcha_missing") {
            captchaRef.current?.refresh();
          }
          throw new Error(
            (data?.message as string) || "Something went wrong. Please try again."
          );
        }
        const u = data.user as ServerUser;
        const user = { id: u.id, email: u.username, name: u.name };
        localStorage.setItem("nikki-user", JSON.stringify(user));
        onAuth(user);
        return;
      }

      // ---------- offline fallback (static hosting) ----------
      if (captcha.token === "local" && captcha.answer !== captcha.expectedAnswer) {
        captchaRef.current?.refresh();
        throw new Error("That answer isn't right — try the new check.");
      }

      if (mode === "signup") {
        // Client-side signup: store user in localStorage
        const users = JSON.parse(localStorage.getItem("nikki-users") || "[]");
        if (users.some((u: { email: string }) => u.email === email)) {
          throw new Error("An account with this username already exists");
        }
        const user = { id: `user-${Date.now()}`, email, name: name || email, password, provider: "credentials" };
        users.push(user);
        localStorage.setItem("nikki-users", JSON.stringify(users));
        const { password: _, ...userWithoutPassword } = user;
        localStorage.setItem("nikki-user", JSON.stringify(userWithoutPassword));
        onAuth(userWithoutPassword);
      } else {
        // Client-side login: check localStorage
        const users = JSON.parse(localStorage.getItem("nikki-users") || "[]");
        const user = users.find((u: { email: string; password: string }) => u.email === email && u.password === password);
        if (!user) throw new Error("Invalid username or password");
        const { password: _, ...userWithoutPassword } = user;
        localStorage.setItem("nikki-user", JSON.stringify(userWithoutPassword));
        onAuth(userWithoutPassword);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#05030f]">
      {/* Floating kana galaxy — Three.js 3D backdrop (canvas + center shade).
          Falls back to a matching CSS sky gradient if WebGL is unavailable. */}
      <KanaGalaxy />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn(
            "w-full max-w-md rounded-3xl border border-white/15 bg-[#0b0718]/70 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500",
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 0.15s ease-out, opacity 0.5s ease, translate 0.5s ease",
          }}
        >
          {/* Logo + heading */}
          <div className="mb-4 flex flex-col items-center gap-3" style={{ transform: "translateZ(40px)" }}>
            <NikkiAvatar size={72} withHalo />
            <div className="text-center">
              <h1
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-rounded), var(--font-sans)" }}
              >
                Nihongo with Nikki
              </h1>
              <p className="jp mt-0.5 text-sm text-white/60">
                {mode === "signup" ? "アカウントを作成" : "ログイン"}
              </p>
            </div>
          </div>

          {/* Continue as guest — highlighted at top */}
          <button
            onClick={() => onAuth({ id: "guest", email: "", name: "Guest" })}
            className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl border border-primary/50 bg-primary/25 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-primary/40 hover:shadow-primary/30"
            style={{ transform: "translateZ(35px)" }}
          >
            <Sparkles className="h-4 w-4" />
            Continue as Guest
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Divider */}
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/15" />
            <span className="text-xs font-medium text-white/45">or sign up / login</span>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          {/* Mode toggle */}
          <div className="mb-6 flex rounded-xl bg-white/10 p-1" style={{ transform: "translateZ(30px)" }}>
            <button
              onClick={() => { setMode("signup"); setError(""); setConfirmPassword(""); }}
              className={cn(
                "flex-1 rounded-lg py-2 text-sm font-semibold transition-all",
                mode === "signup" ? "bg-primary text-primary-foreground shadow-sm" : "text-white/60 hover:text-white"
              )}
            >
              Sign Up
            </button>
            <button
              onClick={() => { setMode("login"); setError(""); setConfirmPassword(""); }}
              className={cn(
                "flex-1 rounded-lg py-2 text-sm font-semibold transition-all",
                mode === "login" ? "bg-primary text-primary-foreground shadow-sm" : "text-white/60 hover:text-white"
              )}
            >
              Login
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" style={{ transform: "translateZ(20px)" }}>
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-white/55">
                  Name
                </Label>
                <div className="relative">
                  <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="border-white/20 bg-white/10 pl-9 text-white placeholder:text-white/35"
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-white/55">
                Username
              </Label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                <Input
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Choose a username"
                  required
                  className="border-white/20 bg-white/10 pl-9 text-white placeholder:text-white/35"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-white/55">
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="border-white/20 bg-white/10 pl-9 pr-9 text-white placeholder:text-white/35"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Confirm password — only on signup */}
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-xs font-semibold uppercase tracking-wider text-white/55">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    required
                    minLength={6}
                    className={cn(
                      "border-white/20 bg-white/10 pl-9 pr-9 text-white placeholder:text-white/35 transition-colors",
                      passwordsMatch && "border-matcha/50 focus-visible:ring-matcha/30",
                      passwordsMismatch && "border-destructive/50 focus-visible:ring-destructive/30"
                    )}
                  />
                  {/* Match indicator icon */}
                  {confirmPassword.length > 0 && (
                    <span
                      className={cn(
                        "absolute right-9 top-1/2 -translate-y-1/2",
                        passwordsMatch ? "text-matcha" : "text-destructive"
                      )}
                    >
                      {passwordsMatch ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {/* Live feedback text */}
                {passwordsMatch && (
                  <p className="text-[11px] font-medium text-matcha flex items-center gap-1">
                    <Check className="h-3 w-3" /> Passwords match
                  </p>
                )}
                {passwordsMismatch && (
                  <p className="text-[11px] font-medium text-destructive flex items-center gap-1">
                    <X className="h-3 w-3" /> Passwords do not match
                  </p>
                )}
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-destructive/30 bg-destructive/15 px-3 py-2 text-xs font-medium text-destructive">
                {error}
              </p>
            )}

            {/* Human verification — blocks bots from creating accounts */}
            {serverAvailable !== null && (
              <CaptchaWidget
                ref={captchaRef}
                serverMode={serverAvailable}
                onChange={setCaptcha}
              />
            )}
            {serverAvailable !== null && (
              <p
                className={cn(
                  "flex items-center gap-1.5 text-[11px] font-medium",
                  serverAvailable ? "text-matcha" : "text-white/45"
                )}
              >
                {serverAvailable ? (
                  <>
                    <CloudCog className="h-3 w-3" />
                    Secure server accounts — your learning data syncs and survives new devices
                  </>
                ) : (
                  <>
                    <CloudOff className="h-3 w-3" />
                    Offline mode — accounts are saved on this device only
                  </>
                )}
              </p>
            )}

            <Button type="submit" disabled={loading || (mode === "signup" && passwordsMismatch)} className="w-full gap-2" size="lg">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Please wait…
                </>
              ) : (
                <>
                  {mode === "signup" ? "Create Account" : "Login"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Feature highlights */}
          <div className="mt-6 space-y-2" style={{ transform: "translateZ(15px)" }}>
            {[
              "Free access to all JLPT N5–N1 resources",
              "Track your progress across kanji, vocab & grammar",
              "Sync your streaks, XP, and study history",
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-white/65">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-matcha" />
                {feat}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-white/50">
        <p className="jp">日本語を一緒に学ぼう ・ Nihongo with Nikki</p>
      </div>
    </div>
  );
}
