"use client";

/** Shared mini-player dock state machine (mobile web / PWA / app):
    floating -> drag down -> semi (branch on the nav, a few seconds)
    -> merged (inside the nav: top-edge seek bar, Home = play/pause)
    -> small swipe up on the nav -> semi again -> drag up further
    -> floating. The mini-player owns transitions; the bottom nav
    reads this store and sends swipe intents back through it. */

import { useSyncExternalStore } from "react";

export type PlayerDockMode = "float-top" | "float-bottom" | "semi" | "merged";

let mode: PlayerDockMode = "float-top";
const listeners = new Set<() => void>();

export function getPlayerDockMode(): PlayerDockMode {
  return mode;
}

export function setPlayerDockMode(next: PlayerDockMode) {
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
