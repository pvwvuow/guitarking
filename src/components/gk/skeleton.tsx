"use client";
/* Page-specific skeleton ghosts (Mohammad 2026-12-17): each page's
   loading placeholder is shaped like that page itself — singer profile
   wallpaper + round avatar, chord sheet lines with chord chips above
   words, blog feed, library rows, upload dropzone… */
export function Sk({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`gk-skeleton ${className}`} />;
}
const Cards = ({ n = 8 }: { n?: number }) => (
  <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
    {Array.from({ length: n }).map((_, i) => (
      <div key={i}>
        <Sk className="aspect-[4/5] w-full rounded-[1.4rem]" />
        <Sk className="mx-auto mt-3.5 h-5 w-3/5" />
        <Sk className="mx-auto mt-2 h-3 w-2/5" />
      </div>
    ))}
  </div>
);
const Rows = ({ n = 5 }: { n?: number }) => (
  <div className="space-y-2">
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} className="flex items-center gap-3 rounded-2xl p-2">
        <Sk className="h-12 w-12 shrink-0 rounded-xl" />
        <div className="flex-1"><Sk className="h-4 w-44 max-w-full" /><Sk className="mt-2 h-3 w-28" /></div>
        <Sk className="h-4 w-10" />
      </div>
    ))}
  </div>
);
/* chord-sheet lines: small chord chip above a word bar, بیت per line */
const ChordLines = ({ n = 7 }: { n?: number }) => (
  <div className="space-y-6">
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} className="flex items-end justify-center gap-6 sm:gap-10">
        {[0, 1, 2].map((j) => (
          <div key={j} className="flex flex-col items-center gap-1.5">
            <Sk className="h-4 w-9 rounded-md" />
            <Sk className={`h-4 ${j === 1 ? "w-28 sm:w-36" : "w-20 sm:w-28"}`} />
          </div>
        ))}
      </div>
    ))}
  </div>
);
const Shell = ({ children, label = "در حال بارگذاری" }: { children: React.ReactNode; label?: string }) => (
  <section role="status" aria-busy="true" aria-label={label} className="mx-auto w-full max-w-6xl px-4 pb-16"><span className="sr-only">{label}</span>{children}</section>
);

export function HomeSkeleton() {
  return (
    <Shell>
      <div className="flex flex-col items-center pt-10">
        <Sk className="h-20 w-20 rounded-full" />
        <Sk className="mt-4 h-9 w-64 max-w-full" />
        <Sk className="mt-3 h-6 w-44" />
      </div>
      <div className="mt-12 flex items-center gap-5">
        <Sk className="aspect-square w-36 shrink-0 rounded-[1.4rem] sm:w-52" />
        <div className="min-w-0 flex-1">
          <Sk className="h-4 w-28" /><Sk className="mt-3 h-10 w-72 max-w-full" />
          <Sk className="mt-3 h-4 w-40" /><Sk className="mt-6 h-11 w-44 rounded-full" />
        </div>
      </div>
      <Sk className="mt-14 h-7 w-48" />
      <div className="mt-6"><Cards n={4} /></div>
    </Shell>
  );
}
export function SongSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="در حال بارگذاری آکورد" className="relative overflow-hidden pb-16">
      <Sk className="absolute inset-x-0 top-0 h-[54vh] min-h-[430px] w-full rounded-none [mask-image:linear-gradient(to_bottom,black_42%,transparent_100%)]" />
      <div className="relative mx-auto w-full max-w-5xl px-4">
        <Sk className="mt-4 h-4 w-28" />
        <div dir="ltr" className="mt-6 flex items-end gap-5 sm:gap-7">
          <Sk className="aspect-square h-28 w-28 shrink-0 rounded-xl sm:h-32 sm:w-32" />
          <div className="min-w-0 flex-1 pb-1">
            <Sk className="h-3 w-32" /><Sk className="mt-2 h-11 w-80 max-w-full" />
            <Sk className="mt-3 h-3 w-44" />
            <Sk className="mt-4 h-11 w-72 max-w-full rounded-full" />
          </div>
        </div>
        <div className="mt-36 sm:mt-28"><ChordLines /></div>
        <Sk className="mx-auto mt-12 h-6 w-40" />
        <div className="mt-6"><Rows n={3} /></div>
      </div>
    </div>
  );
}
export function ArtistSkeleton() {
  return (
    <div aria-busy="true" aria-label="در حال بارگذاری خواننده" className="relative overflow-hidden pb-16">
      <Sk className="absolute inset-x-0 top-0 h-[88vh] min-h-[620px] w-full rounded-none [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]" />
      <div className="relative mx-auto w-full max-w-6xl px-4">
        <Sk className="mt-6 h-4 w-44" />
        <div className="flex items-end gap-5 pb-2 pt-[38vh] sm:pt-[44vh]">
          <Sk className="h-24 w-24 shrink-0 rounded-full sm:h-32 sm:w-32" />
          <div className="flex-1">
            <Sk className="h-10 w-64 max-w-full" />
            <div className="mt-3 flex gap-2">
              <Sk className="h-7 w-28 rounded-full" /><Sk className="h-7 w-14 rounded-full" /><Sk className="h-7 w-14 rounded-full" />
            </div>
          </div>
        </div>
        <div className="mt-14"><Cards n={8} /></div>
      </div>
    </div>
  );
}
export function BlogSkeleton() {
  return (
    <Shell label="در حال بارگذاری وبلاگ">
      <Sk className="mt-8 h-10 w-52" /><Sk className="mt-3 h-4 w-80 max-w-full" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Sk className="h-11 w-11 shrink-0 rounded-full" /><Sk className="h-4 w-32" />
            </div>
          ))}
        </div>
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i}>
              <Sk className="aspect-[16/7] w-full rounded-[1.4rem]" />
              <Sk className="mt-4 h-6 w-2/3" /><Sk className="mt-2 h-4 w-full" /><Sk className="mt-2 h-4 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
