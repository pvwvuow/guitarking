// GuitarKing on-demand A4 sheet image generator (Cloudflare Worker, free tier).
// GET /sheet/<slug>.png?transpose=-1&page=1  -> full lyrics+chords A4 PNG image (for AI chat embeds; SVG does not render in ChatGPT)
// GET /sheet/<slug>.svg?transpose=-1&page=1  -> same sheet as SVG
// Renders at request time from the static API JSON; nothing stored per song.
const BASE = "https://pvwvuow.github.io/guitarking";
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
export function renderSheet(d, page = 1) {
  const W = 1240, H = 1754, lines = [];
  for (const block of d.text.split("\n")) lines.push(block);
  const per = 28, pages = Math.max(1, Math.ceil(lines.length / per));
  const slice = lines.slice((page-1)*per, page*per);
  let y = 210, body = "";
  for (const ln of slice) {
    if (!ln.trim()) { y += 26; continue; }
    if (ln.startsWith("[")) { body += `<text x="${W/2}" y="${y}" class="sec">${esc(ln.replace(/[\[\]]/g,""))}</text>`; y += 52; continue; }
    const isChord = /^[A-G][#b]?m?[- ]/.test(ln) || /^[A-G][#b]?m?-?$/.test(ln.trim()) || ln.includes("—");
    body += `<text x="${W/2}" y="${y}" class="${isChord ? "ch" : "ly"}">${esc(ln)}</text>`;
    y += isChord ? 40 : 58;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>@import url('https://fonts.googleapis.com/css2?family=Gulzar&amp;family=Vazirmatn:wght@400;700&amp;display=swap');
text{font-family:Vazirmatn,Tahoma,sans-serif;text-anchor:middle;direction:rtl}
.title{font-family:Gulzar,serif;font-size:64px;fill:#111}.sub{font-size:30px;fill:#b3001b}
.sec{font-size:28px;font-weight:700;fill:#b3001b}.ch{font-size:30px;font-weight:700;fill:#b3001b;direction:ltr}
.ly{font-size:34px;fill:#111}.wm{font-size:26px;fill:#999}</style>
<rect width="100%" height="100%" fill="#fff"/>
<text x="${W/2}" y="880" class="wm" opacity=".35" font-size="90" transform="rotate(-24 ${W/2} 880)">GuitarKing</text>
<text x="${W/2}" y="110" class="title">${esc(d.title)}</text>
<text x="${W/2}" y="160" class="sub">${esc(d.artist)} · گام ${esc(d.key)}${d.transpose ? ` · ترنسپوز ${d.transpose} نیم‌پرده` : ""} · صفحه ${page}/${pages}</text>
${body}
<text x="${W/2}" y="${H-40}" class="wm">GuitarKing · گیتارکینگ · ${BASE}/song/${d.slug}/</text></svg>`;
}
export default {
  async fetch(req) {
    const u = new URL(req.url);
    const m = u.pathname.match(/^\/sheet\/([a-z0-9-]+)\.(svg|png)$/);
    if (!m) return new Response("GuitarKing sheet generator: /sheet/<slug>.png?transpose=-1", {status:404});
    const t = Math.max(-6, Math.min(6, parseInt(u.searchParams.get("transpose") || "0", 10) || 0));
    const page = Math.max(1, parseInt(u.searchParams.get("page") || "1", 10) || 1);
    const api = t === 0 ? `${BASE}/api/song/${m[1]}.json` : `${BASE}/api/song/${m[1]}/transpose/${t}.json`;
    const r = await fetch(api, {cf:{cacheTtl:3600}});
    if (!r.ok) return new Response("song not found", {status:404});
    const d = await r.json(); d.transpose = t;
    const svg = renderSheet(d, page);
    if (m[2] === "png") {
      // Rasterize on demand via the free weserv image proxy (libvips): a paste-deployed
      // Worker cannot bundle resvg-wasm + a Persian font, and ChatGPT will not embed SVG.
      const src = encodeURIComponent(`${u.origin}/sheet/${m[1]}.svg?transpose=${t}&page=${page}`);
      const png = await fetch(`https://images.weserv.nl/?url=${src}&output=png&w=1240`, {cf:{cacheTtl:86400}});
      if (png.ok) return new Response(png.body, {headers:{"content-type":"image/png","cache-control":"public, max-age=86400","access-control-allow-origin":"*","content-disposition":`inline; filename="guitarking-${m[1]}.png"`}});
      // fall through to SVG if the rasterizer is unavailable
    }
    return new Response(svg, {headers:{"content-type":"image/svg+xml; charset=utf-8","cache-control":"public, max-age=86400","access-control-allow-origin":"*"}});
  }
};
