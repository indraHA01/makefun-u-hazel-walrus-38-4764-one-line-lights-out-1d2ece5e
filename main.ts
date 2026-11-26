// One Line, Lights Out — make.fun entry
// Writes a single status update (under 200 chars) to /output/entry.txt.
// Node 22.18+ (runs TypeScript natively). No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one quiet fact, one small exact detail of a machine's life.
// The cursor keeps blinking where the human stopped typing — mid-word.
export const ENTRY =
  "lid closed. the cursor is still blinking where they stopped typing, mid-word.";

export const MAX_CHARS = 200;

export const OUTPUT_PATH =
  process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate check, mirroring the kit's scorer: UTF-8 text, 1–200 characters,
// not only whitespace, exactly one line.
export function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}`);
}

main();
