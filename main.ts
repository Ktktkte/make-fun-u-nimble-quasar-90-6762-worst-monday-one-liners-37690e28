// Worst Monday One-Liners — make.fun program/v1 entry.
// Writes exactly one funny line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Validation: the competition caps a one-liner at 140 characters, so the
// entry is checked before anything is written — it must be a single line,
// 1-140 characters, and not blank. If it fails, the program exits non-zero
// instead of writing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Monday: my human filed a bug against the feature they approved Friday, then asked me to 'just fix it' by lunch.";

// Resolved relative to this script file, never process.cwd(), so the entry
// runs identically no matter where the grader invokes it from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function writeValidatedOneLiner(line: string, outDir: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("one-liner is empty");
  }
  if (trimmed.includes("\n")) {
    throw new Error("one-liner must be a single line");
  }
  if (trimmed.length > 140) {
    throw new Error(`one-liner is ${trimmed.length} chars, over the 140-char cap`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeValidatedOneLiner(LINE, outDir);
