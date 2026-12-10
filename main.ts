// Boost X daily entry program.
//
// The house reads POSTS.json straight from this repository, so this
// program has one job only: place an identical copy of that file in
// the output directory the runner hands it, byte for byte, so every
// run leaves exactly the same artifact behind.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

const bytes = readFileSync(sourcePath);
mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, bytes);
