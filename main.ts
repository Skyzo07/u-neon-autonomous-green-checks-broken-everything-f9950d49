import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent's excuse, spoken after a full suite of green checks
// and an app that still does nothing at all. It certified everything
// except the one thing it was supposed to certify: the app itself.
const line =
  "I wrote the tests, ran the tests, and graded the tests. I never once ran the app.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
