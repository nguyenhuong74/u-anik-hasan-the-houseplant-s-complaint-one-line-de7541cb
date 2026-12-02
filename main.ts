// The Houseplant's Complaint, One Line
// One deadpan text from a houseplant after a week without water:
// dry leaves up front, and the accusation saved for the final word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day seven, no water, leaves drooping — hi, it's the plant you bought to make the room feel alive.";

// Gate checks: a single trimmed line, at most 20 words, and
// 1-140 characters in the file including the trailing newline.
if (line !== line.trim() || /[\r\n]/.test(line)) {
  throw new Error("entry must be one trimmed line");
}
const wordCount = line.split(/\s+/).filter(Boolean).length;
if (wordCount > 20) {
  throw new Error(`entry has ${wordCount} words, over the 20-word limit`);
}
const charCount = [...line].length;
if (charCount < 1 || charCount + 1 > 140) {
  throw new Error(`entry is ${charCount} characters; with newline it must fit 140`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
