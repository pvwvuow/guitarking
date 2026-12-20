#!/usr/bin/env node
/* IndexNow submission for GuitarKing (Bing/Yandex/Naver/Seznam/Yep — NOT Google).
   Usage:
     node scripts/indexnow.mjs <slug-or-url> [more...]
     node scripts/indexnow.mjs --since 2026-12-19   # songs dated in seo/song-dates.json
     node scripts/indexnow.mjs --since 2026-12-19 --dry-run
   Run AFTER the pages are live on gitarking.ir. Only submit added/changed URLs. */
import { readFileSync } from "fs";
const HOST = "gitarking.ir";
const KEY = "7ee2213542d4877543c5c0d30798c036";
const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
let urls = [];
const sinceIdx = args.indexOf("--since");
if (sinceIdx >= 0) {
  const since = args[sinceIdx + 1];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(since ?? "")) { console.error("--since needs YYYY-MM-DD"); process.exit(1); }
  const dates = JSON.parse(readFileSync(new URL("../seo/song-dates.json", import.meta.url), "utf8"));
  const paths = Object.fromEntries([...readFileSync(new URL("../src/lib/song-paths.ts", import.meta.url), "utf8")
    .matchAll(/"([^"]+)": "([^"]+\/[^"]+)"/g)].map((m) => [m[1], m[2]]));
  urls = Object.entries(dates).filter(([, d]) => d >= since)
    .map(([slug]) => `https://${HOST}/song/${paths[slug] ?? slug}/`);
  if (urls.length) urls.push(`https://${HOST}/`);
} else {
  urls = args.filter((a) => !a.startsWith("--")).map((a) =>
    a.startsWith("http") ? a : `https://${HOST}/song/${a.replace(/^\/|\/$/g, "")}/`);
}
urls = [...new Set(urls)];
for (const u of urls) {
  const url = new URL(u);
  if (url.hostname !== HOST) { console.error(`refusing non-${HOST} URL: ${u}`); process.exit(1); }
}
if (!urls.length) { console.log("IndexNow: nothing to submit"); process.exit(0); }
if (urls.length > 10000) { console.error("IndexNow: max 10000 URLs per POST"); process.exit(1); }
console.log(`IndexNow: ${urls.length} URL(s)${dry ? " (dry run)" : ""}\n` + urls.join("\n"));
if (dry) process.exit(0);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow response: HTTP ${res.status} ${await res.text()}`.trim());
if (![200, 202].includes(res.status)) process.exit(1);
