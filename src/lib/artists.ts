/* ── پروفایل خواننده‌ها ─────────────────────────────────────────────
   Mohammad 2026-12-17: هر خواننده یک آواتار و یک بک‌گراند (ترجیحاً
   عکس کنسرت باکیفیت) — همون یک عکس پروفایل برای همه‌ی آهنگ‌هاش،
   نه بک‌گراند جدا برای هر آهنگ. فایل‌ها: public/artists/<slug>-*.jpg
   خواننده‌ی جدید؟ اول پروفایلش رو اینجا کامل کن، بعد آکورد جمع کن. */

import { primaryArtist } from "./artist-credits";

export interface ArtistProfile {
  slug: string;
  en: string;
  avatar: string;
  background: string;
}

/* Root-relative asset URL: clean nested URLs (/song/<a>/<t>/,
   /artist/<slug>/) must not resolve posters/avatars relative to the
   page path (that 404s every image). Absolute/data/blob URLs pass. */
export const assetUrl = (path: string): string =>
  !path || /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(path) ? path : `/${path}`;

const p = (slug: string, en: string, bg?: string): ArtistProfile => ({
  slug,
  en,
  avatar: `/artists/${slug}-avatar.svg?v=3`,
  background: `/artists/${bg ?? `${slug}-bg`}.svg?v=3`,
});

/* split collaboration singer reusing the old combined credit's artwork
   until a solo profile photo exists (2026-12-23) */
const q = (slug: string, en: string, asset: string): ArtistProfile => ({
  slug,
  en,
  avatar: `/artists/${asset}-avatar.svg?v=3`,
  background: `/artists/${asset}-bg.svg?v=3`,
});

