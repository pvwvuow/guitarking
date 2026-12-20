import { StatePage } from "@/components/gk/state-view";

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
