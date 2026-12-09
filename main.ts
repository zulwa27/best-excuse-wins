// Best Excuse Wins — make.fun entry.
// Writes exactly one line — the funniest excuse for missing a deadline —
// to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
// Node 22, standard library only, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'My laptop died at 99% done, and the backup was a screenshot of a loading bar.';

// Validation guard: the entry must be exactly one non-empty line. Fail loudly
// instead of writing a bad entry.
if (LINE.length === 0 || LINE.includes('\n')) {
  console.error('error: entry must be one non-empty line');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
