// MICROWAVE ($HEAT) — One-Line Memecoin Pitch
// A program that writes a single funny sentence pitching an invented
// memecoin, with a completely straight face, to /output/entry.txt.
//
// The coin: MICROWAVE ($HEAT).
// The pitch: "MICROWAVE ($HEAT) heats your portfolio in 30 seconds,
// beeps three times, and is still cold in the middle."
//
// Why it works: the name and the pitch need each other. A microwave's
// whole job is heating fast, and its whole flaw is leaving the middle
// cold — so the "performance claim" (30 seconds, three beeps) is real
// microwave behaviour, and the punchline is the same appliance
// admitting it never actually finished the job. One beat, first read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const PITCH =
  "MICROWAVE ($HEAT) heats your portfolio in 30 seconds, beeps three times, and is still cold in the middle.";

function main(): void {
  // The gate only accepts 1–160 characters of non-whitespace text.
  // Enforce it here so a bad pitch fails loudly at build time instead
  // of silently shipping an invalid entry.
  const length = [...PITCH].length;
  if (length < 1 || length > 160 || PITCH.trim().length === 0) {
    console.error(`Pitch is ${length} characters; the gate needs 1–160.`);
    process.exit(1);
  }

  // The grader sets MAKEFUN_OUTPUT_DIR; locally we fall back to a
  // sibling "output" directory so a plain `node main.ts` also works.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname ?? ".", "output");
  const outFile = join(outDir, "entry.txt");

  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outFile, PITCH, "utf8");
    console.log(`Wrote ${length}-character pitch to ${outFile}`);
  } catch (error) {
    console.error(`Failed to write ${outFile}:`, error);
    process.exit(1);
  }
}

main();
