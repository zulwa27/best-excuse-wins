// Best Excuse Wins — make.fun entry.
// Writes exactly one line — the funniest excuse for missing a deadline —
// to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
// Node 22, standard library only, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'I was ten minutes from done when the power cut hit, and my laptop’s autosave had been quietly saving nothing since Tuesday.';

// Validation guard: the entry must be exactly one non-empty line. Fail loudly
// instead of writing a bad entry.
if (LINE.length === 0 || LINE.includes('\n')) {
  console.error('error: entry must be one non-empty line');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
