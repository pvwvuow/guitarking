/* «آکورد ویژه‌ی این هفته» — real weekly selection (Mohammad 2026-12-20:
   «علکی فقط یک عکس نباشه», a special song with sensible logic behind it).

   How it works:
   - Eligible pool: complete-data songs only — real poster, known key,
     tempo and difficulty set.
   - The pool is put in a fixed shuffled order (stable hash of the slug),
     with new additions interleaved through the order instead of buried at
     the end, so a fresh song can surface soon after release.
   - The featured song is pool[weekIndex % pool.length], where the week is
     the Persian week (Saturday start, Asia/Tehran). Every visitor sees the
     same song all week; it changes by itself each Saturday; nothing
     repeats until the whole pool has had its turn (years at catalogue
     size), and no manual editing is ever needed.
   - If this week's pick shares an artist with last week's, advance one
     slot so the same singer never headlines two weeks in a row. */

import type { SongMeta } from "./songs-meta";

export interface FeaturedPick {
  song: SongMeta;
  /** size of the eligible pool the pick was chosen from */
  poolSize: number;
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

export function featuredPool(songs: SongMeta[]): SongMeta[] {
  const eligible = songs.filter(
    (s) => s.poster && s.key && s.key !== "—" && (s.tempo ?? 0) > 0 && s.difficulty,
  );
  const byHash = (a: SongMeta, b: SongMeta) =>
    hashSlug(a.slug) - hashSlug(b.slug) || a.slug.localeCompare(b.slug);
  const fresh = eligible.filter((s) => s.isNew).sort(byHash);
  const rest = eligible.filter((s) => !s.isNew).sort(byHash);
  if (!fresh.length) return rest;
  /* Interleave: spread the new songs evenly through the rotation. */
  const pool: SongMeta[] = [];
  const step = Math.max(1, Math.floor(rest.length / fresh.length));
  let fi = 0;
  rest.forEach((s, i) => {
    pool.push(s);
    if (fi < fresh.length && (i + 1) % step === 0) pool.push(fresh[fi++]);
  });
  while (fi < fresh.length) pool.push(fresh[fi++]);
  return pool;
}

/* Week number of the Persian week (Saturday start) in Asia/Tehran.
   Tehran is UTC+3:30 year-round (no DST since 2022), so a fixed offset
   is exact. Epoch anchor: 1970-01-03 was a Saturday. */
export function persianWeekIndex(date: Date): number {
  const tehranMs = date.getTime() + (3 * 60 + 30) * 60_000;
  const day = Math.floor(tehranMs / 86_400_000); // days since 1970-01-01 (Thu)
  return Math.floor((day - 2) / 7); // weeks since Sat 1970-01-03
}

export function featuredForWeek(songs: SongMeta[], date: Date): FeaturedPick | null {
  const pool = featuredPool(songs);
  if (!pool.length) return null;
  const week = persianWeekIndex(date);
  const at = (w: number) => pool[((w % pool.length) + pool.length) % pool.length];
  let pick = at(week);
  if (pool.length > 1 && pick.artist === at(week - 1).artist) {
    pick = pool[(pool.indexOf(pick) + 1) % pool.length];
  }
  return { song: pick, poolSize: pool.length };
}
