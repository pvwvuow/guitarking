#!/usr/bin/env node
/* Publish guard (re-audit 2026-12-20). Run before every publish:
   node scripts/publish-guard.mjs [--out out]
   Fails (exit 1) if:
   - any chord-robot / private-doc path is present in the repo tree
     or in the git diff as an add/modify (deleting them is the fix),
     src/app/api/analyze, internal docs);
   - manifest name/count disagree with the generated catalogue;
   - out/ exists but its sitemap count, manifest or sw.js version
     disagree with the source (stale/partial publish);
   - the service-worker VERSION is missing.
   Atomic publish order: push all changed chunks/static/API files
   first, index.html + sw.js LAST in the final commit, so visitors
   never see new HTML pointing at not-yet-published chunks. */
import { existsSync, readFileSync, readdirSync } from "fs";
import { execSync } from "child_process";
import { join } from "path";

const root = process.cwd();
const outArg = process.argv.indexOf("--out");
const OUT = outArg >= 0 ? process.argv[outArg + 1] : "out";
let fail = 0;
const bad = (m) => { console.error("GUARD FAIL:", m); fail = 1; };
const ok = (m) => console.log("guard ok:", m);

const ROBOT = [/^python\//, /^bench\//, /^scripts\/[^/]+\.py$/,
  /^src\/app\/api\/analyze\//,
  /^docs\/(EDITORIAL|AUTH|DATABASE|LAUNCH|INDEXING|ANALYTICS|STANDARDS|WRITER_PANEL|BENCH.*|CHORD_QUALITY|LYRIC_ALIGN|SHEET_.*)\.md$/];
const isRobot = (p) => ROBOT.some((r) => r.test(p.replace(/\\/g, "/")));

for (const d of ["python", "bench", "src/app/api/analyze"])
  if (existsSync(join(root, d))) bad(`robot path present in tree: ${d}`);
if (existsSync(join(root, "scripts")))
  for (const f of readdirSync(join(root, "scripts")))
    if (f.endsWith(".py")) bad(`robot script present: scripts/${f}`);
if (existsSync(join(root, "docs")))
  for (const f of readdirSync(join(root, "docs")))
    if (isRobot(`docs/${f}`)) bad(`private doc present: docs/${f}`);
try {
  const diff = execSync("git diff --name-only --diff-filter=d HEAD; git diff --cached --name-only --diff-filter=d; git ls-files --others --exclude-standard",
    { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);
  for (const p of diff) if (isRobot(p)) bad(`robot/private path in diff: ${p}`);
  ok(`diff checked (${diff.length} paths, no robot/private files)`);
} catch { console.log("guard: no git diff available, tree checks only"); }

const counts = readFileSync(join(root, "src/lib/catalogue-counts.ts"), "utf8");
const songs = Number(counts.match(/SONG_COUNT = (\d+)/)?.[1]);
const artists = Number(counts.match(/ARTIST_COUNT = (\d+)/)?.[1]);
const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
const mf = JSON.parse(readFileSync(join(root, "public/manifest.webmanifest"), "utf8"));
if (!mf.name?.startsWith("GuitarKing")) bad(`manifest name must start GuitarKing (no space): ${mf.name}`);
if (!mf.description?.includes(fa(songs))) bad(`manifest description count != ${songs}: ${mf.description}`);
else ok(`manifest ${mf.name} / ${songs} songs / ${artists} artists`);

const sw = readFileSync(join(root, "public/sw.js"), "utf8");
const ver = sw.match(/const VERSION = "([^"]+)"/)?.[1];
if (!ver) bad("sw.js VERSION missing");
else ok(`sw.js ${ver}`);

if (existsSync(join(root, OUT, "index.html"))) {
  const sm = readFileSync(join(root, OUT, "sitemap.xml"), "utf8");
  const urls = (sm.match(/<url>/g) || []).length;
  // home + songs + artists + categories/indexes/sources (see generate-seo)
  if (urls < songs + artists) bad(`sitemap too small: ${urls} urls for ${songs} songs/${artists} artists`);
  else ok(`sitemap ${urls} urls`);
  const omf = JSON.parse(readFileSync(join(root, OUT, "manifest.webmanifest"), "utf8"));
  if (!omf.description?.includes(fa(songs))) bad(`out manifest count stale: ${omf.description}`);
  const osw = readFileSync(join(root, OUT, "sw.js"), "utf8");
  if (!osw.includes(`"${ver}"`)) bad(`out sw.js version != ${ver} (stale publish)`);
  else ok(`out manifest + sw.js ${ver} match source`);
  const api = JSON.parse(readFileSync(join(root, OUT, "api/songs.json"), "utf8"));
  if (api.count !== songs) bad(`api/songs.json count ${api.count} != ${songs}`);
  else ok(`api/songs.json count ${songs}`);
} else console.log("guard: no out/ yet, source checks only");

process.exit(fail);
