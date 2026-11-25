// The Meeting That Should Have Been an Email
// Entry: one funny line about a meeting that should have been an email.
// The program writes the line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Deterministic: same bytes on every run, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "This meeting could have been an email, but then fourteen people wouldn't have watched one man share his screen and read that email out loud to all of us.";

export function validate(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} characters, over the 200 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The gate counts characters on the sealed scorer's UTF-8 read; the file
  // is written with no trailing newline, so the on-disk length is exactly
  // the entry length — keep both in sync here.
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes !== text.length) {
    throw new Error(`entry has ${bytes} UTF-8 bytes but ${text.length} chars`);
  }
}

export function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