export const ARTIST_PROFILES: Record<string, ArtistProfile> = {
  "آرتا": p("arta", "Arta"),
  "کسری زاهدی": p("kasra-zahedi", "Kasra Zahedi"),
  "فرهاد": p("farhad", "Farhad"),
  "باران": p("baran", "Baran"),
  "یاسین ترکی": p("yasin-torki", "Yasin Torki"),
  "معین زد": p("moein-z", "Moein Z", "moein-z-bg-v2"),
  "آصف آریا": p("asef-aria", "Asef Aria"),
  "سوگند": p("sogand", "Sogand"),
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
  "سینا شعبانخانی": p("sina-shabankhani", "Sina Shabankhani"),
  "منصور": p("mansour", "Mansour"),
  "حسین توکلی": p("hossein-tavakoli", "Hossein Tavakoli"),
  "علی عبدالمالکی": p("ali-abdolmaleki", "Ali Abdolmaleki"),
  "ادی عطار": p("edi-attar", "Edi Attar"),
  "معین راهبر": p("moein-rahbar", "Moein Rahbar"),
  "امین بانی": p("amin-bani", "Amin Bani"),
  /* GuitareMan batch 4 (2026-12-18) */
  "مهدی بابادوست": p("mehdi-babadoust", "Mehdi Babadoost"),
  "حامد محضرنیا": p("hamed-mahzarnia", "Hamed Mahzarnia"),
  "حمید امینی": p("hamid-amini", "Hamid Amini"),
  "علیرضا مهدوی": p("alireza-mahdavi", "Alireza Mahdavi"),
  /* GuitareMan channel batch 1 (2026-12-18) */
  "رامین بی‌باک": p("ramin-bibak", "Ramin Bibak"),
  "سینا پارسیان": p("sina-parsian", "Sina Parsian"),
  "سارا نائینی": p("sara-naeini", "Sara Naeini"),
  "محمد ستایش": p("mohammad-setayesh", "Mohammad Setayesh"),
  "رضا عادلی": p("reza-adeli", "Reza Adeli"),
  "سجاد فلاحی": p("sajjad-fallahi", "Sajjad Fallahi"),
  "علی منتظری": p("ali-montazeri", "Ali Montazeri"),
  "علیرضا ادیب": p("alireza-adib", "Alireza Adib"),
  "فرهان صادقی": p("farhan-sadeghi", "Farhan Sadeghi"),
  "Mahsun Kırmızıgül": p("mahsun-kirmizigul", "Mahsun Kırmızıgül"),
  "عارف": p("aref", "Aref"),
  /* GuitareMan channel batch 2 (2026-12-18) */
  "Koray Avcı": p("koray-avci", "Koray Avcı"),
  "مانی رهنما": p("mani-rahnama", "Mani Rahnama"),
  "مسعود ابراهیم خانی": p("masoud-ebrahimkhani", "Masoud Ebrahimkhani"),
  "پیام شیاری": p("payam-shiari", "Payam Shiari"),
  "صاحب اسماعیلی": p("saheb-esmaeili", "Saheb Esmaeili"),
  "هوروش": p("hoorosh-band", "Hoorosh Band"),
  /* GuitareMan channel batch 3 (2026-12-18) */
  "مجید حسینی": p("majid-hosseini", "Majid Hosseini"),
  "میلاد معصومی": p("milad-masoumi", "Milad Masoumi"),
  "خسرو شکیبایی": p("khosro-shakibai", "Khosro Shakibai"),
  "مهیار فاضلی": p("mahyar-fazeli", "Mahyar Fazeli"),
  "فرهام": p("farham", "Farham"),
  "ساسی": p("sasy", "Sasy"),
  "پوریا ابراهیمی": p("pouria-ebrahimi", "Pouria Ebrahimi"),
  "اسفندیار": p("esfandiar", "Esfandiar"),
  /* GuitareMan channel batch 4 (2026-12-18) */
  "ساسی مانکن": p("sasy", "Sasy Mankan"),
  "امین حبیبی": p("amin-habibi", "Amin Habibi"),
  "محمد اصفهانی": p("mohammad-esfahani", "Mohammad Esfahani"),
  "محمد طاهر": p("mohammad-taher", "Mohammad Taher"),
  "مسعود صابری": p("masoud-saberi", "Masoud Saberi"),
  "ملانی": p("melanie", "Melanie"),
  "مهران فهمی": p("mehran-fahmi", "Mehran Fahmi"),
  "میلاد فرهودی": p("milad-farhoodi", "Milad Farhoudi"),
  "کیان دارات": p("kian-darat", "Kian Darat"),
  /* GuitareMan channel batch 5 (2026-12-18) */
  "آرش Ap": p("arash-ap", "Arash Ap"),
  "سیروان خسروی": p("sirvan-khosravi", "Sirvan Khosravi"),
  "شهاب رمضان": p("shahab-ramezan", "Shahab Ramezan"),
  "مجتبی کبیری": p("mojtaba-kabiri", "Mojtaba Kabiri"),
  "مجید خراطها": p("majid-kharatha", "Majid Kharatha"),
  "محسن ابطحی": p("mohsen-abtahi", "Mohsen Abtahi"),
  "محمدرضا هدایتی": p("mohammadreza-hedayati", "Mohammadreza Hedayati"),
  "مسیحا محسنی": p("masiha-mohseni", "Masiha Mohseni"),
  /* GuitareMan channel batch 6 (2026-12-18) */
  "گروه آریان": p("arian-band", "Arian Band"),
  "فتانه": p("fataneh", "Fataneh"),
  "محمدرضا مقدم": p("mohammadreza-moghaddam", "Mohammadreza Moghadam"),
  "مسعود سعیدی": p("masoud-saeedi", "Masoud Saeedi"),
  "بهنام صفوی": p("behnam-safavi", "Behnam Safavi"),
  /* GuitareMan channel batch 7 (2026-12-18) */
  "علیرضا بهلولی": p("alireza-bohlouli", "Alireza Bohlouli"),
  "شاهرخ": p("shahrokh", "Shahrokh"),
  "سامی بیگی": p("sami-beigi", "Sami Beigi", "sami-beigi-bg-v2"),
  "مجید رضوی": p("majid-razavi", "Majid Razavi"),
  "شهریار": p("shahriar", "Shahriar"),
  "امیر تاجیک": p("amir-tajik", "Amir Tajik"),
  "سعید شهروز": p("saeed-shahrouz", "Saeed Shahrouz"),
  /* GuitareMan channel batch 8 (2026-12-18) */
  "علی ارشدی": p("ali-arshadi", "Ali Arshadi"),
  "علیرضا روزگار": p("alireza-roozegar", "Alireza Roozegar"),
  "مهدی قدرتی": p("mehdi-ghodrati", "Mehdi Ghodrati"),
  "علیرضا قرایی‌منش": p("alireza-gharaei-manesh", "Alireza Gharaei Manesh"),
  "ناصر عبداللهی": p("naser-abdollahi", "Naser Abdollahi"),
  /* split collaboration singers (Mohammad 2026-12-23): each singer has
     their own category; artwork reuses the old combined credit's files */
  "کاروئل": q("karoel", "Karoel", "ramin-bibak-karoel"),
  "محمد اسماعیلی": q("mohammad-esmaeili", "Mohammad Esmaeili", "mohammad-esmaeili-hossein-taghizadeh"),
  "حسین تقی زاده": q("hossein-taghizadeh", "Hossein Taghizadeh", "mohammad-esmaeili-hossein-taghizadeh"),
  "Mustafa Ceceli": q("mustafa-ceceli", "Mustafa Ceceli", "mustafa-ceceli-cinare-melikzade"),
  "Cinare Melikzade": q("cinare-melikzade", "Cinare Melikzade", "mustafa-ceceli-cinare-melikzade"),
  "Erol Evgin": q("erol-evgin", "Erol Evgin", "erol-evgin-sila"),
  "Sıla": q("sila", "Sıla", "erol-evgin-sila"),
  "امین": q("amin", "Amin", "amin-va-omid"),
  "امید": q("omid", "Omid", "amin-va-omid"),
  "علیشمس": q("alishams", "Alishams", "alishams-milad-kiani"),
  "میلاد کیانی": q("milad-kiani", "Milad Kiani", "alishams-milad-kiani"),
  "آرمان امامی": q("arman-emami", "Arman Emami", "mehrzad-amirkhani-shahab-mozaffari-arman-emami"),
  "مهدی بابلوست": q("mehdi-babloust", "Mehdi Babloust", "mohammadreza-moghaddam-mehdi-babloust"),
};

export const artistProfile = (name: string): ArtistProfile | undefined =>
  ARTIST_PROFILES[name];

/** song poster, or the artist's avatar when the song has no real poster */
export const songPoster = (song: { poster: string; artist: string }): string =>
  assetUrl(
    song.poster && song.poster !== "emblem.svg"
      ? song.poster
      : (ARTIST_PROFILES[song.artist]?.avatar ??
        ARTIST_PROFILES[primaryArtist(song.artist)]?.avatar ??
        song.poster),
  );
