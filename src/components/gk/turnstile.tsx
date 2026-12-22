"use client";
/* Cloudflare Turnstile widget — rendered only when a site key is
   configured (Worker /auth/config or NEXT_PUBLIC_TURNSTILE_SITE_KEY).
   Explicit render so the glass account form keeps its own layout;
   the token is single-use, so parents bump resetSignal after every
   attempt to get a fresh one. CSP allows challenges.cloudflare.com
   in script-src/frame-src (src/app/layout.tsx). */
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
  }
}

let scriptPromise: Promise<void> | null = null;
function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { scriptPromise = null; reject(new Error("turnstile_load_failed")); };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

export function Turnstile(p: {
  siteKey: string;
  lang: "fa" | "en";
  resetSignal: number;
  onToken: (token: string | null) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string | null>(null);
  const onTokenRef = useRef(p.onToken);
  useEffect(() => { onTokenRef.current = p.onToken; });

  useEffect(() => {
    let alive = true;
    loadScript().then(() => {
      if (!alive || !boxRef.current || !window.turnstile) return;
      widgetRef.current = window.turnstile.render(boxRef.current, {
        sitekey: p.siteKey,
        language: p.lang,
        theme: "auto",
        appearance: "interaction-only",
        callback: (t: string) => onTokenRef.current(t),
        "expired-callback": () => onTokenRef.current(null),
        "error-callback": () => onTokenRef.current(null),
      });
    }).catch(() => onTokenRef.current(null));
    return () => {
      alive = false;
      if (widgetRef.current && window.turnstile) {
        try { window.turnstile.remove(widgetRef.current); } catch {}
        widgetRef.current = null;
      }
    };
    // Re-render only for a new key/language; token resets go through resetSignal.
  }, [p.siteKey, p.lang]);

  useEffect(() => {
    if (p.resetSignal > 0 && widgetRef.current && window.turnstile) {
      onTokenRef.current(null);
      try { window.turnstile.reset(widgetRef.current); } catch {}
    }
  }, [p.resetSignal]);

  return <div ref={boxRef} className="flex min-h-[1px] justify-center [&_iframe]:max-w-full" />;
}
