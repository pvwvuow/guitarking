"use client";
import { useEffect } from "react";
/* gk-v167 perf: account sync stays fully automatic, but its code and
   first network round-trip start at idle (max ~2s) so they never
   compete with first paint/LCP/TBT on mobile. */
export function CloudSync() {
  useEffect(() => {
    let live = true;
    const start = () => {
      import("@/lib/cloud-sync").then((m) => { if (live) m.startCloudSync(); }).catch(() => {});
    };
    const ric = (window as any).requestIdleCallback as ((cb: () => void, o?: object) => number) | undefined;
    const id = ric ? ric(start, { timeout: 2000 }) : window.setTimeout(start, 800);
    return () => { live = false; if (ric && (window as any).cancelIdleCallback) (window as any).cancelIdleCallback(id); else clearTimeout(id as number); };
  }, []);
  return null;
}
