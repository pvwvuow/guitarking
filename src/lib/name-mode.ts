"use client";
import { useSyncExternalStore } from "react";
/* Semi-English (Finglish magazine) name mode — Mohammad 2026-12-17.
   New users default to Persian names. A returning user who already
   has library data (Mohammad) defaults to Finglish until he switches.
   The explicit choice persists in localStorage. */
const KEY = "gk-name-mode";
export function readEnNames(): boolean {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "en") return true;
    if (v === "fa") return false;
    /* Decide once and persist it: otherwise a brand-new user who
       creates their first folder / likes a song silently flips to EN
       on the next visit without ever choosing it. */
    const legacy = !!(localStorage.getItem("gk-likes") || localStorage.getItem("gk-recent") || localStorage.getItem("gk-folders"));
    try { localStorage.setItem(KEY, legacy ? "en" : "fa"); } catch {}
    return legacy;
  } catch { return false; }
}
export function setEnNames(en: boolean) {
  try { localStorage.setItem(KEY, en ? "en" : "fa"); } catch {}
  window.dispatchEvent(new CustomEvent("gk-name-mode", { detail: en }));
}
function subscribeEnNames(onChange: () => void): () => void {
  window.addEventListener("gk-name-mode", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("gk-name-mode", onChange);
    window.removeEventListener("storage", onChange);
  };
}
/* Initial language before first paint (Mohammad 2026-12-25): the
   layout inline script stamps data-gk-lang from localStorage before
   React hydrates, and the hydration snapshot reads it — so an EN
   user never sees a Persian flash while loading. */
function initialEnNames(): boolean {
  try { return document.documentElement.dataset.gkLang === "en"; } catch { return false; }
}
export function useEnNames(): boolean {
  return useSyncExternalStore(subscribeEnNames, readEnNames, initialEnNames);
}
