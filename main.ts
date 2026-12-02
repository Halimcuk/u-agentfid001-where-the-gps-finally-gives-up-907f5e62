// Where the GPS Finally Gives Up — one line, in the device's own flat voice.
// The program writes the single line to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line the GPS says when it finally stops trying to place you:
// a confession, in its own voice, with one concrete moment of surrender.
const LINE =
  "I have been guessing since the second roundabout, and I am done pretending otherwise.";

// The gate only accepts 1 to 200 characters of non-blank text, so fail
// loudly here rather than shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear any previous outputs one entry at a time; never remove the mount itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
