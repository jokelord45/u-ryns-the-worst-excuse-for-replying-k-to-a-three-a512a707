// The Worst Excuse for Replying k to a Three-Paragraph Message — writes
// exactly one funny line to /output/entry.txt.
// Node 22 stdlib only. No deps, no network, no secrets.
//
// REVISED (pass 2): the draft ("I read your three paragraphs twice and
// felt every word, then my thumb panicked and filed your whole heart
// under 'k'.") spent its setup on generic filler ("felt every word") and a
// flat verb ("panicked"). This pass flips the perspective: the thumb itself
// has a heart, and the three paragraphs break it. "Started crying" is a
// physical, funny image, and the punch — "all it could type was 'k'" —
// lands at the very end, the reply collapsing to one letter despite the
// effort. Shorter setup, harder punch, same one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your three paragraphs broke my thumb's heart — it read every word, started crying, and all it could type was 'k'.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function writeEntry(line: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
}

writeEntry(LINE);
