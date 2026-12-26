"use client";
/* Loads the configured privacy-friendly analytics (src/lib/analytics.ts).
   Off by default. Respects Do Not Track, never counts localhost, and
   counts hash-route changes (song/artist/tuner/…) as page views. */
import { useEffect } from "react";
import {
  GOATCOUNTER_CODE, CLOUDFLARE_ANALYTICS_TOKEN, UMAMI_WEBSITE_ID, analyticsProvider,
} from "@/lib/analytics";

declare global {
  interface Window {
    goatcounter?: { no_onload?: boolean; count?: (o: { path: string }) => void };
  }
}

export function Analytics() {
  useEffect(() => {
    /* gk-v135: defer analytics to idle so it never blocks LCP/TBT */
    let cleanup: (() => void) | undefined;
    const start = () => { cleanup = runAnalytics(); };
    const ric = (window as any).requestIdleCallback as ((cb: () => void, o?: object) => number) | undefined;
    const id = ric ? ric(start, { timeout: 3000 }) : window.setTimeout(start, 1200);
    return () => { if (ric && (window as any).cancelIdleCallback) (window as any).cancelIdleCallback(id); else clearTimeout(id as number); cleanup?.(); };
  }, []);
  return null;
}
function runAnalytics(): (() => void) | undefined {
    if (!analyticsProvider) return;
    if (navigator.doNotTrack === "1") return;
    if (["localhost", "127.0.0.1"].includes(location.hostname)) return;
    const add = (src: string, attrs: Record<string, string> = {}) => {
      if (document.querySelector(`script[src="${src}"]`)) return;
      const s = document.createElement("script");
      s.src = src; s.async = true; s.defer = true;
      for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
      document.head.appendChild(s);
    };
    if (analyticsProvider === "goatcounter") {
      window.goatcounter = { no_onload: true };
      add("https://gc.zgo.at/count.js", {
        "data-goatcounter": `https://${GOATCOUNTER_CODE}.goatcounter.com/count`,
      });
      let last = "";
      const count = () => {
        const path = location.pathname + location.hash;
        if (path === last) return;
        last = path;
        /* count.js may still be loading on first paint — retry briefly */
        let tries = 0;
        const fire = () => {
          if (window.goatcounter?.count) window.goatcounter.count({ path });
          else if (++tries < 20) setTimeout(fire, 250);
        };
        fire();
      };
      count();
      addEventListener("hashchange", count);
      return () => removeEventListener("hashchange", count);
    }
    if (analyticsProvider === "cloudflare") {
      add("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: CLOUDFLARE_ANALYTICS_TOKEN, spa: true }),
      });
    }
    if (analyticsProvider === "umami") {
      add("https://cloud.umami.is/script.js", { "data-website-id": UMAMI_WEBSITE_ID });
    }
}