export function PostSkeleton() {
  return (
    <section aria-busy="true" aria-label="در حال بارگذاری نوشته" className="mx-auto w-full max-w-3xl px-4 pb-16">
      <Sk className="mt-8 h-4 w-24" />
      <Sk className="mt-6 aspect-[16/8] w-full rounded-[1.4rem]" />
      <Sk className="mt-8 h-9 w-4/5" /><Sk className="mt-3 h-4 w-40" />
      <div className="mt-8 space-y-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <Sk key={i} className={`h-4 ${i % 3 === 2 ? "w-3/5" : "w-full"}`} />
        ))}
      </div>
    </section>
  );
}
export function LibrarySkeleton() {
  return (
    <Shell label="در حال بارگذاری کتابخانه">
      <Sk className="mt-8 h-10 w-48" />
      <div className="mt-6 flex gap-2">
        {["w-20", "w-24", "w-24", "w-28", "w-20"].map((w, i) => <Sk key={i} className={`h-9 rounded-full ${w}`} />)}
      </div>
      <Sk className="mt-6 h-11 w-full rounded-full" />
      <div className="mt-8"><Rows n={7} /></div>
    </Shell>
  );
}
/* حساب — دقیقاً شکل صفحه ورود/پنل: آیکن دایره‌ای + قرص‌های شیشه‌ای */
export function AccountSkeleton() {
  return (
    <section aria-busy="true" aria-label="در حال بارگذاری حساب" className="relative isolate flex flex-1 overflow-hidden">
      <div aria-hidden className="gk-ambient pointer-events-none absolute inset-0 -z-10" />
      <div className="relative m-auto w-full max-w-md px-5 py-10">
        <div className="relative mb-9 flex flex-col items-center">
          <Sk className="h-12 w-12 rounded-full sm:h-14 sm:w-14" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sk className="h-11 w-11 shrink-0 rounded-full" />
            <div><Sk className="h-5 w-32" /><Sk className="mt-2 h-3 w-44 max-w-full" /></div>
          </div>
          <div className="flex items-center gap-5"><Sk className="h-4 w-10" /><Sk className="h-4 w-14" /></div>
        </div>
        <div className="mt-8 grid gap-3">
          <Sk className="h-[46px] w-full rounded-full" />
          <Sk className="h-[46px] w-full rounded-full" />
          <Sk className="h-[46px] w-full rounded-full" />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <Sk className="h-11 flex-1 rounded-full" /><Sk className="h-4 w-28 shrink-0" />
        </div>
        <div className="mt-10 flex items-start justify-between">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <Sk className="h-11 w-11 rounded-full" /><Sk className="h-4 w-8" /><Sk className="h-3 w-14" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TunerSkeleton() {
  return (
    <Shell label="در حال بارگذاری تیونر">
      <div className="mx-auto max-w-2xl pt-10 text-center">
        <Sk className="mx-auto h-4 w-40" /><Sk className="mx-auto mt-3 h-12 w-24" />
        <Sk className="mx-auto mt-6 h-24 w-full max-w-md rounded-full" />
        <div className="mx-auto mt-8 flex max-w-md items-center justify-between">
          {Array.from({ length: 6 }).map((_, i) => <Sk key={i} className="h-11 w-11 rounded-full" />)}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => <Sk key={i} className="h-9 w-20 rounded-full" />)}
        </div>
      </div>
    </Shell>
  );
}
export function WriterSkeleton() {
  return (
    <Shell label="در حال بارگذاری پنل نویسندگی">
      <Sk className="mt-8 h-10 w-56" /><Sk className="mt-3 h-4 w-80 max-w-full" />
      <div className="mt-8 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => <Sk key={i} className="h-9 w-24 rounded-full" />)}
      </div>
      <div className="mt-10"><ChordLines n={5} /></div>
    </Shell>
  );
}
export function StatsSkeleton() {
  return (
    <Shell label="در حال بارگذاری آمار">
      <Sk className="mt-8 h-10 w-44" /><Sk className="mt-3 h-4 w-64 max-w-full" />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <Sk className="h-11 w-11 rounded-full" /><Sk className="h-7 w-16" /><Sk className="h-3 w-20" />
          </div>
        ))}
      </div>
      <Sk className="mt-10 h-40 w-full rounded-[1.4rem]" />
      <div className="mt-8"><Rows n={4} /></div>
    </Shell>
  );
}
export function SourcesSkeleton() {
  return (
    <Shell label="در حال بارگذاری منابع">
      <div className="mx-auto max-w-3xl">
        <Sk className="mt-8 h-10 w-52" /><Sk className="mt-3 h-4 w-full" /><Sk className="mt-2 h-4 w-4/5" />
        <div className="mt-10 space-y-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <Sk className="h-6 w-44" />
              <Sk className="mt-3 h-4 w-full" /><Sk className="mt-2 h-4 w-full" /><Sk className="mt-2 h-4 w-3/5" />
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
export function UploadSkeleton() {
  return (
    <Shell label="در حال بارگذاری آپلود">
      <Sk className="mx-auto mt-10 h-10 w-64 max-w-full" />
      <Sk className="mx-auto mt-3 h-4 w-96 max-w-full" />
      <div className="mx-auto mt-10 flex aspect-[16/8] w-full max-w-2xl flex-col items-center justify-center gap-4 rounded-[2rem] border-2 border-dashed border-foreground/15">
        <Sk className="h-16 w-16 rounded-full" />
        <Sk className="h-5 w-56 max-w-full" /><Sk className="h-4 w-40" />
        <Sk className="h-11 w-44 rounded-full" />
      </div>
    </Shell>
  );
}
export function AnalyzingSkeleton() {
  return (
    <Shell label="در حال تحلیل">
      <div className="flex flex-col items-center pt-16">
        <Sk className="h-24 w-24 rounded-full" />
        <Sk className="mt-6 h-8 w-56" /><Sk className="mt-3 h-4 w-72 max-w-full" />
        <Sk className="mt-8 h-2.5 w-80 max-w-full rounded-full" />
        <Sk className="mt-3 h-4 w-16" />
      </div>
      <div className="mx-auto mt-14 max-w-2xl"><ChordLines n={4} /></div>
    </Shell>
  );
}
export function ChordsSkeleton() {
  return (
    <Shell label="در حال بارگذاری آکوردها">
      <Sk className="mt-8 h-10 w-44" />
      <div className="mt-6 flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, i) => <Sk key={i} className="h-9 w-20 rounded-full" />)}
      </div>
      <div className="mt-8"><Cards n={8} /></div>
    </Shell>
  );
}
export function SearchSkeleton() {
  return (
    <Shell label="در حال بارگذاری جستجو">
      <Sk className="mt-8 h-10 w-36" />
      <Sk className="mt-5 h-14 w-full rounded-full" />
      <div className="mt-4 flex gap-2 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => <Sk key={i} className="h-9 w-20 shrink-0 rounded-full" />)}
      </div>
      <Sk className="mt-9 h-7 w-44" />
      <div className="mt-4 flex gap-5 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex w-28 shrink-0 flex-col items-center">
            <Sk className="h-24 w-24 rounded-full" /><Sk className="mt-3 h-4 w-20" />
          </div>
        ))}
      </div>
      <div className="mt-8"><Rows n={4} /></div>
    </Shell>
  );
}
export function StateSkeleton() {
  return (
    <section aria-busy="true" aria-label="در حال بارگذاری" className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-16 sm:py-20">
      <Sk className="h-16 w-16 rounded-full" />
      <Sk className="mt-6 h-3 w-32" />
      <Sk className="mt-3 h-11 w-72 max-w-full" />
      <Sk className="mt-4 h-4 w-96 max-w-full" />
      <Sk className="mt-2 h-4 w-64 max-w-full" />
      <div className="mt-7 flex gap-2.5"><Sk className="h-11 w-36 rounded-full" /><Sk className="h-11 w-28 rounded-full" /></div>
    </section>
  );
}
export function ViewSkeleton() { return <HomeSkeleton />; }
