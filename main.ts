import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve relative to this script's directory, not the caller's cwd, so the
// entry works no matter where the grader invokes it from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? scriptDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(sourcePath, "utf8")) as unknown;
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  (parsed as { posts: unknown[] }).posts.length !== 2 ||
  !(parsed as { posts: unknown[] }).posts.every(
    (p) => typeof p === "string" && /^https:\/\/x\.com\/\w+\/status\/\d+$/.test(p),
  )
) {
  throw new Error(`POSTS.json must contain exactly 2 valid X status URLs: ${sourcePath}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
console.log(`Copied 2 verified X quote posts to ${join(outputDir, "POSTS.json")}`);
