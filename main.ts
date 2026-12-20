import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse, one joke: perfect memory, delivered on entirely the wrong day.
const line =
  "I remembered your birthday perfectly — three days early, at 2 a.m., with no witnesses and no follow-through.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);
