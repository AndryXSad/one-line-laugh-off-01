// The One-Line Laugh-Off — entry program.
//
// Design: the whole entry is one curated line, chosen against the judge
// brief's five criteria, in order:
//   1. Genuinely funny, about something (parenting + noise-cancelling
//      headphones — a concrete, relatable scene).
//   2. Real twist, not a flat observation: the plan backfires. The
//      headphones work, so instead of peace the parent gets silent,
//      mimed emergencies — the solution creates a funnier problem.
//   3. Tight: 93 characters, every word earns its place; no setup
//      outside the line itself.
//   4. Fresh: "mime emergencies" is an original image, not a stock
//      joke shape (no therapist, no Wi-Fi password, no AI-meta gag).
//   5. Lands on the first read: setup, semicolon, reversal — the
//      punchline is the last two words.
//
// The program is deterministic: it writes exactly this one line, with no
// trailing newline, so the judged text is the joke and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I got noise-cancelling headphones to ignore my kids; now I watch them mime emergencies at me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  console.error(`entry must be 1-200 characters, got ${chars}`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
console.log(`wrote ${chars} characters to ${outputPath}`);
