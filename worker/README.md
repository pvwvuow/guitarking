# GuitarKing sheet image Worker (free Cloudflare)
DEPLOYED 2026-12-18 on Mohammad's Cloudflare account.
1. dash.cloudflare.com -> Workers & Pages -> Create -> Worker, name `guitarking-sheet`
2. Paste `index.js`, Deploy. (Or: `npx wrangler deploy` in this folder after `npx wrangler login`.)
3. Endpoint (PNG, for AI chat markdown embeds — ChatGPT refuses SVG):
   `https://guitarking-sheet.pvwvuow.workers.dev/sheet/<slug>.png?transpose=-1`
   Same sheet as SVG at `.svg`. `&page=2` for long songs.
   PNG is rasterized on demand via images.weserv.nl (a paste-deployed Worker cannot
   bundle resvg-wasm + Persian font); nothing is stored per song/transpose.
   REDEPLOY after editing index.js: Workers & Pages -> guitarking-sheet -> Edit code ->
   paste index.js -> Deploy.
4. AI mirror (ChatGPT's fetcher cannot reach GitHub Pages): the same Worker
   proxies /llms.txt, /llms-full.txt, /api/songs.json, /api/artists.json,
   /api/song/<slug>.json|.txt|.md, /api/song/<slug>/transpose/<n>.json,
   /song/<slug>/, /artist/<slug>/, /songs/, /artists/ from GitHub Pages,
   rewriting API/llms links to workers.dev. Root / serves the mirror guide,
   including: embed the sheet PNG markdown WITHOUT fetching it first.
