"use client";
/* Skeleton ghost loading (Mohammad): shimmering placeholders shaped like
   the real text/image sections while a view chunk or first data loads. */
export function Sk({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`gk-skeleton ${className}`} />;
}
export function ViewSkeleton() {
  return (
    <section aria-busy="true" aria-label="در حال بارگذاری" className="mx-auto max-w-6xl px-4 py-8">
      <Sk className="h-10 w-48" />
      <Sk className="mt-3 h-4 w-72 max-w-full" />
      <div className="mt-8 flex items-center gap-5">
        <Sk className="aspect-square w-28 shrink-0 sm:w-44" />
        <div className="min-w-0 flex-1">
          <Sk className="h-9 w-56 max-w-full" />
          <Sk className="mt-3 h-4 w-40" />
          <Sk className="mt-6 h-11 w-44 rounded-full" />
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <Sk className="aspect-square w-full" />
            <Sk className="mt-3 h-4 w-3/4" />
            <Sk className="mt-2 h-3 w-1/2" />
          </div>
        ))}
      </div>
      <div className="mt-10 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Sk className="h-12 w-12 shrink-0" />
            <div className="flex-1"><Sk className="h-4 w-48 max-w-full" /><Sk className="mt-2 h-3 w-32" /></div>
            <Sk className="h-4 w-10" />
          </div>
        ))}
      </div>
    </section>
  );
}
