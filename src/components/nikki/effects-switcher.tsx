"use client";

import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Snowflake,
  Leaf,
  Flower2,
  Circle,
  Star,
  Binary,
  Waypoints,
  Ban,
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
import { useSettings, type EffectMode } from "@/lib/stores/settings-store";
import { cn } from "@/lib/utils";

const OPTIONS: {
  id: EffectMode;
  label: string;
  jp: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "none", label: "Off", jp: "なし", icon: Ban },
  { id: "snow", label: "Snow", jp: "雪", icon: Snowflake },
  { id: "maple", label: "Maple", jp: "紅葉", icon: Leaf },
  { id: "sakura", label: "Sakura", jp: "桜", icon: Flower2 },
  { id: "bubbles", label: "Bubbles", jp: "シャボン", icon: Circle },
  { id: "stars", label: "Starlight", jp: "星空", icon: Star },
  { id: "matrix", label: "Rainbow Matrix", jp: "電脳", icon: Binary },
  { id: "plexus", label: "Plexus", jp: "星座", icon: Waypoints },
];

/** Compact header dropdown that picks the ambient particle effect. */
export function EffectsSwitcher() {
  const effectMode = useSettings((s) => s.effectMode);
  const set = useSettings((s) => s.set);
  const [mounted, setMounted] = useState(false);
  const [pulse, setPulse] = useState(0);
  const prevMode = useRef<EffectMode>(effectMode);

  // Mounted flag avoids hydration mismatch (store reads localStorage)
  useEffect(() => setMounted(true), []);

  // Little icon pulse whenever the effect changes
  useEffect(() => {
    if (prevMode.current !== effectMode) {
      prevMode.current = effectMode;
      setPulse((p) => p + 1);
    }
  }, [effectMode]);

  const current = OPTIONS.find((o) => o.id === effectMode) ?? OPTIONS[0];
  const isOn = effectMode !== "none";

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
          aria-label={`Effects: ${current.label}. Change ambient effect`}
          title={`Effects: ${current.label} (${current.jp})`}
        >
          <Sparkles className={cn("h-[18px] w-[18px]", isOn && "fill-primary/20")} />
          {isOn && (
            <span
              key={pulse}
              className="absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground animate-ping-once"
            >
              ✦
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="flex items-center justify-between text-xs">
          <span>Ambient Effects</span>
          <span className="jp text-muted-foreground">演出</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const active = effectMode === opt.id;
          return (
            <DropdownMenuItem
              key={opt.id}
              onClick={() => set("effectMode", opt.id)}
              className={cn("flex items-center gap-2.5 py-2", active && "bg-primary/10 text-primary")}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-sm font-medium">{opt.label}</span>
              <span className="jp text-xs text-muted-foreground">{opt.jp}</span>
              {active && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <p className="px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
          Real falling particles, glowing stars &amp; shooting stars, rainbow
          matrix rain and a plexus network behind your study space. Pick your
          vibe!
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
