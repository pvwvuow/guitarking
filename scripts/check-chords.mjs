#!/usr/bin/env node
// Chord-placement check (Kiara editorial rule, 2026-12-17):
//  - a chord label anchors above the FIRST word of its segment, so a
//    segment must start exactly at the word where the chord changes;
//  - flag a chord anchored on a function word (با/به/از/که/رو/را/یه/و/در/تا)
//    mid-line: the change lands on the stressed content word, so the
//    function word belongs to the previous segment (e.g. «عشقی که به» Dm |
//    «دست» G | «من» F | «افتاده» Em — never G on «به»). Line-start anchors
//    and cadence pronouns (من/تو as the successive cadence word) are OK;
//    «دنیارو با» G is Mohammad-confirmed, allowlisted below.
//  - flag over-long segments (anchor word gets ambiguous), duplicate
//    consecutive chord labels, and — for «بازی» — a Dm→F ending phrase
//    with the cycle's G missing (Dm … G … F … Em).
// Usage: node scripts/check-chords.mjs [slug]   (default: bazi)
import { readFileSync } from "fs";

const slug = process.argv[2] || "bazi";
const src = readFileSync(new URL("../src/lib/songs.ts", import.meta.url), "utf8");
const start = Math.max(src.indexOf(`slug: '${slug}'`), src.indexOf(`slug: "${slug}"`));
if (start < 0) { console.error(`song ${slug} not found`); process.exit(2); }
const rest = src.slice(start);
const ends = [rest.indexOf("\n{\n  slug:", 10), rest.indexOf("\n    slug:", 10), rest.indexOf("\n{\n slug:", 10)].filter((n) => n > 0);
const end = ends.length ? Math.min(...ends) : -1;
const block = end > 0 ? rest.slice(0, end) : rest;

const segRe = /\{\s*"?chord"?:\s*"([^"]+)",\s*"?text"?:\s*"([^"]*)"([^}]*)\}/g;
const lines = block.split(/\n\s*\],?\n\s*(?:\[|\]|\},)/).map((chunk) =>
  [...chunk.matchAll(segRe)].map((m) => ({
    chord: m[1], text: m[2], carry: /"carry":\s*true/.test(m[3]),
  }))
).filter((l) => l.length);

let problems = 0;
for (const line of lines) {
  const sung = line.filter((g) => g.text.trim() && g.text.trim() !== "—" && !g.text.includes("بداهه"));
  if (!sung.length) continue;
  const label = sung.map((g) => g.text).join(" ");
  for (let i = 0; i < sung.length; i++) {
    const g = sung[i];
    const words = g.text.split(/\s+/).filter(Boolean).length;
    if (!g.carry && words > 5) {
      console.log(`LONG segment (${words} words, anchor ambiguous): [${g.chord}] ${g.text}  — in: ${label}`); problems++;
    }
    const FUNCTION_WORDS = ["با", "به", "از", "که", "رو", "را", "یه", "و", "در", "تا"];
    const firstWord = g.text.split(/\s+/).filter(Boolean)[0];
    const allowlisted =
      (slug === "bazi" && g.text === "با" && label.includes("دنیارو")) ||
      // beat-precision anchors (2026-12-18): «از تو دلت رفتم» is a new
      // mesra whose change lands on its first word; in «عطر موهات» the
      // one-beat return A in the A–G#m–A–F#m walk sounds on «که» itself
      (slug === "farari" && g.text.startsWith("از تو")) ||
      (slug === "atre-moohat" && g.text === "که") ||
      /^تا (ورود|آخر)/.test(g.text); // section markers, not sung lyrics
    if (i > 0 && !g.carry && FUNCTION_WORDS.includes(firstWord) && !allowlisted) {
      console.log(`FUNCTION-WORD anchor ${g.chord} on «${firstWord}» (move it to previous segment, anchor on content word) — in: ${label}`); problems++;
    }
    if (i > 0 && !g.carry && !sung[i - 1].carry && sung[i - 1].chord === g.chord) {
      console.log(`DUPLICATE chord label ${g.chord} on «${g.text}» — in: ${label}`); problems++;
    }
  }
  if (slug === "bazi") {
    const seq = sung.filter((g) => !g.carry).map((g) => g.chord);
    for (let i = 0; i + 2 < seq.length; i++) {
      if (seq[i] === "Dm" && seq[i + 1] === "F" && seq[i + 2] === "Em") {
        console.log(`MISSING G in Dm→F→Em ending (cycle Dm G F Em): ${label}`); problems++;
      }
    }
  }
}
console.log(problems ? `${problems} problem(s) in ${slug}` : `OK: ${slug} chord placement checks pass`);
process.exit(problems ? 1 : 0);
