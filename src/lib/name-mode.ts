"use client";
import { useEffect, useState } from "react";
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
export function useEnNames(): boolean {
  const [en, setEn] = useState(false);
  useEffect(() => {
    setEn(readEnNames());
    const on = (e: Event) => setEn((e as CustomEvent).detail ?? readEnNames());
    window.addEventListener("gk-name-mode", on);
    window.addEventListener("storage", on);
    return () => { window.removeEventListener("gk-name-mode", on); window.removeEventListener("storage", on); };
  }, []);
  return en;
}
