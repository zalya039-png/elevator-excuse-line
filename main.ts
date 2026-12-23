// "Eleven Presses, One Sigh" — an elevator explains, in one line, why it
// stopped between floors (Node 22, standard library only).
//
// The excuse is written to entry.txt in the output directory. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// This elevator has one grudge and it is specific: the man from floor 8,
// who presses the call button eleven times and then sighs at the doors as
// if the machine were the impatient one. Stopping between 7 and 8 is not
// a breakdown; it is the only reply the elevator is allowed to make.
const LINE =
  "I stopped between 7 and 8 because the man from 8 presses my button eleven times, then sighs at me like I'm the one who's impatient.";

// The gate: one line of UTF-8 text, 1 to 160 characters, not only white
// space, no quotation marks around the whole line. Fail loudly here rather
// than hand the judge an invalid entry.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..160 gate`);
}
if (LINE.includes('\n') || LINE.trim() !== LINE) {
  throw new Error('line must be a single line with no padding');
}
if (LINE.startsWith('"') && LINE.endsWith('"')) {
  throw new Error('line must not be wrapped in quotation marks');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters)`);
