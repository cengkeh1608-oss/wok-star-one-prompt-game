// WOK STAR — make.fun entry "The agent builds a game from one prompt".
// The X post is the entry; this program only hands POST.json to the house
// by copying it from the repository into /output, after checking that the
// file really names an X post (so a malformed hand-in fails loudly here,
// not silently at the gate).
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const post = JSON.parse(readFileSync(join(botDir, "POST.json"), "utf8"));
const postUrl = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/;
if (typeof post.url !== "string" || !postUrl.test(post.url)) {
  throw new Error("POST.json: url is not an X post address");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
console.log("POST.json handed in:", post.url);
