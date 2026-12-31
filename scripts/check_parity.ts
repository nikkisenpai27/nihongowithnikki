/**
 * Parity check: per-level loaders must produce arrays identical to the
 * legacy barrels (same items, same order, same length).
 * Run with: bun scripts/check_parity.ts
 */
import { vocabData } from "../src/lib/data/vocab";
import { grammarData } from "../src/lib/data/grammar";
import { readingData } from "../src/lib/data/reading";
import { listeningData } from "../src/lib/data/listening";
import { storiesData } from "../src/lib/data/stories";
import { loadVocabAll, loadGrammarAll, loadReadingAll, loadListeningAll, loadStoriesAll } from "../src/lib/data/loaders";

async function check(name: string, legacy: { id: string }[], fresh: { id: string }[]) {
  const a = legacy.map((x) => x.id).join("|");
  const b = fresh.map((x) => x.id).join("|");
  const ok = a === b;
  console.log(
    `${ok ? "OK  " : "FAIL"} ${name}: legacy=${legacy.length} fresh=${fresh.length}` +
      (ok ? "" : `  firstDiff=${((): string => {
        const la = legacy.map((x) => x.id);
        const fb = fresh.map((x) => x.id);
        for (let i = 0; i < Math.max(la.length, fb.length); i++) {
          if (la[i] !== fb[i]) return `idx ${i}: ${la[i]} vs ${fb[i]}`;
        }
        return "??";
      })()}`)
  );
  if (!ok) process.exitCode = 1;
}

const [v, g, r, l, s] = await Promise.all([
  loadVocabAll(),
  loadGrammarAll(),
  loadReadingAll(),
  loadListeningAll(),
  loadStoriesAll(),
]);
await check("vocab", vocabData, v);
await check("grammar", grammarData, g);
await check("reading", readingData, r);
await check("listening", listeningData, l);
await check("stories", storiesData, s);
console.log("parity check done");
