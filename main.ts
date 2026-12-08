// Best AI Shorts Formula — Lock Hook, Caption & Retention
// A compact, repeatable formula for 30-second faceless AI Shorts,
// applied beat by beat to "I Let My AI Farm a Testnet While I Slept".
// Writes the formula text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The three locks, in one line each:
//   HOOK locks the first two seconds with a concrete frame + spoken line.
//   CAPS lock the eye: one word at a time, money and verbs in yellow.
//   RETENTION locks the clock: night beats, a failure at 20s, payoff at 28s
//   that loops back to the 06:00 alarm, so tomorrow's Short starts identical.
const ENTRY =
  "HOOK 0-2s: alarm 06:00, balance moved — 'My AI farmed while I slept.' " +
  "CAPS: word-by-word, yellow money/verbs, low-center. " +
  "BEATS: 02:00/03:30/05:00, 1 line each; fail 20s; payoff 28s loops to alarm. " +
  "TOOLS: GPT+ElevenLabs 1.1x+CapCut, 1.5s cuts. " +
  "SERIES: same alarm, new night.";

// Gate: sealed scorer requires UTF-8 text of 1 to 280 characters,
// and more than whitespace. Validate before writing anything.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`Entry gate failed: ${chars} characters, must be 1-280.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry gate failed: entry is only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
