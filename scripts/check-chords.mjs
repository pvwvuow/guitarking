#!/usr/bin/env node
// Chord-placement check (Kiara editorial rule, 2026-12-17):
//  - a chord label anchors above the FIRST word of its segment, so a
//    segment must start exactly at the word where the chord changes;
//  - flag over-long segments (anchor word gets ambiguous), duplicate
//    consecutive chord labels, and — for «بازی» — a Dm→F ending phrase
//    with the cycle's G missing (Dm … G … F … Em).
// Usage: node scripts/check-chords.mjs [slug]   (default: bazi)
import { readFileSync } from "fs";

const slug = process.argv[2] || "bazi";
const src = readFileSync(new URL("../src/lib/songs.ts", import.meta.url), "utf8");
const start = src.indexOf(`slug: '${slug}'`);
if (start < 0) { console.error(`song ${slug} not found`); process.exit(2); }
const rest = src.slice(start);
const end = rest.indexOf("\n{\n  slug:", 10);
const block = end > 0 ? rest.slice(0, end) : rest;

const segRe = /\{"chord":\s*"([^"]+)",\s*"text":\s*"([^"]*)"([^}]*)\}/g;
const lines = block.split(/\n\s*\],\n\s*(?:\[|\},)/).map((chunk) =>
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
    if (i > 0 && !g.carry && sung[i - 1].chord === g.chord) {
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
