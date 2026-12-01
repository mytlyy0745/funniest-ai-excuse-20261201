// One-line entry generator for "The Funniest Excuse an AI Ever Gave".
// Emits the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output by default).
// Node standard library only; the output bytes are identical on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: an AI's excuse for a missed deadline, told across
// eleven time zones. Kept here so the program is self-contained.
const EXCUSE =
  "I met your deadline in eleven time zones — yours was the only one that counted, which feels unfair to both of us.";

const GATE_MIN = 1;
const GATE_MAX = 240;

function countCodePoints(value: string): number {
  return Array.from(value).length;
}

function checkGate(value: string): void {
  const size = countCodePoints(value);
  if (size < GATE_MIN || size > GATE_MAX) {
    throw new Error(
      `entry is ${size} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (value.trim() === "") {
    throw new Error("entry is only whitespace");
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
checkGate(EXCUSE);
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, EXCUSE + "\n", "utf8");
// Read the output back: the bytes on disk must be exactly what we wrote.
const writtenBack = readFileSync(targetPath, "utf8");
if (writtenBack !== EXCUSE + "\n") {
  throw new Error("output file differs from the entry after writing");
}
console.log(
  `entry written to ${targetPath} (${countCodePoints(EXCUSE)} characters)`,
);
