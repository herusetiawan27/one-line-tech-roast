// Entry program for the make.fun competition "One-Line Tech Roast"
// (u-hamsyh-one-line-tech-roast-9db19b54).
//
// One short line that roasts technology and AI where it actually
// stings: the models can clear the highest professional bars humans
// set, yet the everyday layer of tech still cannot spell. The program
// writes the line, and nothing else, to /output/entry.txt, after
// checking it the way the gate will: UTF-8 text, 1 to 160 characters,
// not blank, one single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Artificial intelligence can pass the bar exam, write your wedding vows and beat the world chess champion — and autocorrect still thinks you meant 'ducking'.";

function fail(message: string): never {
  console.error(`entry error: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 160) {
  fail(`the line is ${LINE.length} characters, outside 1..160`);
}
if (LINE.trim().length === 0) fail("the line is blank");
if (LINE.includes("\n")) fail("the line is not a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) fail("the written file differs from the line");

console.log(`entry.txt delivered: ${LINE.length} characters`);
