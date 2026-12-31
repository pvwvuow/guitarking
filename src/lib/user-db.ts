/* ── دیتابیس کاربر گیتارکینگ ──────────────────────────────────────
   امروز (نسخه استاتیک GitHub Pages): همه داده کاربر در مرورگر خودش
   ذخیره می‌شود (localStorage) — بدون سرور، بدون حساب ابری.
   این ماژول لایه دسترسی واحد است تا وقتی Supabase وصل شد، فقط
   همین فایل عوض شود و بقیه سایت دست نخورد. */

export interface GkProfile { name: string; email: string; createdAt: number; }
export const PROFILE_KEY = "gk-profile";
/* Every account-bound key. Device-only state stays out on purpose:
   gk-token / gk-writer-v1 (session+role), gk-player-state (this
   device's playback), gk-sheet-overrides (writer local edit). */
export const USER_KEYS = [
  "gk-profile","gk-likes","gk-recent","gk-folders","gk-followed-artists",
  "gk-library-order","gk-library-pins","gk-library-sort","gk-theme","gk-name-mode","gk-sync-offset",
  "gk-mobile-wallpaper","gk-volume","gk-rate","gk-tuner",
] as const;

export function loadProfile(): GkProfile {
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
    if (p && typeof p.name === "string") return { name: p.name, email: typeof p.email === "string" ? p.email : "", createdAt: typeof p.createdAt === "number" ? p.createdAt : Date.now() };
  } catch {}
  return { name: "", email: "", createdAt: Date.now() };
}
export function saveProfile(p: GkProfile) {
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch {}
}
export function exportUserData(): string {
  const data: Record<string, unknown> = { app: "guitarking", version: 1, exportedAt: new Date().toISOString() };
  for (const k of USER_KEYS) {
    const v = localStorage.getItem(k);
    if (v !== null) { try { data[k] = JSON.parse(v); } catch { data[k] = v; } }
  }
  return JSON.stringify(data, null, 2);
}
export function importUserData(json: string): boolean {
  try {
    if (json.length > 2_000_000) return false;
    const data = JSON.parse(json);
    if (!data || data.app !== "guitarking") return false;
    const strArr = (v: unknown) => Array.isArray(v) && v.every((x) => typeof x === "string");
    const valid: Record<string, (v: unknown) => boolean> = {
      "gk-profile": (v) => !!v && typeof v === "object" && typeof (v as GkProfile).name === "string",
      "gk-likes": strArr, "gk-recent": strArr, "gk-followed-artists": strArr,
      "gk-library-order": strArr, "gk-library-pins": strArr,
      "gk-folders": (v) => Array.isArray(v) && v.every((f) => f && typeof f.id === "string" && typeof f.name === "string" && strArr(f.songs)),
      "gk-library-sort": (v) => ["custom", "name", "recent", "type"].includes(v as string),
      "gk-theme": (v) => v === "dark" || v === "light" || v === "auto",
      "gk-name-mode": (v) => v === "en" || v === "fa",
      "gk-sync-offset": (v) => typeof v === "string" && Number.isFinite(Number(v)),
      "gk-mobile-wallpaper": (v) => v === "on" || v === "off",
      "gk-volume": (v) => typeof v === "string" && Number.isFinite(Number(v)),
      "gk-rate": (v) => typeof v === "string" && Number.isFinite(Number(v)),
      "gk-tuner": (v) => !!v && typeof v === "object",
    };
    /* validate EVERYTHING before touching storage: a corrupt key late
       in the file must not leave earlier keys replaced/cleared */
    for (const k of USER_KEYS) {
      if (k in data && !valid[k]?.(data[k])) return false;
    }
    /* restore = replace, not merge: keys absent from the backup are
       cleared so deleted folders/likes do not resurrect */
    for (const k of USER_KEYS) {
      if (k in data) {
        localStorage.setItem(k, typeof data[k] === "string" ? data[k] : JSON.stringify(data[k]));
      } else {
        localStorage.removeItem(k);
      }
    }
    return true;
  } catch { return false; }
}
export function wipeUserData() {
  for (const k of USER_KEYS) if (k !== "gk-theme") localStorage.removeItem(k);
}
export function userDataBytes(): number {
  let n = 0;
  for (const k of USER_KEYS) n += (localStorage.getItem(k) || "").length * 2;
  return n;
}
