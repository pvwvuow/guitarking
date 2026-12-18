# GuitarKing sheet image Worker (free Cloudflare)
DEPLOYED 2026-12-18 on Mohammad's Cloudflare account.
1. dash.cloudflare.com -> Workers & Pages -> Create -> Worker, name `guitarking-sheet`
2. Paste `index.js`, Deploy. (Or: `npx wrangler deploy` in this folder after `npx wrangler login`.)
3. Endpoint: `https://guitarking-sheet.pvwvuow.workers.dev/sheet/<slug>.svg?transpose=-1`
   AI fetches this image and sends it to the user with the song-page link.
   `?page=2` for long songs. PNG: use the site generator link (browser renders A4 PNG);
   the Worker serves SVG (an image every browser/AI can display and forward).
