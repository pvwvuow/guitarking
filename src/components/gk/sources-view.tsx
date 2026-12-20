"use client";
/* منابع و حقوق — ذکر صادقانه‌ی همه‌ی منبع‌ها (Mohammad 2026-12-19) */
import { BookOpenCheck, ExternalLink, ShieldCheck } from "lucide-react";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";

const card = "rounded-3xl bg-foreground/[0.04] p-5 ring-1 ring-foreground/[0.08] backdrop-blur";
const pill = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15 backdrop-blur transition hover:ring-primary/60";

export function SourcesView() {
  const en = useEnNames();
  const items: [string, string, string, string][] = [
    ["پوستر و والپیپر خواننده‌ها", "Artist posters & wallpapers",
     "عکس‌ها روی سرور گیتارکینگ ذخیره نمی‌شوند؛ از سایت‌های موسیقی و منبع‌های عمومی اینترنت به‌صورت لینک مستقیم نمایش داده می‌شوند. حقوق هر عکس متعلق به صاحب آن (خواننده، ناشر یا عکاس) است و نمایش آن فقط برای معرفی همان آهنگ/خواننده است.",
     "Images are not stored on GuitarKing; they are hot-linked from music sites and public web sources. Rights belong to their owners (artist, label or photographer) and they are shown only to identify the song/artist."],
    ["فایل صوتی آهنگ‌ها", "Song audio",
     "فایل صوتی روی گیتارکینگ آپلود یا میزبانی نمی‌شود؛ پخش از لینک مستقیم سایت‌های موسیقی ایرانی انجام می‌شود تا کاربر هم‌زمان با آکورد، آهنگ را بشنود. حقوق آهنگ، اجرا و ضبط متعلق به خواننده و صاحبان اثر است.",
     "Audio is not uploaded or hosted here; playback streams from direct links on Iranian music sites so users can hear the song alongside its chords. Rights belong to the artists and rights holders."],
    ["متن ترانه‌ها", "Lyrics",
     "متن‌ها از منبع‌های عمومی اینترنت و آرشیوهای ترانه گردآوری و برای هم‌گام‌سازی با آکورد ویرایش می‌شوند. حقوق ترانه متعلق به ترانه‌سرا و صاحب اثر است.",
     "Lyrics are gathered from public web sources and lyric archives and edited for chord sync. Rights belong to the lyricists and rights holders."],
    ["آکوردها", "Chords",
     "بیشتر آکوردها با موتور تشخیص آکورد خود گیتارکینگ از روی صدای آهنگ نوشته و دستی بازبینی می‌شوند. بخشی از آرشیو قدیمی از کانال/آرشیو شخصی ما و بخشی با اجازه‌ی صاحب «گیتارمن» از آرشیو گیتارمن آمده و با همان اعتبار «گیتارمن» مشخص شده است.",
     "Most chords are written by GuitarKing's own chord-detection engine from the audio and reviewed by hand. Part of the old archive comes from our own channel/archive, and part from the GuitareMan archive with its owner's permission, credited as «گیتارمن»."],
    ["حریم خصوصی", "Privacy",
     "بدون حساب کاربری هیچ داده شخصی‌ای از تو ذخیره نمی‌شود؛ کتابخانه و تنظیمات فقط در مرورگر خودت است. با ساخت حساب، نام، ایمیل، رمز (فقط به‌صورت هش) و داده کتابخانه‌ات روی سرور ابری گیتارکینگ (Cloudflare) ذخیره می‌شود تا بین دستگاه‌ها همگام شود؛ به هیچ‌کس فروخته یا داده نمی‌شود. آمار بازدید با GoatCounter و بدون کوکی/ردیابی شخصی است. برای جلوگیری از حمله و اسپم، تلاش‌های ورود و ثبت‌نام (آی‌پی و ایمیل) در یک لاگ امنیتی روی سرور ثبت می‌شود و حداکثر ۲۴ ساعت نگه داشته می‌شود. حذف حساب و داده‌ها: از دکمه «درخواست حذف یا اصلاح» پایین همین صفحه درخواست بده (رمزت را هرگز ننویس)؛ بعد از تأیید مالکیت ایمیل، حساب و داده‌های ابری‌ات حذف می‌شود.",
     "Without an account no personal data is stored; your library and settings live only in your browser. With an account, your name, email, password (hashed only) and library data are stored on GuitarKing's cloud server (Cloudflare) to sync across devices; never sold or shared. Visit stats use GoatCounter with no cookies or personal tracking. To prevent attacks and spam, login/registration attempts (IP address and email) are kept in a server security log for at most 24 hours. Account/data deletion: use the “Removal / correction request” button below (never post your password); after email ownership is verified, your account and cloud data are deleted."],
    ["شرایط استفاده", "Terms of use",
     "گیتارکینگ رایگان و آموزشی است؛ آکوردها ممکن است خطا داشته باشند و مرجع نهایی گوش خودت است. استفاده تجاری از آرشیو یا بازنشر انبوه برگه‌ها بدون اجازه ممنوع است؛ ارجاع با نام گیتارکینگ و لینک صفحه آهنگ آزاد است.",
     "GuitarKing is free and educational; chords may contain errors and your own ear is the final reference. Commercial use of the archive or bulk republishing of sheets needs permission; attribution with the GuitarKing name and a link to the song page is welcome."],
    ["فونت‌ها و کتابخانه‌ها", "Fonts & libraries",
     "فونت وزیرمتن و گلزار (مجوز آزاد OFL)، موتور کوک pitchy (مجوز MIT) و آمارگیر GoatCounter (بدون کوکی و ردیابی شخصی).",
     "Vazirmatn and Gulzar fonts (OFL), the pitchy tuner engine (MIT), and GoatCounter analytics (no cookies or personal tracking)."],
  ];
  return (
    <section className="gk-view mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="flex items-center gap-2 text-2xl font-black">
        <BookOpenCheck className="h-7 w-7 text-primary" />
        {tx(en, "منابع و حقوق", "Sources & rights")}
      </h1>
      <p className="mt-2 leading-7 text-muted-foreground">
        {tx(en,
          "گیتارکینگ یک آرشیو آموزشی رایگان برای گیتاریست‌هاست. هر چیزی که اینجا می‌بینی از کجا آمده، صادقانه همین‌جا نوشته شده؛ مالکیت هیچ آهنگ، عکس یا ترانه‌ای ادعا نمی‌شود.",
          "GuitarKing is a free educational archive for guitarists. Where everything here comes from is stated honestly below; no ownership of any song, image or lyric is claimed.")}
      </p>
      <div className="mt-6 space-y-4">
        {items.map(([fa, enT, faB, enB]) => (
          <div key={enT} className={card}>
            <h2 className="font-black">{tx(en, fa, enT)}</h2>
            <p className="mt-2 leading-7 text-muted-foreground">{tx(en, faB, enB)}</p>
          </div>
        ))}
        <div className={card}>
          <h2 className="flex items-center gap-2 font-black">
            <ShieldCheck className="h-5 w-5 text-primary" />
            {tx(en, "صاحب اثر هستی؟", "Are you a rights holder?")}
          </h2>
          <p className="mt-2 leading-7 text-muted-foreground">
            {tx(en,
              "اگر صاحب حق یک آهنگ، عکس یا ترانه‌ای و می‌خواهی حذف یا اصلاح شود، فقط بگو؛ بدون بحث و در اولین فرصت حذفش می‌کنیم.",
              "If you own rights to a song, image or lyric and want it removed or corrected, just tell us; we will remove it promptly, no argument.")}
          </p>
          <a className={`${pill} mt-4`} href="https://github.com/pvwvuow/guitarking/issues" target="_blank" rel="noreferrer">
            {tx(en, "درخواست حذف یا اصلاح", "Removal / correction request")}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
