// Boost X daily entry program.
//
// The house reads POSTS.json straight from this repository, so this
// program has one job only: place an identical copy of that file in
// the output directory the runner hands it, byte for byte, so every
// run leaves exactly the same artifact behind.
//
// Two details the first local run exposed, fixed here:
// - the source is found relative to this script's own folder when
//   MAKEFUN_BOT_DIR is not set, never relative to whatever working
//   directory the runner happens to start the program from;
// - the copy lands through a temporary file renamed into place, so
//   an interrupted run can never leave a truncated POSTS.json behind,
//   and the written size is checked against the source before exit.

import { readFileSync, writeFileSync, renameSync, statSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? scriptDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");
const tempPath = join(outputDir, "POSTS.json.tmp");

const bytes = readFileSync(sourcePath);
mkdirSync(outputDir, { recursive: true });
writeFileSync(tempPath, bytes);
renameSync(tempPath, targetPath);

if (statSync(targetPath).size !== bytes.length) {
  throw new Error("copied POSTS.json differs in size from the source");
}
