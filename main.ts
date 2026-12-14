// X Boost 13 Dec entry for make.fun (boost-x-daily-20261213-2000).
// The posts themselves are the entry; this program hands POSTS.json
// to the output directory exactly as it sits in the repository.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than hand in a malformed list: 1 to 4 distinct
// X post addresses, all from the same handle.
const parsed: unknown = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list 1 to 4 posts");
  process.exit(1);
}
const pattern = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const post of posts) {
  const match = typeof post === "string" ? pattern.exec(post) : null;
  if (!match) {
    console.error("not an X post address:", post);
    process.exit(1);
  }
  handles.add(match[1].toLowerCase());
  ids.add(match[2]);
}
if (handles.size !== 1 || ids.size !== posts.length) {
  console.error("posts must be distinct and share one handle");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`POSTS.json (${posts.length} posts) copied to`, outputDir);
