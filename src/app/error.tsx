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
  /* Self-contained mirror of StatePage: if the CSS chunk itself is
     the thing that failed, this still renders in the site's language
     (emblem over strings, red diamond, glass pills, light + dark via
     the theme variables with hard fallbacks). */
  const fg = "var(--foreground, #f5f2ec)";
  const muted = "var(--muted-foreground, rgba(245,242,236,.72))";
  return (
    <main dir="rtl" lang="fa" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: "64px 16px", textAlign: "center", color: fg, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", insetInline: 0, top: 0, height: 440, pointerEvents: "none", background: "radial-gradient(90% 320px at 50% -60px, rgba(220,38,38,.30), transparent 70%)" }} />
      <div style={{ position: "relative", maxWidth: 560, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: 384, display: "flex", justifyContent: "center" }}>
          <div aria-hidden style={{ position: "absolute", insetInline: 0, top: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            {[1, 1.4, 1.8, 2.2, 2.7, 3.2].map((h, i) => (
              <span key={i} style={{ height: h, width: "100%", background: "linear-gradient(90deg, transparent, rgba(180,160,140,.45) 16%, rgba(180,160,140,.45) 84%, transparent)" }} />
            ))}
          </div>
          <span style={{ position: "relative", width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", background: "color-mix(in oklab, var(--foreground, #f5f2ec) 6%, transparent)", border: "1px solid color-mix(in oklab, var(--foreground, #f5f2ec) 16%, transparent)", boxShadow: "0 0 36px -10px rgba(220,38,38,.65)", backdropFilter: "blur(12px)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/emblem.svg" alt="" aria-hidden style={{ width: 32 }} />
          </span>
        </div>
        <p dir="ltr" style={{ marginTop: 24, fontSize: 10, letterSpacing: ".34em", textTransform: "uppercase", color: "#c9a35f", fontFamily: "Cinzel, serif" }}>Something Broke</p>
        <h1 style={{ fontFamily: "Gulzar, Vazirmatn, serif", fontSize: 44, lineHeight: 1.9, fontWeight: 400, margin: "4px 0 0" }}>یه مشکلی پیش اومد</h1>
        <span aria-hidden style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
          <span style={{ height: 1, width: 40, background: "linear-gradient(to left, rgba(220,38,38,.7), transparent)" }} />
          <span style={{ width: 6, height: 6, transform: "rotate(45deg)", background: "#dc2626" }} />
          <span style={{ height: 1, width: 40, background: "linear-gradient(to right, rgba(220,38,38,.7), transparent)" }} />
        </span>
        <p style={{ color: muted, lineHeight: 2, marginTop: 14, maxWidth: 448 }}>صفحه رو دوباره بارگذاری کن؛ اگه باز هم نیومد، چند لحظه دیگه برگرد.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 26 }}>
          <button onClick={() => { try { sessionStorage.removeItem("gk-error-reloaded-at"); } catch {} reset(); hardReload(); }}
            style={{ padding: "10px 26px", borderRadius: 999, border: "1px solid rgba(220,38,38,.55)", background: "rgba(220,38,38,.88)", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 800, fontFamily: "inherit", boxShadow: "0 10px 28px -10px rgba(220,38,38,.7)" }}>
            بارگذاری دوباره
          </button>
          <a href="./" style={{ padding: "10px 26px", borderRadius: 999, border: "1px solid color-mix(in oklab, var(--foreground, #f5f2ec) 18%, transparent)", background: "color-mix(in oklab, var(--foreground, #f5f2ec) 5%, transparent)", color: fg, fontSize: 14, fontWeight: 800, textDecoration: "none", backdropFilter: "blur(12px)" }}>
            خانه
          </a>
        </div>
      </div>
    </main>
  );
}
