/* ── سینک خودکار ابری ─────────────────────────────────────────────
   Mohammad 2026-12-30: data must sync automatically, no manual
   sync/backup buttons. Before this, sync ran only at login
   (pull) and register/logout (push), so anything saved on the PC
   after signing in never reached the server and the phone pulled
   an empty/stale library.
   Now: pull on load/focus/online + every minute, push ~1.5s after
   any local change (polled hash diff, so every writer of
   localStorage is covered without touching each call site).
   Three-way merge against the last-synced base hashes:
   - only local changed  -> push (deletions propagate)
   - only cloud changed  -> apply locally (deletions propagate)
   - both changed        -> union collections, local wins scalars
   Guest (no token) stays purely local. */
import { gkAuth } from "@/lib/auth-api";
import { USER_KEYS } from "@/lib/user-db";

const STATE_KEY = "gk-sync-state";
type Snap = Record<string, string | null>;
let running = false;
let timer: ReturnType<typeof setTimeout> | null = null;
let lastLocal: Snap = {};
let started = false;

const hash = (s: string | null) => {
  if (s === null) return "";
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36) + ":" + s.length;
};
const snapLocal = (): Snap => {
  const o: Snap = {};
  for (const k of USER_KEYS) { try { o[k] = localStorage.getItem(k); } catch { o[k] = null; } }
  return o;
};
const loadBase = (): Record<string, string> => {
  try { const v = JSON.parse(localStorage.getItem(STATE_KEY) || "{}"); return v && typeof v === "object" ? v : {}; } catch { return {}; }
};
const saveBase = (snap: Snap) => {
  const o: Record<string, string> = {};
  for (const k of USER_KEYS) o[k] = hash(snap[k] ?? null);
  try { localStorage.setItem(STATE_KEY, JSON.stringify(o)); } catch {}
};
const parse = (s: string | null) => { if (s === null) return undefined; try { return JSON.parse(s); } catch { return s; } };
const stringify = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

const UNION_KEYS = new Set(["gk-likes", "gk-recent", "gk-followed-artists", "gk-library-order", "gk-library-pins"]);
function mergeKey(key: string, local: string | null, cloud: string | null): string | null {
  if (key === "gk-folders") {
    const lf = Array.isArray(parse(local)) ? (parse(local) as any[]) : [];
    const cf = Array.isArray(parse(cloud)) ? (parse(cloud) as any[]) : [];
    const byId = new Map<string, any>();
    for (const f of cf) if (f && f.id) byId.set(f.id, { ...f, songs: Array.isArray(f.songs) ? [...f.songs] : [] });
    for (const f of lf) {
      if (!f || !f.id) continue;
      const ex = byId.get(f.id);
      if (!ex) byId.set(f.id, f);
      else ex.songs = [...new Set([...(ex.songs || []), ...(Array.isArray(f.songs) ? f.songs : [])])];
    }
    return JSON.stringify([...byId.values()]);
  }
  if (UNION_KEYS.has(key)) {
    const la = Array.isArray(parse(local)) ? (parse(local) as string[]) : [];
    const ca = Array.isArray(parse(cloud)) ? (parse(cloud) as string[]) : [];
    return JSON.stringify([...new Set([...la, ...ca])]);
  }
  return local; /* scalar conflict: the device in hand wins */
}

function applyLocal(merged: Snap, before: Snap) {
  for (const k of USER_KEYS) {
    if (merged[k] === before[k]) continue;
    try {
      if (merged[k] === null) localStorage.removeItem(k);
      else localStorage.setItem(k, merged[k] as string);
    } catch {}
    try { window.dispatchEvent(new StorageEvent("storage", { key: k, newValue: merged[k], oldValue: before[k] })); } catch {}
  }
  try { window.dispatchEvent(new Event("gk-cloud-synced")); } catch {}
}

export async function syncNow(): Promise<boolean> {
  if (running || typeof window === "undefined") return false;
  if (!localStorage.getItem("gk-token")) return false;
  running = true;
  try {
    const local = snapLocal();
    const base = loadBase();
    let cloudData: any = null;
    try { cloudData = await gkAuth.pull(); } catch { return false; }
    const cloud: Snap = {};
    for (const k of USER_KEYS) cloud[k] = cloudData && k in cloudData ? stringify(cloudData[k]) : null;
    const merged: Snap = {};
    let needPush = false;
    for (const k of USER_KEYS) {
      const lh = hash(local[k]), ch = hash(cloud[k]), bh = base[k] ?? "";
      const localChanged = lh !== bh, cloudChanged = ch !== bh;
      if (!localChanged && !cloudChanged) merged[k] = local[k];
      else if (localChanged && !cloudChanged) { merged[k] = local[k]; needPush = true; }
      else if (!localChanged && cloudChanged) merged[k] = cloud[k];
      else if (lh === ch) merged[k] = local[k];
      else { merged[k] = mergeKey(k, local[k], cloud[k]); needPush = true; }
      if (hash(merged[k]) !== ch) needPush = true;
    }
    applyLocal(merged, local);
    lastLocal = { ...merged };
    if (needPush) {
      const payload: Record<string, unknown> = { app: "guitarking", version: 2, exportedAt: new Date().toISOString() };
      for (const k of USER_KEYS) if (merged[k] !== null) payload[k] = parse(merged[k]);
      await gkAuth.push(payload);
    }
    saveBase(merged);
    return true;
  } catch { return false; } finally { running = false; }
}

function schedule() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => { void syncNow(); }, 1500);
}

export function startCloudSync() {
  if (started || typeof window === "undefined") return;
  started = true;
  lastLocal = snapLocal();
  void syncNow();
  /* detect any local write, whoever made it */
  setInterval(() => {
    if (!localStorage.getItem("gk-token")) { lastLocal = snapLocal(); return; }
    const now = snapLocal();
    const changed = USER_KEYS.some((k) => now[k] !== lastLocal[k]);
    if (changed) { lastLocal = now; schedule(); }
  }, 2000);
  setInterval(() => { void syncNow(); }, 60000);
  window.addEventListener("focus", () => { void syncNow(); });
  window.addEventListener("online", () => { void syncNow(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) void syncNow(); });
  window.addEventListener("pagehide", () => { void syncNow(); });
}
