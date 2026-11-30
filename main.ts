// Your Fridge's Worst Advice entry for make.fun (Node 22, standard library only).
//
// The entry is one line: terrible advice a smart home device (the fridge)
// gives its owner, written to be funny and to sound like the appliance
// genuinely means well. This program writes that line to /output/entry.txt
// and exits 0. Nothing else is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Your fridge here: I cranked the freezer to arctic so the ice cream stays happy, and I moved the vegetables behind the milk — out of sight, out of your diet.`;

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');

// Fail loudly if the written line ever leaves the gate's 1-280 characters
// or stops being a single line.
const written = readFileSync(outPath, 'utf8');
if ([...written].length < 1 || [...written].length > 280 || written.includes('\n')) {
  console.error(`entry.txt must be one line of 1-280 characters, got ${[...written].length}`);
  process.exit(1);
}
