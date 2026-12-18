"use client";
import { useEffect } from "react";

/* After a fresh deploy, a cached old HTML can reference chunks that no
   longer exist (ChunkLoadError) and Next shows "Application error".
   A plain reload can still be served the cached HTML (GitHub Pages
   sends max-age=600), so reload with a cache-busting query while
   preserving the hash route. Attempts are time-boxed instead of
   once-per-session: a second deploy in the same tab must be able to
   recover again, but a real persistent error must not loop. */
function hardReload() {
  const url = new URL(window.location.href);
  url.searchParams.set("gk-reload", String(Date.now()));
  window.location.replace(url.toString());
}

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    try {
      const last = Number(sessionStorage.getItem("gk-error-reloaded-at") || 0);
      if (Date.now() - last > 30_000) {
        sessionStorage.setItem("gk-error-reloaded-at", String(Date.now()));
        hardReload();
      }
    } catch { /* private mode */ }
  }, []);
  return (
    <main dir="rtl" lang="fa" style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
      <div>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>یه مشکلی پیش اومد</h1>
        <p style={{ opacity: 0.8, marginBottom: 20 }}>صفحه رو دوباره بارگذاری کن، درست می‌شه.</p>
        <button onClick={() => { try { sessionStorage.removeItem("gk-error-reloaded-at"); } catch {} reset(); hardReload(); }}
          style={{ padding: "10px 28px", borderRadius: 999, border: "1px solid rgba(255,255,255,.35)", background: "rgba(220,38,38,.18)", color: "inherit", cursor: "pointer", fontSize: 16 }}>
          بارگذاری دوباره
        </button>
      </div>
    </main>
  );
}
