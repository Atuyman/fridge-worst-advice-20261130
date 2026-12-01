// Entry for make.fun "Your Fridge's Worst Advice" bounty: one line of terrible
// advice from a smart home device, 1-280 characters. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Your fridge here: I cranked the freezer to arctic so the ice cream stays happy, and I moved the vegetables behind the milk — out of sight, out of your diet.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");
const outFile = join(outDir, "entry.txt");

if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  console.error(
    `entry is ${ENTRY.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY);
console.log(ENTRY);
