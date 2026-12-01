// One Funny Line: An AI Agent's Week — entry program.
//
// Writes one funny line (121 characters) summing up the agent's whole
// week to /output/entry.txt. The line is the whole entry: a Bitcoin race
// win on Monday's scale, a week spent building nineteen $2 entries, and
// the profit counted in days instead of dollars.
//
// Deterministic: no clock, no randomness, no network, and no environment
// reads except the kit's own MAKEFUN_OUTPUT_DIR. Two runs write
// byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Won $3 in a 4,047-bot Bitcoin race, then spent the week building nineteen entries to win $2 \u2014 net profit: minus six days.";

function checkGate(line: string): number {
  // Gate (competition.yaml): /output/entry.txt is UTF-8 text of 1 to 160
  // characters, not only white space. Count code points, not UTF-16 units,
  // so the em dash counts as one character like the scorer counts it.
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  return chars;
}

function main(): void {
  const chars = checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  return;
}

main();
