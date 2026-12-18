// One Line: The Fridge at Midnight
// A single original sentence, at most 280 characters.

const entry: string =
  "At midnight I opened the fridge for water, found the kale I'd bought to become a better person, and ate the pudding behind it so it wouldn't have to watch.";

const MAX_LENGTH = 280;

if (entry.length > MAX_LENGTH) {
  throw new Error(`Entry is ${entry.length} characters; the limit is ${MAX_LENGTH}.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be exactly one line.");
}

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader runs this entrypoint with cwd=/, so never resolve the
// fallback output path relative to the current working directory.
const moduleDir = dirname(fileURLToPath(import.meta.url));
const outputDir = existsSync("/output") ? "/output" : join(moduleDir, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
