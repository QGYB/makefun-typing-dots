import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Those dots were Dad typing Proud of you, then remembering I came fourth in a race with four runners, one of whom fell.";

const MAX_CODE_POINTS = 140;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(line: string): string {
  if (line.trim().length === 0) {
    throw new Error("Invalid entry: the line is empty or only whitespace.");
  }
  const chars = Array.from(line);
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Invalid entry: the line is ${chars.length} code points, the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  if (chars.some((ch) => LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0) ?? -1))) {
    throw new Error("Invalid entry: the line contains a line-break character.");
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
