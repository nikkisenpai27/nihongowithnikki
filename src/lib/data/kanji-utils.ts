/**
 * Tiny kanji helpers with NO data imports. Kept separate from the kanji
 * barrel (src/lib/data/kanji.ts) so components that only need string /
 * colour utilities never pull the 700KB+ kanji dataset chunk.
 */
export function cleanKun(k: string): string {
  return k.replace(/\./g, "");
}

export const LEVEL_COLORS: Record<string, string> = {
  N5: "#0ea5e9",
  N4: "#16a34a",
  N3: "#ca8a04",
  N2: "#ea580c",
  N1: "#dc2626",
  // Non-JLPT kanji get the same neutral gray the heatmap uses for them.
  "Not in JLPT": "#9ca3af",
};

export function levelColor(level: string): string {
  // Concrete hex fallback (not var(--primary)) so the value also works as a
  // canvas strokeStyle when rendering downloadable flashcards.
  return LEVEL_COLORS[level] ?? "#ff8fab";
}
