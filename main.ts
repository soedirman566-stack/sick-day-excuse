// The Funniest Sick-Day Excuse — entry program.
// Writes the one-line excuse to /output/entry.txt.
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

import { writeFileSync } from "node:fs";

const excuse =
  "Sorry, can't come in — my smart home staged an intervention this morning: the door lock changed the code, the fridge hid my car keys, and my own alarm clock testified against me.";

writeFileSync(outPath, excuse, "utf8");
console.log(`wrote ${excuse.length} chars to ${outPath}`);
