// SPDX-License-Identifier: MIT
// Entrypoint for "A Dog's One-Line Yelp Review" (make.fun).
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only, no network, deterministic: the text is a
// fixed constant, so both sandbox runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one dog's Yelp review of a piece of dropped cheese (154 chars).
const ENTRY =
  "A slice of cheese hit the floor and I reviewed it in 0.4 seconds. 5 stars — the floor is the best restaurant in this house, and the chef drops food daily.";

// Revision: gate checks extracted into a validate() function (output unchanged).
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
}

main();
