/* «آهنگ برتر هفته» — Mohammad 2026-12-20: «منطق آهنگ برتر هفته باید جزو
   آکوردهایی باشه که اون هفته منتشر میشه و محبوب بوده».

   How it works:
   - Pool: songs whose GuitarKing publish date (seo/song-dates.json, carried
     into SongMeta.publishedAt by scripts/generate-songs-meta.ts) falls in
     the current Persian week (Saturday start, Asia/Tehran).
   - Pick: the popular one of that pool. There is no public per-song
     popularity signal to read from the browser (GoatCounter visitor counter
     is disabled, its API needs a token), so popularity is a deterministic
     proxy: how many songs that artist has in the catalogue (a singer with
     more of the catalogue is the bigger draw), tie-broken by stable slug
     hash. Same pick for every visitor, no manual editing.
   - Fallback: a week with no new publish shows the most recent publish
     week's pool instead, and the card says «تازه‌ترین آهنگ‌ها» — never
     «برتر این هفته» for a song that was not published this week. */

import type { SongMeta } from "./songs-meta";
import { artistsOfSong } from "./artist-credits";

export interface FeaturedPick {
  song: SongMeta;
  /** size of the publish-week pool the pick was chosen from */
  poolSize: number;
  /** true when the pool is the current Persian week */
  isCurrentWeek: boolean;
}

/* FNV-1a — small stable hash, same result on every device/build. */
function hashSlug(slug: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/* Week number of the Persian week (Saturday start) in Asia/Tehran.
   Tehran is UTC+3:30 year-round (no DST since 2022), so a fixed offset
   is exact. Epoch anchor: 1970-01-03 was a Saturday. */
export function persianWeekIndex(date: Date): number {
  const tehranMs = date.getTime() + (3 * 60 + 30) * 60_000;
  const day = Math.floor(tehranMs / 86_400_000); // days since 1970-01-01 (Thu)
  return Math.floor((day - 2) / 7); // weeks since Sat 1970-01-03
}

/* Publish dates are Tehran calendar dates ("YYYY-MM-DD"); parse at Tehran
   noon so the week index is the Tehran week that date belongs to. */
function publishWeek(publishedAt: string): number {
  return persianWeekIndex(new Date(`${publishedAt}T12:00:00+03:30`));
}

export function featuredForWeek(songs: SongMeta[], date: Date, artistCounts?: Record<string, number>): FeaturedPick | null {
  const dated = songs.filter((s) => s.publishedAt);
  if (!dated.length) return null;
  const thisWeek = persianWeekIndex(date);
  let pool = dated.filter((s) => publishWeek(s.publishedAt!) === thisWeek);
  const isCurrentWeek = pool.length > 0;
  if (!isCurrentWeek) {
    const latestWeek = Math.max(...dated.map((s) => publishWeek(s.publishedAt!)));
    pool = dated.filter((s) => publishWeek(s.publishedAt!) === latestWeek);
  }
  /* Popularity proxy: artist's catalogue size, stable-hash tie-break. */
  const artistSongs = new Map<string, number>(Object.entries(artistCounts ?? {}));
  if (!artistCounts) for (const s of songs) for (const a of artistsOfSong(s)) artistSongs.set(a, (artistSongs.get(a) ?? 0) + 1);
  const pick = [...pool].sort(
    (a, b) =>
      Math.max(...artistsOfSong(b).map((x) => artistSongs.get(x) ?? 0)) -
        Math.max(...artistsOfSong(a).map((x) => artistSongs.get(x) ?? 0)) ||
      hashSlug(a.slug) - hashSlug(b.slug) ||
      a.slug.localeCompare(b.slug),
  )[0];
  return { song: pick, poolSize: pool.length, isCurrentWeek };
}
