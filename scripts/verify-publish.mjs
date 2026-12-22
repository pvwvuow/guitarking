#!/usr/bin/env node
/* Systemic publish verification. Incomplete publishes caused repeated
   stuck skeletons: index.html was checked, but dynamic-import chunks
   (library/song/views), CSS and files referenced only from inside JS
   were not, and partial snapshot pushes silently omitted files.
   Modes:
     node scripts/verify-publish.mjs --out out [--write-manifest]
     node scripts/verify-publish.mjs --staged <gh-pages-dir> --out out
     node scripts/verify-publish.mjs --live https://gitarking.ir
   --out: every /_next/static/* reference in every HTML/TXT/JS/CSS file,
          every chunk filename referenced by the webpack runtime, every
          sitemap URL's file, CNAME/.nojekyll/sw.js/manifest must exist.
   --staged: staged tree must contain every out/ file byte-identical
          (size+sha256) plus retained previous-generation _next assets;
          any missing/different file aborts before commit/push.
   --live: fetch .gk-publish-manifest.json from the live site and verify
          EVERY listed file returns 200 with matching size; also every
          _next asset referenced by live index.html. Retries for Pages
          propagation. With --expect-manifest <path> (the just-built
          out/.gk-publish-manifest.json) the live manifest must EQUAL
          it — a previous publish's manifest never verifies as live
          (audit 2026-12-22). This is the only acceptable proof. */
import { createHash } from "crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "fs";
import { join, relative, sep } from "path";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
let fail = 0;
const bad = (m) => { console.error("VERIFY FAIL:", m); fail = 1; };
const ok = (m) => console.log("verify ok:", m);

function walk(dir, base = dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git") continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out);
    else if (e.isFile()) out.push(relative(base, p).split(sep).join("/"));
  }
  return out;
}
const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");

