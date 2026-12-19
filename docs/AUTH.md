# GuitarKing auth — Cloudflare Worker + D1 (Supabase alternative)
Why: free (Workers 100k req/day, D1 5GB/5M reads/100k writes per day), no card, already using Cloudflare Worker, reachable from Iran (workers.dev verified by WoWFA report proxy; best: api.gitarking.ir custom domain).
Deploy (dashboard, ~5 min): Workers & Pages → Create Worker `guitarking-auth` → paste worker/auth.js → Storage & Databases → D1 → create `guitarking` → run worker/schema.sql in D1 Console → Worker Settings → Bindings → D1 binding name `DB` → deploy. Optional: Worker Settings → Domains → api.gitarking.ir.
Security: PBKDF2-SHA256 100k, per-user salt, opaque session tokens hashed at rest, 30-day expiry, CORS locked to gitarking.ir. TODO before public launch: email verification + password reset (needs mail sender), rate-limit login (Cloudflare WAF rule), Turnstile.
Client: src/lib/auth-api.ts (register/login/me/logout + cloud pull/push of user data JSON).
