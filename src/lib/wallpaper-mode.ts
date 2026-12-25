"use client";
import { useSyncExternalStore } from "react";
/* Singer wallpaper on the song page (Mohammad 2026-12-25): on
   mobile/PWA/app it is hidden by default so nothing sits behind the
   chord text; the user can turn it on in Settings (More page).
   Desktop always shows it. Choice persists in localStorage. */
const KEY = "gk-mobile-wallpaper";
export function readMobileWallpaper(): boolean {
  try { return localStorage.getItem(KEY) === "on"; } catch { return false; }
}
export function setMobileWallpaper(on: boolean) {
  try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {}
  window.dispatchEvent(new CustomEvent("gk-mobile-wallpaper", { detail: on }));
}
function subscribe(onChange: () => void): () => void {
  window.addEventListener("gk-mobile-wallpaper", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("gk-mobile-wallpaper", onChange);
    window.removeEventListener("storage", onChange);
  };
}
export function useMobileWallpaper(): boolean {
  return useSyncExternalStore(subscribe, readMobileWallpaper, () => false);
}
