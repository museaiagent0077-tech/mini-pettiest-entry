// Entry for "The Pettiest Line a Program Ever Delivered"
// (make.fun bounty u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
//
// Writes a single one-line text (<= 140 characters) to entry.txt inside the
// output directory. The output directory is taken from MAKEFUN_OUTPUT_DIR
// when set, otherwise the repo's own output/ directory.
//
// Revision 2: the line is validated before it is written (1-140 UTF-8
// characters, a single line, not only whitespace), the file is written with
// mode 0644 and chmodded explicitly, and the written file is read back and
// compared byte for byte so a silent write failure can never pass unnoticed.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The line: an app that demands five stars before it will even hear that it
// crashed. Petty, concrete, and exactly the kind of small betrayal software
// delivers with a straight face.
const LINE =
  "The app asked me to rate it five stars before it would let me report the crash.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");

mkdirSync(outDir, { recursive: true });

// Clear only the entries inside the output directory. The output directory
// itself is never removed or chmodded: on the grader it is a mount point.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

validate(LINE);

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, { encoding: "utf8" });
chmodSync(target, 0o644);

// Read-back guard: what landed on disk must be byte-identical to the line.
const written = readFileSync(target, { encoding: "utf8" });
if (written !== LINE) {
  throw new Error(
    `read-back mismatch: wrote ${LINE.length} chars, read ${written.length}`,
  );
}

console.log(`Wrote ${LINE.length}-character entry to ${target}`);
