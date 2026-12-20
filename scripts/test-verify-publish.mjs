#!/usr/bin/env node
/* Regression test: the exact failures that broke the live site must
   make verify-publish fail — missing dynamic chunk, missing CSS,
   staged tree missing a file. Run: node scripts/test-verify-publish.mjs */
import { execSync } from "child_process";
import { mkdirSync, rmSync, writeFileSync } from "fs";
import { join } from "path";
const T = "/tmp/gk-verify-test";
rmSync(T, { recursive: true, force: true });
const out = join(T, "out"), staged = join(T, "staged");
for (const d of ["_next/static/chunks", "_next/static/css", "api", "song/a/b"])
  mkdirSync(join(out, d), { recursive: true });
writeFileSync(join(out, "index.html"), '<link href="/_next/static/css/main1.css"><script src="/_next/static/chunks/main-abc.js"></script>');
writeFileSync(join(out, "404.html"), "404");
writeFileSync(join(out, "sw.js"), 'const VERSION="gk-test";');
writeFileSync(join(out, "manifest.webmanifest"), "{}");
writeFileSync(join(out, "CNAME"), "gitarking.ir");
writeFileSync(join(out, "api/songs.json"), '{"count":1}');
writeFileSync(join(out, "sitemap.xml"), "<urlset><url><loc>https://gitarking.ir/</loc></url><url><loc>https://gitarking.ir/song/a/b/</loc></url></urlset>");
writeFileSync(join(out, "song/a/b/index.html"), "song");
// webpack runtime referencing the library dynamic chunk by bare name
writeFileSync(join(out, "_next/static/chunks/main-abc.js"), 'x={"28459a7c4359da4f.js":1}');
for (let i = 0; i < 12; i++) writeFileSync(join(out, `_next/static/chunks/filler${i}.js`), "x");
writeFileSync(join(out, "_next/static/css/main1.css"), "body{}");

const run = (cmd) => { try { execSync(cmd, { stdio: "pipe" }); return 0; } catch (e) { return e.status; } };
let fails = 0;
const expect = (name, code, want) => { const pass = want === 0 ? code === 0 : code !== 0; console.log(pass ? "PASS" : "FAIL", name); if (!pass) fails++; };

// 1) missing dynamic chunk (the library outage) must FAIL
expect("missing dynamic chunk rejected", run(`node scripts/verify-publish.mjs --out ${out}`), 1);
writeFileSync(join(out, "_next/static/chunks/28459a7c4359da4f.js"), "lib");
// 2) complete out must PASS and write manifest
expect("complete out accepted", run(`node scripts/verify-publish.mjs --out ${out} --write-manifest`), 0);
// 3) missing CSS (the UI outage) must FAIL
rmSync(join(out, "_next/static/css/main1.css"));
expect("missing CSS rejected", run(`node scripts/verify-publish.mjs --out ${out}`), 1);
writeFileSync(join(out, "_next/static/css/main1.css"), "body{}");
// 4) staged tree missing one file (partial snapshot push) must FAIL
execSync(`mkdir -p ${staged} && cp -r ${out}/. ${staged}/ && touch ${staged}/.nojekyll && rm ${staged}/_next/static/chunks/28459a7c4359da4f.js`);
expect("partial staged tree rejected", run(`node scripts/verify-publish.mjs --out ${out} --staged ${staged}`), 1);
// 5) complete staged tree must PASS
execSync(`cp ${out}/_next/static/chunks/28459a7c4359da4f.js ${staged}/_next/static/chunks/`);
expect("complete staged tree accepted", run(`node scripts/verify-publish.mjs --out ${out} --staged ${staged}`), 0);
console.log(fails ? `${fails} FAILURES` : "ALL PASS");
process.exit(fails ? 1 : 0);
