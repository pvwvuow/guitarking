# GuitarKing standards audit (2026-12-19)

Checked: SEO, accessibility, performance, security, PWA, metadata,
sitemap, robots, structured data.

## In place
- Static page per song/artist with canonical, OG/Twitter, JSON-LD
  (MusicRecording + Person, WebSite + Organization + SearchAction),
  indexable lyrics/chords, internal links.
- sitemap.xml (lastmod/changefreq/priority), robots.txt admitting
  search + AI crawlers, llms.txt / llms-full.txt, JSON/TXT/MD APIs.
- Skip link, landmarks, aria labels, focus-visible ring,
  prefers-reduced-motion, lang/dir switch fa/en, lazy posters.
- CSP + referrer meta, noopener, security.txt, no secrets in repo.
- PWA manifest (id/scope/shortcuts/icons) + service worker:
  network-first HTML (never stale chunks), cache-first hashed assets.

## Known gaps (need domain/host or owner accounts)
- Response headers (HSTS is set by GitHub Pages; X-Frame-Options /
  frame-ancestors, Permissions-Policy) need Cloudflare or a real host.
- Square 192/512 PNG maskable icons: emblem.png is 512x548; generate
  padded square icons when the app icon is finalized.
- Google Search Console / Bing Webmaster sitemap submission and the
  official custom domain are owner-account steps.
- CSP still needs 'unsafe-inline' for Next static export inline
  script/style; a nonce-based policy needs a server/CDN.
