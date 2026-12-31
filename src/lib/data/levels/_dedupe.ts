// Shared per-level dedupe + cap. Mirrors the filter implemented in the
// legacy barrels (vocab.ts / grammar.ts): dedupe key embeds the level,
// and the first N unique items per level are kept.
export function dedupeCap<T extends { level: string }>(
  items: T[],
  keyOf: (item: T) => string,
  cap?: number
): T[] {
  const seen = new Set<string>();
  const counts: Record<string, number> = {};
  return items.filter((item) => {
    const key = keyOf(item);
    if (seen.has(key)) return false;
    seen.add(key);
    const lvl = item.level;
    counts[lvl] = (counts[lvl] || 0) + 1;
    if (cap != null && counts[lvl] > cap) return false;
    return true;
  });
}
