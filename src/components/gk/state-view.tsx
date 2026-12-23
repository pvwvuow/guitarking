"use client";
/* Secondary states (Mohammad 2026-12-20): every side page — 404,
   song/artist/post not found, app error, empty search/library/folder,
   offline — speaks the same visual language as the site: emblem over
   guitar strings, Gulzar title, red diamond rule, glass-pill actions,
   minimal and close together, light + dark, no boxy cards. */
import type { LucideIcon } from "lucide-react";
import { Compass, FileQuestion, Home, Library, Music2, PenLine, SearchX, TriangleAlert, UserRoundX, WifiOff } from "lucide-react";
import { tx } from "@/lib/ui-text";

export type StateKind = "page" | "song" | "artist" | "post" | "error" | "offline";

const COPY: Record<StateKind, { over: string; fa: string; en: string; faBody: string; enBody: string; Icon: LucideIcon }> = {
  page: { over: "404 · Not Found", fa: "این صفحه پیدا نشد", en: "This page was not found", faBody: "این لینک به جایی نمی‌رسه؛ شاید آدرس اشتباه تایپ شده یا برگه جابه‌جا شده. از آکوردها پیداش کن.", enBody: "This link leads nowhere — the address may be mistyped or the page may have moved. Find it in the chords.", Icon: Compass },
  song: { over: "Song Not Found", fa: "این آکورد پیدا نشد", en: "This chord sheet was not found", faBody: "شاید آهنگ جابه‌جا یا از آرشیو برداشته شده. اسمش رو جستجو کن یا از همه‌ی آکوردها پیداش کن.", enBody: "The song may have moved or left the archive. Search its name or browse all chords.", Icon: Music2 },
  artist: { over: "Artist Not Found", fa: "این خواننده پیدا نشد", en: "This singer was not found", faBody: "از این خواننده هنوز برگه‌ای توی گیتارکینگ نیست، یا اسمش جابه‌جا شده. خواننده‌های دیگه رو ببین.", enBody: "There is no sheet by this singer in GuitarKing yet, or the name has moved. Browse the other singers.", Icon: UserRoundX },
  post: { over: "Post Not Found", fa: "این نوشته پیدا نشد", en: "This post was not found", faBody: "شاید نوشته جابه‌جا شده. از وبلاگ و فهرست خواننده‌ها ادامه بده.", enBody: "The post may have moved. Continue from the blog and artist index.", Icon: FileQuestion },
  error: { over: "Something Broke", fa: "یه مشکلی پیش اومد", en: "Something went wrong", faBody: "صفحه رو دوباره بارگذاری کن؛ اگه باز هم نیومد، چند لحظه دیگه برگرد.", enBody: "Reload the page; if it still does not come up, come back in a moment.", Icon: TriangleAlert },
  offline: { over: "Offline", fa: "اتصال قطع شد", en: "You are offline", faBody: "اینترنتت قطع شده؛ برگه‌هایی که باز بودن سر جاشونن. وقتی وصل شدی ادامه بده.", enBody: "Your connection dropped; open sheets stay where they are. Continue when you are back online.", Icon: WifiOff },
};

const pillRed = "gk-btn gk-btn-red inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-bold";
const pillGlass = "inline-flex items-center justify-center gap-2 rounded-full bg-foreground/[0.05] px-6 py-2.5 text-sm font-bold ring-1 ring-foreground/15 backdrop-blur-md transition hover:text-primary hover:ring-primary/50";

