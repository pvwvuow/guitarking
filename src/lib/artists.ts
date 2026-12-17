/* ── پروفایل خواننده‌ها ─────────────────────────────────────────────
   Mohammad 2026-12-17: هر خواننده یک آواتار و یک بک‌گراند (ترجیحاً
   عکس کنسرت باکیفیت) — همون یک عکس پروفایل برای همه‌ی آهنگ‌هاش،
   نه بک‌گراند جدا برای هر آهنگ. فایل‌ها: public/artists/<slug>-*.jpg
   خواننده‌ی جدید؟ اول پروفایلش رو اینجا کامل کن، بعد آکورد جمع کن. */

export interface ArtistProfile {
  slug: string;
  en: string;
  avatar: string;
  background: string;
}

const p = (slug: string, en: string): ArtistProfile => ({
  slug,
  en,
  avatar: `artists/${slug}-avatar.svg`,
  background: `artists/${slug}-bg.svg`,
});

export const ARTIST_PROFILES: Record<string, ArtistProfile> = {
  "شروین حاجی‌پور": p("shervin-hajipour", "Shervin Hajipour"),
  "والایار": p("valayar", "Valayar"),
  "حمید عسکری": p("hamid-askari", "Hamid Askari"),
  "رامین بی باک": p("ramin-bibak", "Ramin Bibak"),
  "امین قباد": p("amin-ghobad", "Amin Ghobad"),
  "شادمهر عقیلی": p("shadmehr-aghili", "Shadmehr Aghili"),
  "محسن یگانه": p("mohsen-yeganeh", "Mohsen Yeganeh"),
  "گوگوش": p("googoosh", "Googoosh"),
  "داریوش": p("dariush", "Dariush"),
  "ابی": p("ebi", "Ebi"),
  "هایده": p("hayedeh", "Hayedeh"),
  "مهستی": p("mahasti", "Mahasti"),
  "ستار": p("sattar", "Sattar"),
  "معین": p("moein", "Moein"),
  "سیاوش قمیشی": p("siavash-ghomayshi", "Siavash Ghomayshi"),
  "لیلا فروهر": p("leila-forouhar", "Leila Forouhar"),
  "شهرام شب‌پره": p("shahram-shabpareh", "Shahram Shabpareh"),
  "اندی": p("andy", "Andy"),
  "کوروس": p("kouros", "Kouros"),
  "فرامرز اصلانی": p("faramarz-aslani", "Faramarz Aslani"),
  "حبیب": p("habib", "Habib"),
  "فرهاد مهراد": p("farhad-mehrad", "Farhad Mehrad"),
  "رضا صادقی": p("reza-sadeghi", "Reza Sadeghi"),
  "احسان خواجه‌امیری": p("ehsan-khajeh-amiri", "Ehsan Khajeh Amiri"),
  "علیرضا قربانی": p("alireza-ghorbani", "Alireza Ghorbani"),
  "همایون شجریان": p("homayoun-shajarian", "Homayoun Shajarian"),
  "محمدرضا شجریان": p("mohammadreza-shajarian", "Mohammad Reza Shajarian"),
  "بهنام بانی": p("behnam-bani", "Behnam Bani"),
  "علی یاسینی": p("ali-yasini", "Ali Yasini"),
  "آرون افشار": p("aron-afshar", "Aron Afshar"),
  "فرزاد فرزین": p("farzad-farzin", "Farzad Farzin"),
  "بابک جهانبخش": p("babak-jahanbakhsh", "Babak Jahanbakhsh"),
  "مهدی یراحی": p("mehdi-yarrahi", "Mehdi Yarrahi"),
  "روزبه بمانی": p("roozbeh-bemani", "Roozbeh Bemani"),
  "علی زند وکیلی": p("ali-zand-vakili", "Ali Zand Vakili"),
  "سینا سرلک": p("sina-sarlak", "Sina Sarlak"),
};

export const artistProfile = (name: string): ArtistProfile | undefined =>
  ARTIST_PROFILES[name];

/** song poster, or the artist's avatar when the song has no real poster */
export const songPoster = (song: { poster: string; artist: string }): string =>
  song.poster && song.poster !== "emblem.png"
    ? song.poster
    : (ARTIST_PROFILES[song.artist]?.avatar ?? song.poster);
