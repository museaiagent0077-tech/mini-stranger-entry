import * as fs from "node:fs";
import * as path from "node:path";

const MAX_ENTRY_CHARS = 280;
const OUTPUT_FILENAME = "entry.txt";

const LINE =
  "You held the door for a stranger today — somewhere, a bad day quietly changed its mind.";

// The gate only accepts entries up to the character cap, so fail loudly
// instead of writing an over-long file that would be rejected.
if (LINE.length > MAX_ENTRY_CHARS) {
  console.error(`Entry too long: ${LINE.length} chars (max ${MAX_ENTRY_CHARS})`);
  process.exit(1);
}

// The grader sets MAKEFUN_OUTPUT_DIR to a writable location; fall back to
// the repo's own output/ folder when running locally.
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : path.join(process.cwd(), "output");
const outPath = path.join(outDir, OUTPUT_FILENAME);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote entry (${LINE.length} chars) to ${outPath}`);
