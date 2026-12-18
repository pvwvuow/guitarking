# GuitarKing — چک‌لیست انتشار رسمی (Launch readiness)

آخرین به‌روزرسانی: ۲۰۲۶-۱۲-۱۸ (آدیت امنیت و زیرساخت)

## انجام‌شده در کد

### امنیت
- [x] CSP به‌صورت meta tag در `src/app/layout.tsx` (گیت‌هاب پیجز هدر نمی‌دهد):
      `default-src 'self'`، اسکریپت/استایل فقط self + inline لازم Next،
      فونت فقط Google Fonts و jsDelivr، مدیا فقط self + چهار هاست صوتی
      واقعی آهنگ‌ها، `object-src 'none'`، `base-uri 'self'`، `form-action 'self'`.
- [x] `referrer: strict-origin-when-cross-origin`.
- [x] XSS: متن ترانه/سرچ/ورودی کاربر همه با React رندر می‌شوند (escape خودکار).
      تنها `innerHTML` باقی‌مانده در مسیر درگ (`src/lib/library.ts`) به ساخت DOM
      تبدیل شد. `dangerouslySetInnerHTML` فقط برای اسکریپت ثابت تم و JSON-LD است.
- [x] لینک‌های خارجی `target="_blank"` همه `rel="noopener noreferrer"` دارند.
- [x] اسکن سکرت: هیچ `.env`، کلید، توکن یا پسوردی در ریپو نیست (چک ۲۰۲۶-۱۲-۱۸).
- [x] ایمپورت بکاپ localStorage اعتبارسنجی کامل دارد (`src/lib/user-db.ts`):
      سقف حجم، چک `app`، تایپ هر کلید، رد فایل نامعتبر.
- [x] محتوای مخلوط (mixed content) نیست؛ همه URLهای خارجی https هستند.
- [x] `public/.well-known/security.txt`.

### سئو و زیرساخت
- [x] `metadataBase`، canonical، robots meta، OG کامل با تصویر، Twitter card.
- [x] JSON-LD نوع WebSite.
- [x] `public/sitemap.xml` + خط Sitemap در `robots.txt`
      (فعلاً فقط ریشه؛ روتینگ هش `#/song/...` صفحه جدا ایندکس نمی‌شود).
- [x] `public/manifest.webmanifest` + theme-color روشن/تیره.
- [x] صفحه ۴۰۴ فارسی (`src/app/not-found.tsx` → `404.html` در خروجی استاتیک).
- [x] فاوآیکون SVG + apple-touch-icon.
- [x] preconnect فونت‌ها، `loading="lazy" decoding="async"` روی پوستر/آواتارها.
- [x] تصاویر WebP-in-SVG بهینه (اسکریپت `scripts/optimize-images.py` برای جدیدها).

## باقی‌مانده — دستی / نیازمند تصمیم محمد

- [ ] **دامنه رسمی**: guitarking.com و .ir هر دو گرفته شده‌اند؛ دامنه جایگزین
      انتخاب و خرید شود، بعد canonical/sitemap/OG روی دامنه جدید تنظیم شود.
- [ ] **هدرهای واقعی امنیتی**: روی GitHub Pages نمی‌شود
      `X-Frame-Options` / `frame-ancestors` (ضد کلیک‌جکینگ)، HSTS و
      `X-Content-Type-Options` گذاشت. راه‌حل: دامنه + Cloudflare (رایگان)
      جلوی پیجز، یا هاست واقعی. تا آن موقع کلیک‌جکینگ باز است (سایت
      استاتیک است و داده حساسی ندارد، ریسک پایین).
- [ ] **روتینگ بدون هش**: برای سئوی واقعی هر آهنگ باید URL واقعی داشته باشد
      (`/song/<slug>`)؛ نیازمند تولید صفحه استاتیک برای هر آهنگ یا سرور.
      بعد از آن sitemap کامل با همه آهنگ‌ها ساخته شود.
- [ ] **Supabase**: حساب ابری هنوز فعال نیست (کلید نیست)؛ داده کاربر فقط
      localStorage مرورگر خودش است. طرح جداول در `docs/DATABASE.md`.
      هنگام اتصال: RLS روی همه جدول‌ها، کلید anon فقط در فرانت،
      service-role هرگز در ریپو/فرانت.
- [ ] **آپلود آهنگ**: بخش آپلود موقتاً حذف شده؛ بک‌اند واقعی (سرور + صف
      پردازش + محدودیت حجم/نوع فایل + آنتی‌ویروس) قبل از برگرداندنش لازم است.
- [ ] **آنالیتیکس**: انتخاب شود (مثلاً Plausible/Umami خودمیزبان یا GA)؛
      با وصل شدنش باید CSP (`connect-src`/`script-src`) به‌روز شود.
- [ ] **حقوقی**: صفحه شرایط استفاده و حریم خصوصی؛ وضعیت حقوق ترانه/پوستر/صدا
      و کریت گیتارمن در فوتر هست ولی صفحه مستقل لازم است.
- [ ] **آدیت وابستگی‌ها**: `bun audit` در محیط فعلی 403 گرفت؛ روی سیستم
      محمد یا CI اجرا شود. وابستگی‌های بلااستفاده سنگین در package.json
      هستند ولی وارد باندل نمی‌شوند چون import نمی‌شوند:
      `@mdxeditor/editor`، `react-syntax-highlighter`، `next-auth`،
      `@prisma/client`/`prisma`، `z-ai-web-dev-sdk`، `react-markdown`،
      `@tanstack/react-table`، `framer-motion` — حذفشان با به‌روزرسانی
      bun.lock در یک کامیت جدا انجام شود.
- [ ] **کش**: GitHub Pages کش را خودش مدیریت می‌کند (۱۰ دقیقه)؛ کش بلندمدت
      assetهای هش‌دار با Cloudflare/هاست واقعی ممکن می‌شود.
- [ ] **مانیتورینگ**: خطای فرانت (Sentry یا مشابه) و آپتایم؛ با وصل شدنش
      CSP به‌روز شود.
- [ ] بکاپ دوره‌ای ریپو و داده‌ها قبل از لانچ رسمی.
