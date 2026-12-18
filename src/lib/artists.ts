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
  "کامران و هومن": p("kamran-hooman", "Kamran & Hooman"),
  "سون بند": p("seven-band", "Seven Band"),
  "پویا بیاتی": p("pouya-bayati", "Pouya Bayati"),
  "مرتضی اشرفی": p("morteza-ashrafi", "Morteza Ashrafi"),
  "محسن ابراهیم‌زاده": p("mohsen-ebrahimzadeh", "Mohsen Ebrahimzadeh"),
  "سینا درخشنده": p("sina-derakhshandeh", "Sina Derakhshandeh"),
  "سیامک عباسی": p("siamak-abbasi", "Siamak Abbasi"),
  "سحر": p("sahar", "Sahar"),
  "رضا یزدانی": p("reza-yazdani", "Reza Yazdani"),
  "حمید حامی": p("hamid-hami", "Hamid Hami"),
  "امیر عظیمی": p("amir-azimi", "Amir Azimi"),
  "افشین آذری": p("afshin-azari", "Afshin Azari"),
  "مازیار فلاحی": p("maziar-fallahi", "Maziar Fallahi"),
  "محسن چاوشی": p("mohsen-chavoshi", "Mohsen Chavoshi"),
  "محمد علیزاده": p("mohammad-alizadeh", "Mohammad Alizadeh"),
  "محمدرضا گلزار": p("mohammadreza-golzar", "Mohammadreza Golzar"),
  "مرتضی پاشایی": p("morteza-pashaei", "Morteza Pashaei"),
  "مهدی حسینی": p("mehdi-hosseini", "Mehdi Hosseini"),
  "مسعود صادقلو": p("masoud-sadeghloo", "Masoud Sadeghloo"),
  "مهدی احمدوند": p("mehdi-ahmadvand", "Mehdi Ahmadvand"),
  "مهدی جهانی": p("mehdi-jahani", "Mehdi Jahani"),
  "مهدی یغمایی": p("mehdi-yaghmaei", "Mehdi Yaghmaei"),
  "میثم ابراهیمی": p("meysam-ebrahimi", "Meysam Ebrahimi"),
  "ایهام": p("ehaam", "Ehaam"),
  "مسیح و آرش": p("masih-arash", "Masih & Arash"),
  "پازل بند": p("puzzle-band", "Puzzle Band"),
  "احمد سعیدی": p("ahmad-saeedi", "Ahmad Saeedi"),
  "ماهان بهرام خان": p("mahan-bahramkhan", "Mahan Bahramkhan"),
  "شایان شایگان": p("shayan-shayegan", "Shayan Shayegan"),
  "میلاد بابایی": p("milad-babaei", "Milad Babaei"),
  "هوروش بند": p("hoorosh-band", "Hoorosh Band"),
  "یوسف زمانی": p("yousef-zamani", "Yousef Zamani"),
  "محمد لطفی": p("mohammad-lotfi", "Mohammad Lotfi"),
  "سامان جلیلی": p("saman-jalili", "Saman Jalili"),
  "یوسف بهراد": p("yousef-behrad", "Yousef Behrad"),
  "رستاک": p("rastak", "Rastak"),
  "حامد میران": p("hamed-miran", "Hamed Miran"),
  "احمد صفایی": p("ahmad-safaei", "Ahmad Safaei"),
  "اشوان": p("ashvan", "Ashvan"),
  "امو بند": p("emo-band", "Emo Band"),
  "امیرعباس گلاب": p("amirabbas-golab", "Amirabbas Golab"),
  "امیرعلی بهادری": p("amirali-bahadori", "Amirali Bahadori"),
  "امین رستمی": p("amin-rostami", "Amin Rostami"),
  "امیر تتلو": p("amir-tataloo", "Amir Tataloo"),
  "حامد همایون": p("hamed-homayoun", "Hamed Homayoun"),
  "زانیار": p("zaniar", "Zaniar"),
  "علیرضا طلیسچی": p("alireza-talischi", "Alireza Talischi"),
  "فاطمه": p("fatemeh", "Fatemeh"),
  "ماکان بند": p("macan-band", "Macan Band"),
  "امیرعلی": p("amirali", "Amirali"),
  /* GuitareMan batch 1 (2026-12-18) */
  "فرشید ادهمی": p("farshid-adhami", "Farshid Adhami"),
  "علی لهراسبی": p("ali-lohrasbi", "Ali Lohrasbi"),
  "رضا بهرام": p("reza-bahram", "Reza Bahram"),
  "رضا شیری": p("reza-shiri", "Reza Shiri"),
  "گرشا رضایی": p("garsha-rezaei", "Garsha Rezaei"),
  "فرزاد فرخ": p("farzad-farrokh", "Farzad Farrokh"),
  "مهرزاد امیرخانی": p("mehrzad-amirkhani", "Mehrzad Amirkhani"),
  "بابک مافی": p("babak-mafi", "Babak Mafi"),
  "مسیح": p("masih", "Masih"),
  "عارف علیزاده": p("aref-alizadeh", "Aref Alizadeh"),
  "İlyas Yalçıntaş": p("ilyas-yalcintas", "İlyas Yalçıntaş"),
  "سالار عقیلی": p("salar-aghili", "Salar Aghili"),
  "حمید هیراد": p("hamid-hirad", "Hamid Hirad"),
  "سارن": p("saren", "Saren"),
  "هانی مجتهدی": p("hani-mojtahedi", "Hani Mojtahedi"),
  "امید افخم": p("omid-afkham", "Omid Afkham"),
  "فریدون آسرایی": p("fereydoun-asraei", "Fereydoun Asraei"),
  "نیما مسیحا": p("nima-masiha", "Nima Masiha"),
  "شهاب مظفری": p("shahab-mozaffari", "Shahab Mozaffari"),
  "علی هایپر": p("ali-hyper", "Ali Hyper"),
};

export const artistProfile = (name: string): ArtistProfile | undefined =>
  ARTIST_PROFILES[name];

/** song poster, or the artist's avatar when the song has no real poster */
export const songPoster = (song: { poster: string; artist: string }): string =>
  song.poster && song.poster !== "emblem.svg"
    ? song.poster
    : (ARTIST_PROFILES[song.artist]?.avatar ?? song.poster);
