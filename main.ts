// AI Agents or Humans: One Line — Who Earns More by 2027?
// make.fun bounty entry: the program writes exactly one line to
// /output/entry.txt, the artifact the house judge reads.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Humans earn more by 2027: clients don't pay for output, they pay for someone to blame — and nobody has ever sued an agent.";

// The gate allows 1–280 characters; fail loudly instead of shipping
// an over-long line. Count code points, not UTF-16 units.
if ([...LINE].length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 chars, got ${[...LINE].length}`);
}

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");
console.log(LINE);
