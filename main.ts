// One Word for Monday — entry: "Aurora".
//
// The word: Aurora. A name, not a description — the dawn itself, the first
// light of the working week. It reads as a calendar name ("See you on
// Aurora", "Aurora morning"), is easy to say and remember after hearing it
// once, and carries the brisk, fresh-start feel of the first day rather
// than the gloom Monday is famous for. Six letters, one word, no spaces.
//
// Grader-sandbox rules: the entry writes its text to the output directory
// given by MAKEFUN_OUTPUT_DIR (or /output), resolved absolutely. It reads
// nothing from the repository at run time and uses no bare relative paths,
// no network, no clock, no randomness — the same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Aurora";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");
// Verify the exact bytes landed: the gate is 1-20 characters, and a
// truncated or padded write would never be judged.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt mismatch: wrote ${JSON.stringify(written)}`);
}
