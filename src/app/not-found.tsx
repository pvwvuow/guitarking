import type { Metadata } from "next";
import { StatePage } from "@/components/gk/state-view";

/* Single noindex robots meta + slash-consistent canonical; the SEO
   generator also normalises out/404.html after export. */
export const metadata: Metadata = {
  title: "پیدا نشد | گیتارکینگ",
  alternates: { canonical: "https://gitarking.ir/" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function NotFound() {
  return (
    <main dir="rtl" lang="fa" className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden">
      <div aria-hidden className="gk-ambient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px]" />
      <div className="m-auto w-full">
        <StatePage kind="page" />
      </div>
    </main>
  );
}
