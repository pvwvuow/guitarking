import type { SongMeta } from "./songs-meta";

export interface ArtistGroup {
  name: string;
  songs: SongMeta[];
  keys: string[];
}

/** group archive songs by artist (stable, sorted by Persian name).
    Lives in lib (not artists-view) so the home page does not pull the
    whole artist view into the initial bundle. */
export function groupByArtist(songs: SongMeta[]): ArtistGroup[] {
  const map = new Map<string, SongMeta[]>();
  for (const s of songs) {
    const arr = map.get(s.artist);
    if (arr) arr.push(s);
    else map.set(s.artist, [s]);
  }
  return [...map.entries()]
    .map(([name, songs]) => ({
      name,
      songs,
      keys: [...new Set(songs.map((s) => s.key))].slice(0, 4),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "fa"));
}
