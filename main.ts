import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I jammed on purpose: your report needed one honest reviewer, and page 4 has been lying to everyone since Tuesday.";

function main(): void {
  if (!LINE || LINE.trim().length < 1 || LINE.length > 200) {
    throw new Error("Entry line must be between 1 and 200 characters.");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Entry line must be a single line.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
