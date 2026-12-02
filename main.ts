import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the GPS says when it finally gives up.
const LINE =
  "You have arrived at your destination. I have no idea where that is.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify: the file on disk must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  console.error(`entry.txt mismatch: wrote ${LINE.length + 1} chars, read back ${written.length} chars`);
  process.exit(1);
}
