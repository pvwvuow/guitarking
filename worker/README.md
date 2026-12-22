# GuitarKing sheet image Worker (free Cloudflare)

> ⚠️ **DO NOT DEPLOY `index.js` yet** — the live Worker carries a
> `/wowfa-report` route whose source is only in the deployed
> Worker; deploying from this repo would delete it. Read
> `DEPLOY-WARNING.md` first (also covers the pending auth deploy).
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
   including the link-only rule: sheet PNG/PDF as plain download links, never embedded, full lyrics/chords never pasted into an AI answer.

## Auth Worker (`auth.js`) — email verification, password recovery, Turnstile
Deploy: `npx wrangler deploy -c wrangler.auth.toml` (D1 bound as DB).
The Worker migrates the existing D1 itself (auth_tokens table +
users.email_verified; existing accounts grandfathered as verified).

Optional configuration — each feature is gracefully OFF until set,
nothing breaks and the UI says so honestly:
- Email sending (verification + reset links): create a Resend account,
  verify the gitarking.ir domain there, then
  `wrangler secret put RESEND_API_KEY` and set vars
  `EMAIL_FROM="GuitarKing <no-reply@gitarking.ir>"`, `APP_URL="https://gitarking.ir"`
  in the dashboard. Until then tokens are issued/hashed in D1 but no
  mail leaves and the API reports `emailConfigured:false`.
- Turnstile: create a widget for gitarking.ir in Cloudflare, then
  `wrangler secret put TURNSTILE_SECRET` and set var
  `TURNSTILE_SITE_KEY`. Register/login/forgot then require a valid
  captcha token (fail closed); the frontend reads the site key from
  GET /auth/config.
Tests: `node --test worker/auth.test.mjs` (in-memory D1 shim).
