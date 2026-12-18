"use client";

import { useEffect, useRef, useState } from "react";

/**
 * GridPattern — a living engineering grid rendered with pure CSS
 * (utilities in globals.css: grid-pattern-layer / -lines / -lit /
 * -glow / -square). The lines stay anchored to the container's centre
 * cell, an accent glow follows the pointer lighting the lines it
 * passes over, and a small square periodically travels towards the
 * pointer's grid cell. Pointer tracking only writes CSS variables —
 * all motion happens on the compositor.
 */

export interface GridPatternProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /** Cell size in px. @default 40 */
  size?: number;
  /** Heavy line every N cells. @default 5 */
  major?: number;
  /** Dashed heavy-line accents. */
  dashed?: boolean;
  /** Direction the layer fades out. @default "radial" */
  fade?: "none" | "radial" | "top" | "bottom" | "left" | "right";
  /** Grid line colour (any CSS colour). */
  color?: string;
  /** Accent for glow / heavy lines / square (any CSS colour). */
  accent?: string;
  /** Line width in px. @default 1 */
  lineWidth?: number;
  /** Pointer-following glow. @default true */
  glow?: boolean;
  /** Glow radius in px. @default 180 */
  glowRadius?: number;
  /** Bright lines lit inside the glow. @default true */
  lit?: boolean;
  /** Travelling square. @default true */
  square?: boolean;
  /** Square travel speed multiplier. @default 1 */
  speed?: number;
  /** Square animation phase, 0..1. @default 0.5 */
  phase?: number;
  /** Track the pointer for glow + square. @default true */
  pointer?: boolean;
}

export function GridPattern(props: GridPatternProps) {
  const {
    size = 40,
    major = 5,
    dashed = false,
    fade = "radial",
    color,
    accent,
    lineWidth = 1,
    glow = true,
    glowRadius = 180,
    lit = true,
    square = true,
    speed = 1,
    phase = 0.5,
    pointer = true,
    className,
    style,
    ...rest
  } = props;

  const hostRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<number | null>(null);
  const [moving, setMoving] = useState(false);

  // Pointer -> CSS variables on the host (u/v normalised, x/y px).
  useEffect(() => {
    if (!pointer) return;
    const host = hostRef.current;
    if (!host) return;

    const update = (clientX: number, clientY: number) => {
      const rect = host.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const s = host.style;
      s.setProperty("--grid-pattern-x", `${x.toFixed(1)}px`);
      s.setProperty("--grid-pattern-y", `${y.toFixed(1)}px`);
      s.setProperty("--grid-pattern-u", (x / Math.max(rect.width, 1)).toFixed(4));
      s.setProperty("--grid-pattern-v", (y / Math.max(rect.height, 1)).toFixed(4));
      setMoving(true);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setMoving(false), 1600);
    };

    const onMove = (e: PointerEvent) => update(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    // Seed the glow near the centre so something is visible pre-move.
    const rect = host.getBoundingClientRect();
    if (rect.width > 0) {
      host.style.setProperty(
        "--grid-pattern-x",
        `${(rect.width / 2).toFixed(1)}px`
      );
      host.style.setProperty(
        "--grid-pattern-y",
        `${(rect.height / 2).toFixed(1)}px`
      );
    }
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };
  }, [pointer]);

  const vars: React.CSSProperties = {
    "--grid-pattern-size": `${size}px`,
    "--grid-pattern-major": String(major),
    "--grid-pattern-line-width": `${lineWidth}px`,
    "--grid-pattern-radius": `${glowRadius}px`,
    "--grid-pattern-speed": String(speed),
    "--grid-pattern-phase": String(phase),
    ...(color ? { "--grid-pattern-color": color } : {}),
    ...(accent ? { "--grid-pattern-accent": accent } : {}),
  } as React.CSSProperties;

  return (
    <div
      ref={hostRef}
      data-fade={fade === "none" ? undefined : fade}
      data-major={major > 0 ? "" : undefined}
      data-dashed={dashed ? "" : undefined}
      className={`grid-pattern-layer relative overflow-hidden ${className ?? ""}`}
      style={{ ...vars, ...style }}
      {...rest}
    >
      <div className="grid-pattern-lines absolute inset-0" aria-hidden="true" />
      {glow && (
        <div
          className="grid-pattern-glow"
          data-pointer={moving ? "move" : undefined}
          aria-hidden="true"
        >
          {lit && (
            <div
              className="grid-pattern-lit absolute inset-0"
              style={{
                backgroundColor:
                  "color-mix(in oklab, var(--grid-pattern-accent, var(--foreground)) 55%, transparent)",
              }}
            />
          )}
        </div>
      )}
      {square && <div className="grid-pattern-square animate-grid-pattern-square" aria-hidden="true" />}
    </div>
  );
}
