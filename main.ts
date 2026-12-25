// One-Line Cheeseburger Recipe entry for make.fun (Dec 2026).
// Gate: one line, 160 characters at most, a classic fast-food cheeseburger
// recipe that sounds tastiest in a head-to-head read.
// Writes the one line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line = 'Toast the bun, sear a thin salted patty, melt cheese on it, add pickles, minced onion, ketchup and mustard, then wrap the burger to steam for 30 seconds.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line + '\n', 'utf8');
console.log('Cheeseburger entry.txt written:', line.length, 'characters');
