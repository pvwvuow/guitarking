# GuitarKing standards audit (2026-12-19, slug/SEO update 2026-12-20)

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

## Slug structure (2026-12-20)
- Every song URL is hierarchical `song/<artist>/<title>`
  transliterated, lowercase, hyphenated (e.g.
  `/song/mohsen-yeganeh/bad-e-to/`, app `#/song/mohsen-yeganeh/bad-e-to`);
  internal slug stays `title-artist` for library/API identity and
  `src/lib/song-paths.ts` (generated) maps slug to public path. No opaque
  archive codes (tg24/gm1313/gmc18) in any user-visible URL.
  New songs MUST follow this; English title/artist names are the
  slug source, so add them with the song.
- Legacy slugs (opaque codes and the brief title-artist URLs) live
  in `src/lib/slug-aliases.ts` / alias pages and keep working:
  app hash routes canonicalise, static old pages canonical-link to
  the new URL and redirect visitors to the app, library/favourites
  stored slugs resolve, sheet Worker resolves old API/sheet slugs.
  Alias pages are never in the sitemap; canonical/internal links/
  API/llms only ever name the new slug.
- Standards applied with the migration (Google Search Central URL
  structure + title-link guidance): descriptive hyphenated words,
  one canonical per song, BreadcrumbList on song/artist/category
  pages, MusicRecording/Person JSON-LD matching visible content,
  no meta keywords, no hash-URL SearchAction, transpose computed
  on demand by the sheet Worker instead of static per-transpose
  files. Skipped: hreflang-en (EN is a same-URL toggle, no separate
  English URLs), square OG raster (known icon gap above).
