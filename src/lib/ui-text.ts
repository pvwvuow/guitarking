"use client";
/* EN mode UI text (Mohammad 2026-12-17): in EN mode every UI term,
   category, menu and option is English too — not only song/artist names.
   Usage: tx(en, "کتابخانه", "Library"). Lyrics/chord sheet text stays Persian. */
export function tx(en: boolean, fa: string, enText: string): string {
  return en ? enText : fa;
}
/* Every genre label that can appear in the catalogue needs an English
   name here (Mohammad 2026-12-19: «سنتی» still showed in Persian in EN
   mode). Compound genres like «سنتی، تلفیقی» are split and each part is
   mapped, so a new combination never falls back to Persian. When a song
   with a brand-new genre is added, add its English name here too. */
const GENRE_EN: Record<string, string> = {
  "همه": "All", "پاپ": "Pop", "سنتی": "Traditional", "راک": "Rock",
  "رپ": "Rap", "هیپ‌هاپ": "Hip-hop", "هیپ هاپ": "Hip-hop", "جاز": "Jazz",
  "کلاسیک": "Classical", "محلی": "Folk", "فولک": "Folk", "مذهبی": "Religious",
  "کودک": "Kids", "کودکانه": "Kids", "فیلم": "Film", "تلفیقی": "Fusion",
  "الکترونیک": "Electronic", "بلوز": "Blues", "متال": "Metal", "پانک": "Punk",
  "کانتری": "Country", "رگی": "Reggae", "سول": "Soul", "آراندبی": "R&B",
  "آکوستیک": "Acoustic", "بی‌کلام": "Instrumental", "عاشقانه": "Romantic",
  "حماسی": "Epic", "عرفانی": "Mystical", "مقامی": "Maqami", "دستگاهی": "Dastgahi",
  "فلامنکو": "Flamenco", "لاتین": "Latin", "اپرا": "Opera", "سمفونیک": "Symphonic",
  "ارکسترال": "Orchestral", "زنده": "Live", "کاور": "Cover",
  "پاپ راک": "Pop rock", "راک اند رول": "Rock and roll",
};
export function genreEn(g: string): string {
  const whole = GENRE_EN[g.trim()];
  if (whole) return whole;
  return g.split(/[،,/&]|\s+و\s+/).map((p) => GENRE_EN[p.trim()] ?? p.trim()).join(", ");
}
const DATE_EN: Record<string, string> = {
  "امروز": "Today", "دیروز": "Yesterday", "این هفته": "This week",
  "۳ روز پیش": "3 days ago", "۲ هفته پیش": "2 weeks ago", "۳ هفته پیش": "3 weeks ago",
};
export function dateEn(d: string): string {
  if (DATE_EN[d]) return DATE_EN[d];
  /* «۲۶ آذر ۱۴۰۵» -> keep readable Finglish-ish: convert digits, keep month word mapped */
  const months: Record<string, string> = { "فروردین":"Farvardin","اردیبهشت":"Ordibehesht","خرداد":"Khordad","تیر":"Tir","مرداد":"Mordad","شهریور":"Shahrivar","مهر":"Mehr","آبان":"Aban","آذر":"Azar","دی":"Dey","بهمن":"Bahman","اسفند":"Esfand" };
  return d.replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
          .replace(/[؀-ۿ‌]+/g, (w) => months[w] ?? w);
}
