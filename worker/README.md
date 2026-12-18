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
