// Best Excuse Wins — a make.fun one-liner entry.
// This little program writes one funny excuse for missing a deadline
// into entry.txt, where the bounty judge reads it from.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My laptop died at 99% done, and the backup was a screenshot of a loading bar.";

// Sanity check before writing: the entry has to be exactly one line and not
// empty. If it is not, say so and stop instead of writing a broken entry.
if (!EXCUSE || EXCUSE.includes("\n")) {
  console.error("invalid entry: expected one non-empty line");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
