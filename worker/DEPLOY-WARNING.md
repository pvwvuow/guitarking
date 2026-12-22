# ⚠️ Worker deploy warnings (audit 2026-12-22)

## Sheet Worker (`guitarking-sheet`, `worker/index.js`) — DO NOT DEPLOY YET

The live sheet Worker serves a **`POST /wowfa-report`** route whose
source exists **only in the deployed Worker** — it is in no clone of
this repo (verified 2026-12-22: the route answers live, and the
string `wowfa-report` occurs in no `worker/index.js`).

**Deploying `worker/index.js` from this repo would silently delete
`/wowfa-report` and break WoWFA report intake.**

Before ANY sheet-Worker deploy, in order:

1. Log in to Cloudflare (Mohammad) → Workers & Pages →
   `guitarking-sheet` → Edit code.
2. Copy the ENTIRE live code; extract the `/wowfa-report` handler
   (validation, storage, rate limits, its bindings/vars).
3. Commit that handler into `worker/index.js` here, preserving its
   behaviour exactly (including fixing its OPTIONS preflight to
   advertise POST), and note any D1/KV bindings it needs in
   `worker/wrangler.toml`.
4. Only then deploy, and immediately probe:
   `GET /wowfa-report` → 405, `POST /wowfa-report {}` → 400,
   plus a sheet SVG and `/api/v1/manifest.json` still 200.

Until step 3 is done, sheet-Worker changes in this repo (e.g. the
link-only wording) are source-only and must stay undeployed.

## Auth Worker (`guitarking-auth`, `worker/auth.js`) — deploy pending login

The live auth Worker is still the old pre-hardening version; the
source in this repo (rate limits, email verify/reset, Turnstile,
verified-only owner promotion, `Retry-After`) is **not live**.
Deploying needs Mohammad's Cloudflare login — do not fake it.

Exact steps:

1. `cd worker && npx wrangler login` (Mohammad approves in browser).
2. Confirm dashboard vars on `guitarking-auth`: `OWNER_EMAIL` set to
   the owner's existing (grandfathered-verified) account email.
   Do not commit its value; `wrangler.auth.toml` intentionally
   carries no `[vars]` values so the dashboard values survive.
3. `npx wrangler deploy -c wrangler.auth.toml`
4. Verify live: `GET /auth/config` → 200 JSON (was 401),
   unknown path → 404, `POST /auth/register` with non-JSON → 400,
   login still works for the owner and `/auth/me` returns
   `role:"admin"`.
5. Activation (separate, optional): Resend account + verify
   gitarking.ir domain → `wrangler secret put RESEND_API_KEY`,
   vars `EMAIL_FROM`, `APP_URL`; Turnstile widget for gitarking.ir
   → `wrangler secret put TURNSTILE_SECRET`, var
   `TURNSTILE_SITE_KEY`. Until then both features report
   themselves off honestly.
6. D1 backup: enable/check Time Travel on the `guitarking` D1 and
   take a portable export (`wrangler d1 export guitarking
   --remote --output backup.sql`) stored outside this repo.
