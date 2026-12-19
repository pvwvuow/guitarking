"use client";
/* آمار بازدید گیتارکینگ — وضعیت آمارگیر و لینک داشبورد روزانه.
   خود اعداد در داشبورد سرویس‌اند (بدون کوکی/ردیابی شخصی). */
import { BarChart3, ExternalLink, ShieldCheck } from "lucide-react";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { analyticsDashboard, analyticsProvider } from "@/lib/analytics";

const card = "rounded-3xl bg-foreground/[0.04] p-5 ring-1 ring-foreground/[0.08] backdrop-blur";
const pill = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15 backdrop-blur transition hover:ring-primary/60";

export function StatsView() {
  const en = useEnNames();
  const on = !!analyticsProvider;
  return (
    <section className="gk-view mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="flex items-center gap-2 text-2xl font-black">
        <BarChart3 className="h-7 w-7 text-primary" />
        {tx(en, "آمار بازدید", "Visit statistics")}
      </h1>
      <p className="mt-2 leading-7 text-muted-foreground">
        {tx(en,
          "بازدید روزانه، صفحه‌های پربازدید و ارجاع‌دهنده‌ها — بدون کوکی و بدون ردیابی شخصی کاربرها.",
          "Daily visits, top pages and referrers — no cookies, no personal tracking.")}
      </p>
      <div className={`${card} mt-6`}>
        <p className="flex items-center gap-2 font-bold">
          <ShieldCheck className="h-5 w-5 text-primary" />
          {on
            ? tx(en, `آمارگیر فعال است (${analyticsProvider})`, `Analytics is on (${analyticsProvider})`)
            : tx(en, "آمارگیر هنوز فعال نشده", "Analytics is not active yet")}
        </p>
        {on && analyticsDashboard ? (
          <a className={`${pill} mt-4`} href={analyticsDashboard} target="_blank" rel="noopener noreferrer">
            {tx(en, "داشبورد آمار روزانه", "Daily stats dashboard")}
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <ol className="mt-3 list-decimal space-y-2 ps-5 leading-7 text-muted-foreground">
            <li>{tx(en, "در goatcounter.com یک حساب رایگان بساز و کد سایت را انتخاب کن (مثلاً guitarking).", "Create a free account at goatcounter.com and pick a site code (e.g. guitarking).")}</li>
            <li>{tx(en, "کد را به کیارا بده تا در src/lib/analytics.ts بگذارد و منتشر کند.", "Give the code to Kiara to put in src/lib/analytics.ts and publish.")}</li>
            <li>{tx(en, "از همان لحظه بازدید روزانه اینجا و در داشبورد GoatCounter دیده می‌شود.", "Daily visits then show in the GoatCounter dashboard.")}</li>
          </ol>
        )}
      </div>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">
        {tx(en,
          "گزینه‌های دیگر هم آماده‌اند: Cloudflare Web Analytics و Umami — هر کدام با یک توکن در همان فایل کانفیگ فعال می‌شود (docs/ANALYTICS.md).",
          "Cloudflare Web Analytics and Umami are also wired: one token in the same config file enables either (docs/ANALYTICS.md).")}
      </p>
    </section>
  );
}
