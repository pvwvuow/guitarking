"use client";
import { useEffect } from "react";

/* After a fresh deploy, a cached old HTML can reference chunks that no
   longer exist and Next shows "Application error". Reload once to pick
   up the new build instead of leaving the user on a dead page. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("gk-error-reloaded")) {
        sessionStorage.setItem("gk-error-reloaded", "1");
        window.location.reload();
      }
    } catch { /* private mode */ }
  }, []);
  return (
    <main dir="rtl" lang="fa" style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
      <div>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>یه مشکلی پیش اومد</h1>
        <p style={{ opacity: 0.8, marginBottom: 20 }}>صفحه رو دوباره بارگذاری کن، درست می‌شه.</p>
        <button onClick={() => { try { sessionStorage.removeItem("gk-error-reloaded"); } catch {} reset(); window.location.reload(); }}
          style={{ padding: "10px 28px", borderRadius: 999, border: "1px solid rgba(255,255,255,.35)", background: "rgba(220,38,38,.18)", color: "inherit", cursor: "pointer", fontSize: 16 }}>
          بارگذاری دوباره
        </button>
      </div>
    </main>
  );
}
