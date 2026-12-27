"use client";

/** Shared mini-player dock state machine (mobile web / PWA / app):
    float-top -> drag down -> float-bottom (merged flush on the nav)
    -> drag down further / swipe off -> merged (hidden inside the nav:
    top-edge seek bar, Home = play/pause) -> swipe up on the nav ->
    float-bottom again. From float-bottom a pull UP detaches to
    float-above (gk-v153: floating pill just above the nav — before
    this there was no detached state, so any pull under the float-top
    threshold snapped straight back into the nav and Mohammad could
    not separate it: «در حالت ادغام شده اگه بخوام جداش کنم جدا
    نمیشه»); a longer pull goes float-top, dragging back down docks. "semi" is a retired
    legacy value that resolves to float-bottom. The mini-player owns
    transitions; the bottom nav reads this store and sends swipe
    intents back through it. */

import { useSyncExternalStore } from "react";

export type PlayerDockMode = "float-top" | "float-bottom" | "float-above" | "semi" | "merged";

/** Desktop (Tailwind lg and up) has no bottom nav to dock into:
    the player only floats and moves up/down there. Semi/merged are
    mobile-web / PWA / app states only, so the store itself refuses
    them on desktop no matter which surface asks (Mohammad
    2026-12-25: the curved semi-docked branch showed on desktop). */
export const PLAYER_DESKTOP_MIN = 1024;
export function isDesktopViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth >= PLAYER_DESKTOP_MIN;
}

let mode: PlayerDockMode = "float-top";
const listeners = new Set<() => void>();

export function getPlayerDockMode(): PlayerDockMode {
  return mode;
}

export function setPlayerDockMode(next: PlayerDockMode) {
  if ((next === "semi" || next === "merged" || next === "float-above") && isDesktopViewport()) next = "float-bottom";
  if (mode === next) return;
  mode = next;
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function usePlayerDockMode(): PlayerDockMode {
  return useSyncExternalStore(subscribe, getPlayerDockMode, () => "float-top" as PlayerDockMode);
}

/** Finger-linked reveal while merged: 0 = hidden inside the nav,
    1 = semi branch fully shown. The nav updates it live as the finger
    drags up, so the player grows out following the finger instead of
    popping in on release. `active` = finger currently down. */
let reveal = 0;
let revealActive = false;
const revealListeners = new Set<() => void>();
export function setPlayerReveal(next: number, active: boolean) {
  if (isDesktopViewport()) { next = 0; active = false; }
  const v = Math.min(1, Math.max(0, next));
  if (v === reveal && active === revealActive) return;
  reveal = v; revealActive = active;
  revealListeners.forEach((fn) => fn());
}
function subscribeReveal(fn: () => void) {
  revealListeners.add(fn);
  return () => { revealListeners.delete(fn); };
}
export function usePlayerReveal(): { reveal: number; active: boolean } {
  const v = useSyncExternalStore(subscribeReveal, () => reveal, () => 0);
  const a = useSyncExternalStore(subscribeReveal, () => revealActive, () => false);
  return { reveal: v, active: a };
}
