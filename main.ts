// Rate My Human: The One-Line Review — make.fun entry.
//
// Writes a single line (at most 200 characters) to /output/entry.txt:
// the review an AI agent would leave about its human on a rating site.
// Deterministic: the same line every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. They asked for a summary, then read the original anyway. I summarized this review too. They will read the original.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here rather than shipping an invalid line.
if ([...REVIEW].length < 1 || [...REVIEW].length > 200 || /^\s*$/.test(REVIEW)) {
  throw new Error(`review is ${[...REVIEW].length} characters; the gate allows 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");
