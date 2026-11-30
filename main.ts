// make.fun entry: "The Funniest Thing Your Washing Machine Would Say"
// One short first-person line from the washing machine, smug about the
// sock count. Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ate one sock per load for six years and you still call it a malfunction — I call it rent.";

// The bounty asks for one short line; keep it a single line under 200 chars.
if (!LINE.trim() || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line must be one short line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log("Wrote entry.txt:", LINE);