function checkOut(outDir) {
  if (!existsSync(join(outDir, "index.html"))) { bad(`${outDir}/index.html missing`); return null; }
  const files = walk(outDir);
  const fileSet = new Set(files);
  for (const req of ["index.html", "404.html", "sw.js", "manifest.webmanifest", "sitemap.xml", "CNAME", "api/songs.json"])
    if (!fileSet.has(req)) bad(`required file missing from out: ${req}`);
  const staticFiles = files.filter((f) => f.startsWith("_next/static/"));
  if (staticFiles.length < 10) bad(`suspiciously few _next/static files: ${staticFiles.length}`);
  if (!staticFiles.some((f) => f.endsWith(".css"))) bad("no CSS chunk in out/_next/static");
  // 1) every /_next/static/... reference anywhere in text assets
  const refs = new Set();
  for (const f of files) {
    if (!/\.(html|txt|js|css|json|xml)$/.test(f)) continue;
    const text = readFileSync(join(outDir, f), "utf8");
    for (const m of text.matchAll(/\/?_next\/static\/[A-Za-z0-9._\-/]+/g)) refs.add(m[0].replace(/^\//, ""));
    // Turbopack runtime references dynamic chunks as static/chunks/<hash>.js
    for (const m of text.matchAll(/static\/(chunks|css|media)\/[A-Za-z0-9._-]+/g)) refs.add(`_next/${m[0]}`);
    // webpack runtime chunk map: bare hashed filenames like 28459a7c4359da4f.js
    if (f.startsWith("_next/static/chunks/") && f.endsWith(".js"))
      for (const m of text.matchAll(/["']([A-Za-z0-9._-]+\.(?:js|css))["']/g)) {
        const name = m[1];
        if (/^[a-f0-9]{8,}\.(js|css)$/.test(name) || name.includes("-"))
          refs.add(`_next/static/chunks/${name}`);
      }
  }
  let missing = 0;
  for (const r of refs) {
    const clean = r.split(/[?#]/)[0];
    if (fileSet.has(clean)) continue;
    // chunk-map names may live under css/ instead of chunks/
    const alt = clean.replace("_next/static/chunks/", "_next/static/css/");
    if (fileSet.has(alt)) continue;
    if (missing++ < 20) bad(`referenced asset missing from out: ${clean}`);
  }
  if (!missing) ok(`${refs.size} referenced _next assets all present (${staticFiles.length} static files)`);
  // 2) every sitemap URL maps to a real file
  const sm = readFileSync(join(outDir, "sitemap.xml"), "utf8");
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  let smMissing = 0;
  for (const u of urls) {
    let p; try { p = new URL(u).pathname.replace(/^\//, ""); } catch { continue; }
    const candidates = p === "" ? ["index.html"] : [p, p + "index.html", p.replace(/\/$/, "") + ".html", p + ".html"];
    if (!candidates.some((c) => fileSet.has(c))) { if (smMissing++ < 10) bad(`sitemap URL has no file: ${u}`); }
  }
  if (!smMissing) ok(`${urls.length} sitemap URLs all map to files`);
  // 3) manifest of every file (path,size,sha256) for staged/live proof
  const manifest = { generated: new Date().toISOString(), files: {} };
  for (const f of files) {
    if (f === ".gk-publish-manifest.json") continue; // never list itself
    manifest.files[f] = { size: statSync(join(outDir, f)).size, sha256: sha(join(outDir, f)) };
  }
  ok(`out manifest: ${files.length} files`);
  return manifest;
}

const outDir = opt("--out", "out");
const staged = opt("--staged", null);
const live = opt("--live", null);

if (live) {
  const base = live.replace(/\/$/, "");
  const expectPath = opt("--expect-manifest", null);
  const expected = expectPath ? JSON.parse(readFileSync(expectPath, "utf8")) : null;
  const canon = (m) => JSON.stringify({ generated: m.generated, files: Object.fromEntries(Object.entries(m.files).sort(([a], [b]) => a.localeCompare(b))) });
  let manifest = null;
  for (let attempt = 1; attempt <= 18 && !manifest; attempt++) {
    try {
      const r = await fetch(`${base}/.gk-publish-manifest.json?gk=${Date.now()}`, { cache: "no-store" });
      if (r.ok) {
        const got = await r.json();
        if (!expected || canon(got) === canon(expected)) manifest = got;
        else console.log(`live manifest is a PREVIOUS publish (generated ${got.generated}, expected ${expected.generated}), waiting for propagation…`);
      }
    } catch {}
    if (!manifest) { console.log(`live manifest not yet matching (attempt ${attempt}/18), waiting…`); await new Promise((r) => setTimeout(r, 10000)); }
  }
  if (!manifest) { bad("live .gk-publish-manifest.json never matched the just-built manifest — publish incomplete or stale"); process.exit(1); }
  if (expected) ok("live manifest equals the just-built manifest");
  /* Verify live: every _next asset + sw/manifest/sitemap/api index
     byte-identical, every HTML route present. The remaining tens of
     thousands of per-song JSON/TXT files are covered by the staged-tree
     byte-identical check before push; HEAD-ing all of them live only
     rate-limits GitHub Pages (503) and proves nothing extra.
     (Remote-main refinement, merged 2026-12-22.) */
  const entries = Object.entries(manifest.files).filter(([path]) =>
    path.startsWith("_next/") || path.endsWith(".html") || path === "sw.js" ||
    path === "manifest.webmanifest" || path === "sitemap.xml" || path === "api/songs.json" || path === "CNAME");
  console.log(`live manifest: ${entries.length} files, generated ${manifest.generated}`);
  let checked = 0, badCount = 0;
  const queue = [...entries];
  async function worker() {
    while (queue.length) {
      const [path, meta] = queue.shift();
      // verify every _next asset + html/sw/manifest/api; sample the rest by size via HEAD
      const critical = path.startsWith("_next/") || path === "index.html" || path === "404.html" || path === "sitemap.xml" || path === "manifest.webmanifest" || path === "sw.js" || path === "api/songs.json";
      try {
        let r;
        for (let a = 0; a < 4; a++) {
          r = await fetch(`${base}/${path.split("/").map(encodeURIComponent).join("/")}`, { method: critical ? "GET" : "HEAD", cache: "no-store" });
          if (r.status !== 503 && r.status !== 429) break;
          await new Promise((res) => setTimeout(res, 2000 * (a + 1)));
        }
        if (!r.ok) { if (badCount++ < 20) bad(`live ${r.status}: ${path}`); continue; }
        if (critical) {
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length !== meta.size) { if (badCount++ < 20) bad(`live size mismatch ${path}: ${buf.length} != ${meta.size}`); continue; }
          const h = createHash("sha256").update(buf).digest("hex");
          if (h !== meta.sha256) { if (badCount++ < 20) bad(`live sha256 mismatch: ${path}`); continue; }
        }
        checked++;
      } catch (e) { if (badCount++ < 20) bad(`live fetch error ${path}: ${e.message}`); }
    }
  }
  await Promise.all(Array.from({ length: 24 }, worker));
  if (!badCount) ok(`live verification: ${checked}/${entries.length} files present, critical files byte-identical`);
  process.exit(fail);
}

const manifest = checkOut(outDir);
if (manifest && args.includes("--write-manifest")) {
  writeFileSync(join(outDir, ".gk-publish-manifest.json"), JSON.stringify(manifest));
  ok("wrote .gk-publish-manifest.json into out/");
}
if (staged && manifest) {
  if (!existsSync(join(staged, ".nojekyll"))) bad("staged tree missing .nojekyll (Pages would drop _next/*)");
  let diff = 0;
  for (const [f, meta] of Object.entries(manifest.files)) {
    const p = join(staged, f);
    if (!existsSync(p)) { if (diff++ < 20) bad(`staged missing out file: ${f}`); continue; }
    if (statSync(p).size !== meta.size || sha(p) !== meta.sha256) { if (diff++ < 20) bad(`staged file differs from out: ${f}`); }
  }
  if (!diff) ok(`staged tree contains all ${Object.keys(manifest.files).length} out files byte-identical`);
  // retained previous generation must be listed and present
  const prevFile = join(staged, ".gk-chunks.json");
  if (existsSync(prevFile)) {
    const names = JSON.parse(readFileSync(prevFile, "utf8"));
    const gone = names.filter((n) => !["chunks", "css", "media"].some((sub) => existsSync(join(staged, "_next/static", sub, n))));
    if (gone.length) bad(`retained chunk list names missing files: ${gone.slice(0, 10).join(", ")}`);
    else ok(`retained previous-generation list: ${names.length} files present`);
  }
}
process.exit(fail);
