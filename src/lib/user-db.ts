/* ── دیتابیس کاربر گیتارکینگ ──────────────────────────────────────
   امروز (نسخه استاتیک GitHub Pages): همه داده کاربر در مرورگر خودش
   ذخیره می‌شود (localStorage) — بدون سرور، بدون حساب ابری.
   این ماژول لایه دسترسی واحد است تا وقتی Supabase وصل شد، فقط
   همین فایل عوض شود و بقیه سایت دست نخورد. طرح جداول: docs/DATABASE.md */

export interface GkProfile { name: string; email: string; createdAt: number; }
export const PROFILE_KEY = "gk-profile";
export const USER_KEYS = [
  "gk-profile","gk-likes","gk-recent","gk-folders","gk-followed-artists",
  "gk-library-order","gk-library-pins","gk-library-sort","gk-theme","gk-name-mode",
] as const;

export function loadProfile(): GkProfile {
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
    if (p && typeof p.name === "string") return { email: "", createdAt: Date.now(), ...p };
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
    const data = JSON.parse(json);
    if (!data || data.app !== "guitarking") return false;
    for (const k of USER_KEYS) {
      if (k in data) localStorage.setItem(k, typeof data[k] === "string" ? data[k] : JSON.stringify(data[k]));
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
