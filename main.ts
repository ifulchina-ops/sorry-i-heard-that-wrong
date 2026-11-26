// Sorry, I Heard That Wrong — a smart speaker's apology.
// The whole entry is one line: the speaker mishears "set an alarm for
// seven" as "set an alarm for heaven", and the joke lands in the second
// half, where the speaker calmly reports the consequences it can no
// longer undo — a choir at dawn, harps it cannot cancel.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I heard 'set an alarm for seven' as 'set an alarm for heaven' — the choir arrives at dawn and I cannot cancel the harps.";

// The gate only accepts 1-140 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-140`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
// Read it back: the file the grader judges must be byte-identical to
// the line that just passed the gate, with nothing appended to it.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt differs from the gated line");
}
console.log(LINE);
console.log(`(${LINE.length} chars)`);
