export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-black text-primary">۴۰۴</p>
      <h1 className="text-xl font-bold">این صفحه پیدا نشد</h1>
      <p className="text-sm text-muted-foreground">
        شاید آدرس اشتباه تایپ شده یا برگه جابه‌جا شده باشد.
      </p>
      <a
        href="./"
        className="rounded-full border border-primary/40 px-5 py-2 text-sm font-bold text-primary transition hover:bg-primary/10"
      >
        برگشت به گیتارکینگ
      </a>
    </main>
  );
}
