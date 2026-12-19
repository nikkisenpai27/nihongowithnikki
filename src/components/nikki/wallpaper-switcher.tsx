"use client";

import { useEffect, useRef, useState } from "react";
import {
  Wallpaper,
  Ban,
  Ribbon,
  Mountain,
  Hash,
  CloudRain,
  CircleDot,
  Droplets,
  Shell,
  Grip,
  Hexagon,
  Sun,
  Waves,
  Zap,
  Wind,
  Sparkles,
  Orbit,
  Palette,
  Sparkle,
  Tornado,
  Droplet,
  LayoutGrid,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSettings, ANIMATED_WALLPAPERS, type AnimatedWallpaperMode } from "@/lib/stores/settings-store";
import { cn } from "@/lib/utils";

const ICONS: Record<AnimatedWallpaperMode, React.ComponentType<{ className?: string }>> = {
  none: Ban,
  "ambient-ribbon": Ribbon,
  "contour-flow": Mountain,
  "digital-glitch": Hash,
  "digital-rain": CloudRain,
  "drifting-orbs": CircleDot,
  "fluid-morph": Droplets,
  "glow-swirl": Shell,
  "gradient-slats": Grip,
  "hexagon-wave": Hexagon,
  "light-shafts": Sun,
  "liquid-lines": Waves,
  "neon-rails": Zap,
  "silk-waves": Wind,
  "smoke-ring": Sparkles,
  "star-trail": Orbit,
  "fluid-ink": Palette,
  "fluid-swirl": Tornado,
  "fluid-azure": Droplet,
  "particles": Sparkle,
  "grid-pattern": LayoutGrid,
};

/** Compact header dropdown that picks the animated wallpaper scene. */
export function WallpaperSwitcher() {
  const mode = useSettings((s) => s.animatedWallpaper);
  const set = useSettings((s) => s.set);
  const [mounted, setMounted] = useState(false);
  const [pulse, setPulse] = useState(0);
  const prevMode = useRef<AnimatedWallpaperMode>(mode);

  // Mounted flag avoids hydration mismatch (store reads localStorage)
  useEffect(() => setMounted(true), []);

  // Little icon pulse whenever the wallpaper changes
  useEffect(() => {
    if (prevMode.current !== mode) {
      prevMode.current = mode;
      setPulse((p) => p + 1);
    }
  }, [mode]);

  const current = ANIMATED_WALLPAPERS.find((o) => o.id === mode) ?? ANIMATED_WALLPAPERS[0];
  const isOn = mode !== "none";

  if (!mounted) {
    // Pre-hydration placeholder keeps layout stable
    return (
      <Button variant="ghost" size="icon" className="h-9 w-9" aria-hidden />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("relative h-9 w-9", isOn && "text-primary")}
          aria-label={`Wallpaper: ${current.label}. Change animated wallpaper`}
          title={`Wallpaper: ${current.label} (${current.jp})`}
        >
          <Wallpaper className={cn("h-[18px] w-[18px]", isOn && "drop-shadow")} />
          {isOn && (
            <span
              key={pulse}
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-primary animate-ping-once"
            />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-[70vh] w-64 overflow-y-auto scroll-pretty">
        <DropdownMenuLabel className="flex items-center justify-between text-xs">
          <span>Animated Wallpaper</span>
          <span className="jp text-muted-foreground">動く壁紙</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ANIMATED_WALLPAPERS.map((opt) => {
          const Icon = ICONS[opt.id];
          const active = mode === opt.id;
          return (
            <DropdownMenuItem
              key={opt.id}
              onClick={() => set("animatedWallpaper", opt.id)}
              className={cn("flex items-center gap-2.5 py-2", active && "bg-primary/10 text-primary")}
            >
              <span
                className="h-5 w-5 shrink-0 rounded-md border border-border shadow-inner"
                style={{ background: opt.swatch }}
                aria-hidden
              />
              <span className="flex-1 leading-tight">
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <Icon className="h-3.5 w-3.5" />
                  {opt.label}
                </span>
                <span className="block text-[10px] text-muted-foreground">{opt.desc}</span>
              </span>
              <span className="jp text-xs text-muted-foreground">{opt.jp}</span>
              {active && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <p className="px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
          Living canvas backgrounds behind your study space — ribbons,
          nebulae, neon rails, silk waves, interactive fluid ink and more.
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
