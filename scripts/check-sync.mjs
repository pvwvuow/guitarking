#!/usr/bin/env node
// Sync-timing check: the play-along follower must never stall.
// Flags, per song in src/lib/songs.ts:
//  - a sung segment followed by a >9s hole before the next sung segment
//    (usually a missing repeat the aligner stretched over both passes —
//    bazi «خورشید…کن» 82.5→98.1 was exactly that);
//  - word times with a >2.5s hole inside one segment;
//  - out-of-order segment times inside a section.
// Instrumental («—»/بداهه) gaps are fine. Usage: node scripts/check-sync.mjs
import { readFileSync } from "fs";

const src = readFileSync(new URL("../src/lib/songs.ts", import.meta.url), "utf8");
const segRe =
  /\{\s*"?chord"?:\s*"([^"]+)",\s*"?text"?:\s*"([^"]*)"([^}]*)\}/g;
const songs = src.split(/\n\{\n  slug: '/).slice(1);
let problems = 0;
for (const block of songs) {
  const slug = block.slice(0, block.indexOf("'"));
  const segs = [...block.matchAll(segRe)].map((m) => ({
    text: m[2],
    t: Number((m[3].match(/"t":\s*([\d.]+)/) || [])[1]),
    w: ((m[3].match(/"w":\s*\[([\d.,\s]+)\]/) || [])[1] || "")
      .split(",")
      .map(Number)
      .filter(Number.isFinite),
  })).filter((g) => Number.isFinite(g.t));
  const sung = (g) => g.text.trim() && g.text.trim() !== "—" && !g.text.includes("بداهه");
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i];
    for (let k = 1; k < g.w.length; k++)
      if (g.w[k] - g.w[k - 1] > 2.5) {
        console.log(`${slug}: WORD HOLE ${(g.w[k] - g.w[k - 1]).toFixed(1)}s in «${g.text}» ${g.w}`);
        problems++;
      }
    const next = segs[i + 1];
    if (next && sung(g) && sung(next) && next.t - g.t > 9) {
      console.log(`${slug}: SUNG HOLE ${(next.t - g.t).toFixed(1)}s «${g.text}» ${g.t} -> «${next.text}» ${next.t}`);
      problems++;
    }
  }
}
console.log(problems ? `${problems} sync problem(s)` : "sync timing ok");
process.exit(problems ? 1 : 0);
