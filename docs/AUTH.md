# GuitarKing auth — Cloudflare Worker + D1 (Supabase alternative)
Why: free (Workers 100k req/day, D1 5GB/5M reads/100k writes per day), no card, already using Cloudflare Worker, reachable from Iran (workers.dev verified by WoWFA report proxy; best: api.gitarking.ir custom domain).
Deploy (dashboard, ~5 min): Workers & Pages → Create Worker `guitarking-auth` → paste worker/auth.js → Storage & Databases → D1 → create `guitarking` → run worker/schema.sql in D1 Console → Worker Settings → Bindings → D1 binding name `DB` → deploy. Optional: Worker Settings → Domains → api.gitarking.ir.
Security: PBKDF2-SHA256 100k, per-user salt, opaque session tokens hashed at rest, 30-day expiry, CORS locked to gitarking.ir. TODO before public launch: email verification + password reset (needs mail sender), rate-limit login (Cloudflare WAF rule), Turnstile.
Client: src/lib/auth-api.ts (register/login/me/logout + cloud pull/push of user data JSON).

## Security hardening (2026-12-20)
- Writer panel requires a server-side cloud role (`writer`/`admin` in D1, verified via `/auth/me`); local self-registration as admin was removed. Role grants: admin-only `POST /auth/admin/role`.
- Auth Worker: per-IP/email rate limits (D1 `auth_attempts`), constant-time password-hash compare, input length caps, dummy hash for unknown users, `nosniff`/`no-store` headers.
- Set Worker var `OWNER_EMAIL` to the site owner's existing account email so login promotes it to `admin` in D1; deploy with `wrangler deploy` (auth worker) after connecting Cloudflare.
- The chord robot (`python/`, `bench/`, internal engine docs) was removed from the public repo and is gitignored; it lives only in the private workspace copy. Git history still contains it — full purge needs a history rewrite or a fresh private repo + Cloudflare Pages hosting.
