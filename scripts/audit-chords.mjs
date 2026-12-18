// Permanent chord-anchor audit: hyphen-compressed groups, dash-anchored
// chords in lyric lines, carry segments. Run: bun scripts/audit-chords.mjs
import { SONGS } from "../src/lib/songs.ts";
let hyphen=0,dashLyric=0,dashInstrumental=0,carry=0,one=0,segs=0;
const bad=[];
for(const s of SONGS)for(const sec of s.sections)for(const line of sec.lines){
 
 line.forEach((g,idx)=>{segs++; const lyric=line.slice(idx+1).some(x=>(x.text||"").trim()&&x.text.trim()!=="—"&&!x.text.includes("بداهه")&&!x.text.includes("سولو")&&!x.text.includes("تا ورود")&&!x.text.includes("فید")&&!x.text.includes("تا آخر"));
  if(g.chord?.includes("-")){hyphen++;bad.push(`${s.slug} hyphen ${g.chord}`)}
  if((g.text||"").trim()==="—"){if(lyric){dashLyric++;bad.push(`${s.slug} dash ${g.chord}`)}else dashInstrumental++}
  if(g.carry)carry++; if(g.one)one++;
 })}
console.log({songs:SONGS.length,segs,hyphen,dashLyric,dashInstrumental,carry,one});
if(bad.length){console.log(bad.slice(0,50).join("\n"));process.exit(1)}
