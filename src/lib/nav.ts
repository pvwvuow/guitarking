import { songPath } from "./song-paths";
import { ARTIST_PROFILES } from "./artists";
import { primaryArtist } from "./artist-credits";

/* Clean History-API URLs for indexable views (SEO 2026-12-23):
   /song/<artist>/<title>/ and /artist/<slug>/ are the canonical
   pages Google indexes; hash routes remain only for private/app
   views (library, account, writer…) and legacy links. */
export const songUrl = (slug: string) => `/song/${songPath(slug)}/`;
export const artistUrl = (name: string) => {
  const slug = ARTIST_PROFILES[primaryArtist(name)]?.slug;
  return slug ? `/artist/${slug}/` : `/#/artist/${encodeURIComponent(primaryArtist(name))}`;
};
export function gkGo(url: string) {
  if (window.location.pathname + window.location.search + window.location.hash === url) return;
  window.history.pushState(null, "", url);
  window.dispatchEvent(new Event("hashchange"));
}
export const goSong = (slug: string) => gkGo(songUrl(slug));
export const goArtist = (name: string) => gkGo(artistUrl(name));
