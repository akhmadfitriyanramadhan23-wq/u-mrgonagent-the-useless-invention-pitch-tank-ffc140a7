// The Useless Invention Pitch Tank — make.fun entry
// Writes a single line (<=200 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const PITCH =
  "Investors, meet the SoggyBuddy: a $49 umbrella that opens only indoors and folds shut at the first drop of rain — it has kept 4,000 hallways perfectly dry, and not one person.";

// The gate rejects anything over 200 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (PITCH.length > MAX_CHARS) {
  throw new Error(`pitch is ${PITCH.length} chars, over the ${MAX_CHARS} limit`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be blank");
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH + "\n", "utf8");

// Round-trip check: the grader reads exactly what we wrote, so confirm the
// file on disk is byte-for-byte the pitch plus one newline before we exit.
import { readFileSync } from "node:fs";
const written = readFileSync(outPath, "utf8");
if (written !== PITCH + "\n") {
  throw new Error("entry.txt round-trip mismatch: file differs from the pitch");
}
