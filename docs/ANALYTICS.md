# آمار بازدید GuitarKing

آمارگیر حریم‌خصوصی‌محور: بدون کوکی، بدون فینگرپرینت، احترام به Do Not Track،
بازدید لوکال‌هاست شمرده نمی‌شود. تغییر صفحه‌های هشتگی (آهنگ/خواننده/تیونر…)
هم به‌عنوان بازدید شمرده می‌شود و صفحه‌های استاتیک سئو هم اسنیپت را دارند.

## فعال‌سازی (یکی کافی است)

در `src/lib/analytics.ts` یکی از این‌ها را پر کن و دوباره منتشر کن
(`build:pages` + پوش gh-pages):

1. **GoatCounter (پیشنهادی، رایگان)** — در https://www.goatcounter.com حساب
   بساز، کد سایت را انتخاب کن (مثلاً `guitarking`) و در `GOATCOUNTER_CODE`
   بگذار. داشبورد روزانه: `https://<code>.goatcounter.com/`
2. **Cloudflare Web Analytics** — در داشبورد کلودفلر ← Web Analytics ←
   Add a site، توکن beacon را در `CLOUDFLARE_ANALYTICS_TOKEN` بگذار.
   وقتی دامنه‌ی اختصاصی آمد، می‌شود بدون اسنیپت هم فعالش کرد.
3. **Umami Cloud** — در https://cloud.umami.is سایت را اضافه کن و
   Website ID را در `UMAMI_WEBSITE_ID` بگذار.

تا وقتی هر سه خالی‌اند هیچ اسکریپتی لود نمی‌شود و هیچ درخواستی نمی‌رود.
صفحه‌ی `#/stats` وضعیت و لینک داشبورد را نشان می‌دهد.
