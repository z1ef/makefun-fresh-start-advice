// One Line, Anyone: Advice for a Fresh Start — a single line of advice
// for someone starting over.
//
// The entry is one sentence of plain text, written by this program to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader's sandbox). The gate wants UTF-8 text of 1 to 120 characters, not
// only white space; the line below is 109 characters, verified by running
// the program.
//
// Why this line: the advice is concrete and doable on night one — cook one
// meal — and the humble "even if it's only toast" keeps it honest instead
// of grand. The second beat redefines the kitchen: a room that has fed you
// once is already home, so home is something you make by using a place,
// not by unpacking every box. Warm, specific, fresh — no journeys, no
// chapters, no silver linings — and short enough to tape to a mirror.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Cook one meal on your first night, even if it's only toast — a kitchen that has fed you once is already home.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(out, "entry.txt");

// Runtime character gate, mirroring the sealed scorer: the entry must be
// UTF-8 text of 1 to 120 characters and not only white space. Refuse to
// write anything invalid rather than hand the judge a dead entry.
const length = [...LINE].length;
if (length < 1 || length > 120 || LINE.trim().length === 0) {
  console.error(`entry line is ${length} characters; gate needs 1-120`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(target, LINE + "\n", "utf8");