export function StatePage({ kind, en = false, onRetry, onHome, compact = false }: {
  kind: StateKind; en?: boolean; onRetry?: () => void; onHome?: (e: React.MouseEvent) => void; compact?: boolean;
}) {
  const c = COPY[kind];
  const Icon = c.Icon;
  return (
    <section aria-labelledby="gk-state-h" className={`gk-view relative mx-auto flex w-full max-w-2xl flex-col items-center px-4 text-center ${compact ? "py-14" : "py-16 sm:py-20"}`}>
      {/* emblem over the six guitar strings, like home/account hero */}
      <div className="relative flex w-full max-w-sm flex-col items-center">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-5 flex flex-col gap-[6px]">
          {[1, 1.4, 1.8, 2.2, 2.7, 3.2].map((h, i) => <span key={i} className="gk-string w-full" style={{ height: h }} />)}
        </div>
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-foreground/[0.05] ring-1 ring-foreground/15 backdrop-blur-md shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_12%,transparent),0_0_36px_-10px_oklch(0.545_0.212_26/.65)]">
          <img src="/emblem.svg" alt="" aria-hidden className="w-8" />
          <span className="absolute -bottom-1 -end-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow-[0_6px_18px_oklch(0.545_0.212_26/.5)]">
            <Icon className="h-3.5 w-3.5" aria-hidden />
          </span>
        </span>
      </div>
      <p className="gk-overline mt-6 text-[10px] text-[oklch(0.72_0.1_62)]">{c.over}</p>
      <h1 id="gk-state-h" className={(en ? "font-magazine italic " : "font-fantasy ") + "mt-1 text-4xl leading-[1.9] sm:text-5xl"}>{en ? c.en : c.fa}</h1>
      <span aria-hidden className="mt-2 flex items-center gap-2.5">
        <span className="h-px w-10 bg-gradient-to-l from-primary/70 to-transparent" />
        <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
        <span className="h-px w-10 bg-gradient-to-r from-primary/70 to-transparent" />
      </span>
      <p className="mt-4 max-w-md leading-8 text-muted-foreground">{en ? c.enBody : c.faBody}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        {kind === "error" && onRetry ? (
          <button type="button" onClick={onRetry} className={pillRed}>{tx(en, "بارگذاری دوباره", "Reload")}</button>
        ) : kind === "artist" ? (
          <a href="#/chords" className={pillRed}><UserRoundX className="h-4 w-4" aria-hidden />{tx(en, "خواننده‌ها و آکوردها", "Singers & chords")}</a>
        ) : kind === "post" ? (
          <a href="#/blog" className={pillRed}><PenLine className="h-4 w-4" aria-hidden />{tx(en, "وبلاگ", "Blog")}</a>
        ) : (
          <a href="#/chords" className={pillRed}><Music2 className="h-4 w-4" aria-hidden />{tx(en, "همه‌ی آکوردها", "All chords")}</a>
        )}
        <a href="./" onClick={onHome} className={pillGlass}><Home className="h-4 w-4" aria-hidden />{tx(en, "خانه", "Home")}</a>
        {(kind === "song" || kind === "page") && (
          <a href="#/search" className={pillGlass}><SearchX className="h-4 w-4" aria-hidden />{tx(en, "جستجو", "Search")}</a>
        )}
      </div>
    </section>
  );
}

/* compact empty state for search / library / folders / categories */
export function EmptyState({ icon: Icon = SearchX, title, body, action, compact = false }: {
  icon?: LucideIcon; title: string; body?: string;
  action?: { label: string; href?: string; onClick?: () => void }; compact?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center px-4 text-center ${compact ? "py-8" : "py-14"}`}>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-foreground/[0.05] ring-1 ring-foreground/12 backdrop-blur-md shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_10%,transparent),0_0_30px_-12px_oklch(0.545_0.212_26/.6)]">
        <Icon className="h-6 w-6 text-primary" aria-hidden />
        <span aria-hidden className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-primary" />
      </span>
      <p className="mt-4 font-black leading-8">{title}</p>
      {body && <p className="mt-1 max-w-md text-sm leading-7 text-muted-foreground">{body}</p>}
      {action && (action.href
        ? <a href={action.href} className={`${pillGlass} mt-5 px-5 py-2`}><Library className="h-4 w-4" aria-hidden />{action.label}</a>
        : <button type="button" onClick={action.onClick} className={`${pillGlass} mt-5 px-5 py-2`}>{action.label}</button>)}
    </div>
  );
}
