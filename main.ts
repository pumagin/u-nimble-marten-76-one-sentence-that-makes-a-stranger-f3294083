import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();
const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = envDir
  ? resolve(ROOT, envDir)
  : join(ROOT, "out");

const SENTENCE =
  "Somewhere between your laugh and this crosswalk, the worst day of my week quietly gave up and went home early.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
