"use client";
/* EN mode UI text (Mohammad 2026-12-17): in EN mode every UI term,
   category, menu and option is English too — not only song/artist names.
   Usage: tx(en, "کتابخانه", "Library"). Lyrics/chord sheet text stays Persian. */
export function tx(en: boolean, fa: string, enText: string): string {
  return en ? enText : fa;
}
const GENRE_EN: Record<string, string> = {
  "همه": "All", "پاپ": "Pop", "سنتی": "Traditional", "راک": "Rock",
  "رپ": "Rap", "هیپ‌هاپ": "Hip-hop", "جاز": "Jazz", "کلاسیک": "Classical",
  "محلی": "Folk", "فولک": "Folk", "مذهبی": "Religious", "کودک": "Kids", "فیلم": "Film",
  "تلفیقی": "Fusion", "الکترونیک": "Electronic", "بلوز": "Blues",
};
export function genreEn(g: string): string { return GENRE_EN[g] ?? g; }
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
