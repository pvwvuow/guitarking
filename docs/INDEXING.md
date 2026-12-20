# Indexing automation — GuitarKing (gitarking.ir)

Goal: a newly published song is discovered by search engines as fast as the
engines legitimately allow. There is no API that forces Google to index a
normal page; the safe stack is below.

## What runs automatically on every publish (`bun run build:pages`)

1. **Sitemap with honest `<lastmod>`** — `scripts/generate-seo.ts` writes
   `sitemap.xml` (already submitted in Google Search Console + Bing, and
   declared in `robots.txt`). Only URLs with a known significant-change date
   in `seo/song-dates.json` get `<lastmod>`; stamping every URL with the build
   date teaches Google to ignore the signal. `changefreq`/`priority` are
   omitted (Google ignores both).
2. **RSS** — `feed.xml` lists dated songs, newest first, linked from the
   homepage `<head>` (`application/rss+xml`).

## Per new/updated song (required steps)

1. Add/update the song's date in `seo/song-dates.json` (`"slug": "YYYY-MM-DD"`,
   the day of the significant change — new song or real chord/lyric fix).
   This date also feeds the homepage «آهنگ برتر هفته» pool
   (`src/lib/featured.ts`): only songs dated in the current Persian week
   (Saturday start, Tehran) can be that week's top song.
2. Publish (main + gh-pages) and verify the song page is live.
3. **IndexNow (Bing & partners, not Google):**
   `node scripts/indexnow.mjs --since <publish-date>`
   Key file: `public/7ee2213542d4877543c5c0d30798c036.txt` → served at the
   site root. Only submit added/changed URLs; resubmitting unchanged URLs
   is discouraged. One POST to api.indexnow.org is shared with all
   participating engines (Bing, Yandex, Naver, Seznam, Yep).
4. **Google:** nothing to ping. The sitemap-ping endpoint was deprecated in
   June 2023 and returns 404. Google re-reads the submitted sitemap on its
   own schedule and uses accurate `lastmod` to schedule recrawls. For one
   urgent URL, use Search Console → URL Inspection → Request Indexing
   (manual, quota-limited, no API).

## Explicitly NOT used

- **Google Indexing API** — officially only for pages with `JobPosting` or
  `BroadcastEvent` (livestream) structured data. Song pages are neither;
  faking that markup or abusing the API risks spam action / revoked access.
  Quota would be 200 publish requests/day, but eligibility is the blocker.
- **Sitemap ping endpoints** (Google/Bing) — deprecated/dead.
- Fake `lastmod` (build date on every URL) — destroys trust in the signal.

## Expectations

IndexNow usually gets Bing to crawl within minutes–hours. Google discovery
of a new song via sitemap is typically hours–days on a new domain; indexing
itself is never guaranteed and depends on page quality/internal links
(new songs are linked from home, artist, category and the no-JS index).

## Slug migration (2026-12-20)
715 of 798 song URLs renamed to title-artist slugs. Sitemap lists
only new URLs with lastmod 2026-12-20 for renamed songs (a real
significant change); old static pages canonicalise to the new URL.
After publishing, submit the renamed URLs once via IndexNow
(`node scripts/indexnow.mjs <new-slugs...>`, batches of <=10000) and
let Google recrawl via the sitemap; rankings transfer through the
canonical signals but reindexing takes days, not minutes.

## Hierarchy migration (2026-12-20)
Song URLs moved again the same day to `song/<artist>/<title>`
(e.g. `/song/reza-bahram/zakhme-khatereha/`). Sitemap/RSS/llms/API
canonicals and internal links name only hierarchical URLs with
lastmod 2026-12-20; both opaque and title-artist static pages
canonicalise to them and app hash routes canonicalise too. Submit
hierarchical URLs once via IndexNow after publish.
