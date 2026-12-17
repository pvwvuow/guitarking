/* ── کتابخانه‌ی تو (Spotify-like library, localStorage) ──────────────
   Folders/playlists and followed artists live only in the browser,
   like likes (gk-likes) and recent (gk-recent). */

export interface GkFolder {
  id: string;
  name: string;
  /** song slugs, in the order the user added them */
  songs: string[];
  createdAt: number;
}

export const FOLDERS_KEY = "gk-folders";
export const ARTISTS_KEY = "gk-followed-artists";

export function loadFolders(): GkFolder[] {
  try {
    const raw = JSON.parse(localStorage.getItem(FOLDERS_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (f): f is GkFolder =>
        f && typeof f.id === "string" && typeof f.name === "string" && Array.isArray(f.songs)
    );
  } catch {
    return [];
  }
}

export function saveFolders(folders: GkFolder[]) {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  } catch {}
}

export function loadFollowedArtists(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(ARTISTS_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveFollowedArtists(names: string[]) {
  try {
    localStorage.setItem(ARTISTS_KEY, JSON.stringify(names));
  } catch {}
}

export function newFolderId(): string {
  return `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/* ── درگ‌ودراپ به کتابخانه ── */
export const GK_DRAG = "application/x-guitarking";
export type GkDragPayload = { kind: "song"; slug: string } | { kind: "artist"; name: string };
export function setGkDrag(e: React.DragEvent, payload: GkDragPayload) {
  e.dataTransfer.effectAllowed = "copy";
  e.dataTransfer.setData(GK_DRAG, JSON.stringify(payload));
  e.dataTransfer.setData("text/plain", payload.kind === "song" ? payload.slug : payload.name);
}
export function getGkDrag(e: React.DragEvent): GkDragPayload | null {
  try { const v = JSON.parse(e.dataTransfer.getData(GK_DRAG)); return v?.kind ? v : null; } catch { return null; }
}
export const isGkDrag = (e: React.DragEvent) => e.dataTransfer.types.includes(GK_DRAG);
