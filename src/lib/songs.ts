/* Archive data — real songs with chord sheets.

   Reference source (مرجع): ahaang.com (رسانه آهنگ) — lyrics AND audio.
   Workflow for new songs:
     1. take the song file, run the GuitarKing engine on it (python/chord_detect.py)
     2. write the sheet with per-line timings (SheetSeg.t, seconds) so the
        on-page player can highlight the active line while it plays
     3. the audio file does NOT need to stay in the repo: remove it from
        public/demo and point `audio` at the source site (or drop `audio`
        — the player simply hides) — always keep `sourceRef` so the
        source is credited (با ذکر منبع).

   Only engine-analyzed sheets live here. The old editorial placeholder
   sheets were removed on 1 Nov 2026: their chords and lyrics were never
   verified against a real source (e.g. «بهت قول میدم» showed Em–C–G–D,
   the real loop is Em–D–C–B). A new song needs a verified source. */

import { TELEGRAM_SONGS, TELEGRAM_EN } from "./telegram-songs";
import { GUITAREMAN_SONGS, GUITAREMAN_EN } from "./guitareman-songs";
import { resolveSlug } from "./slug-aliases";
export interface SheetSeg {
  chord: string;
  text: string;
  /** start time in seconds — enables play-along highlighting */
  t?: number;
}
export interface SheetSection {
  label: string;
  lines: SheetSeg[][];
}
export interface BotSection {
  label: string;
  time: string;
  chords: string[];
}
/* artist avatar/background: src/lib/artists.ts (one profile per singer) */
/** English display names for the song-page header (Mohammad 2026-12-17) */
export const EN_NAMES: Record<string, { title: string; artist: string }> = {
  "cheshmaye-iruni-arta": { title: "Cheshmaye Iruni", artist: "Arta" },
  "deli-bia-masih-arash": { title: "Deli Bia", artist: "Masih & Arash" },
  "andoohe-khazan-ehaam": { title: "Andoohe Khazan", artist: "Ehaam" },
  "shahre-door-man-kasra-zahedi-farhad": { title: "Shahre Door Man", artist: "Kasra Zahedi & Farhad" },
  "almas-baran": { title: "Almas", artist: "Baran" },
  "eshgh-hamineh-baran": { title: "Eshgh Hamineh", artist: "Baran" },
  "mosalas-baran": { title: "Mosalas", artist: "Baran" },
  "atish-baran": { title: "Atish", artist: "Baran" },
  "yeki-baran": { title: "Yeki", artist: "Baran" },
  "avale-hafteh-baran": { title: "Avale Hafteh", artist: "Baran" },
  "shabihe-to-baran": { title: "Shabihe To", artist: "Baran" },
  "sargardoon-baran": { title: "Sargardoon", artist: "Baran" },
  "niaz-baran": { title: "Niaz", artist: "Baran" },
  "plan-b-yasin-torki": { title: "Plan B", artist: "Yasin Torki" },
  "joone-baba-ali-zand-vakili": { title: "Joone Baba", artist: "Ali Zand Vakili" },
  "akhare-paeez-puzzle-band": { title: "Akhare Paeez", artist: "Puzzle Band" },
  "dokhtare-khoob-majid-razavi": { title: "Dokhtare Khoob", artist: "Majid Razavi" },
  "to-baladi-mano-sami-beigi": { title: "To Baladi Mano", artist: "Sami Beigi" },
  "chape-sineh-mohammad-lotfi": { title: "Chape Sineh", artist: "Mohammad Lotfi" },
  "delam-tange-moein-z": { title: "Delam Tange", artist: "Moein Z" },
  "zakhme-khatereha-reza-bahram": { title: "Zakhme Khatereha", artist: "Reza Bahram" },
  "khoone-madarbozorghe-masih-arash-ap": { title: "Khoone Madarbozorghe", artist: "Masih & Arash" },
  "donyaye-dige-asef-aria": { title: "Donyaye Dige", artist: "Asef Aria" },
  "zemestan-alireza-ghorbani": { title: "Zemestan", artist: "Alireza Ghorbani" },
  "farari-sogand": { title: "Farari", artist: "Sogand" },
  "atre-moohat-babak-jahanbakhsh": { title: "Atre Moohat", artist: "Babak Jahanbakhsh" },
  "ghame-paeez-siavash-ghomayshi": { title: "Ghame Paeez", artist: "Siavash Ghomayshi" },
  "vali-man-shervin-hajipour": { title: "Vali Man", artist: "Shervin Hajipour" },
  "bazi-valayar": { title: "Bazi", artist: "Valayar" },
  "taghas-hamid-askari": { title: "Taghas", artist: "Hamid Askari" },
  "sad-gozashtam-ramin-bibak": { title: "Sad Gozashtam", artist: "Ramin Bibak" },
  "koo-beheshtemoon-amin-ghobad": { title: "Koo Beheshtemoon", artist: "Amin Ghobad" },
  "dehati-shadmehr-aghili": { title: "Dehati", artist: "Shadmehr Aghili" },
  "taghdir-shadmehr-aghili": { title: "Taghdir", artist: "Shadmehr Aghili" },
  "adat-shadmehr-aghili": { title: "Adat", artist: "Shadmehr Aghili" },
  "nashkan-delamo-mohsen-yeganeh": { title: "Nashkan Delamo", artist: "Mohsen Yeganeh" },
  "sokoot-mohsen-yeganeh": { title: "Sokoot", artist: "Mohsen Yeganeh" },
  "behet-ghol-midam-mohsen-yeganeh": { title: "Behet Ghol Midam", artist: "Mohsen Yeganeh" },
  "man-amadeh-am-googoosh": { title: "Man Amadeh Am", artist: "Googoosh" },
  "do-panjereh-googoosh": { title: "Do Panjereh", artist: "Googoosh" },
  "pol-googoosh": { title: "Pol", artist: "Googoosh" },
  "gol-e-baroon-zadeh-dariush": { title: "Gol E Baroon Zadeh", artist: "Dariush" },
  "booy-e-gandom-dariush": { title: "Booy E Gandom", artist: "Dariush" },
  "cheshm-e-man-dariush": { title: "Cheshm E Man", artist: "Dariush" },
  "khalij-e-fars-ebi": { title: "Khalij E Fars", artist: "Ebi" },
  "setareha-ye-sorbi-ebi": { title: "Setareha Ye Sorbi", artist: "Ebi" },
  "ghesse-ye-eshgh-ebi": { title: "Ghesse Ye Eshgh", artist: "Ebi" },
  "soghati-hayedeh": { title: "Soghati", artist: "Hayedeh" },
  "roozha-ye-roshan-hayedeh": { title: "Roozha Ye Roshan", artist: "Hayedeh" },
  "bahar-bahar-hayedeh": { title: "Bahar Bahar", artist: "Hayedeh" },
  "bia-benevisim-mahasti": { title: "Bia Benevisim", artist: "Mahasti" },
  "goldoon-e-atlasi-mahasti": { title: "Goldoon E Atlasi", artist: "Mahasti" },
  "taghat-mahasti": { title: "Taghat", artist: "Mahasti" },
  "shazdeh-khanoom-sattar": { title: "Shazdeh Khanoom", artist: "Sattar" },
  "gol-e-pooneh-sattar": { title: "Gol E Pooneh", artist: "Sattar" },
  "hamsafar-sattar": { title: "Hamsafar", artist: "Sattar" },
  "kaftar-e-kakol-besar-moein": { title: "Kaftar E Kakol Besar", artist: "Moein" },
  "khalegh-moein": { title: "Khalegh", artist: "Moein" },
  "bahaneh-moein": { title: "Bahaneh", artist: "Moein" },
  "panjereh-siavash-ghomayshi": { title: "Panjereh", artist: "Siavash Ghomayshi" },
  "jazireh-siavash-ghomayshi": { title: "Jazireh", artist: "Siavash Ghomayshi" },
  "yadegari-siavash-ghomayshi": { title: "Yadegari", artist: "Siavash Ghomayshi" },
  "del-ey-del-leila-forouhar": { title: "Del Ey Del", artist: "Leila Forouhar" },
  "bahaneh-leila-forouhar": { title: "Bahaneh", artist: "Leila Forouhar" },
  "neshooni-leila-forouhar": { title: "Neshooni", artist: "Leila Forouhar" },
  "diar-shahram-shabpareh": { title: "Diar", artist: "Shahram Shabpareh" },
  "mosafer-shahram-shabpareh": { title: "Mosafer", artist: "Shahram Shabpareh" },
  "golab-shahram-shabpareh": { title: "Golab", artist: "Shahram Shabpareh" },
  "tavallod-andy": { title: "Tavallod", artist: "Andy" },
  "salam-e-asheghooneh-andy": { title: "Salam E Asheghooneh", artist: "Andy" },
  "khodahafez-andy": { title: "Khodahafez", artist: "Andy" },
  "naz-nakon-kouros": { title: "Naz Nakon", artist: "Kouros" },
  "yasaman-kouros": { title: "Yasaman", artist: "Kouros" },
  "dokhtare-hamsayeh-kouros": { title: "Dokhtare Hamsayeh", artist: "Kouros" },
  "age-ye-rooz-beri-safar-faramarz-aslani": { title: "Age Ye Rooz Beri Safar", artist: "Faramarz Aslani" },
  "ahoo-ye-vahshi-faramarz-aslani": { title: "Ahoo Ye Vahshi", artist: "Faramarz Aslani" },
  "del-asireh-faramarz-aslani": { title: "Del Asireh", artist: "Faramarz Aslani" },
  "mard-e-tanha-ye-shab-habib": { title: "Mard E Tanha Ye Shab", artist: "Habib" },
  "madar-habib": { title: "Madar", artist: "Habib" },
  "kharchangha-ye-mordabi-habib": { title: "Kharchangha Ye Mordabi", artist: "Habib" },
  "jomeh-farhad-mehrad": { title: "Jomeh", artist: "Farhad Mehrad" },
  "mard-e-tanha-farhad-mehrad": { title: "Mard E Tanha", artist: "Farhad Mehrad" },
  "gonjeshkak-e-ashi-mashi-farhad-mehrad": { title: "Gonjeshkak E Ashi Mashi", artist: "Farhad Mehrad" },
  "vaysa-donya-reza-sadeghi": { title: "Vaysa Donya", artist: "Reza Sadeghi" },
  "meshki-rang-e-eshghe-reza-sadeghi": { title: "Meshki Rang E Eshghe", artist: "Reza Sadeghi" },
  "mamnoonam-reza-sadeghi": { title: "Mamnoonam", artist: "Reza Sadeghi" },
  "salam-e-akhar-ehsan-khajeh-amiri": { title: "Salam E Akhar", artist: "Ehsan Khajeh Amiri" },
  "nabordeh-ranj-ehsan-khajeh-amiri": { title: "Nabordeh Ranj", artist: "Ehsan Khajeh Amiri" },
  "bara-ye-akharin-bar-ehsan-khajeh-amiri": { title: "Bara Ye Akharin Bar", artist: "Ehsan Khajeh Amiri" },
  "madar-e-sefr-darajeh-alireza-ghorbani": { title: "Madar E Sefr Darajeh", artist: "Alireza Ghorbani" },
  "khial-e-khosh-alireza-ghorbani": { title: "Khial E Khosh", artist: "Alireza Ghorbani" },
  "shab-e-dahom-alireza-ghorbani": { title: "Shab E Dahom", artist: "Alireza Ghorbani" },
  "chera-rafti-homayoun-shajarian": { title: "Chera Rafti", artist: "Homayoun Shajarian" },
  "havaye-geryeh-homayoun-shajarian": { title: "Havaye Geryeh", artist: "Homayoun Shajarian" },
  "iran-e-man-homayoun-shajarian": { title: "Iran E Man", artist: "Homayoun Shajarian" },
  "morgh-e-sahar-mohammadreza-shajarian": { title: "Morgh-e Sahar", artist: "Mohammad Reza Shajarian" },
  "bebaar-ey-baaroon-mohammadreza-shajarian": { title: "Bebaar Ey Baaroon", artist: "Mohammad Reza Shajarian" },
  "iran-ey-saraye-omid-mohammadreza-shajarian": { title: "Iran Ey Saraye Omid", artist: "Mohammad Reza Shajarian" },
  "ghors-e-ghamar-behnam-bani": { title: "Ghors-e Ghamar", artist: "Behnam Bani" },
  "akhmato-va-kon-behnam-bani": { title: "Akhmato Va Kon", artist: "Behnam Bani" },
  "hame-ye-donyam-behnam-bani": { title: "Hame-ye Donyam", artist: "Behnam Bani" },
  "cheraghooni-ali-yasini": { title: "Cheraghooni", artist: "Ali Yasini" },
  "har-ja-ye-shahr-ali-yasini": { title: "Har Ja-ye Shahr", artist: "Ali Yasini" },
  "jang-ali-yasini": { title: "Jang", artist: "Ali Yasini" },
  "janam-bash-aron-afshar": { title: "Janam Bash", artist: "Aron Afshar" },
  "shab-e-royayi-aron-afshar": { title: "Shab-e Royayi", artist: "Aron Afshar" },
  "tabib-e-maher-aron-afshar": { title: "Tabib-e Maher", artist: "Aron Afshar" },
  "asheghaneh-farzad-farzin": { title: "Asheghaneh", artist: "Farzad Farzin" },
  "mankan-farzad-farzin": { title: "Mankan", artist: "Farzad Farzin" },
  "dooriet-farzad-farzin": { title: "Dooriet", artist: "Farzad Farzin" },
  "man-o-baroon-babak-jahanbakhsh": { title: "Man o Baroon", artist: "Babak Jahanbakhsh" },
  "eghrar-babak-jahanbakhsh": { title: "Eghrar", artist: "Babak Jahanbakhsh" },
  "dooset-daram-babak-jahanbakhsh": { title: "Dooset Daram", artist: "Babak Jahanbakhsh" },
  "emperatoor-mehdi-yarrahi": { title: "Emperatoor", artist: "Mehdi Yarrahi" },
  "mesl-e-mojasameh-mehdi-yarrahi": { title: "Mesl-e Mojasameh", artist: "Mehdi Yarrahi" },
  "ashoob-mehdi-yarrahi": { title: "Ashoob", artist: "Mehdi Yarrahi" },
  "esmet-ke-miad-roozbeh-bemani": { title: "Esmet Ke Miad", artist: "Roozbeh Bemani" },
  "bi-to-boodan-roozbeh-bemani": { title: "Bi To Boodan", artist: "Roozbeh Bemani" },
  "mikham-bebakhsham-khodamo-roozbeh-bemani": { title: "Mikham Bebakhsham Khodamo", artist: "Roozbeh Bemani" },
  "lalaei-ali-zand-vakili": { title: "Lalaei", artist: "Ali Zand Vakili" },
  "be-sooye-to-ali-zand-vakili": { title: "Be Sooye To", artist: "Ali Zand Vakili" },
  "daman-keshan-ali-zand-vakili": { title: "Daman Keshan", artist: "Ali Zand Vakili" },
  "yar-e-ghadimi-sina-sarlak": { title: "Yar-e Ghadimi", artist: "Sina Sarlak" },
  "khaneh-sina-sarlak": { title: "Khaneh", artist: "Sina Sarlak" },
  "bekhand-refigh-sina-sarlak": { title: "Bekhand Refigh", artist: "Sina Sarlak" },
};
Object.assign(EN_NAMES, TELEGRAM_EN, GUITAREMAN_EN);
export interface SongEntry {
  slug: string;
  title: string;
  artist: string;
  /** singer categories when the credit names several singers;
      derived from the credit in artist-credits.ts when absent */
  artists?: string[];
  genre: "پاپ" | "راک" | "فولک" | "سنتی، تلفیقی" | "رپ";
  dateFa: string;
  isNew?: boolean;
  key: string;
  tempo?: number;
  difficulty: "آسان" | "متوسط" | "سخت";
  poster: string;
  source: "bot" | "editorial";
  description: string;
  /** audio for the on-page play-along player (local path or external URL) */
  audio?: string;
  /** source site credited on the song page (با ذکر منبع) */
  sourceRef?: { name: string; url: string };
  /** sheet credit shown under the sheet (e.g. «گیتارمن» archive sheets) */
  credit?: { name: string; url?: string; profile?: string };
  /** lyric texts are the official ones (not layout samples) */
  officialLyrics?: boolean;
  sections: SheetSection[];
  bot?: {
    duration?: string;
    tempo: number;
    key: string;
    confidence: number;
    sections: BotSection[];
  };
}

export const SONGS: SongEntry[] = [
{
 "slug": "cheshmaye-iruni-arta",
 "title": "چشمای ایرونی",
 "artist": "آرتا",
 "genre": "رپ",
 "dateFa": "۵ دی ۱۴۰۵",
 "isNew": true,
 "key": "Dm",
 "tempo": 99,
 "difficulty": "آسان",
 "poster": "posters/cheshmaye-iruni-arta.svg",
 "source": "bot",
 "audio": "https://dl.gisomusic.com/Music/1405/10/05/Arta%20-%20Cheshmaye%20Iruni%20-%20128.mp3",
 "sourceRef": {
  "name": "گیسوموزیک (gisomusic.com)",
  "url": "https://gisomusic.com/آرتا-چشمای-ایرونی/"
 },
 "officialLyrics": false,
 "description": "«چشمای ایرونی» آرتا (منتشرشده ۵ دی ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۴۶ سگمنت، quality=deep) و نتیجه با چک متقابل کروما و باس برای هر سگمنت و هر ضرب سنجیده شد. متن دقیق را محمد داده و روی صدای خواننده هم‌تراز شده؛ هر تکرار همخوان جدا نوشته شده. گام ر مینور و تمپو ۹۹ است؛ چرخهٔ اصلی Gm و Dm است (هر کدام دو میزان) و آکورد A به‌عنوان دومینانت در گذر تک‌ضرب پیش از Dm و در بند پایانی می‌آید. گذر حدود ثانیهٔ ۳۸ تا ۴۳ نامطمئن است و Gm نوشته شده؛ فایل صوتی از گیسوموزیک آمده (با ذکر منبع) و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 5.18,
      "ct": 5.18
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 9.91,
      "ct": 9.91
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 14.07,
      "ct": 14.07
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 19.41,
      "ct": 19.41
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "فکرامو می‌خونی با اون چشمای ایرونی",
      "t": 20.0,
      "w": [
       20.0,
       20.8,
       21.36,
       22.18,
       22.28,
       23.18
      ],
      "ct": 19.41,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "گیرم انداختی می‌دونی انداختی می‌دونی",
      "t": 23.84,
      "w": [
       23.84,
       24.76,
       25.66,
       26.28,
       28.08
      ],
      "ct": 24.17
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تا late night بیرونیم با هم ورسامو می‌خونیم",
      "t": 28.76,
      "w": [
       28.76,
       29.48,
       29.72,
       30.36,
       31.02,
       31.7,
       31.82,
       32.72
      ],
      "ct": 28.91
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نگاه عین ماه می‌مونی Oh no ای وای",
      "t": 33.58,
      "w": [
       33.58,
       34.28,
       34.5,
       34.72,
       35.62,
       35.94,
       36.26,
       36.86
      ],
      "ct": 33.67
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "خودمون دوتا just رو همه فوبیا",
      "t": 38.18,
      "w": [
       38.18,
       38.94,
       39.38,
       39.74,
       39.86,
       40.14
      ],
      "ct": 38.43
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "سانتامونیکا بودیم تو هتل کالیفرنیا",
      "t": 40.64,
      "w": [
       40.64,
       41.5,
       41.8,
       41.92,
       42.2
      ],
      "ct": 38.43,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بودی loyal آرتا بهت قول داد",
      "t": 42.98,
      "w": [
       42.98,
       43.68,
       44.32,
       44.55,
       44.9,
       45.1
      ],
      "ct": 43.19
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "که دلش پیش تو می‌مونه اَ این‌ور دنیا",
      "t": 45.3,
      "w": [
       45.3,
       45.46,
       45.78,
       45.98,
       46.2,
       46.7,
       46.94,
       47.3
      ],
      "ct": 43.19,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "اوکی‌ام من طوریم نی Summer و santorini",
      "t": 47.76,
      "w": [
       47.76,
       48.36,
       48.48,
       48.8,
       49.1,
       49.54,
       49.64
      ],
      "ct": 47.95
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "یکم باهم بیرونیم ما برنامه شبا چیدی",
      "t": 50.34,
      "w": [
       50.34,
       50.72,
       50.98,
       51.42,
       51.56,
       51.96,
       52.3
      ],
      "ct": 47.95,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "الکی بعد چند وقت گیر نده همو دیدیم",
      "t": 52.62,
      "w": [
       52.62,
       53.18,
       53.46,
       53.6,
       53.76,
       54.1,
       54.36,
       54.68
      ],
      "ct": 52.69
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "اگه بیبی شب تولدت می‌خوای لمبورگینی",
      "t": 55.06,
      "w": [
       55.06,
       55.28,
       55.74,
       55.9,
       56.52,
       56.96
      ],
      "ct": 52.69,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "هیچیو جدی نمی‌گیریم واسه ماها جوک",
      "t": 57.48,
      "w": [
       57.48,
       57.94,
       58.24,
       58.88,
       59.16,
       59.32
      ],
      "ct": 57.45
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "هیترا نقطه می‌شن وقتی می‌ریم بالا",
      "t": 59.74,
      "w": [
       59.74,
       60.36,
       60.66,
       60.96,
       61.26,
       61.52
      ],
      "ct": 57.45,
      "carry": true
     },
     {
      "chord": "A",
      "text": "برج",
      "t": 61.82,
      "w": [
       61.82
      ],
      "ct": 61.63,
      "one": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "جوینتم تو فِندی‌بَگته با سِت لاکا تو",
      "t": 62.16,
      "w": [
       62.16,
       62.56,
       62.68,
       63.34,
       63.42,
       63.74,
       64.05
      ],
      "ct": 62.18
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "می‌زنم زیرش یادم بره همه کاراتو",
      "t": 64.38,
      "w": [
       64.38,
       65.08,
       65.3,
       65.62,
       66.02,
       66.32
      ],
      "ct": 62.18,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بیداریم ما تا صبح خامه رو میز کارپاچیو",
      "t": 66.76,
      "w": [
       66.76,
       67.46,
       67.58,
       67.82,
       68.02,
       68.36,
       68.48,
       68.66
      ],
      "ct": 66.94
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "با همه پلیرم با تو آماتور",
      "t": 69.36,
      "w": [
       69.36,
       69.88,
       70.14,
       70.78,
       70.88,
       71.2
      ],
      "ct": 66.94,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "کافی نی می‌دی بهم هرچی هم اون ماچاتو",
      "t": 71.6,
      "w": [
       71.6,
       72.1,
       72.3,
       72.48,
       72.96,
       73.16,
       73.32,
       73.44
      ],
      "ct": 71.7
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا این همه‌ی مکس خالی کن پاساژو",
      "t": 73.96,
      "w": [
       73.96,
       74.54,
       74.76,
       74.98,
       75.34,
       75.64,
       75.82
      ],
      "ct": 71.7,
      "carry": true
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 75.88,
      "ct": 75.88
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "فکرامو می‌خونی با اون چشمای",
      "t": 77.28,
      "w": [
       77.28,
       77.84,
       78.4,
       79.22,
       79.3
      ],
      "ct": 75.88,
      "carry": true
     },
     {
      "chord": "Dm",
      "text": "ایرونی",
      "t": 80.2,
      "w": [
       80.2
      ],
      "ct": 79.97
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "گیرم انداختی می‌دونی انداختی می‌دونی",
      "t": 80.92,
      "w": [
       80.92,
       81.78,
       82.68,
       83.34,
       85.1
      ],
      "ct": 79.97,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تا late night بیرونیم با هم ورسامو می‌خونیم",
      "t": 85.84,
      "w": [
       85.84,
       86.52,
       86.78,
       87.38,
       88.06,
       88.72,
       88.86,
       89.8
      ],
      "ct": 85.96
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نگاه عین ماه می‌مونی Oh no ای وای",
      "t": 90.64,
      "w": [
       90.64,
       91.32,
       91.6,
       91.88,
       92.7,
       93.0,
       93.7,
       94.02
      ],
      "ct": 90.7
     }
    ]
   ]
  },
  {
   "label": "بند پایانی",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "درنیار",
      "t": 94.22,
      "w": [
       94.22
      ],
      "ct": 90.7,
      "carry": true
     },
     {
      "chord": "Gm",
      "text": "گردنبدتو اگه کاری کردم من خُل",
      "t": 95.36,
      "w": [
       95.36,
       96.86,
       97.42,
       97.76,
       98.48,
       98.86
      ],
      "ct": 94.88
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "نزدم فکر رفتن",
      "t": 99.32,
      "w": [
       99.32,
       99.88,
       100.18
      ],
      "ct": 94.88,
      "carry": true
     },
     {
      "chord": "Dm",
      "text": "سر تو می‌ری برگرد",
      "t": 100.92,
      "w": [
       100.92,
       101.26,
       101.52,
       102.46
      ],
      "ct": 100.22
     },
     {
      "chord": "A",
      "text": "سر صبح",
      "t": 103.4,
      "w": [
       103.4,
       103.66
      ],
      "ct": 102.61
     }
    ],
    [
     {
      "chord": "A",
      "text": "اَ همه گذشتم",
      "t": 103.9,
      "w": [
       103.9,
       104.06,
       104.64
      ],
      "ct": 102.61,
      "carry": true
     },
     {
      "chord": "Gm",
      "text": "سر تو نگیر خودتو از من تهشو",
      "t": 105.56,
      "w": [
       105.56,
       106.02,
       106.24,
       106.78,
       107.26,
       107.7,
       107.92
      ],
      "ct": 104.98
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بدم به تو این قلبم",
      "t": 108.72,
      "w": [
       108.72,
       109.0,
       109.22,
       109.44,
       109.66
      ],
      "ct": 104.98,
      "carry": true
     },
     {
      "chord": "Dm",
      "text": "کمه بیا عمرمم بقیه‌ش برا تو",
      "t": 110.32,
      "w": [
       110.32,
       110.88,
       111.48,
       111.98,
       112.8,
       113.32
      ],
      "ct": 109.71
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "—",
      "t": 114.47,
      "ct": 114.47
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 118.03,
      "ct": 118.03
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 123.95,
      "ct": 123.95
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 128.13,
      "ct": 128.13
     }
    ]
   ]
  }
 ]
},
 {
  "slug": "deli-bia-masih-arash",
  "title": "دلی بیا",
  "artist": "مسیح و آرش",
  "genre": "پاپ",
  "dateFa": "۶ دی ۱۴۰۵",
  "isNew": true,
  "key": "Am",
  "tempo": 86,
  "difficulty": "آسان",
  "poster": "posters/deli-bia-masih-arash.svg",
  "source": "bot",
  "audio": "https://dl.musicdel.ir/Music/1405/10/Masih%20Arash%20AP-Deli%20Bia-musicdel.ir-128.mp3",
  "sourceRef": {
   "name": "موزیکدل (musicdel.ir)",
   "url": "https://musicdel.ir/single-tracks/675089/"
  },
  "officialLyrics": true,
  "description": "«دلی بیا» مسیح و آرش AP (ترانه و موزیک: مسیح و آرش AP، تنظیم: مسعود جهانی و رض بیت، منتشرشده ۶ دی ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۶۳ سگمنت، quality=deep)، متن منتشرشده روی صدای خواننده هم‌تراز شد و نتیجه با چک متقابل کروما و باس برای هر سگمنت و هر ضرب سنجیده شد. گام لا مینور و تمپو ۸۶ است؛ چرخهٔ اصلی Am و Em و F است و در پایان مصرع همخوان آکورد E به‌عنوان دومینانت می‌آید. هر تکرار همخوان جدا تحلیل و نوشته شده، آکورد تک‌ضرب و پایان مصرع روی همان خط آمده و متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "F/A",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 2.856,
       "ct": 2.856
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 8.452,
       "ct": 8.452
      },
      {
       "chord": "F",
       "text": "—",
       "t": 14.025,
       "ct": 14.025
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 19.598,
       "ct": 19.598
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "یعنی دلتو میاد یه بغل ندی",
       "t": 24.5,
       "w": [
        24.5,
        25.66,
        26.24,
        27.0,
        27.4,
        27.84
       ],
       "ct": 19.598,
       "carry": true
      },
      {
       "chord": "F",
       "text": "بیای پیشم اینجا",
       "t": 28.22,
       "w": [
        28.22,
        28.58,
        29.24
       ],
       "ct": 27.98
      }
     ],
     [
      {
       "chord": "F",
       "text": "سرمو نازش کنی دیگه",
       "t": 30.0,
       "w": [
        30.0,
        31.36,
        31.86,
        32.38
       ],
       "ct": 27.98,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "ولت نمیکنم این بار",
       "t": 33.2,
       "w": [
        33.2,
        33.7,
        34.74,
        35.02
       ],
       "ct": 33.553
      }
     ],
     [
      {
       "chord": "Em",
       "text": "این روزا",
       "t": 35.4,
       "w": [
        35.4,
        35.82
       ],
       "ct": 33.553,
       "carry": true
      },
      {
       "chord": "F",
       "text": "گریه‌هام ارزونه هیشکی",
       "t": 36.32,
       "w": [
        36.32,
        37.18,
        38.26
       ],
       "ct": 36.339
      },
      {
       "chord": "Em",
       "text": "حالمو نمیدونه",
       "t": 38.96,
       "w": [
        38.96,
        39.76
       ],
       "ct": 39.126
      }
     ],
     [
      {
       "chord": "Em",
       "text": "یه تورو دارم نرو",
       "t": 41.04,
       "w": [
        41.04,
        41.52,
        41.82,
        42.2
       ],
       "ct": 39.126,
       "carry": true
      },
      {
       "chord": "Dm",
       "text": "از این خونه",
       "t": 42.48,
       "w": [
        42.48,
        42.84,
        43.14
       ],
       "ct": 41.935
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 43.328,
       "ct": 43.328
      }
     ],
     [
      {
       "chord": "Am",
       "text": "خیلیا دلمو سوزوندن خیلیا اومدن و نموندن",
       "t": 46.12,
       "w": [
        46.12,
        46.96,
        47.58,
        48.64,
        49.82,
        50.42,
        50.52
       ],
       "ct": 45.418
      }
     ],
     [
      {
       "chord": "Em",
       "text": "من به یه تو دلخوش موندم فقط آخر داستانو نخوندم",
       "t": 51.64,
       "w": [
        51.64,
        52.14,
        52.46,
        52.64,
        52.76,
        53.48,
        54.18,
        55.06,
        55.44,
        56.1
       ],
       "ct": 51.688
      }
     ],
     [
      {
       "chord": "F",
       "text": "یکی بیاد بگه بهم من برای چی نموندم هنوز",
       "t": 56.94,
       "w": [
        56.94,
        58.18,
        58.56,
        58.94,
        59.6,
        60.48,
        61.1,
        61.6,
        62.46
       ],
       "ct": 57.284
      },
      {
       "chord": "Em",
       "text": "قلبم",
       "t": 63.12,
       "w": [
        63.12
       ],
       "ct": 62.856,
       "one": true
      },
      {
       "chord": "F",
       "text": "—",
       "t": 63.205,
       "ct": 63.205
      },
      {
       "chord": "Em/G",
       "text": "—",
       "t": 64.25,
       "ct": 64.25,
       "one": true
      },
      {
       "chord": "Am",
       "text": "میگه",
       "t": 65.04,
       "w": [
        65.04
       ],
       "ct": 64.598
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "تو یه قدم دلی بیا بقیشو من جون میدم",
       "t": 65.84,
       "w": [
        65.84,
        66.38,
        66.62,
        67.0,
        67.7,
        68.26,
        69.96,
        70.22,
        70.6
       ],
       "ct": 64.598,
       "carry": true
      }
     ],
     [
      {
       "chord": "Am",
       "text": "برای",
       "t": 71.1,
       "w": [
        71.1
       ],
       "ct": 64.598,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "دوست دارم تو نمیدونی چیا دیدم",
       "t": 72.26,
       "w": [
        72.26,
        72.9,
        73.54,
        73.84,
        75.38,
        76.2
       ],
       "ct": 71.239
      }
     ],
     [
      {
       "chord": "F",
       "text": "هرجور بلدی تو بیا خودمو بام تنها نکن",
       "t": 76.96,
       "w": [
        76.96,
        77.84,
        78.58,
        78.84,
        79.38,
        80.7,
        81.18,
        81.7
       ],
       "ct": 76.812
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اگه منو قلبی میخوای جا من",
       "t": 82.58,
       "w": [
        82.58,
        83.36,
        83.98,
        84.56,
        85.24,
        85.7
       ],
       "ct": 82.384
      },
      {
       "chord": "E",
       "text": "عکسامو",
       "t": 85.86,
       "w": [
        85.86
       ],
       "ct": 86.239
      },
      {
       "chord": "Em",
       "text": "نگاه",
       "t": 86.72,
       "w": [
        86.72
       ],
       "ct": 86.936
      },
      {
       "chord": "E",
       "text": "نکن",
       "t": 87.34,
       "w": [
        87.34
       ],
       "ct": 87.632,
       "one": true
      }
     ],
     [
      {
       "chord": "Am",
       "text": "تو یه قدم دلی بیا بقیشو من جون میدم",
       "t": 88.22,
       "w": [
        88.22,
        88.7,
        88.94,
        89.32,
        89.88,
        90.44,
        92.22,
        92.6,
        92.94
       ],
       "ct": 87.98
      }
     ],
     [
      {
       "chord": "Em",
       "text": "برای دوست دارم تو نمیدونی چیا دیدم",
       "t": 93.62,
       "w": [
        93.62,
        94.54,
        95.02,
        95.6,
        96.0,
        97.66,
        98.22
       ],
       "ct": 93.553
      }
     ],
     [
      {
       "chord": "F",
       "text": "هرجور بلدی تو بیا خودمو بام تنها نکن",
       "t": 99.04,
       "w": [
        99.04,
        100.16,
        100.76,
        101.0,
        101.58,
        103.04,
        103.5,
        103.96
       ],
       "ct": 99.149
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اگه منو قلبی میخوای جا من عکسامو نگاه نکن",
       "t": 104.78,
       "w": [
        104.78,
        105.66,
        106.12,
        106.7,
        107.3,
        107.96,
        108.14,
        108.94,
        109.52
       ],
       "ct": 104.722
      }
     ]
    ]
   },
   {
    "label": "میان‌نواز",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "—",
       "t": 110.295,
       "ct": 110.295
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 115.891,
       "ct": 115.891
      },
      {
       "chord": "F",
       "text": "—",
       "t": 121.464,
       "ct": 121.464
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 127.036,
       "ct": 127.036
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "شبای قبل",
       "t": 131.56,
       "w": [
        131.56,
        132.46
       ],
       "ct": 127.036,
       "carry": true
      },
      {
       "chord": "Am",
       "text": "و بعدم فرق داره",
       "t": 132.94,
       "w": [
        132.94,
        133.1,
        133.7,
        134.2
       ],
       "ct": 132.632
      }
     ],
     [
      {
       "chord": "Am",
       "text": "دلم یه دنیا با تو حرف داره",
       "t": 134.72,
       "w": [
        134.72,
        135.14,
        135.36,
        135.8,
        136.24,
        136.42,
        136.92
       ],
       "ct": 132.632,
       "carry": true
      }
     ],
     [
      {
       "chord": "Am",
       "text": "بیا یه جوری",
       "t": 137.52,
       "w": [
        137.52,
        137.9,
        138.12
       ],
       "ct": 132.632,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "عشقمون حیفه",
       "t": 138.68,
       "w": [
        138.68,
        139.7
       ],
       "ct": 138.205
      }
     ],
     [
      {
       "chord": "Em",
       "text": "ته این دلخوری چی شد",
       "t": 140.3,
       "w": [
        140.3,
        140.66,
        140.88,
        141.64,
        142.04
       ],
       "ct": 138.205,
       "carry": true
      },
      {
       "chord": "F",
       "text": "آخه",
       "t": 142.6,
       "w": [
        142.6
       ],
       "ct": 142.385
      }
     ],
     [
      {
       "chord": "F",
       "text": "یه کم به خودت و به خودم فکر کن",
       "t": 143.04,
       "w": [
        143.04,
        144.76,
        144.9,
        145.0,
        145.4,
        145.6,
        145.78,
        146.24,
        146.7
       ],
       "ct": 142.385,
       "carry": true
      }
     ],
     [
      {
       "chord": "F",
       "text": "یه مدل دیگه شو برا عشقت خب",
       "t": 146.94,
       "w": [
        146.94,
        147.24,
        147.62,
        148.06,
        148.24,
        148.74,
        149.24
       ],
       "ct": 142.385,
       "carry": true
      }
     ],
     [
      {
       "chord": "Em",
       "text": "من این نوشته‌ها همه رو حفظم",
       "t": 149.76,
       "w": [
        149.76,
        150.3,
        150.52,
        151.38,
        151.74,
        151.88
       ],
       "ct": 149.374
      }
     ],
     [
      {
       "chord": "Em",
       "text": "خودم میدونم تهش چی میشه خب",
       "t": 152.5,
       "w": [
        152.5,
        153.04,
        153.74,
        154.32,
        154.58,
        154.98
       ],
       "ct": 149.374,
       "carry": true
      }
     ],
     [
      {
       "chord": "Em",
       "text": "هنوز قلبم میگه",
       "t": 157.72,
       "w": [
        157.72,
        158.96,
        160.08
       ],
       "ct": 149.374,
       "carry": true
      }
     ]
    ]
   },
   {
    "label": "همخوان پایانی",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "تو یه قدم دلی بیا بقیشو من جون میدم",
       "t": 160.86,
       "w": [
        160.86,
        161.28,
        161.52,
        161.82,
        162.64,
        163.24,
        164.82,
        165.1,
        165.46
       ],
       "ct": 160.589
      }
     ],
     [
      {
       "chord": "Em",
       "text": "برای دوست دارم تو نمیدونی چیا دیدم",
       "t": 166.18,
       "w": [
        166.18,
        167.14,
        167.78,
        168.56,
        168.78,
        170.26,
        171.08
       ],
       "ct": 166.116
      }
     ],
     [
      {
       "chord": "F",
       "text": "هرجور بلدی تو بیا خودمو بام تنها نکن",
       "t": 171.78,
       "w": [
        171.78,
        172.74,
        173.5,
        173.76,
        174.36,
        175.62,
        176.1,
        176.58
       ],
       "ct": 171.688
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اگه منو قلبی میخوای جا من",
       "t": 177.5,
       "w": [
        177.5,
        178.24,
        178.78,
        179.46,
        180.2,
        180.56
       ],
       "ct": 177.261
      },
      {
       "chord": "E",
       "text": "عکسامو نگاه",
       "t": 180.74,
       "w": [
        180.74,
        181.5
       ],
       "ct": 180.419
      },
      {
       "chord": "Em",
       "text": "نکن",
       "t": 182.2,
       "w": [
        182.2
       ],
       "ct": 182.161
      },
      {
       "chord": "E",
       "text": "—",
       "t": 182.509,
       "ct": 182.509,
       "one": true
      }
     ],
     [
      {
       "chord": "Am",
       "text": "تو یه قدم دلی بیا بقیشو من جون میدم",
       "t": 183.24,
       "w": [
        183.24,
        183.58,
        183.82,
        184.2,
        184.76,
        185.34,
        187.14,
        187.5,
        187.82
       ],
       "ct": 182.857
      }
     ],
     [
      {
       "chord": "Em",
       "text": "برای دوست دارم تو نمیدونی چیا دیدم",
       "t": 188.5,
       "w": [
        188.5,
        189.44,
        189.92,
        190.48,
        190.9,
        192.56,
        193.08
       ],
       "ct": 188.453
      }
     ],
     [
      {
       "chord": "F",
       "text": "هرجور بلدی تو بیا خودمو بام تنها نکن",
       "t": 193.92,
       "w": [
        193.92,
        195.04,
        195.64,
        195.88,
        196.46,
        197.92,
        198.4,
        198.84
       ],
       "ct": 194.026
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اگه منو قلبی میخوای جا من عکسامو نگاه",
       "t": 199.68,
       "w": [
        199.68,
        200.56,
        201.02,
        201.58,
        202.26,
        202.86,
        203.02,
        203.78
       ],
       "ct": 199.599
      },
      {
       "chord": "Am",
       "text": "نکن",
       "t": 204.42,
       "w": [
        204.42
       ],
       "ct": 204.173
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "—",
       "t": 210.768,
       "ct": 210.768
      },
      {
       "chord": "F",
       "text": "—",
       "t": 216.34,
       "ct": 216.34
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "andoohe-khazan-ehaam",
  "title": "اندوه خزان",
  "artist": "ایهام",
  "genre": "سنتی، تلفیقی",
  "dateFa": "۶ دی ۱۴۰۵",
  "isNew": true,
  "key": "C#m",
  "tempo": 123,
  "difficulty": "متوسط",
  "poster": "posters/andoohe-khazan-ehaam.svg",
  "source": "bot",
  "audio": "https://dl.musicdel.ir/Music/1405/10/Ehaam-Andoohe%20Khazan-musicdel.ir-128.mp3",
  "sourceRef": {
   "name": "موزیکدل (musicdel.ir)",
   "url": "https://musicdel.ir/single-tracks/675168/"
  },
  "officialLyrics": true,
  "description": "«اندوه خزان» گروه ایهام (منتشرشده ۶ دی ۱۴۰۵، ترانه احسان افشاری، آهنگ و تنظیم محمد زرنوش)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۷۲ سگمنت، quality=deep)، متن منتشرشده با هم‌ترازی کلمات روی صدای خواننده نشست و نتیجه با چک متقابل کروما و باس برای هر سگمنت سنجیده شد. گام دو دیز مینور و تمپو ۱۲۳ است؛ اینترو و میان‌نواز با چرخهٔ C#m و E و Amaj7 و G# می‌چرخند، همخوان C#m و F#m7 و B7 دارد و بند دوم Amaj7 و G#m و B و F#m7. هر تکرار جدا تحلیل و نوشته شده، آکورد پایان مصرع روی همان خط آمده و متن و فایل صوتی از موزیکدل آمده (با ذکر منبع) و با متن گیسوموزیک هم چک شده؛ گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "E",
       "text": "—",
       "t": 6.223,
       "ct": 6.223
      },
      {
       "chord": "Amaj7",
       "text": "—",
       "t": 10.077,
       "ct": 10.077
      },
      {
       "chord": "G#",
       "text": "—",
       "t": 14.071,
       "ct": 14.071
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 18.065,
       "ct": 18.065
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "امروز هم گذشت و تو",
       "t": 19.16,
       "w": [
        19.16,
        20.52,
        20.88,
        22.34,
        22.48
       ],
       "ct": 18.065,
       "carry": true
      },
      {
       "chord": "B",
       "text": "اما",
       "t": 22.64,
       "w": [
        22.64
       ],
       "ct": 22.198
      },
      {
       "chord": "C#m",
       "text": "نیامدی",
       "t": 23.32,
       "w": [
        23.32
       ],
       "ct": 24.149
      },
      {
       "chord": "A",
       "text": "—",
       "t": 25.983,
       "ct": 25.983
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "ای موج غم به دیدن",
       "t": 30.0,
       "w": [
        30.0,
        31.28,
        32.0,
        32.88,
        33.24
       ],
       "ct": 29.652
      },
      {
       "chord": "B",
       "text": "دریا",
       "t": 34.76,
       "w": [
        34.76
       ],
       "ct": 34.087
      },
      {
       "chord": "F#",
       "text": "نیامدی",
       "t": 37.08,
       "w": [
        37.08
       ],
       "ct": 37.431
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 41.076,
       "ct": 41.076
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "دور از هوای عشق تو می‌سوختم",
       "t": 45.72,
       "w": [
        45.72,
        47.12,
        47.34,
        48.42,
        48.9,
        49.52
       ],
       "ct": 41.076,
       "carry": true
      },
      {
       "chord": "F#m",
       "text": "برات",
       "t": 51.76,
       "w": [
        51.76
       ],
       "ct": 41.076,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 54.335,
       "ct": 54.335
      }
     ],
     [
      {
       "chord": "F#",
       "text": "فهمیدی و برای",
       "t": 58.34,
       "w": [
        58.34,
        59.74,
        60.02
       ],
       "ct": 58.096
      },
      {
       "chord": "F#m",
       "text": "تماشا نیامدی",
       "t": 61.06,
       "w": [
        61.06,
        62.66
       ],
       "ct": 60.093
      }
     ]
    ]
   },
   {
    "label": "میان‌نواز",
    "lines": [
     [
      {
       "chord": "C#m7",
       "text": "—",
       "t": 66.177,
       "ct": 66.177
      },
      {
       "chord": "B",
       "text": "—",
       "t": 70.078,
       "ct": 70.078
      },
      {
       "chord": "Amaj7",
       "text": "—",
       "t": 74.072,
       "ct": 74.072
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 77.926,
       "ct": 77.926
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "فریاد بی‌صدای",
       "t": 81.74,
       "w": [
        81.74,
        83.14
       ],
       "ct": 77.926,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "زمان",
       "t": 85.18,
       "w": [
        85.18
       ],
       "ct": 77.926,
       "carry": true
      },
      {
       "chord": "F#m7",
       "text": "است فاصله",
       "t": 86.54,
       "w": [
        86.54,
        87.44
       ],
       "ct": 86.007
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "اندوه",
       "t": 88.48,
       "w": [
        88.48
       ],
       "ct": 86.007,
       "carry": true
      },
      {
       "chord": "B7",
       "text": "بعد ظهر خزان",
       "t": 91.12,
       "w": [
        91.12,
        92.14,
        93.16
       ],
       "ct": 90.349
      },
      {
       "chord": "C#m",
       "text": "است فاصله",
       "t": 94.3,
       "w": [
        94.3,
        95.26
       ],
       "ct": 94.087
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "اندازه‌ی",
       "t": 96.72,
       "w": [
        96.72
       ],
       "ct": 94.087,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "تمام جهان است",
       "t": 99.26,
       "w": [
        99.26,
        101.16,
        102.58
       ],
       "ct": 94.087,
       "carry": true
      },
      {
       "chord": "F#m7",
       "text": "عشق من",
       "t": 103.22,
       "w": [
        103.22,
        104.02
       ],
       "ct": 102.075
      }
     ],
     [
      {
       "chord": "B7",
       "text": "اندازه‌ی تمام جهان",
       "t": 106.36,
       "w": [
        106.36,
        107.76,
        109.16
       ],
       "ct": 106.046
      },
      {
       "chord": "C#m",
       "text": "است فاصله",
       "t": 110.58,
       "w": [
        110.58,
        111.18
       ],
       "ct": 110.179
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "Amaj7",
       "text": "در امتداد این شب",
       "t": 113.32,
       "w": [
        113.32,
        114.42,
        116.26,
        116.92
       ],
       "ct": 113.891
      },
      {
       "chord": "G#m",
       "text": "برگشت ناپذیر",
       "t": 118.34,
       "w": [
        118.34,
        119.92
       ],
       "ct": 118.143
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "جا ماندم",
       "t": 121.2,
       "w": [
        121.2,
        123.06
       ],
       "ct": 118.143,
       "carry": true
      },
      {
       "chord": "B",
       "text": "از مسیر دست",
       "t": 123.42,
       "w": [
        123.42,
        124.04,
        125.9
       ],
       "ct": 122.091
      },
      {
       "chord": "F#m7",
       "text": "مرا بگیر",
       "t": 127.32,
       "w": [
        127.32,
        127.78
       ],
       "ct": 126.061
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "تنها",
       "t": 129.86,
       "w": [
        129.86
       ],
       "ct": 126.061,
       "carry": true
      },
      {
       "chord": "Amaj7",
       "text": "تویی دلیل نفس‌های",
       "t": 130.64,
       "w": [
        130.64,
        131.6,
        133.12
       ],
       "ct": 130.31
      },
      {
       "chord": "G#m7",
       "text": "آخرم",
       "t": 135.2,
       "w": [
        135.2
       ],
       "ct": 134.072
      }
     ],
     [
      {
       "chord": "G#m7",
       "text": "ای نیم",
       "t": 137.24,
       "w": [
        137.24,
        138.9
       ],
       "ct": 134.072,
       "carry": true
      },
      {
       "chord": "B",
       "text": "دیگرم دست",
       "t": 139.68,
       "w": [
        139.68,
        140.88
       ],
       "ct": 138.066
      },
      {
       "chord": "F#m7",
       "text": "مرا بگیر",
       "t": 143.32,
       "w": [
        143.32,
        143.76
       ],
       "ct": 142.083
      }
     ]
    ]
   },
   {
    "label": "میان‌نواز دوم",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "—",
       "t": 146.077,
       "ct": 146.077
      },
      {
       "chord": "E",
       "text": "—",
       "t": 154.064,
       "ct": 154.064
      },
      {
       "chord": "Amaj7",
       "text": "—",
       "t": 157.826,
       "ct": 157.826
      },
      {
       "chord": "G#",
       "text": "—",
       "t": 161.82,
       "ct": 161.82
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 166.185,
       "ct": 166.185
      },
      {
       "chord": "E",
       "text": "—",
       "t": 170.063,
       "ct": 170.063
      },
      {
       "chord": "Amaj7",
       "text": "—",
       "t": 174.057,
       "ct": 174.057
      },
      {
       "chord": "G#",
       "text": "—",
       "t": 178.074,
       "ct": 178.074
      }
     ]
    ]
   },
   {
    "label": "بریج",
    "lines": [
     [
      {
       "chord": "G#",
       "text": "یک روز می‌رسد",
       "t": 180.66,
       "w": [
        180.66,
        181.06,
        183.04
       ],
       "ct": 178.074,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "دل و",
       "t": 185.69,
       "w": [
        185.69,
        186.31
       ],
       "ct": 182.068
      },
      {
       "chord": "C#m/B",
       "text": "دین",
       "t": 186.45,
       "w": [
        186.45
       ],
       "ct": 186.085
      },
      {
       "chord": "Amaj7",
       "text": "می‌رسد",
       "t": 190.35,
       "w": [
        190.35
       ],
       "ct": 190.079
      },
      {
       "chord": "Amaj7",
       "text": "به هم",
       "t": 192.93,
       "w": [
        192.93,
        193.94
       ],
       "ct": 190.079,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 194.096,
       "ct": 194.096
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "دیوارهای",
       "t": 197.28,
       "w": [
        197.28
       ],
       "ct": 194.096,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "شک و یقین",
       "t": 200.84,
       "w": [
        200.84,
        201.3,
        201.42
       ],
       "ct": 194.096,
       "carry": true
      },
      {
       "chord": "C#m/B",
       "text": "—",
       "t": 202.083,
       "ct": 202.083
      },
      {
       "chord": "A",
       "text": "می‌رسد به هم",
       "t": 206.91,
       "w": [
        206.91,
        208.77,
        208.99
       ],
       "ct": 206.077
      }
     ],
     [
      {
       "chord": "F#",
       "text": "یک روز می‌رسد که به هم",
       "t": 211.9,
       "w": [
        211.9,
        213.3,
        214.7,
        215.74,
        216.04,
        216.26
       ],
       "ct": 210.071
      },
      {
       "chord": "F#m7",
       "text": "می‌رسیم",
       "t": 217.98,
       "w": [
        217.98
       ],
       "ct": 216.062
      },
      {
       "chord": "F#m7",
       "text": "ما",
       "t": 220.2,
       "w": [
        220.2
       ],
       "ct": 216.062,
       "carry": true
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "روزی که آسمان",
       "t": 224.2,
       "w": [
        224.2,
        225.6,
        226.34
       ],
       "ct": 222.076
      },
      {
       "chord": "F#",
       "text": "زمین",
       "t": 227.26,
       "w": [
        227.26
       ],
       "ct": 226.093
      },
      {
       "chord": "F#",
       "text": "می‌رسند به هم",
       "t": 231.19,
       "w": [
        231.19,
        233.12,
        233.42
       ],
       "ct": 226.093,
       "carry": true
      }
     ]
    ]
   },
   {
    "label": "همخوان پایانی",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "فریاد بی‌صدای",
       "t": 239.74,
       "w": [
        239.74,
        241.14
       ],
       "ct": 234.057,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "زمان",
       "t": 243.18,
       "w": [
        243.18
       ],
       "ct": 234.057,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "است",
       "t": 244.56,
       "w": [
        244.56
       ],
       "ct": 234.057,
       "carry": true
      },
      {
       "chord": "F#m",
       "text": "فاصله",
       "t": 245.44,
       "w": [
        245.44
       ],
       "ct": 244.32
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "اندوه",
       "t": 246.44,
       "w": [
        246.44
       ],
       "ct": 244.32,
       "carry": true
      },
      {
       "chord": "B",
       "text": "بعد ظهر خزان",
       "t": 249.12,
       "w": [
        249.12,
        250.02,
        251.16
       ],
       "ct": 248.337
      },
      {
       "chord": "C#m",
       "text": "است فاصله",
       "t": 252.08,
       "w": [
        252.08,
        253.26
       ],
       "ct": 252.076
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "اندازه‌ی",
       "t": 254.9,
       "w": [
        254.9
       ],
       "ct": 252.076,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "تمام جهان است",
       "t": 257.26,
       "w": [
        257.26,
        258.94,
        260.58
       ],
       "ct": 252.076,
       "carry": true
      },
      {
       "chord": "F#m",
       "text": "عشق من",
       "t": 261.22,
       "w": [
        261.22,
        262.02
       ],
       "ct": 260.087
      }
     ],
     [
      {
       "chord": "B7",
       "text": "اندازه‌ی",
       "t": 263.94,
       "w": [
        263.94
       ],
       "ct": 264.057
      },
      {
       "chord": "B7",
       "text": "تمام جهان",
       "t": 266.18,
       "w": [
        266.18,
        267.18
       ],
       "ct": 264.057,
       "carry": true
      },
      {
       "chord": "C#m",
       "text": "است فاصله",
       "t": 268.58,
       "w": [
        268.58,
        269.2
       ],
       "ct": 268.167
      }
     ]
    ]
   },
   {
    "label": "بند دوم پایانی",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "در",
       "t": 270.62,
       "w": [
        270.62
       ],
       "ct": 268.167,
       "carry": true
      },
      {
       "chord": "Amaj7",
       "text": "امتداد این شب برگشت",
       "t": 272.38,
       "w": [
        272.38,
        274.26,
        274.9,
        275.68
       ],
       "ct": 271.882
      },
      {
       "chord": "G#m",
       "text": "ناپذیر",
       "t": 277.92,
       "w": [
        277.92
       ],
       "ct": 276.225
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "جا ماندم",
       "t": 279.98,
       "w": [
        279.98,
        280.7
       ],
       "ct": 276.225,
       "carry": true
      },
      {
       "chord": "B",
       "text": "از مسیر دست",
       "t": 281.44,
       "w": [
        281.44,
        282.02,
        283.92
       ],
       "ct": 280.073
      },
      {
       "chord": "F#m7",
       "text": "مرا بگیر",
       "t": 285.32,
       "w": [
        285.32,
        285.78
       ],
       "ct": 284.073
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "تنها",
       "t": 287.88,
       "w": [
        287.88
       ],
       "ct": 284.073,
       "carry": true
      },
      {
       "chord": "Amaj7",
       "text": "تویی دلیل نفس‌های",
       "t": 288.64,
       "w": [
        288.64,
        289.6,
        291.14
       ],
       "ct": 287.997
      },
      {
       "chord": "G#m",
       "text": "آخرم",
       "t": 294.0,
       "w": [
        294.0
       ],
       "ct": 292.061
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "ای نیم",
       "t": 295.96,
       "w": [
        295.96,
        297.08
       ],
       "ct": 292.061,
       "carry": true
      },
      {
       "chord": "B",
       "text": "دیگرم دست",
       "t": 297.7,
       "w": [
        297.7,
        299.24
       ],
       "ct": 296.054
      },
      {
       "chord": "F#m",
       "text": "مرا بگیر",
       "t": 301.32,
       "w": [
        301.32,
        301.8
       ],
       "ct": 300.071
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "—",
       "t": 304.065,
       "ct": 304.065
      },
      {
       "chord": "C#m/B",
       "text": "—",
       "t": 308.059,
       "ct": 308.059
      },
      {
       "chord": "Amaj7",
       "text": "—",
       "t": 312.076,
       "ct": 312.076
      },
      {
       "chord": "G#",
       "text": "—",
       "t": 316.093,
       "ct": 316.093
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 319.855,
       "ct": 319.855
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "shahre-door-man-kasra-zahedi-farhad",
  "title": "شهر دور من",
  "artist": "کسری زاهدی و فرهاد",
  "genre": "پاپ",
  "dateFa": "۶ دی ۱۴۰۵",
  "isNew": true,
  "key": "Fm",
  "tempo": 129,
  "difficulty": "متوسط",
  "poster": "posters/shahre-door-man-kasra-zahedi-farhad.svg",
  "source": "bot",
  "audio": "https://dl.musicdel.ir/Music/1405/10/Kasra%20Zahedi%20Farhad-Shahre%20Door%20Man-musicdel.ir-128.mp3",
  "sourceRef": {
   "name": "موزیکدل (musicdel.ir)",
   "url": "https://musicdel.ir/single-tracks/674112/"
  },
  "officialLyrics": true,
  "description": "«شهر دور من» کسری زاهدی و فرهاد (منتشرشده ۴ دی ۱۴۰۵)؛ فرهاد خوانندهٔ هوش مصنوعیِ ساختهٔ هومن خشنودی است و ترانه و آهنگ هم از خود اوست. کل آهنگ با موتور عمیق ChordNet شنیده شد (۶۳ سگمنت، quality=deep)، متن منتشرشده روی صدای خواننده هم‌تراز شد و نتیجه با چک متقابل کروما و باس برای هر سگمنت سنجیده شد. گام فا مینور و تمپو ۱۲۹ است؛ همخوان با چرخهٔ Fm و Eb و Bbm و Eb و C می‌چرخد و اینترو و اوترو Fm و Eb و Db و C7 دارند. هر تکرار جدا تحلیل و نوشته شده، آکورد تک‌ضرب و پایان مصرع روی همان خط آمده و متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 2.577,
       "ct": 2.577
      },
      {
       "chord": "Db",
       "text": "—",
       "t": 6.2,
       "ct": 6.2
      },
      {
       "chord": "C7",
       "text": "—",
       "t": 9.822,
       "ct": 9.822
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 13.468,
       "ct": 13.468
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "ای راه",
       "t": 20.04,
       "w": [
        20.04,
        21.44
       ],
       "ct": 13.468,
       "carry": true
      },
      {
       "chord": "Eb",
       "text": "نرفته",
       "t": 22.42,
       "w": [
        22.42
       ],
       "ct": 22.593,
       "one": true
      },
      {
       "chord": "Db",
       "text": "من",
       "t": 23.98,
       "w": [
        23.98
       ],
       "ct": 23.081
      },
      {
       "chord": "Fm",
       "text": "ای",
       "t": 24.5,
       "w": [
        24.5
       ],
       "ct": 24.381
      },
      {
       "chord": "Fm",
       "text": "ماه خفته من",
       "t": 26.86,
       "w": [
        26.86,
        28.04,
        29.4
       ],
       "ct": 24.381,
       "carry": true
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "ای",
       "t": 30.24,
       "w": [
        30.24
       ],
       "ct": 29.814
      },
      {
       "chord": "Eb",
       "text": "حرف نگفته",
       "t": 32.26,
       "w": [
        32.26,
        33.42
       ],
       "ct": 29.814,
       "carry": true
      },
      {
       "chord": "Bbm",
       "text": "من",
       "t": 34.96,
       "w": [
        34.96
       ],
       "ct": 35.132
      },
      {
       "chord": "C7",
       "text": "ندیدمت",
       "t": 38.4,
       "w": [
        38.4
       ],
       "ct": 38.963
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "آهوی رمیده من",
       "t": 41.36,
       "w": [
        41.36,
        42.76,
        44.48
       ],
       "ct": 40.751
      },
      {
       "chord": "Fm",
       "text": "ای اشک چکیده من",
       "t": 45.16,
       "w": [
        45.16,
        46.9,
        48.3,
        50.04
       ],
       "ct": 40.751,
       "carry": true
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "گلبرگ",
       "t": 50.86,
       "w": [
        50.86
       ],
       "ct": 49.9
      },
      {
       "chord": "Eb",
       "text": "نچیده من",
       "t": 53.86,
       "w": [
        53.86,
        55.52
       ],
       "ct": 49.9,
       "carry": true
      },
      {
       "chord": "Bbm",
       "text": "ندیدمت",
       "t": 56.82,
       "w": [
        56.82
       ],
       "ct": 55.31
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "شهر",
       "t": 60.44,
       "w": [
        60.44
       ],
       "ct": 58.839
      },
      {
       "chord": "Fm",
       "text": "دور من",
       "t": 61.46,
       "w": [
        61.46,
        62.28
       ],
       "ct": 58.839,
       "carry": true
      },
      {
       "chord": "Eb",
       "text": "کی",
       "t": 63.28,
       "w": [
        63.28
       ],
       "ct": 62.555
      },
      {
       "chord": "Eb",
       "text": "رسم به تو",
       "t": 65.12,
       "w": [
        65.12,
        65.96,
        66.42
       ],
       "ct": 62.555,
       "carry": true
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "مست",
       "t": 66.7,
       "w": [
        66.7
       ],
       "ct": 66.177
      },
      {
       "chord": "Eb",
       "text": "کی شوم",
       "t": 68.84,
       "w": [
        68.84,
        69.52
       ],
       "ct": 68.011
      },
      {
       "chord": "C",
       "text": "از شراب تو",
       "t": 70.7,
       "w": [
        70.7,
        72.18,
        73.62
       ],
       "ct": 69.846
      }
     ]
    ]
   },
   {
    "label": "همخوان دوم",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "شهر",
       "t": 74.1,
       "w": [
        74.1
       ],
       "ct": 73.491
      },
      {
       "chord": "Fm",
       "text": "دور من",
       "t": 76.0,
       "w": [
        76.0,
        76.84
       ],
       "ct": 73.491,
       "carry": true
      },
      {
       "chord": "Eb",
       "text": "کی",
       "t": 77.44,
       "w": [
        77.44
       ],
       "ct": 77.113
      },
      {
       "chord": "Eb",
       "text": "رسم به تو",
       "t": 79.68,
       "w": [
        79.68,
        80.52,
        80.94
       ],
       "ct": 77.113,
       "carry": true
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "مست",
       "t": 81.26,
       "w": [
        81.26
       ],
       "ct": 80.736
      },
      {
       "chord": "Eb",
       "text": "کی شوم",
       "t": 83.26,
       "w": [
        83.26,
        84.0
       ],
       "ct": 82.547
      },
      {
       "chord": "C",
       "text": "از شراب تو",
       "t": 85.26,
       "w": [
        85.26,
        86.64,
        87.94
       ],
       "ct": 84.381
      }
     ]
    ]
   },
   {
    "label": "میان‌نواز",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "—",
       "t": 88.004,
       "ct": 88.004
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 91.649,
       "ct": 91.649
      },
      {
       "chord": "Db",
       "text": "—",
       "t": 95.295,
       "ct": 95.295
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 96.177,
       "ct": 96.177
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 97.083,
       "ct": 97.083
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 100.728,
       "ct": 100.728
      },
      {
       "chord": "Db",
       "text": "—",
       "t": 104.374,
       "ct": 104.374
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 105.279,
       "ct": 105.279
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 106.185,
       "ct": 106.185
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "Eb",
       "text": "چشمانم بی‌قرار",
       "t": 110.36,
       "w": [
        110.36,
        111.76
       ],
       "ct": 109.854
      },
      {
       "chord": "Db",
       "text": "دیدار",
       "t": 113.16,
       "w": [
        113.16
       ],
       "ct": 113.453
      },
      {
       "chord": "Eb",
       "text": "تو",
       "t": 115.08,
       "w": [
        115.08
       ],
       "ct": 114.358
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 115.287,
       "ct": 115.287
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "محتاج آن لبان چون",
       "t": 118.54,
       "w": [
        118.54,
        119.94,
        121.34,
        122.28
       ],
       "ct": 118.933
      },
      {
       "chord": "Db",
       "text": "انار",
       "t": 122.9,
       "w": [
        122.9
       ],
       "ct": 122.508
      },
      {
       "chord": "Eb",
       "text": "تو",
       "t": 124.22,
       "w": [
        124.22
       ],
       "ct": 123.46
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "هر نفس",
       "t": 124.7,
       "w": [
        124.7,
        125.9
       ],
       "ct": 124.436
      },
      {
       "chord": "Bbm",
       "text": "تشنه",
       "t": 126.72,
       "w": [
        126.72
       ],
       "ct": 126.224
      },
      {
       "chord": "Bbm",
       "text": "بوییدن",
       "t": 129.56,
       "w": [
        129.56
       ],
       "ct": 126.224,
       "carry": true
      },
      {
       "chord": "Eb",
       "text": "غبار",
       "t": 133.02,
       "w": [
        133.02
       ],
       "ct": 129.823
      },
      {
       "chord": "Cm",
       "text": "تو",
       "t": 134.1,
       "w": [
        134.1
       ],
       "ct": 133.468
      }
     ]
    ]
   },
   {
    "label": "همخوان پایانی",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "شهر",
       "t": 136.4,
       "w": [
        136.4
       ],
       "ct": 134.351
      },
      {
       "chord": "Fm",
       "text": "دور من",
       "t": 137.8,
       "w": [
        137.8,
        138.66
       ],
       "ct": 134.351,
       "carry": true
      },
      {
       "chord": "Eb",
       "text": "کی",
       "t": 139.28,
       "w": [
        139.28
       ],
       "ct": 139.366
      },
      {
       "chord": "Eb",
       "text": "رسم به تو",
       "t": 140.9,
       "w": [
        140.9,
        142.24,
        142.7
       ],
       "ct": 139.366,
       "carry": true
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "مست",
       "t": 143.08,
       "w": [
        143.08
       ],
       "ct": 142.965
      },
      {
       "chord": "Eb",
       "text": "کی شوم",
       "t": 145.12,
       "w": [
        145.12,
        145.78
       ],
       "ct": 144.428
      },
      {
       "chord": "C",
       "text": "از شراب تو",
       "t": 147.0,
       "w": [
        147.0,
        148.5,
        149.78
       ],
       "ct": 147.098
      }
     ]
    ]
   },
   {
    "label": "همخوان پایانی دوم",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "شهر",
       "t": 150.24,
       "w": [
        150.24
       ],
       "ct": 148.886
      },
      {
       "chord": "Fm",
       "text": "دور من",
       "t": 152.36,
       "w": [
        152.36,
        153.24
       ],
       "ct": 148.886,
       "carry": true
      },
      {
       "chord": "Eb",
       "text": "کی",
       "t": 153.82,
       "w": [
        153.82
       ],
       "ct": 153.461
      },
      {
       "chord": "Eb",
       "text": "رسم به تو",
       "t": 156.04,
       "w": [
        156.04,
        156.94,
        157.44
       ],
       "ct": 153.461,
       "carry": true
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "مست",
       "t": 157.76,
       "w": [
        157.76
       ],
       "ct": 157.106
      },
      {
       "chord": "Eb",
       "text": "کی شوم",
       "t": 159.66,
       "w": [
        159.66,
        160.38
       ],
       "ct": 158.917
      },
      {
       "chord": "C",
       "text": "از شراب تو",
       "t": 164.8,
       "w": [
        164.8,
        166.2,
        167.6
       ],
       "ct": 160.752
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "—",
       "t": 168.24,
       "ct": 167.439
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 169.831,
       "ct": 169.831
      },
      {
       "chord": "Db",
       "text": "—",
       "t": 173.476,
       "ct": 173.476
      },
      {
       "chord": "C7",
       "text": "—",
       "t": 177.191,
       "ct": 177.191
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 182.486,
       "ct": 182.486
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "almas-baran",
  "title": "الماس",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "F#m",
  "tempo": 96,
  "difficulty": "متوسط",
  "poster": "posters/almas-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «الماس» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۹۷٪ هم‌خانوادگی). هر تکرار جدا بررسی شده و آکورد پایان مصرع روی همان خط آمده. گام فا دیز مینور است و توالی اصلی F#m و E و C#m و D است. مثل همهٔ برگه‌های گیتارکینگ، گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "D",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "E",
       "text": "—",
       "t": 3.181,
       "ct": 3.181
      },
      {
       "chord": "F#m7",
       "text": "—",
       "t": 5.666,
       "ct": 5.666
      },
      {
       "chord": "E",
       "text": "—",
       "t": 8.173,
       "ct": 8.173
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 10.031,
       "ct": 10.031
      },
      {
       "chord": "E",
       "text": "—",
       "t": 13.166,
       "ct": 13.166
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "E",
       "text": "تو",
       "t": 15.277,
       "w": [
        15.277
       ],
       "ct": 13.166,
       "carry": true
      },
      {
       "chord": "F#m",
       "text": "چشات برق الماس دیدم",
       "t": 15.437,
       "w": [
        15.437,
        16.117,
        16.658,
        17.359
       ],
       "ct": 15.673
      },
      {
       "chord": "E",
       "text": "میخوامت اینو راست میگم",
       "t": 17.999,
       "w": [
        17.999,
        19.021,
        19.401,
        19.902
       ],
       "ct": 18.135
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "دلم که رفته واست",
       "t": 20.943,
       "w": [
        20.943,
        21.403,
        21.603,
        22.324
       ],
       "ct": 20.666
      },
      {
       "chord": "Bm",
       "text": "دارم اینو رو راست میگم",
       "t": 23.085,
       "w": [
        23.085,
        23.706,
        24.086,
        24.386,
        24.907
       ],
       "ct": 23.15
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "صاف این دلم با تو",
       "t": 25.928,
       "w": [
        25.928,
        26.509,
        26.729,
        27.37,
        27.69
       ],
       "ct": 25.658
      },
      {
       "chord": "E",
       "text": "کی عاشقتره من یا تو",
       "t": 27.97,
       "w": [
        27.97,
        28.391,
        29.392,
        29.832,
        30.173
       ],
       "ct": 28.166
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "نگاه کن فقط تو چشمام",
       "t": 30.954,
       "w": [
        30.954,
        31.434,
        31.734,
        32.155,
        32.355
       ],
       "ct": 30.65
      },
      {
       "chord": "D",
       "text": "نگفته میخونم حرفاتو",
       "t": 32.976,
       "w": [
        32.976,
        33.636,
        34.477
       ],
       "ct": 33.158
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "گاهی نزدیک گاهی دورم",
       "t": 35.639,
       "w": [
        35.639,
        36.139,
        36.92,
        37.38
       ],
       "ct": 35.666
      },
      {
       "chord": "E",
       "text": "اما تو عشق پر غرورم",
       "t": 38.241,
       "w": [
        38.241,
        38.642,
        39.162,
        39.403,
        39.723
       ],
       "ct": 38.174
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "میگذرم از هر چی راهه",
       "t": 40.604,
       "w": [
        40.604,
        41.545,
        41.905,
        42.166,
        42.386
       ],
       "ct": 40.658
      },
      {
       "chord": "D",
       "text": "هر چی راهه بی‌عبورم",
       "t": 43.107,
       "w": [
        43.107,
        43.407,
        43.627,
        44.388
       ],
       "ct": 43.166
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "گاهی سخت و گاهی آسون",
       "t": 45.609,
       "w": [
        45.609,
        46.11,
        46.791,
        46.871,
        47.431
       ],
       "ct": 45.65
      },
      {
       "chord": "E",
       "text": "گاهی تنها زیر بارون",
       "t": 48.392,
       "w": [
        48.392,
        48.753,
        49.353,
        49.854
       ],
       "ct": 48.158
      }
     ],
     [
      {
       "chord": "E",
       "text": "با",
       "t": 50.304,
       "w": [
        50.304
       ],
       "ct": 48.158,
       "carry": true
      },
      {
       "chord": "C#m7",
       "text": "تو حالم خوبه خوبه حتی",
       "t": 50.754,
       "w": [
        50.754,
        51.204,
        51.654,
        52.104,
        52.554
       ],
       "ct": 50.666
      },
      {
       "chord": "D",
       "text": "دنیا باشه مثل زندون",
       "t": 53.004,
       "w": [
        53.004,
        53.454,
        53.904,
        54.354
       ],
       "ct": 53.15
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "شدی روحم شدی قلبم",
       "t": 75.922,
       "w": [
        75.922,
        76.283,
        77.204,
        77.504
       ],
       "ct": 75.674
      },
      {
       "chord": "E",
       "text": "با تو عشقو تجربه کردم",
       "t": 78.485,
       "w": [
        78.485,
        78.625,
        78.865,
        79.386,
        80.047
       ],
       "ct": 78.158
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "ته کشیده من دیگه دردم",
       "t": 80.827,
       "w": [
        80.827,
        81.068,
        81.889,
        82.189,
        82.529
       ],
       "ct": 80.666
      },
      {
       "chord": "D",
       "text": "آرزومو زندگی کردم",
       "t": 83.47,
       "w": [
        83.47,
        84.391,
        85.012
       ],
       "ct": 83.151
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "تویی اشکم تویی خنده‌م",
       "t": 85.913,
       "w": [
        85.913,
        86.353,
        87.194,
        87.495
       ],
       "ct": 85.658
      },
      {
       "chord": "E",
       "text": "تا تو باشی من که برنده‌م",
       "t": 88.416,
       "w": [
        88.416,
        88.596,
        88.756,
        89.397,
        89.657,
        89.877
       ],
       "ct": 88.166
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "شدی درمونه این دل تنگم",
       "t": 90.958,
       "w": [
        90.958,
        91.279,
        91.98,
        92.2,
        92.54
       ],
       "ct": 90.651
      },
      {
       "chord": "D",
       "text": "آرومه با تو قلب یه‌دنده‌م",
       "t": 93.341,
       "w": [
        93.341,
        93.802,
        94.082,
        94.422,
        94.863
       ],
       "ct": 93.158
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "D7",
       "text": "گاهی نزدیک گاهی",
       "t": 98.166,
       "w": [
        98.166,
        98.627,
        99.428
       ],
       "ct": 97.547
      },
      {
       "chord": "F#m",
       "text": "دورم اما",
       "t": 100.128,
       "w": [
        100.128,
        100.329
       ],
       "ct": 100.032
      },
      {
       "chord": "E",
       "text": "تو عشق پر غرورم",
       "t": 100.829,
       "w": [
        100.829,
        101.009,
        101.89,
        102.211
       ],
       "ct": 100.659
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "میگذرم از هر چی راهه",
       "t": 103.132,
       "w": [
        103.132,
        104.053,
        104.393,
        104.673,
        104.874
       ],
       "ct": 103.166
      },
      {
       "chord": "D",
       "text": "هر چی راهه بی‌عبورم",
       "t": 105.795,
       "w": [
        105.795,
        106.235,
        106.435,
        106.896
       ],
       "ct": 105.651
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "گاهی سخت و گاهی آسون",
       "t": 108.117,
       "w": [
        108.117,
        108.618,
        109.298,
        109.378,
        109.959
       ],
       "ct": 108.159
      },
      {
       "chord": "E",
       "text": "گاهی تنها زیر بارون",
       "t": 110.9,
       "w": [
        110.9,
        111.24,
        111.881,
        112.362
       ],
       "ct": 110.666
      }
     ],
     [
      {
       "chord": "E",
       "text": "با",
       "t": 112.812,
       "w": [
        112.812
       ],
       "ct": 110.666,
       "carry": true
      },
      {
       "chord": "C#m7",
       "text": "تو حالم خوبه خوبه حتی",
       "t": 113.262,
       "w": [
        113.262,
        113.712,
        114.162,
        114.612,
        115.062
       ],
       "ct": 113.151
      },
      {
       "chord": "D",
       "text": "دنیا باشه مثل زندون",
       "t": 115.512,
       "w": [
        115.512,
        115.962,
        116.412,
        116.862
       ],
       "ct": 115.659
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "F#m7",
       "text": "—",
       "t": 118.166,
       "ct": 118.166
      },
      {
       "chord": "E",
       "text": "—",
       "t": 120.651,
       "ct": 120.651
      },
      {
       "chord": "C#m7",
       "text": "—",
       "t": 123.159,
       "ct": 123.159
      },
      {
       "chord": "D",
       "text": "—",
       "t": 125.666,
       "ct": 125.666
      },
      {
       "chord": "F#m7",
       "text": "—",
       "t": 128.174,
       "ct": 128.174
      },
      {
       "chord": "E",
       "text": "—",
       "t": 130.659,
       "ct": 130.659
      },
      {
       "chord": "C#m7",
       "text": "—",
       "t": 133.166,
       "ct": 133.166
      },
      {
       "chord": "D",
       "text": "—",
       "t": 135.581,
       "ct": 135.581
      },
      {
       "chord": "F#m7",
       "text": "—",
       "t": 137.996,
       "ct": 137.996
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "eshgh-hamineh-baran",
  "title": "عشق همینه",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "Dm",
  "tempo": 123,
  "difficulty": "متوسط",
  "poster": "posters/eshgh-hamineh-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «عشق همینه» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۸۶٪ هم‌خانوادگی). متن ترانه از متن منتشرشدهٔ آهنگ‌ربا گرفته شده. توالی اصلی Dm و C و Bb و Am در گام ر مینور است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "C",
       "text": "—",
       "t": 4.551,
       "ct": 4.551
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "چی شده اینجوری خورده بهم گره",
       "t": 8.329,
       "w": [
        8.329,
        8.549,
        9.15,
        10.211,
        10.692,
        11.432
       ],
       "ct": 8.336
      },
      {
       "chord": "C",
       "text": "سرنوشتامون",
       "t": 11.893,
       "w": [
        11.893
       ],
       "ct": 11.935
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "وقتی که پیشمی من یه جور عجیبی",
       "t": 15.937,
       "w": [
        15.937,
        16.418,
        16.678,
        17.859,
        18.119,
        18.34,
        18.94
       ],
       "ct": 15.743
      },
      {
       "chord": "Am",
       "text": "میشم آروم",
       "t": 20.042,
       "w": [
        20.042,
        20.562
       ],
       "ct": 19.574
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "انگاری دنیام به تو خلاصه میشه",
       "t": 23.385,
       "w": [
        23.385,
        24.026,
        24.767,
        24.947,
        25.187,
        25.928
       ],
       "ct": 23.359
      },
      {
       "chord": "C",
       "text": "شبا صدات توی گوش من میپیچه",
       "t": 27.129,
       "w": [
        27.129,
        27.57,
        28.27,
        28.771,
        29.251,
        29.512
       ],
       "ct": 27.167
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "تو خواب من جا گذاشتی خنده هاتو یه اخم",
       "t": 30.913,
       "w": [
        30.913,
        31.174,
        31.654,
        32.135,
        32.355,
        33.056,
        33.516,
        34.277,
        34.497
       ],
       "ct": 30.975
      },
      {
       "chord": "Am",
       "text": "کنی این عاشقت دیوونه میشه",
       "t": 34.757,
       "w": [
        34.757,
        35.298,
        35.578,
        36.659,
        37.38
       ],
       "ct": 34.783
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "تو نیازی مثل رگم و خونم مثل لمس",
       "t": 40.003,
       "w": [
        40.003,
        40.063,
        40.183,
        40.464,
        40.984,
        41.144,
        41.885,
        42.346
       ],
       "ct": 39.311
      },
      {
       "chord": "C",
       "text": "بارون که میشینه رو گونم",
       "t": 43.046,
       "w": [
        43.046,
        43.767,
        44.007,
        44.748,
        44.968
       ],
       "ct": 42.632
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "آخر این قصه هم با تو قشنگه",
       "t": 46.49,
       "w": [
        46.49,
        47.191,
        47.351,
        47.771,
        48.092,
        48.312,
        48.612
       ],
       "ct": 46.44
      },
      {
       "chord": "Am",
       "text": "باید تورو ببینمت تو شاه نشین خونم",
       "t": 49.573,
       "w": [
        49.573,
        49.954,
        50.454,
        51.375,
        51.596,
        51.876,
        52.577
       ],
       "ct": 49.784
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "عشق همینه آره همین یه باره",
       "t": 53.918,
       "w": [
        53.918,
        54.378,
        55.34,
        55.7,
        56.16,
        56.421
       ],
       "ct": 53.592
      },
      {
       "chord": "C",
       "text": "ببین اون چشات عشق با خودش میاره",
       "t": 57.322,
       "w": [
        57.322,
        57.702,
        58.042,
        58.903,
        59.304,
        59.504,
        60.145
       ],
       "ct": 57.4
      }
     ],
     [
      {
       "chord": "C",
       "text": "هر کی",
       "t": 61.666,
       "w": [
        61.666,
        61.867
       ],
       "ct": 61.695
      },
      {
       "chord": "Bb",
       "text": "میپرسه ازم چطوره حالت میگم",
       "t": 62.187,
       "w": [
        62.187,
        62.928,
        63.368,
        63.989,
        64.73
       ],
       "ct": 62.16
      },
      {
       "chord": "Am",
       "text": "خدا نگام کرده و چشم بر نمیداره",
       "t": 65.19,
       "w": [
        65.19,
        65.671,
        66.171,
        66.672,
        66.852,
        67.132,
        67.413
       ],
       "ct": 65.016
      }
     ]
    ]
   },
   {
    "label": "بریج",
    "lines": [
     [
      {
       "chord": "Dm7",
       "text": "ببین آسمونا هم احساسمو",
       "t": 84.751,
       "w": [
        84.751,
        85.352,
        86.613,
        86.954
       ],
       "ct": 84.544
      },
      {
       "chord": "Bb",
       "text": "فهمیدن",
       "t": 88.075,
       "w": [
        88.075
       ],
       "ct": 88.143
      }
     ],
     [
      {
       "chord": "C",
       "text": "یه ستاره ی دنباله دار و نشون",
       "t": 92.339,
       "w": [
        92.339,
        92.6,
        93.561,
        93.801,
        94.762,
        95.323,
        95.463
       ],
       "ct": 91.928
      },
      {
       "chord": "Bb",
       "text": "میدن نشون میدن",
       "t": 96.664,
       "w": [
        96.664,
        96.884,
        97.124
       ],
       "ct": 95.782
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "تو",
       "t": 114.683,
       "w": [
        114.683
       ],
       "ct": 111.224,
       "carry": true
      },
      {
       "chord": "Dm",
       "text": "نیازی مثل رگم و خونم مثل",
       "t": 115.204,
       "w": [
        115.204,
        116.185,
        116.666,
        117.226,
        117.346,
        118.087
       ],
       "ct": 115.032
      },
      {
       "chord": "C",
       "text": "لمس بارون که میشینه رو گونم",
       "t": 118.568,
       "w": [
        118.568,
        119.268,
        120.049,
        120.209,
        120.95,
        121.17
       ],
       "ct": 118.352
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "آخر این قصه هم با تو قشنگه باید تورو",
       "t": 122.672,
       "w": [
        122.672,
        123.373,
        123.533,
        123.953,
        124.294,
        124.494,
        124.754,
        125.755,
        126.136
       ],
       "ct": 122.648
      },
      {
       "chord": "Am",
       "text": "ببینمت تو شاه نشین خونم",
       "t": 126.656,
       "w": [
        126.656,
        127.577,
        127.777,
        128.078,
        128.779
       ],
       "ct": 126.456
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "عشق همینه آره همین یه باره ببین",
       "t": 130.12,
       "w": [
        130.12,
        130.56,
        131.542,
        131.882,
        132.362,
        132.623,
        133.524
       ],
       "ct": 130.264
      },
      {
       "chord": "C",
       "text": "اون چشات عشق با خودش میاره",
       "t": 133.904,
       "w": [
        133.904,
        134.244,
        135.085,
        135.506,
        135.706,
        136.207
       ],
       "ct": 134.072
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "هر کی میپرسه ازم چطوره حالت میگم خدا",
       "t": 137.888,
       "w": [
        137.888,
        138.089,
        138.289,
        139.13,
        139.57,
        140.191,
        140.932,
        141.372
       ],
       "ct": 137.88
      },
      {
       "chord": "Am",
       "text": "نگام کرده و چشم بر نمیداره",
       "t": 141.873,
       "w": [
        141.873,
        142.353,
        142.854,
        143.054,
        143.334,
        143.614
       ],
       "ct": 141.688
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "—",
       "t": 145.496,
       "ct": 145.496
      },
      {
       "chord": "C",
       "text": "—",
       "t": 149.304,
       "ct": 149.304
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 151.696,
       "ct": 151.696
      },
      {
       "chord": "C",
       "text": "—",
       "t": 152.648,
       "ct": 152.648
      },
      {
       "chord": "Bb",
       "text": "—",
       "t": 153.112,
       "ct": 153.112
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 156.92,
       "ct": 156.92
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "mosalas-baran",
  "title": "مثلث",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "D#m",
  "tempo": 152,
  "difficulty": "متوسط",
  "poster": "posters/mosalas-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «مثلث» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۹۷٪ هم‌خانوادگی). متن ترانه از متن منتشرشدهٔ آهنگ‌ربا گرفته شده. گام ر دیز مینور است و لوپ اصلی G#m و D#m و C#m است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 7.523,
       "ct": 7.523
      },
      {
       "chord": "G#m",
       "text": "—",
       "t": 13.514,
       "ct": 13.514
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "زل میزنه توی چشام نگامو میدزدم",
       "t": 14.293,
       "w": [
        14.293,
        14.534,
        15.094,
        16.355,
        17.436,
        18.057
       ],
       "ct": 13.514
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "اسمتو",
       "t": 20.7,
       "w": [
        20.7
       ],
       "ct": 13.514,
       "carry": true
      },
      {
       "chord": "D#m",
       "text": "یادمه چی یادم میره کلاً",
       "t": 21.34,
       "w": [
        21.34,
        22.862,
        23.862,
        24.303,
        24.663
       ],
       "ct": 21.084
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "دستم داره رو میشه باز عشقتو لو میدم",
       "t": 27.086,
       "w": [
        27.086,
        27.546,
        27.906,
        28.947,
        29.328,
        30.349,
        30.909,
        31.29
       ],
       "ct": 26.308
      }
     ],
     [
      {
       "chord": "D#m7",
       "text": "من که فقط دست خودت همین دلو میدم",
       "t": 33.472,
       "w": [
        33.472,
        33.672,
        33.852,
        34.452,
        35.493,
        36.635,
        37.055,
        37.696
       ],
       "ct": 32.717
      }
     ],
     [
      {
       "chord": "G#m7",
       "text": "صورتتو میبینم هی بجای",
       "t": 40.098,
       "w": [
        40.098,
        41.259,
        43.021,
        43.261
       ],
       "ct": 39.102
      },
      {
       "chord": "D#m",
       "text": "این آدما",
       "t": 43.941,
       "w": [
        43.941,
        44.542
       ],
       "ct": 43.909
      }
     ],
     [
      {
       "chord": "F#",
       "text": "غریبه میشن واسه",
       "t": 46.444,
       "w": [
        46.444,
        47.024,
        48.085
       ],
       "ct": 45.511
      },
      {
       "chord": "B",
       "text": "من چشای این آدما",
       "t": 48.946,
       "w": [
        48.946,
        49.667,
        50.448,
        50.768
       ],
       "ct": 48.715
      }
     ],
     [
      {
       "chord": "E",
       "text": "تو چی بودی که غمت",
       "t": 52.87,
       "w": [
        52.87,
        53.05,
        53.25,
        54.071,
        54.291
       ],
       "ct": 52.315
      },
      {
       "chord": "C#m7",
       "text": "نمیپره",
       "t": 55.092,
       "w": [
        55.092
       ],
       "ct": 55.124
      }
     ],
     [
      {
       "chord": "D#m7",
       "text": "کی مثل تو میشه قلبو ببره",
       "t": 59.296,
       "w": [
        59.296,
        59.476,
        59.876,
        60.437,
        60.837,
        62.059
       ],
       "ct": 58.305
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "G#m7",
       "text": "تو بیا یه نفس بده این آدمو سره پا کن",
       "t": 64.621,
       "w": [
        64.621,
        64.881,
        65.442,
        65.642,
        66.303,
        66.963,
        67.143,
        69.045,
        69.486,
        70.086
       ],
       "ct": 64.714
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "تو بیا دوباره توی قلب خودم خودتو جا کن",
       "t": 71.047,
       "w": [
        71.047,
        71.327,
        71.928,
        72.689,
        73.089,
        73.85,
        75.271,
        75.892,
        76.512
       ],
       "ct": 71.123
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "بیا هر چی که شد پای من تو فقط منو نگاه کن",
       "t": 77.453,
       "w": [
        77.453,
        77.873,
        78.274,
        78.494,
        78.694,
        79.095,
        79.535,
        79.875,
        80.075,
        81.697,
        82.077,
        82.798
       ],
       "ct": 77.508
      }
     ],
     [
      {
       "chord": "D#m7",
       "text": "منو صدا کن",
       "t": 84.9,
       "w": [
        84.9,
        85.28,
        86.081
       ],
       "ct": 83.917
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "خیلی سعی کردم نبینه توی چشام عکس تورو",
       "t": 116.25,
       "w": [
        116.25,
        116.63,
        117.05,
        117.851,
        119.052,
        119.473,
        120.714,
        121.054
       ],
       "ct": 115.891
      }
     ],
     [
      {
       "chord": "F#",
       "text": "کاش میتونستم به عشقت یه جا بگم بسه برو",
       "t": 122.696,
       "w": [
        122.696,
        122.956,
        124.277,
        124.537,
        125.498,
        125.658,
        125.899,
        127.02,
        127.46
       ],
       "ct": 122.3
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "ولی نمیشه کم رنگ کاشکی بودی کمتر",
       "t": 129.082,
       "w": [
        129.082,
        129.502,
        130.283,
        130.883,
        132.325,
        132.905,
        133.466
       ],
       "ct": 128.708
      }
     ],
     [
      {
       "chord": "F#7",
       "text": "حرف تو نگامو فهمید",
       "t": 135.588,
       "w": [
        135.588,
        136.068,
        136.449,
        137.289
       ],
       "ct": 135.512
      },
      {
       "chord": "D#m7",
       "text": "هر کی ازت حرف زد",
       "t": 138.631,
       "w": [
        138.631,
        139.071,
        139.351,
        139.832,
        139.952
       ],
       "ct": 138.321
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "تو بیا یه نفس بده این آدمو سره پا کن",
       "t": 141.413,
       "w": [
        141.413,
        141.674,
        142.234,
        142.434,
        143.095,
        143.555,
        143.936,
        145.838,
        146.278,
        146.878
       ],
       "ct": 141.526
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "تو بیا",
       "t": 147.839,
       "w": [
        147.839,
        148.12
       ],
       "ct": 141.526
      },
      {
       "chord": "D#m",
       "text": "دوباره توی قلب خودم خودتو جا کن",
       "t": 148.72,
       "w": [
        148.72,
        149.481,
        149.881,
        150.642,
        152.083,
        152.684,
        153.305
       ],
       "ct": 148.329
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "بیا هر چی که شد پای من تو فقط منو نگاه کن",
       "t": 154.245,
       "w": [
        154.245,
        154.666,
        155.066,
        155.286,
        155.487,
        155.887,
        156.327,
        156.688,
        156.888,
        158.509,
        158.89,
        159.61
       ],
       "ct": 154.297
      }
     ],
     [
      {
       "chord": "D#m7",
       "text": "منو صدا",
       "t": 161.692,
       "w": [
        161.692,
        162.073
       ],
       "ct": 160.705
      },
      {
       "chord": "G#m7",
       "text": "کن",
       "t": 185.395,
       "w": [
        185.395
       ],
       "ct": 167.114
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "—",
       "t": 191.077,
       "ct": 191.077
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "atish-baran",
  "title": "آتیش",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "C#m",
  "tempo": 112,
  "difficulty": "متوسط",
  "poster": "posters/atish-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «آتیش» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۹۸٪ هم‌خانوادگی). متن ترانه از متن منتشرشدهٔ آهنگ‌ربا گرفته شده. گام دو دیز مینور است و توالی اصلی F#m و C#m و D و Bm است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "C#m7",
       "text": "—",
       "t": 6.084,
       "ct": 6.084
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "F#m7",
       "text": "من سر به راهتم همیشه کنارتم",
       "t": 10.411,
       "w": [
        10.411,
        10.951,
        11.492,
        11.692,
        12.973,
        13.674
       ],
       "ct": 10.449
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "با هر کی غیر تو سرده من رابطم",
       "t": 14.795,
       "w": [
        14.795,
        15.336,
        15.836,
        16.036,
        16.397,
        17.338,
        18.018,
        18.299
       ],
       "ct": 14.791
      }
     ],
     [
      {
       "chord": "D",
       "text": "قلبم مال توئه",
       "t": 19.119,
       "w": [
        19.119,
        20.18,
        20.581
       ],
       "ct": 19.18
      },
      {
       "chord": "Bm7",
       "text": "خود تو مراقب من",
       "t": 21.642,
       "w": [
        21.642,
        22.042,
        22.383,
        23.163
       ],
       "ct": 21.362
      },
      {
       "chord": "C#m7",
       "text": "باش",
       "t": 23.504,
       "w": [
        23.504
       ],
       "ct": 23.522
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "این دل بدون تو می‌گیره به جون تو",
       "t": 27.968,
       "w": [
        27.968,
        28.449,
        28.969,
        29.49,
        30.411,
        31.132,
        31.332,
        31.672
       ],
       "ct": 27.887
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "هر جایی میری خب",
       "t": 32.213,
       "w": [
        32.213,
        32.793,
        33.514,
        33.854
       ],
       "ct": 32.229
      },
      {
       "chord": "E",
       "text": "زود بده نشونی تو",
       "t": 34.775,
       "w": [
        34.775,
        35.156,
        35.496,
        36.077
       ],
       "ct": 34.435
      }
     ],
     [
      {
       "chord": "D",
       "text": "شدی آرامشم",
       "t": 36.577,
       "w": [
        36.577,
        37.738
       ],
       "ct": 36.618
      },
      {
       "chord": "Bm7",
       "text": "بمونی واسه دل من",
       "t": 39.08,
       "w": [
        39.08,
        39.981,
        40.221,
        40.601
       ],
       "ct": 38.801
      },
      {
       "chord": "C#m7",
       "text": "کاش",
       "t": 41.282,
       "w": [
        41.282
       ],
       "ct": 40.983
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "ببین",
       "t": 45.006,
       "w": [
        45.006
       ],
       "ct": 42.075,
       "carry": true
      },
      {
       "chord": "D",
       "text": "میلرزه دلم آتیشه تنم اسمتو که میارم",
       "t": 45.306,
       "w": [
        45.306,
        45.866,
        46.447,
        46.968,
        47.528,
        48.029,
        48.249
       ],
       "ct": 45.349
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تا پای جونم من کنارتم خودم هواتو دارم",
       "t": 49.69,
       "w": [
        49.69,
        49.851,
        50.211,
        50.771,
        50.992,
        51.793,
        52.313,
        52.974
       ],
       "ct": 49.714
      }
     ],
     [
      {
       "chord": "Bm7",
       "text": "از فکر تو من شبارو تا صبح عاشقونه بیدارم",
       "t": 54.075,
       "w": [
        54.075,
        54.235,
        54.575,
        54.816,
        55.156,
        55.676,
        55.917,
        56.297,
        56.998
       ],
       "ct": 54.079
      },
      {
       "chord": "C#m7",
       "text": "عشقم",
       "t": 58.399,
       "w": [
        58.399
       ],
       "ct": 58.445
      }
     ]
    ]
   },
   {
    "label": "پست‌کورس",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "از",
       "t": 62.483,
       "w": [
        62.483
       ],
       "ct": 60.627,
       "carry": true
      },
      {
       "chord": "D",
       "text": "هر کی اگه بد دیدم ولی از تو عزیزم اصلاً",
       "t": 62.744,
       "w": [
        62.744,
        63.104,
        63.404,
        63.865,
        64.065,
        64.465,
        65.006,
        65.186,
        65.406,
        66.427
       ],
       "ct": 62.81
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "کنار تو من خوده خودمم تا آخرشم هستم",
       "t": 67.148,
       "w": [
        67.148,
        67.669,
        67.909,
        68.229,
        68.57,
        69.29,
        69.551,
        70.391
       ],
       "ct": 67.175
      }
     ],
     [
      {
       "chord": "Bm7",
       "text": "دست خودم نیست اینجوری اگه به دل تو دل بستم",
       "t": 71.553,
       "w": [
        71.553,
        71.833,
        72.273,
        72.654,
        73.234,
        73.715,
        73.875,
        74.235,
        74.435,
        74.816
       ],
       "ct": 71.541
      },
      {
       "chord": "C#m7",
       "text": "عشقم",
       "t": 75.697,
       "w": [
        75.697
       ],
       "ct": 75.906
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "F#m7",
       "text": "عشقو ببین تو نگام چشمات جادوم کرد",
       "t": 115.197,
       "w": [
        115.197,
        115.517,
        115.897,
        116.078,
        117.679,
        118.44,
        119.221
       ],
       "ct": 115.171
      },
      {
       "chord": "Bm7",
       "text": "نمی‌شه تو رو نخوام",
       "t": 119.601,
       "w": [
        119.601,
        120.082,
        120.242,
        120.382
       ],
       "ct": 119.536
      }
     ],
     [
      {
       "chord": "E",
       "text": "روشنیه دلمی با تو پر نوره",
       "t": 123.866,
       "w": [
        123.866,
        124.586,
        126.388,
        126.789,
        127.129,
        127.529
       ],
       "ct": 123.878
      },
      {
       "chord": "A",
       "text": "حتی دیگه این شبام",
       "t": 128.23,
       "w": [
        128.23,
        128.59,
        128.991,
        129.131
       ],
       "ct": 128.267
      }
     ],
     [
      {
       "chord": "D",
       "text": "تو دلم که هیچکی نیست غیر تو عشقتو نگیری یه روزی از",
       "t": 132.574,
       "w": [
        132.574,
        132.775,
        133.135,
        133.275,
        133.696,
        133.916,
        134.436,
        134.837,
        135.337,
        135.898,
        136.078,
        136.719
       ],
       "ct": 132.609
      },
      {
       "chord": "C#m",
       "text": "من",
       "t": 136.979,
       "w": [
        136.979
       ],
       "ct": 136.998
      }
     ],
     [
      {
       "chord": "D",
       "text": "می‌میرم اگه یه روزی بیاد بشه یه تار مو از سر تو",
       "t": 141.283,
       "w": [
        141.283,
        141.924,
        142.244,
        142.424,
        143.005,
        143.505,
        143.866,
        144.026,
        144.426,
        144.647,
        144.867,
        145.287
       ],
       "ct": 141.34
      },
      {
       "chord": "C#m",
       "text": "کم",
       "t": 145.648,
       "w": [
        145.648
       ],
       "ct": 145.705
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "D",
       "text": "میلرزه دلم آتیشه تنم اسمتو که میارم",
       "t": 150.012,
       "w": [
        150.012,
        150.593,
        151.173,
        151.694,
        152.274,
        152.755,
        152.995
       ],
       "ct": 150.071
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "تا پای جونم من کنارتم خودم هواتو دارم",
       "t": 154.417,
       "w": [
        154.417,
        154.597,
        154.957,
        155.498,
        155.738,
        156.559,
        157.059,
        157.7
       ],
       "ct": 154.436
      }
     ],
     [
      {
       "chord": "Bm7",
       "text": "از فکر تو من شبارو تا صبح عاشقونه بیدارم",
       "t": 158.821,
       "w": [
        158.821,
        158.961,
        159.322,
        159.562,
        159.882,
        160.403,
        160.623,
        161.003,
        161.704
       ],
       "ct": 158.801
      },
      {
       "chord": "C#m7",
       "text": "عشقم",
       "t": 163.165,
       "w": [
        163.165
       ],
       "ct": 163.167
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "از",
       "t": 167.21,
       "w": [
        167.21
       ],
       "ct": 165.349,
       "carry": true
      },
      {
       "chord": "D",
       "text": "هر کی اگه بد دیدم ولی از تو عزیزم اصلاً",
       "t": 167.47,
       "w": [
        167.47,
        167.85,
        168.13,
        168.611,
        168.791,
        169.212,
        169.752,
        169.932,
        170.132,
        171.133
       ],
       "ct": 167.532
      }
     ],
     [
      {
       "chord": "C#m7",
       "text": "کنار تو من خوده خودمم تا آخرشم هستم",
       "t": 171.774,
       "w": [
        171.774,
        172.395,
        172.655,
        172.955,
        173.316,
        174.036,
        174.297,
        175.138
       ],
       "ct": 171.897
      }
     ],
     [
      {
       "chord": "Bm7",
       "text": "دست خودم نیست اینجوری اگه به دل تو دل بستم",
       "t": 176.379,
       "w": [
        176.379,
        176.559,
        176.999,
        177.4,
        177.84,
        178.441,
        178.621,
        178.961,
        179.162,
        179.542
       ],
       "ct": 176.263
      },
      {
       "chord": "C#m7",
       "text": "عشقم",
       "t": 180.623,
       "w": [
        180.623
       ],
       "ct": 180.628
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "—",
       "t": 182.811,
       "ct": 182.811
      },
      {
       "chord": "D",
       "text": "—",
       "t": 184.97,
       "ct": 184.97
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 189.359,
       "ct": 189.359
      },
      {
       "chord": "D",
       "text": "—",
       "t": 193.724,
       "ct": 193.724
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 198.089,
       "ct": 198.089
      },
      {
       "chord": "D",
       "text": "—",
       "t": 202.455,
       "ct": 202.455
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 206.797,
       "ct": 206.797
      },
      {
       "chord": "Bm7",
       "text": "—",
       "t": 211.162,
       "ct": 211.162
      },
      {
       "chord": "C#m7",
       "text": "—",
       "t": 215.528,
       "ct": 215.528
      },
      {
       "chord": "F#m7",
       "text": "—",
       "t": 219.893,
       "ct": 219.893
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "yeki-baran",
  "title": "یکی",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "Cm",
  "tempo": 76,
  "difficulty": "متوسط",
  "poster": "posters/yeki-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «یکی» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۸۶٪ هم‌خانوادگی). متن ترانه از متن منتشرشدهٔ آهنگ‌ربا گرفته شده. گام دو مینور است و توالی اصلی Fm و Cm و Db و Bbm است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "Cm7",
       "text": "—",
       "t": 5.387,
       "ct": 5.387
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 10.217,
       "ct": 10.217
      },
      {
       "chord": "Cm7",
       "text": "—",
       "t": 15.209,
       "ct": 15.209
      }
     ]
    ]
   },
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "یکی مثل تو ندیده بودم عشق تو نوبره",
       "t": 20.461,
       "w": [
        20.461,
        20.822,
        21.342,
        21.943,
        22.403,
        23.925,
        24.365,
        24.585
       ],
       "ct": 20.387
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "چجوری باید تورو ببینم جایی عشقم لو نره",
       "t": 25.647,
       "w": [
        25.647,
        26.147,
        26.888,
        27.228,
        28.57,
        28.99,
        29.511,
        29.891
       ],
       "ct": 25.217
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Db",
       "text": "از خودم شاید ولی یه",
       "t": 30.612,
       "w": [
        30.612,
        30.812,
        31.332,
        32.053,
        32.394
       ],
       "ct": 30.511
      },
      {
       "chord": "Bbm7",
       "text": "روز از تو که راحت نمی‌گذرم",
       "t": 32.594,
       "w": [
        32.594,
        33.114,
        33.315,
        33.475,
        33.835,
        34.456
       ],
       "ct": 32.879
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "توی عشق تو غرق شدم گذشته آب از سرم",
       "t": 35.517,
       "w": [
        35.517,
        36.077,
        36.598,
        37.118,
        37.539,
        38.46,
        39.301,
        39.941,
        40.062
       ],
       "ct": 35.225
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "من دیگه فهمیدم تو مال این دلی",
       "t": 40.482,
       "w": [
        40.482,
        41.063,
        41.683,
        43.785,
        43.946,
        44.306,
        44.846
       ],
       "ct": 40.519
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "هرجا دلت هست پیشم مگه میزارم بری",
       "t": 45.487,
       "w": [
        45.487,
        46.428,
        46.829,
        47.309,
        48.831,
        49.091,
        49.892
       ],
       "ct": 45.349
      }
     ],
     [
      {
       "chord": "Db",
       "text": "از این به بعد یه جام نبود اون",
       "t": 51.193,
       "w": [
        51.193,
        51.413,
        51.593,
        51.774,
        52.394,
        52.574,
        52.855,
        54.016
       ],
       "ct": 50.364
      },
      {
       "chord": "Bbm7",
       "text": "چشات کنارم",
       "t": 54.236,
       "w": [
        54.236,
        54.717
       ],
       "ct": 54.428
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "مهم اینه تا روزی که زنده‌م تو رو پیشم دارم",
       "t": 56.138,
       "w": [
        56.138,
        56.679,
        57.079,
        57.44,
        57.86,
        58.06,
        58.661,
        59.141,
        59.301,
        59.922
       ],
       "ct": 55.217
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "Fm7",
       "text": "میکشم یه تنه جلو هرکی که پیشت نبود",
       "t": 60.372,
       "w": [
        60.372,
        60.822,
        61.272,
        61.722,
        62.172,
        62.622,
        63.072,
        63.522
       ],
       "ct": 60.372
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "اون چشات مال منه دیگه تنها",
       "t": 66.209,
       "w": [
        66.209,
        66.429,
        67.09,
        67.71,
        68.951,
        69.252
       ],
       "ct": 65.364
      },
      {
       "chord": "Db",
       "text": "نمون",
       "t": 70.073,
       "w": [
        70.073
       ],
       "ct": 70.38
      }
     ],
     [
      {
       "chord": "Db",
       "text": "مگه میشه عشق و از دو تا چشمات",
       "t": 71.154,
       "w": [
        71.154,
        71.474,
        72.075,
        72.495,
        73.556,
        73.977,
        74.077,
        74.237
       ],
       "ct": 70.38
      },
      {
       "chord": "Cm7",
       "text": "نخوند",
       "t": 75.098,
       "w": [
        75.098
       ],
       "ct": 75.372
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "مگه میشه واست نمرد مگه میشه به پات نموند",
       "t": 76.179,
       "w": [
        76.179,
        76.479,
        76.82,
        77.46,
        78.642,
        78.962,
        79.262,
        79.442,
        79.903
       ],
       "ct": 75.372
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "میکشم یه تنه جلو هرکی که پیشت نبود",
       "t": 80.353,
       "w": [
        80.353,
        80.803,
        81.253,
        81.703,
        82.153,
        82.603,
        83.053,
        83.503
       ],
       "ct": 80.364
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "اون چشات مال منه دیگه تنها",
       "t": 86.209,
       "w": [
        86.209,
        86.43,
        87.09,
        87.691,
        88.952,
        89.232
       ],
       "ct": 85.217
      },
      {
       "chord": "Db",
       "text": "نمون",
       "t": 90.073,
       "w": [
        90.073
       ],
       "ct": 90.372
      }
     ],
     [
      {
       "chord": "Db",
       "text": "مگه میشه عشق و از دو تا چشمات",
       "t": 91.134,
       "w": [
        91.134,
        91.455,
        92.176,
        92.496,
        92.816,
        93.677,
        94.078,
        94.238
       ],
       "ct": 90.372
      },
      {
       "chord": "Cm7",
       "text": "نخوند",
       "t": 95.079,
       "w": [
        95.079
       ],
       "ct": 95.364
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "مگه میشه واست نمرد مگه میشه به پات",
       "t": 96.14,
       "w": [
        96.14,
        96.44,
        96.76,
        97.421,
        98.642,
        98.963,
        99.263,
        99.423
       ],
       "ct": 95.364
      },
      {
       "chord": "Fm7",
       "text": "نموند",
       "t": 107.071,
       "w": [
        107.071
       ],
       "ct": 100.38
      },
      {
       "chord": "Cm",
       "text": "—",
       "t": 115.38,
       "ct": 115.38,
       "w": []
      }
     ]
    ]
   },
   {
    "label": "بریج",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "یکی شدیم با هم احتمالش صد در صده",
       "t": 120.505,
       "w": [
        120.505,
        120.805,
        121.146,
        121.426,
        123.388,
        124.269,
        124.569,
        124.869
       ],
       "ct": 120.372
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "یه روزی نزارم ناراحت بشی از دستم",
       "t": 125.49,
       "w": [
        125.49,
        125.69,
        125.971,
        128.313,
        128.934,
        129.454,
        129.554
       ],
       "ct": 125.365
      },
      {
       "chord": "Db",
       "text": "هی",
       "t": 130.235,
       "w": [
        130.235
       ],
       "ct": 130.38
      }
     ],
     [
      {
       "chord": "Db",
       "text": "می‌تونی رو من حساب",
       "t": 131.356,
       "w": [
        131.356,
        131.797,
        131.997,
        132.237
       ],
       "ct": 130.38
      },
      {
       "chord": "Bbm7",
       "text": "کنی آخه پشتتم من",
       "t": 132.718,
       "w": [
        132.718,
        133.979,
        134.219,
        135.12
       ],
       "ct": 133.027
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "هرچی شد قلبتو بذار بشه جفت قلبم",
       "t": 135.821,
       "w": [
        135.821,
        136.321,
        136.722,
        137.402,
        138.904,
        139.244,
        139.725
       ],
       "ct": 135.535
      }
     ]
    ]
   },
   {
    "label": "پیش‌کورس",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "من دیگه فهمیدم تو مال این دلی",
       "t": 140.486,
       "w": [
        140.486,
        141.086,
        141.667,
        143.789,
        143.949,
        144.31,
        144.85
       ],
       "ct": 140.388
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "هرجا دلت هست پیشم مگه میزارم بری",
       "t": 145.491,
       "w": [
        145.491,
        146.432,
        146.832,
        147.313,
        148.834,
        149.095,
        149.895
       ],
       "ct": 145.357
      }
     ],
     [
      {
       "chord": "Db",
       "text": "از این به بعد یه جام نبود",
       "t": 151.197,
       "w": [
        151.197,
        151.417,
        151.597,
        151.777,
        152.398,
        152.578,
        152.878
       ],
       "ct": 150.372
      },
      {
       "chord": "Bbm7",
       "text": "اون چشات کنارم",
       "t": 154.02,
       "w": [
        154.02,
        154.24,
        154.72
       ],
       "ct": 153.646
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "مهم اینه تا روزی که زنده‌م تو رو پیشم دارم",
       "t": 156.142,
       "w": [
        156.142,
        156.682,
        157.063,
        157.443,
        157.864,
        158.064,
        158.684,
        159.145,
        159.285,
        159.926
       ],
       "ct": 155.225
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "میکشم یه تنه جلو هرکی که پیشت نبود",
       "t": 161.127,
       "w": [
        161.127,
        162.388,
        162.649,
        163.349,
        163.73,
        164.09,
        164.25,
        164.911
       ],
       "ct": 160.38
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "اون چشات مال منه دیگه تنها",
       "t": 166.212,
       "w": [
        166.212,
        166.433,
        167.093,
        167.694,
        168.955,
        169.235
       ],
       "ct": 165.373
      },
      {
       "chord": "Db",
       "text": "نمون",
       "t": 170.076,
       "w": [
        170.076
       ],
       "ct": 170.365
      }
     ],
     [
      {
       "chord": "Db",
       "text": "مگه میشه عشق و از دو تا چشمات",
       "t": 171.157,
       "w": [
        171.157,
        171.478,
        172.178,
        172.499,
        173.56,
        173.7,
        174.08,
        174.241
       ],
       "ct": 170.365
      },
      {
       "chord": "Cm7",
       "text": "نخوند",
       "t": 175.102,
       "w": [
        175.102
       ],
       "ct": 175.38
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "مگه میشه واست نمرد مگه میشه به پات نموند",
       "t": 176.163,
       "w": [
        176.163,
        176.483,
        176.923,
        177.464,
        178.645,
        178.966,
        179.286,
        179.446,
        179.886
       ],
       "ct": 175.38
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "میکشم یه تنه جلو هرکی که پیشت نبود",
       "t": 180.336,
       "w": [
        180.336,
        180.786,
        181.236,
        181.686,
        182.136,
        182.586,
        183.036,
        183.486
       ],
       "ct": 180.373
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "اون چشات مال منه دیگه تنها",
       "t": 186.213,
       "w": [
        186.213,
        186.433,
        187.094,
        187.695,
        188.956,
        189.236
       ],
       "ct": 185.365
      },
      {
       "chord": "Db",
       "text": "نمون",
       "t": 190.077,
       "w": [
        190.077
       ],
       "ct": 190.38
      }
     ],
     [
      {
       "chord": "Db",
       "text": "مگه میشه عشق و از دو تا چشمات",
       "t": 191.158,
       "w": [
        191.158,
        191.458,
        192.179,
        192.5,
        192.84,
        193.961,
        194.081,
        194.241
       ],
       "ct": 190.38
      },
      {
       "chord": "Cm",
       "text": "نخوند",
       "t": 195.082,
       "w": [
        195.082
       ],
       "ct": 195.373
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "مگه میشه واست نمرد مگه میشه به",
       "t": 196.143,
       "w": [
        196.143,
        196.444,
        196.764,
        197.425,
        198.646,
        198.966,
        206.114
       ],
       "ct": 195.373
      },
      {
       "chord": "Db",
       "text": "پات",
       "t": 211.119,
       "w": [
        211.119
       ],
       "ct": 210.373
      },
      {
       "chord": "Cm",
       "text": "نموند",
       "t": 215.964,
       "w": [
        215.964
       ],
       "ct": 215.365
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "avale-hafteh-baran",
  "title": "اول هفته",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "Fm",
  "tempo": 118,
  "difficulty": "متوسط",
  "poster": "posters/avale-hafteh-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «اول هفته» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۹۱٪ هم‌خانوادگی). هر تکرار جدا بررسی شده و آکورد پایان مصرع روی همان خط آمده. گام فا مینور است و توالی اصلی Fm و Db و Eb و Bbm و Cm است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "Db",
       "text": "—",
       "t": 10.077,
       "ct": 10.077
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 12.144,
       "ct": 12.144
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "اول هفته‌ هم شبیه جمعه‌هاست",
       "t": 18.679,
       "w": [
        18.679,
        19.36,
        20.141,
        20.621,
        21.422
       ],
       "ct": 18.367
      },
      {
       "chord": "Eb",
       "text": "دلم پیشته زندگیم رو هواست",
       "t": 23.004,
       "w": [
        23.004,
        23.464,
        24.745,
        25.566,
        26.027
       ],
       "ct": 22.477
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "سال عوض شد ولی من حالم عین قبله",
       "t": 27.368,
       "w": [
        27.368,
        28.069,
        28.169,
        28.609,
        28.93,
        29.19,
        30.091,
        30.471
       ],
       "ct": 26.633
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "از وقتی دور شدیم همه‌چی بد شد",
       "t": 35.196,
       "w": [
        35.196,
        35.396,
        35.897,
        36.417,
        37.318,
        37.979,
        38.459
       ],
       "ct": 34.9
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "تو باهام چپ‌ شدی همه‌چی سخت شد",
       "t": 39.26,
       "w": [
        39.26,
        39.54,
        40.041,
        40.542,
        41.422,
        42.083,
        42.604
       ],
       "ct": 39.033
      }
     ],
     [
      {
       "chord": "Db",
       "text": "یه‌شبه راه دوتامون یهو زد و عوض",
       "t": 43.384,
       "w": [
        43.384,
        44.205,
        44.706,
        45.787,
        46.227,
        46.848,
        47.048
       ],
       "ct": 43.189
      },
      {
       "chord": "Bbm7",
       "text": "شد",
       "t": 47.529,
       "w": [
        47.529
       ],
       "ct": 47.322
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "یه‌شبه عوض شد",
       "t": 47.979,
       "w": [
        47.979,
        48.429,
        48.879
       ],
       "ct": 47.322
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "Fm7",
       "text": "نکنه فکر من از سرت افتاده",
       "t": 55.797,
       "w": [
        55.797,
        56.578,
        57.379,
        57.959,
        58.099,
        59.0
       ],
       "ct": 55.589
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "بگو کی قد من تو رو دوست داره",
       "t": 60.021,
       "w": [
        60.021,
        60.422,
        61.123,
        61.483,
        62.244,
        62.524,
        62.764,
        63.305
       ],
       "ct": 59.745
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "نمی‌خوام بدم از دستت بذاری بری",
       "t": 64.246,
       "w": [
        64.246,
        64.886,
        65.307,
        65.647,
        66.688,
        67.489
       ],
       "ct": 63.878
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "آخرش دور بمونیم از هم این مدلی",
       "t": 68.31,
       "w": [
        68.31,
        69.031,
        69.271,
        70.232,
        70.752,
        71.133,
        71.313
       ],
       "ct": 68.011
      }
     ],
     [
      {
       "chord": "Db",
       "text": "نکنه فکر من از سرت افتاده",
       "t": 72.354,
       "w": [
        72.354,
        73.115,
        73.916,
        74.556,
        74.676,
        75.517
       ],
       "ct": 72.144
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "بگو کی قد من تو رو دوست",
       "t": 76.518,
       "w": [
        76.518,
        77.019,
        77.279,
        78.04,
        78.801,
        79.101,
        79.321
       ],
       "ct": 76.301
      },
      {
       "chord": "Fm7",
       "text": "داره",
       "t": 79.922,
       "w": [
        79.922
       ],
       "ct": 79.9
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "نمی‌خوام بدم از دستت بذاری بری",
       "t": 80.643,
       "w": [
        80.643,
        81.443,
        82.444,
        82.585,
        83.205,
        84.026
       ],
       "ct": 80.434
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "آخرش دور بمونیم از هم این مدلی",
       "t": 84.847,
       "w": [
        84.847,
        85.568,
        85.828,
        86.849,
        87.209,
        87.69,
        87.87
       ],
       "ct": 84.567
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "تو هروقت بخوای بیای درا به‌ روت بازه",
       "t": 104.907,
       "w": [
        104.907,
        105.168,
        106.249,
        107.03,
        108.071,
        108.831,
        109.092,
        109.372
       ],
       "ct": 101.123
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "با",
       "t": 113.236,
       "w": [
        113.236
       ],
       "ct": 110.411,
       "carry": true
      },
      {
       "chord": "Bbm7",
       "text": "خوب و بدت دلم می‌تونه بسازه",
       "t": 113.456,
       "w": [
        113.456,
        114.377,
        114.537,
        115.298,
        116.599,
        117.36
       ],
       "ct": 113.522
      }
     ],
     [
      {
       "chord": "Fm7",
       "text": "هرجا",
       "t": 121.464,
       "w": [
        121.464
       ],
       "ct": 117.656,
       "carry": true
      },
      {
       "chord": "Db",
       "text": "دیدی دلتنگی زد حالتو",
       "t": 122.305,
       "w": [
        122.305,
        123.066,
        124.588,
        125.108
       ],
       "ct": 121.789
      },
      {
       "chord": "Bbm7",
       "text": "بد کرد",
       "t": 125.909,
       "w": [
        125.909,
        126.389
       ],
       "ct": 125.945
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "نریزی به‌هم نمردم",
       "t": 129.813,
       "w": [
        129.813,
        131.094,
        131.875
       ],
       "ct": 125.945
      },
      {
       "chord": "Cm7",
       "text": "که من تو راهو بگیر و برگرد",
       "t": 133.136,
       "w": [
        133.136,
        133.437,
        133.917,
        134.217,
        135.238,
        135.859,
        135.999
       ],
       "ct": 132.145
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "نریزی به‌هم نمردم",
       "t": 138.101,
       "w": [
        138.101,
        139.383,
        140.143
       ],
       "ct": 138.344
      },
      {
       "chord": "Cm7",
       "text": "که من تو راهو بگیر و برگرد",
       "t": 141.405,
       "w": [
        141.405,
        141.685,
        142.226,
        142.486,
        143.507,
        144.148,
        144.288
       ],
       "ct": 140.411
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "نکنه فکر من از سرت افتاده",
       "t": 148.912,
       "w": [
        148.912,
        149.673,
        150.474,
        151.055,
        151.215,
        152.096
       ],
       "ct": 144.567
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "بگو کی قد من تو رو دوست داره",
       "t": 153.077,
       "w": [
        153.077,
        153.557,
        154.158,
        154.598,
        155.359,
        155.659,
        155.88,
        156.56
       ],
       "ct": 152.834
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "نمی‌خوام بدم از دستت بذاری بری",
       "t": 157.301,
       "w": [
        157.301,
        158.002,
        158.482,
        158.763,
        159.784,
        160.584
       ],
       "ct": 156.967
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "آخرش دور بمونیم از هم این مدلی",
       "t": 161.425,
       "w": [
        161.425,
        162.126,
        162.386,
        163.387,
        163.888,
        164.228,
        164.428
       ],
       "ct": 161.123
      }
     ],
     [
      {
       "chord": "Db",
       "text": "نکنه فکر من از سرت افتاده",
       "t": 165.449,
       "w": [
        165.449,
        166.21,
        167.011,
        167.652,
        167.772,
        168.633
       ],
       "ct": 165.256
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "بگو کی قد من تو رو دوست",
       "t": 169.614,
       "w": [
        169.614,
        170.114,
        170.394,
        171.155,
        171.876,
        172.196,
        172.417
       ],
       "ct": 169.39
      },
      {
       "chord": "Fm7",
       "text": "داره",
       "t": 173.758,
       "w": [
        173.758
       ],
       "ct": 173.012
      }
     ],
     [
      {
       "chord": "Bbm7",
       "text": "نمی‌خوام بدم از دستت بذاری بری",
       "t": 173.958,
       "w": [
        173.958,
        174.559,
        175.179,
        175.32,
        176.341,
        177.141
       ],
       "ct": 173.523
      }
     ],
     [
      {
       "chord": "Cm7",
       "text": "آخرش دور بمونیم از هم این مدلی",
       "t": 177.962,
       "w": [
        177.962,
        178.703,
        178.943,
        180.044,
        180.525,
        180.785,
        180.965
       ],
       "ct": 177.679
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "Cm7",
       "text": "—",
       "t": 185.945,
       "ct": 185.945
      },
      {
       "chord": "Bbm7",
       "text": "—",
       "t": 190.102,
       "ct": 190.102
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 194.235,
       "ct": 194.235
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "shabihe-to-baran",
  "title": "شبیه تو",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "Em",
  "tempo": 112,
  "difficulty": "آسان",
  "poster": "posters/shabihe-to-baran.svg",
  "source": "bot",
  "audio": "https://dl.gisomusic.com/Music/1404/03/20/Baran%20-%20Shabihe%20To.mp3",
  "sourceRef": {
   "name": "گیسوموزیک (gisomusic.com)",
   "url": "https://gisomusic.com/%d8%a8%d8%a7%d8%b1%d8%a7%d9%86-%d8%b4%d8%a8%db%8c%d9%87-%d8%aa%d9%88/"
  },
  "officialLyrics": true,
  "description": "آکوردهای «شبیه تو» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۸۵٪ هم‌خانوادگی). گام می مینور است و لوپ اصلی Am و Em و G و C و D است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "Em7",
       "text": "—",
       "t": 4.319,
       "ct": 4.319
      },
      {
       "chord": "G",
       "text": "—",
       "t": 9.218,
       "ct": 9.218
      },
      {
       "chord": "Am7",
       "text": "—",
       "t": 10.844,
       "ct": 10.844
      },
      {
       "chord": "C",
       "text": "—",
       "t": 13.537,
       "ct": 13.537
      },
      {
       "chord": "G",
       "text": "—",
       "t": 15.163,
       "ct": 15.163
      },
      {
       "chord": "D",
       "text": "—",
       "t": 18.413,
       "ct": 18.413
      },
      {
       "chord": "G",
       "text": "—",
       "t": 18.947,
       "ct": 18.947
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 19.458,
       "ct": 19.458
      },
      {
       "chord": "C",
       "text": "—",
       "t": 22.013,
       "ct": 22.013
      },
      {
       "chord": "G",
       "text": "—",
       "t": 23.638,
       "ct": 23.638
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "چی داری آخه تو چشات",
       "t": 28.448,
       "w": [
        28.448,
        28.649,
        29.069,
        29.389,
        29.73
       ],
       "ct": 28.677
      },
      {
       "chord": "C",
       "text": "خودش یه عالمه نگات",
       "t": 30.671,
       "w": [
        30.671,
        31.071,
        31.231,
        31.912
       ],
       "ct": 30.302
      }
     ],
     [
      {
       "chord": "Am",
       "text": "گم شده بودم تو خودم",
       "t": 32.773,
       "w": [
        32.773,
        32.993,
        33.333,
        33.854,
        34.054
       ],
       "ct": 32.461
      },
      {
       "chord": "D",
       "text": "شدی فرشته نجات",
       "t": 34.975,
       "w": [
        34.975,
        35.295,
        36.196
       ],
       "ct": 34.621
      }
     ],
     [
      {
       "chord": "Em",
       "text": "همه لحظه‌های من",
       "t": 37.097,
       "w": [
        37.097,
        37.618,
        38.558
       ],
       "ct": 36.78
      },
      {
       "chord": "C",
       "text": "کنار تو خاطره شد",
       "t": 39.239,
       "w": [
        39.239,
        39.82,
        40.04,
        40.741
       ],
       "ct": 38.94
      }
     ],
     [
      {
       "chord": "Am",
       "text": "میشه سایه‌بون دلت",
       "t": 41.421,
       "w": [
        41.421,
        41.802,
        42.703
       ],
       "ct": 41.123
      },
      {
       "chord": "D",
       "text": "این عاشق دیوونه چون",
       "t": 43.684,
       "w": [
        43.684,
        43.844,
        44.344,
        45.085
       ],
       "ct": 43.282
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "Em7",
       "text": "شبیه تو فقط تویی",
       "t": 63.083,
       "w": [
        63.083,
        63.603,
        63.784,
        64.284
       ],
       "ct": 62.74
      },
      {
       "chord": "Am7",
       "text": "عاشق بی‌توقعی",
       "t": 65.265,
       "w": [
        65.265,
        65.746
       ],
       "ct": 64.9
      }
     ],
     [
      {
       "chord": "D",
       "text": "چه خوبه دیوونت شدم",
       "t": 67.387,
       "w": [
        67.387,
        67.547,
        67.908,
        68.648
       ],
       "ct": 67.059
      },
      {
       "chord": "G",
       "text": "توام دیوونم شدی",
       "t": 69.549,
       "w": [
        69.549,
        70.09,
        70.811
       ],
       "ct": 69.219
      }
     ],
     [
      {
       "chord": "C",
       "text": "هیشکی نی مثال تو",
       "t": 71.732,
       "w": [
        71.732,
        72.252,
        72.392,
        73.233
       ],
       "ct": 71.378
      },
      {
       "chord": "Am7",
       "text": "رازه تو نگاه تو",
       "t": 73.914,
       "w": [
        73.914,
        74.394,
        74.594,
        75.295
       ],
       "ct": 73.538
      }
     ],
     [
      {
       "chord": "Bm7",
       "text": "دیگه یکی همیشه هست نمیشه بی‌خیال تو",
       "t": 76.096,
       "w": [
        76.096,
        76.516,
        76.797,
        77.517,
        78.238,
        78.739,
        79.619
       ],
       "ct": 75.72
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "D",
       "text": "سر کیفه دلم با تو جات",
       "t": 114.314,
       "w": [
        114.314,
        114.614,
        115.335,
        115.876,
        116.256,
        116.436
       ],
       "ct": 112.454
      },
      {
       "chord": "Am7",
       "text": "سیفه تو دل",
       "t": 116.716,
       "w": [
        116.716,
        117.477,
        117.657
       ],
       "ct": 116.796
      }
     ],
     [
      {
       "chord": "Am7",
       "text": "اول",
       "t": 118.438,
       "w": [
        118.438
       ],
       "ct": 116.796,
       "carry": true
      },
      {
       "chord": "D",
       "text": "و آخری تو نمی‌کنی",
       "t": 118.839,
       "w": [
        118.839,
        119.019,
        119.8,
        120.36
       ],
       "ct": 118.956
      },
      {
       "chord": "G",
       "text": "دستمو ول",
       "t": 121.061,
       "w": [
        121.061,
        121.962
       ],
       "ct": 121.115
      }
     ],
     [
      {
       "chord": "G",
       "text": "زمان",
       "t": 122.903,
       "w": [
        122.903
       ],
       "ct": 121.115,
       "carry": true
      },
      {
       "chord": "C",
       "text": "حیفه بره کنار",
       "t": 123.343,
       "w": [
        123.343,
        123.964,
        124.664
       ],
       "ct": 123.275
      },
      {
       "chord": "Am",
       "text": "تو هرچی بشه",
       "t": 125.205,
       "w": [
        125.205,
        125.405,
        126.126
       ],
       "ct": 125.434
      }
     ],
     [
      {
       "chord": "Am7",
       "text": "من و",
       "t": 127.027,
       "w": [
        127.027,
        127.267
       ],
       "ct": 125.968
      },
      {
       "chord": "Bm7",
       "text": "تو واسه همیم دلامون خورده گره",
       "t": 127.367,
       "w": [
        127.367,
        127.567,
        128.308,
        129.009,
        129.689,
        130.51
       ],
       "ct": 127.594
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "Em7",
       "text": "شبیه تو فقط تویی",
       "t": 132.252,
       "w": [
        132.252,
        132.792,
        132.953,
        133.493
       ],
       "ct": 131.936
      },
      {
       "chord": "Am7",
       "text": "عاشق بی‌توقعی",
       "t": 134.474,
       "w": [
        134.474,
        134.955
       ],
       "ct": 134.072
      }
     ],
     [
      {
       "chord": "D",
       "text": "چه خوبه دیوونت شدم",
       "t": 136.616,
       "w": [
        136.616,
        136.776,
        137.117,
        137.838
       ],
       "ct": 136.092
      },
      {
       "chord": "G",
       "text": "توام دیوونم شدی",
       "t": 138.718,
       "w": [
        138.718,
        139.279,
        140.02
       ],
       "ct": 138.228
      }
     ],
     [
      {
       "chord": "C",
       "text": "هیشکی نی مثال تو",
       "t": 140.961,
       "w": [
        140.961,
        141.461,
        141.641,
        142.342
       ],
       "ct": 140.411
      },
      {
       "chord": "Am7",
       "text": "رازه",
       "t": 143.103,
       "w": [
        143.103
       ],
       "ct": 142.919
      },
      {
       "chord": "Bm7",
       "text": "تو نگاه تو",
       "t": 160.881,
       "w": [
        160.881,
        161.061,
        161.761
       ],
       "ct": 145.009
      }
     ],
     [
      {
       "chord": "Bm7",
       "text": "دیگه یکی همیشه هست نمیشه بی‌خیال تو",
       "t": 162.562,
       "w": [
        162.562,
        162.923,
        163.283,
        164.084,
        164.724,
        165.245,
        166.106
       ],
       "ct": 162.191
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "C",
       "text": "—",
       "t": 167.602,
       "ct": 167.602
      },
      {
       "chord": "Em7",
       "text": "—",
       "t": 171.386,
       "ct": 171.386
      },
      {
       "chord": "G",
       "text": "—",
       "t": 173.546,
       "ct": 173.546
      },
      {
       "chord": "D7",
       "text": "—",
       "t": 174.637,
       "ct": 174.637
      },
      {
       "chord": "Am7",
       "text": "—",
       "t": 175.171,
       "ct": 175.171
      },
      {
       "chord": "C",
       "text": "—",
       "t": 177.331,
       "ct": 177.331
      },
      {
       "chord": "G",
       "text": "—",
       "t": 179.49,
       "ct": 179.49
      },
      {
       "chord": "D",
       "text": "—",
       "t": 182.207,
       "ct": 182.207
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 183.832,
       "ct": 183.832
      },
      {
       "chord": "C",
       "text": "—",
       "t": 185.992,
       "ct": 185.992
      },
      {
       "chord": "G",
       "text": "—",
       "t": 188.151,
       "ct": 188.151
      },
      {
       "chord": "D",
       "text": "—",
       "t": 190.311,
       "ct": 190.311
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 192.958,
       "ct": 192.958
      },
      {
       "chord": "C",
       "text": "—",
       "t": 195.14,
       "ct": 195.14
      },
      {
       "chord": "G",
       "text": "—",
       "t": 198.391,
       "ct": 198.391
      },
      {
       "chord": "D",
       "text": "—",
       "t": 198.925,
       "ct": 198.925
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 201.085,
       "ct": 201.085
      },
      {
       "chord": "C",
       "text": "—",
       "t": 203.244,
       "ct": 203.244
      },
      {
       "chord": "G",
       "text": "—",
       "t": 205.427,
       "ct": 205.427
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "sargardoon-baran",
  "title": "سرگردون",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "Em",
  "tempo": 118,
  "difficulty": "آسان",
  "poster": "posters/sargardoon-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «سرگردون» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۹۳٪ هم‌خانوادگی). گام می مینور است و توالی اصلی Em و C و D و Bm است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "C",
       "text": "—",
       "t": 3.39,
       "ct": 3.39
      },
      {
       "chord": "D",
       "text": "—",
       "t": 5.457,
       "ct": 5.457
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 7.523,
       "ct": 7.523
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 8.568,
       "ct": 8.568
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "میذارم سر روی شونت",
       "t": 9.851,
       "w": [
        9.851,
        10.551,
        10.912,
        11.292
       ],
       "ct": 8.568
      },
      {
       "chord": "C",
       "text": "که قلبم بی‌قرارت",
       "t": 12.333,
       "w": [
        12.333,
        12.453,
        12.994
       ],
       "ct": 11.656
      },
      {
       "chord": "Bm",
       "text": "شه",
       "t": 13.995,
       "w": [
        13.995
       ],
       "ct": 13.723
      }
     ],
     [
      {
       "chord": "D",
       "text": "میخوام چشای معصومت",
       "t": 18.14,
       "w": [
        18.14,
        18.82,
        19.541
       ],
       "ct": 17.856
      },
      {
       "chord": "Bm7",
       "text": "همه دارو ندارم",
       "t": 20.622,
       "w": [
        20.622,
        20.903,
        21.443
       ],
       "ct": 19.946
      },
      {
       "chord": "C",
       "text": "شه",
       "t": 22.284,
       "w": [
        22.284
       ],
       "ct": 22.013
      }
     ],
     [
      {
       "chord": "Em",
       "text": "نوازش کن منو",
       "t": 26.589,
       "w": [
        26.589,
        27.47,
        27.81
       ],
       "ct": 26.146
      },
      {
       "chord": "C",
       "text": "شاید بری تا عمق احساسم",
       "t": 28.15,
       "w": [
        28.15,
        28.891,
        29.171,
        29.492,
        29.952
       ],
       "ct": 28.212
      }
     ],
     [
      {
       "chord": "D7",
       "text": "شاید اندازه",
       "t": 35.078,
       "w": [
        35.078,
        35.478
       ],
       "ct": 34.412
      },
      {
       "chord": "Bm7",
       "text": "اشکام دلت دریا بشه",
       "t": 36.499,
       "w": [
        36.499,
        37.16,
        37.46,
        38.021
       ],
       "ct": 36.502
      },
      {
       "chord": "C",
       "text": "واسم",
       "t": 38.522,
       "w": [
        38.522
       ],
       "ct": 38.568
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "سرگردونم",
       "t": 63.008,
       "w": [
        63.008
       ],
       "ct": 62.369,
       "carry": true
      },
      {
       "chord": "Em7",
       "text": "برگردونم",
       "t": 65.09,
       "w": [
        65.09
       ],
       "ct": 63.39
      }
     ],
     [
      {
       "chord": "D",
       "text": "بازم",
       "t": 67.132,
       "w": [
        67.132
       ],
       "ct": 66.502,
       "carry": true
      },
      {
       "chord": "C",
       "text": "به هوات",
       "t": 67.813,
       "w": [
        67.813,
        67.993
       ],
       "ct": 67.524
      },
      {
       "chord": "Bm",
       "text": "دلم",
       "t": 68.834,
       "w": [
        68.834
       ],
       "ct": 68.569
      },
      {
       "chord": "C",
       "text": "آرومه باهات",
       "t": 69.435,
       "w": [
        69.435,
        70.056
       ],
       "ct": 69.59
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "خوبم",
       "t": 71.317,
       "w": [
        71.317
       ],
       "ct": 70.635,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "با",
       "t": 72.338,
       "w": [
        72.338
       ],
       "ct": 71.657
      },
      {
       "chord": "D",
       "text": "تو یا",
       "t": 72.839,
       "w": [
        72.839,
        73.359
       ],
       "ct": 72.702
      },
      {
       "chord": "Em",
       "text": "تو یا",
       "t": 73.639,
       "w": [
        73.639,
        74.4
       ],
       "ct": 73.747
      },
      {
       "chord": "D",
       "text": "تو",
       "t": 74.941,
       "w": [
        74.941
       ],
       "ct": 74.768
      }
     ],
     [
      {
       "chord": "D",
       "text": "آرامشمی",
       "t": 75.542,
       "w": [
        75.542
       ],
       "ct": 74.768,
       "carry": true
      },
      {
       "chord": "C",
       "text": "آخرین خواهشمی",
       "t": 77.103,
       "w": [
        77.103,
        77.824
       ],
       "ct": 75.813
      }
     ]
    ]
   },
   {
    "label": "بند دوم",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "تورو میخوام جای هرچی که ندارم تو بگو",
       "t": 96.444,
       "w": [
        96.444,
        97.445,
        98.366,
        98.707,
        99.387,
        99.587,
        100.388,
        100.589
       ],
       "ct": 95.643
      },
      {
       "chord": "Bm",
       "text": "میمونی باهام",
       "t": 101.95,
       "w": [
        101.95,
        102.831
       ],
       "ct": 101.146
      }
     ],
     [
      {
       "chord": "C",
       "text": "میخوام برات همه دنیامو بذارم",
       "t": 104.673,
       "w": [
        104.673,
        105.734,
        106.695,
        106.975,
        107.836
       ],
       "ct": 104.768
      },
      {
       "chord": "Bm",
       "text": "مثل تو کی میشه برام",
       "t": 108.657,
       "w": [
        108.657,
        109.118,
        110.219,
        110.599,
        111.12
       ],
       "ct": 108.902
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "سرگردونم",
       "t": 118.888,
       "w": [
        118.888
       ],
       "ct": 117.191,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "برگردونم",
       "t": 120.971,
       "w": [
        120.971
       ],
       "ct": 119.258
      }
     ],
     [
      {
       "chord": "D",
       "text": "بازم",
       "t": 123.033,
       "w": [
        123.033
       ],
       "ct": 122.369,
       "carry": true
      },
      {
       "chord": "C",
       "text": "به هوات",
       "t": 123.694,
       "w": [
        123.694,
        123.854
       ],
       "ct": 123.391
      },
      {
       "chord": "Bm",
       "text": "دلم",
       "t": 124.715,
       "w": [
        124.715
       ],
       "ct": 124.436
      },
      {
       "chord": "C",
       "text": "آرومه باهات",
       "t": 125.275,
       "w": [
        125.275,
        125.916
       ],
       "ct": 125.457
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "خوبم",
       "t": 127.177,
       "w": [
        127.177
       ],
       "ct": 126.502,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "با",
       "t": 128.218,
       "w": [
        128.218
       ],
       "ct": 127.524
      },
      {
       "chord": "D",
       "text": "تو یا",
       "t": 128.699,
       "w": [
        128.699,
        129.26
       ],
       "ct": 128.569
      },
      {
       "chord": "Em",
       "text": "تو یا",
       "t": 129.52,
       "w": [
        129.52,
        130.281
       ],
       "ct": 129.591
      },
      {
       "chord": "D",
       "text": "تو",
       "t": 130.781,
       "w": [
        130.781
       ],
       "ct": 130.635
      }
     ],
     [
      {
       "chord": "C",
       "text": "آرامشمی",
       "t": 131.402,
       "w": [
        131.402
       ],
       "ct": 131.657
      },
      {
       "chord": "Bm",
       "text": "آخرین",
       "t": 132.943,
       "w": [
        132.943
       ],
       "ct": 132.702
      },
      {
       "chord": "C",
       "text": "خواهشمی",
       "t": 133.684,
       "w": [
        133.684
       ],
       "ct": 133.747
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "سرگردونم",
       "t": 135.426,
       "w": [
        135.426
       ],
       "ct": 134.769,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "برگردونم",
       "t": 137.528,
       "w": [
        137.528
       ],
       "ct": 135.814
      }
     ],
     [
      {
       "chord": "D",
       "text": "بازم",
       "t": 139.571,
       "w": [
        139.571
       ],
       "ct": 138.902,
       "carry": true
      },
      {
       "chord": "C",
       "text": "به هوات",
       "t": 140.231,
       "w": [
        140.231,
        140.392
       ],
       "ct": 139.947
      },
      {
       "chord": "Bm",
       "text": "دلم",
       "t": 141.252,
       "w": [
        141.252
       ],
       "ct": 140.968
      },
      {
       "chord": "C",
       "text": "آرومه باهات",
       "t": 141.853,
       "w": [
        141.853,
        142.474
       ],
       "ct": 142.013
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "خوبم",
       "t": 143.715,
       "w": [
        143.715
       ],
       "ct": 143.035,
       "carry": true
      },
      {
       "chord": "Em",
       "text": "با",
       "t": 144.736,
       "w": [
        144.736
       ],
       "ct": 144.08
      },
      {
       "chord": "D",
       "text": "تو یا",
       "t": 145.257,
       "w": [
        145.257,
        145.757
       ],
       "ct": 145.125
      },
      {
       "chord": "Em",
       "text": "تو",
       "t": 147.339,
       "w": [
        147.339
       ],
       "ct": 146.146
      },
      {
       "chord": "C",
       "text": "یا",
       "t": 149.001,
       "w": [
        149.001
       ],
       "ct": 148.213
      },
      {
       "chord": "Bm",
       "text": "تو",
       "t": 186.641,
       "w": [
        186.641
       ],
       "ct": 149.258
      }
     ],
     [
      {
       "chord": "D",
       "text": "آرامشمی",
       "t": 189.324,
       "w": [
        189.324
       ],
       "ct": 188.569,
       "carry": true
      },
      {
       "chord": "C",
       "text": "آخرین خواهشمی",
       "t": 190.886,
       "w": [
        190.886,
        191.607
       ],
       "ct": 189.591
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "—",
       "t": 192.702,
       "ct": 192.702
      },
      {
       "chord": "C",
       "text": "—",
       "t": 193.747,
       "ct": 193.747
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 194.769,
       "ct": 194.769
      },
      {
       "chord": "C",
       "text": "—",
       "t": 195.814,
       "ct": 195.814
      },
      {
       "chord": "D",
       "text": "—",
       "t": 196.836,
       "ct": 196.836
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 197.88,
       "ct": 197.88
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "niaz-baran",
  "title": "نیاز",
  "artist": "باران",
  "genre": "پاپ",
  "dateFa": "۵ دی ۱۴۰۵",
  "isNew": true,
  "key": "C#m",
  "tempo": 92,
  "difficulty": "متوسط",
  "poster": "posters/niaz-baran.svg",
  "source": "bot",
  "officialLyrics": true,
  "description": "آکوردهای «نیاز» از باران با ربات آکورد گیتارکینگ از روی خود آهنگ استخراج شده: کل آهنگ با شبکهٔ عمیق ChordNet شنیده شد، وکال با demucs جدا و متن روی صدای خواننده هم‌تراز شد و نتیجه روی نسخهٔ بدون وکال هم چک شد (۸۷٪ هم‌خانوادگی). گام دو دیز مینور است و توالی اصلی C#m و G#m و F#m و A و B است. گوش انسان مرجع نهایی است.",
  "sections": [
   {
    "label": "اینترو",
    "lines": [
     [
      {
       "chord": "C#m7",
       "text": "—",
       "t": 0.0,
       "ct": 0.0
      },
      {
       "chord": "G#m7",
       "text": "—",
       "t": 4.272,
       "ct": 4.272
      },
      {
       "chord": "F#m7",
       "text": "—",
       "t": 8.15,
       "ct": 8.15
      },
      {
       "chord": "G#m7",
       "text": "—",
       "t": 12.028,
       "ct": 12.028
      },
      {
       "chord": "C#m7",
       "text": "—",
       "t": 15.906,
       "ct": 15.906
      }
     ]
    ]
   },
   {
    "label": "بند اول",
    "lines": [
     [
      {
       "chord": "C#m7",
       "text": "نیاز من اینه ببینم هی تو رو",
       "t": 16.476,
       "w": [
        16.476,
        17.136,
        17.517,
        17.877,
        18.618,
        18.818,
        19.058
       ],
       "ct": 15.906
      }
     ],
     [
      {
       "chord": "G#m7",
       "text": "قدم قدم بریم تو این پیاده‌رو",
       "t": 20.299,
       "w": [
        20.299,
        20.8,
        21.3,
        21.741,
        22.001,
        22.261
       ],
       "ct": 19.737
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "بگی بهم دیرم شده بگم نرو نرو",
       "t": 24.203,
       "w": [
        24.203,
        24.684,
        25.184,
        25.624,
        26.105,
        26.645,
        27.126
       ],
       "ct": 23.615
      },
      {
       "chord": "G#m",
       "text": "نرو",
       "t": 27.586,
       "w": [
        27.586
       ],
       "ct": 27.492
      }
     ],
     [
      {
       "chord": "A",
       "text": "شنیدن صدای تو برام نیازه",
       "t": 31.971,
       "w": [
        31.971,
        32.891,
        33.532,
        33.852,
        34.313
       ],
       "ct": 31.417
      }
     ],
     [
      {
       "chord": "G#m7",
       "text": "مهم نی آخرش دلم به تو می‌بازه",
       "t": 35.834,
       "w": [
        35.834,
        36.295,
        36.575,
        37.316,
        37.776,
        37.936,
        38.217
       ],
       "ct": 35.225
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "مهم نی کی می‌سوزه کی داره می‌سازه",
       "t": 39.678,
       "w": [
        39.678,
        40.138,
        40.299,
        40.619,
        41.279,
        41.58,
        42.08
       ],
       "ct": 39.102
      },
      {
       "chord": "G#m7",
       "text": "نرو",
       "t": 43.041,
       "w": [
        43.041
       ],
       "ct": 42.957
      }
     ]
    ]
   },
   {
    "label": "کورس",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "بغلم کن نذار چشم من بباره",
       "t": 47.425,
       "w": [
        47.425,
        48.066,
        48.546,
        49.007,
        49.527,
        49.868
       ],
       "ct": 46.835
      }
     ],
     [
      {
       "chord": "A",
       "text": "بغلم کن",
       "t": 51.289,
       "w": [
        51.289,
        51.91
       ],
       "ct": 50.712
      },
      {
       "chord": "G#m",
       "text": "انگار آخرین باره",
       "t": 52.63,
       "w": [
        52.63,
        53.031,
        53.952
       ],
       "ct": 52.64
      }
     ],
     [
      {
       "chord": "B",
       "text": "بغلم کن",
       "t": 55.153,
       "w": [
        55.153,
        55.773
       ],
       "ct": 54.59
      },
      {
       "chord": "A",
       "text": "منو منم بگم دوباره",
       "t": 56.274,
       "w": [
        56.274,
        57.075,
        57.575,
        58.496
       ],
       "ct": 56.517
      },
      {
       "chord": "B",
       "text": "دوباره دوباره",
       "t": 59.497,
       "w": [
        59.497,
        59.937
       ],
       "ct": 59.095
      }
     ],
     [
      {
       "chord": "B",
       "text": "بغلت آخرین راه فراره",
       "t": 62.9,
       "w": [
        62.9,
        63.661,
        64.562,
        65.302
       ],
       "ct": 62.322
      }
     ],
     [
      {
       "chord": "A",
       "text": "مثل رهایی از چوبه‌ی داره",
       "t": 66.744,
       "w": [
        66.744,
        67.244,
        68.025,
        68.405,
        69.346
       ],
       "ct": 66.2
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "که هرچی می‌خوامو",
       "t": 70.668,
       "w": [
        70.668,
        70.848,
        71.348
       ],
       "ct": 70.078
      },
      {
       "chord": "F#m7",
       "text": "این بغل",
       "t": 72.409,
       "w": [
        72.409,
        72.629
       ],
       "ct": 72.005
      },
      {
       "chord": "G#m",
       "text": "داره",
       "t": 73.71,
       "w": [
        73.71
       ],
       "ct": 73.932
      }
     ]
    ]
   },
   {
    "label": "بریج",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "بهم می‌گن غم قشنگی",
       "t": 93.89,
       "w": [
        93.89,
        94.35,
        94.871,
        95.331
       ],
       "ct": 93.275
      },
      {
       "chord": "G#m7",
       "text": "تو صدامه",
       "t": 96.893,
       "w": [
        96.893,
        97.233
       ],
       "ct": 97.176
      }
     ],
     [
      {
       "chord": "F#m7",
       "text": "واسه اینه که اسم تو روی",
       "t": 101.577,
       "w": [
        101.577,
        102.198,
        102.558,
        102.818,
        103.279,
        104.54
       ],
       "ct": 101.03
      },
      {
       "chord": "G#m7",
       "text": "لبامه",
       "t": 104.98,
       "w": [
        104.98
       ],
       "ct": 104.908
      }
     ],
     [
      {
       "chord": "B",
       "text": "خدا می‌دونه دیدن تو",
       "t": 109.325,
       "w": [
        109.325,
        109.865,
        111.286,
        111.907
       ],
       "ct": 108.832
      },
      {
       "chord": "A",
       "text": "از خدامه",
       "t": 112.468,
       "w": [
        112.468,
        112.708
       ],
       "ct": 112.64
      }
     ],
     [
      {
       "chord": "A",
       "text": "نده",
       "t": 116.091,
       "w": [
        116.091
       ],
       "ct": 112.64,
       "carry": true
      },
      {
       "chord": "B",
       "text": "ادامه",
       "t": 116.631,
       "w": [
        116.631
       ],
       "ct": 116.518
      },
      {
       "chord": "A",
       "text": "نده",
       "t": 120.015,
       "w": [
        120.015
       ],
       "ct": 118.445
      },
      {
       "chord": "G#m",
       "text": "ادامه",
       "t": 120.535,
       "w": [
        120.535
       ],
       "ct": 120.395
      }
     ]
    ]
   },
   {
    "label": "کورس پایانی",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "بغلم کن",
       "t": 124.839,
       "w": [
        124.839,
        125.48
       ],
       "ct": 120.395
      },
      {
       "chord": "C#m",
       "text": "نذار چشم من بباره",
       "t": 125.96,
       "w": [
        125.96,
        126.421,
        126.921,
        127.282
       ],
       "ct": 126.2
      }
     ],
     [
      {
       "chord": "A",
       "text": "بغلم کن",
       "t": 128.703,
       "w": [
        128.703,
        129.324
       ],
       "ct": 128.151
      },
      {
       "chord": "G#m",
       "text": "انگار آخرین باره",
       "t": 130.044,
       "w": [
        130.044,
        130.445,
        131.366
       ],
       "ct": 130.078
      }
     ],
     [
      {
       "chord": "B",
       "text": "بغلم کن",
       "t": 132.567,
       "w": [
        132.567,
        133.187
       ],
       "ct": 132.005
      },
      {
       "chord": "A",
       "text": "منو منم بگم دوباره",
       "t": 133.688,
       "w": [
        133.688,
        134.489,
        134.989,
        135.91
       ],
       "ct": 133.933
      },
      {
       "chord": "B",
       "text": "دوباره",
       "t": 136.911,
       "w": [
        136.911
       ],
       "ct": 136.51
      },
      {
       "chord": "G#m",
       "text": "دوباره",
       "t": 137.892,
       "w": [
        137.892
       ],
       "ct": 137.81
      }
     ],
     [
      {
       "chord": "B",
       "text": "بغلت آخرین راه فراره",
       "t": 140.314,
       "w": [
        140.314,
        141.075,
        141.976,
        142.716
       ],
       "ct": 139.761
      }
     ],
     [
      {
       "chord": "A",
       "text": "مثل رهایی از چوبه‌ی داره",
       "t": 144.158,
       "w": [
        144.158,
        144.658,
        145.479,
        145.819,
        146.74
       ],
       "ct": 143.615
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "که هرچی می‌خوامو",
       "t": 148.082,
       "w": [
        148.082,
        148.262,
        148.762
       ],
       "ct": 147.493
      },
      {
       "chord": "F#m7",
       "text": "این بغل",
       "t": 149.803,
       "w": [
        149.803,
        150.043
       ],
       "ct": 149.42
      },
      {
       "chord": "G#m",
       "text": "داره",
       "t": 151.124,
       "w": [
        151.124
       ],
       "ct": 151.348
      }
     ]
    ]
   },
   {
    "label": "اوترو",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "—",
       "t": 155.225,
       "ct": 155.225
      },
      {
       "chord": "G#m",
       "text": "—",
       "t": 159.103,
       "ct": 159.103
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 160.38,
       "ct": 160.38
      },
      {
       "chord": "G#m",
       "text": "—",
       "t": 161.03,
       "ct": 161.03
      },
      {
       "chord": "F#m7",
       "text": "—",
       "t": 162.958,
       "ct": 162.958
      },
      {
       "chord": "G#m",
       "text": "—",
       "t": 166.835,
       "ct": 166.835
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 168.136,
       "ct": 168.136
      },
      {
       "chord": "G#m",
       "text": "—",
       "t": 168.763,
       "ct": 168.763
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 170.713,
       "ct": 170.713
      }
     ]
    ]
   }
  ]
 },
{
 "slug": "plan-b-yasin-torki",
 "title": "پلن بی",
 "artist": "یاسین ترکی",
 "genre": "پاپ",
 "dateFa": "۳ دی ۱۴۰۵",
 "isNew": true,
 "key": "G#m",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/plan-b-yasin-torki.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/10/Yasin%20Torki-Plan%20B-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "موزیکدل (musicdel.ir)",
  "url": "https://musicdel.ir/single-tracks/672778/"
 },
 "officialLyrics": true,
 "description": "«پلن بی» یاسین ترکی؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۵۶ سگمنت)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده همان چرخه را تأیید کرد. گام سل‌دیز مینور است؛ بند با G#m و A می‌چرخد و کورس چرخه‌ی A – C#m – B – G#m دارد. هر تکرار جدا تحلیل و نوشته شده و آکوردهای پایان مصرع روی همان خط آمده‌اند، نه خط بعد و بدون داش بی‌منطق. متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "A",
      "text": "—",
      "t": 2.206,
      "ct": 2.206
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 3.924,
      "ct": 3.924
     },
     {
      "chord": "A",
      "text": "—",
      "t": 5.642,
      "ct": 5.642
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "کند شده دیگه تیغ",
      "t": 7.307,
      "w": [
       7.307,
       7.708,
       8.168,
       8.589
      ],
      "ct": 7.338
     },
     {
      "chord": "A",
      "text": "تیز قدیما رو نداره",
      "t": 9.029,
      "ct": 9.056,
      "w": [
       9.029,
       9.45,
       10.13,
       10.31
      ]
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "نگاه تو اگه",
      "t": 10.971,
      "ct": 10.774,
      "w": [
       10.971,
       11.592,
       11.912
      ]
     },
     {
      "chord": "A",
      "text": "چشای خیسمو نمیباره",
      "t": 12.232,
      "ct": 12.492,
      "w": [
       12.232,
       12.853,
       13.534
      ]
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 14.211,
      "ct": 14.211,
      "w": []
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "قفس",
      "carry": true,
      "t": 15.676,
      "ct": 14.211,
      "w": [
       15.676
      ]
     },
     {
      "chord": "G#m",
      "text": "بودی برام از تو",
      "t": 16.357,
      "ct": 15.929,
      "w": [
       16.357,
       16.777,
       17.258,
       17.378
      ]
     },
     {
      "chord": "A",
      "text": "لازمه که درام آخه",
      "t": 17.618,
      "ct": 17.624,
      "w": [
       17.618,
       18.239,
       18.459,
       18.959
      ]
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "قد آرزوهامون",
      "t": 19.34,
      "w": [
       19.34,
       20.12
      ],
      "ct": 19.342
     },
     {
      "chord": "A",
      "text": "عزیزم به هم نمیخوره",
      "t": 21.181,
      "ct": 21.06,
      "w": [
       21.181,
       21.742,
       21.902,
       22.142
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 22.779,
      "ct": 22.779,
      "w": []
     }
    ],
    [
     {
      "chord": "A",
      "text": "من از تو همه‌ی چیزی که یادمه یه سری",
      "t": 24.245,
      "w": [
       24.245,
       24.665,
       24.885,
       25.126,
       25.706,
       26.147,
       26.367,
       27.007,
       27.228
      ],
      "ct": 24.474
     },
     {
      "chord": "G#m",
      "text": "فوله",
      "t": 27.648,
      "ct": 27.91,
      "w": [
       27.648
      ]
     }
    ]
   ]
  },
  {
   "label": "کورس",
   "lines": [
    [
     {
      "chord": "A",
      "text": "تو زندگیت بودم ولی",
      "t": 29.37,
      "w": [
       29.37,
       29.57,
       30.711,
       32.193
      ],
      "ct": 29.211
     },
     {
      "chord": "C#m",
      "text": "پلن بیت بودم",
      "t": 33.014,
      "ct": 33.065,
      "w": [
       33.014,
       33.694,
       34.155
      ]
     }
    ],
    [
     {
      "chord": "B",
      "text": "جایی نگو کسیم بودی منم نمیگم",
      "t": 35.816,
      "w": [
       35.816,
       36.277,
       36.877,
       37.558,
       38.659,
       39.26
      ],
      "ct": 36.502
     },
     {
      "chord": "G#m",
      "text": "هیچکسیت بودم",
      "t": 40.061,
      "ct": 39.915,
      "w": [
       40.061,
       40.982
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "تو زندگیت بودم ولی",
      "t": 43.084,
      "w": [
       43.084,
       43.304,
       44.405,
       45.887
      ],
      "ct": 43.352
     },
     {
      "chord": "C#m",
      "text": "پلن بیت بودم",
      "t": 46.747,
      "ct": 46.765,
      "w": [
       46.747,
       47.408,
       47.849
      ]
     }
    ],
    [
     {
      "chord": "B",
      "text": "جایی نگو کسیم بودی منم نمیگم",
      "t": 49.53,
      "w": [
       49.53,
       49.991,
       50.591,
       51.292,
       52.293,
       52.954
      ],
      "ct": 50.202
     },
     {
      "chord": "G#m",
      "text": "هیچکسیت بودم",
      "t": 53.694,
      "ct": 53.638,
      "w": [
       53.694,
       54.736
      ]
     }
    ]
   ]
  },
  {
   "label": "میان‌نواز",
   "lines": [
    [
     {
      "chord": "A",
      "text": "—",
      "t": 57.075,
      "ct": 57.075,
      "w": []
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 60.488,
      "ct": 60.488,
      "w": []
     },
     {
      "chord": "B",
      "text": "—",
      "t": 63.925,
      "ct": 63.925,
      "w": []
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 67.338,
      "ct": 67.338,
      "w": []
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "دست تو دیگه نیست",
      "t": 70.712,
      "w": [
       70.712,
       71.152,
       71.392,
       71.813
      ],
      "ct": 70.774
     },
     {
      "chord": "G#m",
      "text": "حال بد و خوبم",
      "t": 72.494,
      "ct": 72.493,
      "w": [
       72.494,
       72.894,
       73.174,
       73.294
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "تو خودت یه کاری کردی",
      "t": 73.975,
      "ct": 74.211,
      "w": [
       73.975,
       74.155,
       74.616,
       74.816,
       75.236
      ]
     },
     {
      "chord": "G#m",
      "text": "که میخ تو بکوبم",
      "t": 75.677,
      "ct": 75.906,
      "w": [
       75.677,
       75.877,
       76.297,
       76.538
      ]
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 77.624,
      "ct": 77.624,
      "w": []
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "میدونم",
      "carry": true,
      "t": 78.68,
      "w": [
       78.68
      ],
      "ct": 77.624
     },
     {
      "chord": "G#m",
      "text": "عوض شدم تو",
      "t": 79.961,
      "ct": 79.343,
      "w": [
       79.961,
       80.161,
       80.782
      ]
     },
     {
      "chord": "A",
      "text": "آدم بدتومو از",
      "t": 81.042,
      "ct": 81.061,
      "w": [
       81.042,
       81.683,
       82.584
      ]
     },
     {
      "chord": "G#m",
      "text": "خواب پروندی",
      "t": 82.744,
      "ct": 82.779,
      "w": [
       82.744,
       83.184
      ]
     },
     {
      "chord": "A",
      "text": "—",
      "t": 84.497,
      "ct": 84.497,
      "w": []
     }
    ],
    [
     {
      "chord": "A",
      "text": "من اصلا",
      "carry": true,
      "t": 85.527,
      "w": [
       85.527,
       85.847
      ],
      "ct": 84.497
     },
     {
      "chord": "G#m",
      "text": "این نبودم",
      "t": 86.368,
      "w": [
       86.368,
       86.608
      ],
      "ct": 86.192
     },
     {
      "chord": "A",
      "text": "ببین این آدمو به کجاها رسوندی",
      "t": 87.669,
      "ct": 87.911,
      "w": [
       87.669,
       88.169,
       88.43,
       88.97,
       89.171,
       90.051
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 91.347,
      "ct": 91.347,
      "w": []
     }
    ]
   ]
  },
  {
   "label": "کورس پایانی",
   "lines": [
    [
     {
      "chord": "A",
      "text": "تو زندگیت بودم ولی",
      "t": 92.794,
      "w": [
       92.794,
       93.014,
       94.136,
       95.637
      ],
      "ct": 93.066
     },
     {
      "chord": "C#m",
      "text": "پلن بیت بودم",
      "t": 96.458,
      "ct": 96.479,
      "w": [
       96.458,
       97.119,
       97.579
      ]
     }
    ],
    [
     {
      "chord": "B",
      "text": "جایی نگو کسیم بودی منم نمیگم",
      "t": 99.241,
      "w": [
       99.241,
       99.701,
       100.302,
       100.962,
       102.064,
       102.684
      ],
      "ct": 99.915
     },
     {
      "chord": "G#m",
      "text": "هیچکسیت بودم",
      "t": 103.385,
      "ct": 103.352,
      "w": [
       103.385,
       104.426
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "تو زندگیت بودم ولی",
      "t": 106.508,
      "w": [
       106.508,
       106.728,
       107.849,
       109.311
      ],
      "ct": 106.765
     },
     {
      "chord": "C#m",
      "text": "پلن بیت بودم",
      "t": 110.172,
      "ct": 110.202,
      "w": [
       110.172,
       110.853,
       111.273
      ]
     }
    ],
    [
     {
      "chord": "B",
      "text": "جایی نگو کسیم بودی منم نمیگم",
      "t": 112.955,
      "w": [
       112.955,
       113.415,
       114.016,
       114.716,
       115.737,
       116.398
      ],
      "ct": 113.638
     },
     {
      "chord": "G#m",
      "text": "هیچکسیت بودم",
      "t": 117.099,
      "ct": 117.052,
      "w": [
       117.099
      ]
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "A",
      "text": "—",
      "t": 120.512,
      "ct": 120.512,
      "w": []
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 123.925,
      "ct": 123.925,
      "w": []
     },
     {
      "chord": "B",
      "text": "—",
      "t": 127.338,
      "ct": 127.338,
      "w": []
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 130.775,
      "ct": 130.775,
      "w": []
     },
     {
      "chord": "A",
      "text": "—",
      "t": 134.211,
      "ct": 134.211,
      "w": []
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 137.625,
      "ct": 137.625,
      "w": []
     },
     {
      "chord": "B",
      "text": "—",
      "t": 142.364,
      "ct": 141.061,
      "w": [
       142.364
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 144.498,
      "ct": 144.498,
      "w": []
     }
    ]
   ]
  }
 ]
},
{
 "slug": "joone-baba-ali-zand-vakili",
 "title": "جون بابا",
 "artist": "علی زند وکیلی",
 "genre": "پاپ",
 "dateFa": "۱ دی ۱۴۰۵",
 "isNew": true,
 "key": "Gm",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/joone-baba-ali-zand-vakili.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/09/Ali%20Zand%20Vakili-Joone%20Baba-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "موزیکدل (musicdel.ir)",
  "url": "https://musicdel.ir/single-tracks/672356/"
 },
 "officialLyrics": true,
 "description": "«جون بابا» علی زند وکیلی (ترانه: امید روزبه، آهنگ: محمد زند وکیلی، تنظیم و میکس‌ومسترینگ: محسن نامدار)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۱۰۴ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده حدود ۸۳٫۵٪ توافق خانوادگی داد. گام سل مینور است؛ بند با Ab شروع می‌شود و به Gm می‌رسد، همخوان با Cm شروع می‌شود و چرخه‌ی Cm – Gm – Bb – Fm – Ab دارد و میان‌نواز Cm و Gm است. هر تکرار جدا تحلیل و نوشته شده و آکوردهای پایان مصرع روی همان خط آمده‌اند، نه خط بعد و بدون داش بی‌منطق. متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 10.286,
      "ct": 10.286,
      "one": true
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 10.728,
      "ct": 10.728
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "خاک",
      "t": 18.518,
      "ct": 17.833,
      "w": [
       18.518
      ]
     },
     {
      "chord": "Gm",
      "text": "سرده بلند شو خاک سرده",
      "t": 19.9,
      "ct": 19.807,
      "w": [
       19.9,
       20.16,
       21.742,
       23.243,
       24.444
      ]
     },
     {
      "chord": "Cm",
      "text": "عزیزم مثل",
      "t": 24.985,
      "ct": 24.938,
      "w": [
       24.985,
       26.787
      ]
     },
     {
      "chord": "Fm7",
      "text": "دنیای",
      "t": 27.307,
      "ct": 27.237,
      "w": [
       27.307
      ]
     },
     {
      "chord": "Bb7",
      "text": "بی تو",
      "t": 28.248,
      "ct": 28.398,
      "w": [
       28.248,
       28.528
      ]
     },
     {
      "chord": "Eb",
      "text": "مثل دنیای",
      "t": 29.088,
      "ct": 29.536,
      "w": [29.088, 29.629]
     },
     {
      "chord": "Ab",
      "text": "بی تو",
      "t": 30.51,
      "ct": 30.813,
      "w": [30.51, 30.77]
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "مثل دنیای",
      "t": 31.997,
      "ct": 31.997,
      "w": [31.997, 32.6]
     },
     {
      "chord": "Fm7",
      "text": "بی تو",
      "t": 33.228,
      "ct": 33.228,
      "w": [33.228, 33.7]
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "خونه و زندگیت کو",
      "t": 36.617,
      "ct": 33.994,
      "w": [
       36.617,
       37.658,
       37.878,
       39.119
      ]
     },
     {
      "chord": "Ab",
      "text": "—",
      "t": 40.774,
      "ct": 40.774,
      "one": true
     },
     {
      "chord": "Cm",
      "text": "آخ بگردم",
      "t": 41.621,
      "ct": 41.169,
      "w": [
       41.621,
       42.162
      ]
     },
     {
      "chord": "Fm",
      "text": "الهی",
      "t": 42.943,
      "ct": 42.725,
      "w": [
       42.943
      ]
     },
     {
      "chord": "Bb",
      "text": "—",
      "t": 43.886,
      "ct": 43.886
     },
     {
      "chord": "Eb",
      "text": "—",
      "t": 45.07,
      "ct": 45.07
     },
     {
      "chord": "Ab",
      "text": "خونه",
      "t": 46.867,
      "ct": 46.231,
      "w": [
       46.867
      ]
     },
     {
      "chord": "Fm",
      "text": "و زندگی",
      "t": 47.407,
      "ct": 47.438,
      "w": [
       47.407,
       47.507
      ]
     },
     {
      "chord": "Bb",
      "text": "تو",
      "t": 48.528,
      "ct": 48.623,
      "w": [
       48.528
      ]
     },
     {
      "chord": "Ab",
      "text": "خونه و زندگی",
      "t": 49.168,
      "ct": 49.807,
      "w": [49.168, 49.889, 50.149]
     },
     {
      "chord": "Gm",
      "text": "تو",
      "t": 50.991,
      "ct": 50.991,
      "w": [50.991]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "دنیا زندونه",
      "t": 55.635,
      "ct": 55.728,
      "w": [
       55.635,
       56.596
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 57.397,
      "ct": 58.096,
      "w": [
       57.397
      ]
     },
     {
      "chord": "Bb",
      "text": "طاقتم رفت",
      "t": 60.38,
      "ct": 60.395,
      "w": [
       60.38,
       61.902
      ]
     },
     {
      "chord": "Fm",
      "text": "دیگه",
      "t": 62.622,
      "ct": 62.833,
      "w": [
       62.622
      ]
     },
     {
      "chord": "Ab",
      "text": "کی میای خونه بابا",
      "t": 65.445,
      "ct": 65.202,
      "w": [
       65.445,
       65.746,
       66.266,
       66.807
      ]
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "با",
      "t": 69.87,
      "ct": 67.57,
      "w": [
       69.87
      ]
     },
     {
      "chord": "Bb",
      "text": "صدای",
      "t": 70.53,
      "ct": 69.939,
      "w": [
       70.53
      ]
     },
     {
      "chord": "Ab",
      "text": "گرفته",
      "t": 71.311,
      "ct": 72.307,
      "w": [
       71.311
      ]
     },
     {
      "chord": "Fm",
      "text": "هی صدات می‌کنم",
      "t": 75.015,
      "ct": 74.675,
      "w": [
       75.015,
       75.295,
       75.856
      ]
     },
     {
      "chord": "Bb",
      "text": "که",
      "t": 76.917,
      "ct": 77.044,
      "w": [
       76.917
      ]
     },
     {
      "chord": "Ab",
      "text": "تو",
      "t": 79.699,
      "ct": 79.412,
      "w": [
       79.699
      ]
     },
     {
      "chord": "Fm",
      "text": "بگی جون",
      "t": 79.94,
      "ct": 80.596,
      "w": [
       79.94,
       81.021
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 81.461,
      "ct": 81.781,
      "w": [
       81.461
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دنیا زندونه",
      "t": 84.064,
      "ct": 84.103,
      "w": [
       84.064,
       85.005
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 85.766,
      "ct": 86.518,
      "w": [
       85.766
      ]
     },
     {
      "chord": "Bb",
      "text": "طاقتم رفت",
      "t": 89.169,
      "ct": 88.886,
      "w": [
       89.169,
       90.57
      ]
     },
     {
      "chord": "Fm",
      "text": "دیگه",
      "t": 90.971,
      "ct": 91.254,
      "w": [
       90.971
      ]
     },
     {
      "chord": "Ab",
      "text": "کی میای خونه بابا",
      "t": 94.074,
      "ct": 93.6,
      "w": [
       94.074,
       94.174,
       94.694,
       95.235
      ]
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "با",
      "t": 98.278,
      "ct": 95.991,
      "w": [
       98.278
      ]
     },
     {
      "chord": "Bb",
      "text": "صدای",
      "t": 98.999,
      "ct": 98.36,
      "w": [
       98.999
      ]
     },
     {
      "chord": "Ab",
      "text": "گرفته",
      "t": 99.8,
      "ct": 100.728,
      "w": [
       99.8
      ]
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 102.307,
      "ct": 102.307
     },
     {
      "chord": "Fm",
      "text": "هی صدات می‌کنم",
      "t": 103.343,
      "ct": 103.097,
      "w": [
       103.343,
       103.663,
       104.244
      ]
     },
     {
      "chord": "Bb",
      "text": "که",
      "t": 105.305,
      "ct": 105.465,
      "w": [
       105.305
      ]
     },
     {
      "chord": "Ab",
      "text": "تو",
      "t": 108.108,
      "ct": 107.833,
      "w": [
       108.108
      ]
     },
     {
      "chord": "Fm",
      "text": "بگی جون بابا",
      "t": 108.348,
      "ct": 108.994,
      "w": [
       108.348,
       109.389,
       109.809
      ]
     }
    ]
   ]
  },
  {
   "label": "میان‌نواز",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "—",
      "t": 110.202,
      "ct": 110.202
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 115.334,
      "ct": 115.334
     },
     {
      "chord": "Ab",
      "text": "—",
      "t": 121.231,
      "ct": 121.231,
      "one": true
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 121.626,
      "ct": 121.626
     },
     {
      "chord": "Eb",
      "text": "—",
      "t": 124.413,
      "ct": 124.413,
      "one": true
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 124.807,
      "ct": 124.807
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 140.992,
      "ct": 140.992
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 143.36,
      "ct": 143.36
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "دردمندم",
      "t": 150.29,
      "ct": 150.071,
      "w": [
       150.29
      ],
      "one": true
     },
     {
      "chord": "Gm7",
      "text": "—",
      "t": 150.465,
      "ct": 150.465
     },
     {
      "chord": "Gm",
      "text": "عزیزم تنها دردم تو",
      "t": 152.032,
      "ct": 151.255,
      "w": [
       152.032,
       155.075,
       155.976,
       156.636
      ]
     },
     {
      "chord": "Ab",
      "text": "دنیا",
      "t": 156.876,
      "ct": 157.571,
      "w": [
       156.876
      ]
     },
     {
      "chord": "Cm",
      "text": "درد دوریت",
      "t": 160.02,
      "ct": 159.939,
      "w": [
       160.02,
       160.8
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 161.881,
      "ct": 162.307,
      "w": [
       161.881
      ],
      "one": true
     },
     {
      "chord": "Gm7",
      "text": "—",
      "t": 162.702,
      "ct": 162.702
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "این که حتی تو خوابام درد داری",
      "t": 164.624,
      "ct": 164.676,
      "w": [
       164.624,
       165.285,
       165.505,
       166.086,
       166.346,
       169.309,
       170.27
      ]
     },
     {
      "chord": "Ab",
      "text": "نمیگی از",
      "t": 170.81,
      "ct": 171.781,
      "w": [
       170.81,
       174.154
      ]
     },
     {
      "chord": "Cm",
      "text": "صبوریت",
      "t": 174.654,
      "ct": 174.15,
      "w": [
       174.654
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 176.015,
      "ct": 176.518,
      "w": [
       176.015
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "دنیا زندونه",
      "t": 181.181,
      "ct": 181.255,
      "w": [
       181.181,
       182.142
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 182.962,
      "ct": 183.484,
      "w": [
       182.962
      ]
     },
     {
      "chord": "Bb",
      "text": "طاقتم رفت",
      "t": 185.885,
      "ct": 185.504,
      "w": [
       185.885,
       187.187
      ]
     },
     {
      "chord": "Fm",
      "text": "دیگه کی میای خونه بابا",
      "t": 188.188,
      "ct": 188.151,
      "w": [
       188.188,
       190.93,
       191.291,
       191.811,
       192.392
      ]
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 193.167,
      "ct": 193.167
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "با",
      "t": 195.415,
      "ct": 194.281,
      "w": [
       195.415
      ]
     },
     {
      "chord": "Bb",
      "text": "صدای",
      "t": 196.055,
      "ct": 195.466,
      "w": [
       196.055
      ]
     },
     {
      "chord": "Ab",
      "text": "گرفته",
      "t": 196.856,
      "ct": 197.834,
      "w": [
       196.856
      ]
     },
     {
      "chord": "Fm",
      "text": "هی",
      "t": 200.44,
      "ct": 200.202,
      "w": [
       200.44
      ],
      "one": true
     },
     {
      "chord": "Fm7",
      "text": "صدات",
      "t": 200.78,
      "ct": 200.597,
      "w": [
       200.78
      ]
     },
     {
      "chord": "Fm",
      "text": "می‌کنم",
      "t": 201.341,
      "ct": 201.387,
      "w": [
       201.341
      ]
     },
     {
      "chord": "Bb",
      "text": "که",
      "t": 202.422,
      "ct": 202.571,
      "w": [
       202.422
      ]
     },
     {
      "chord": "Ab",
      "text": "تو بگی",
      "t": 205.225,
      "ct": 204.939,
      "w": [
       205.225,
       205.445
      ]
     },
     {
      "chord": "Fm",
      "text": "جون",
      "t": 206.486,
      "ct": 206.124,
      "w": [
       206.486
      ]
     },
     {
      "chord": "Gm",
      "text": "بابا",
      "t": 206.926,
      "ct": 207.308,
      "w": [
       206.926
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دنیا زندونه",
      "t": 209.609,
      "ct": 209.653,
      "w": [
       209.609,
       210.57
      ]
     },
     {
      "chord": "Gm7",
      "text": "بابا",
      "t": 211.311,
      "ct": 212.045,
      "w": [
       211.311
      ],
      "one": true
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 212.439,
      "ct": 212.439
     },
     {
      "chord": "Bb",
      "text": "طاقتم رفت",
      "t": 214.654,
      "ct": 214.413,
      "w": [
       214.654,
       215.555
      ]
     },
     {
      "chord": "Ab",
      "text": "دیگه",
      "t": 216.596,
      "ct": 216.781,
      "w": [
       216.596
      ]
     },
     {
      "chord": "Fm",
      "text": "کی میای خونه بابا",
      "t": 219.619,
      "ct": 219.127,
      "w": [
       219.619,
       219.739,
       220.24,
       220.76
      ]
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 221.518,
      "ct": 221.518
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "با",
      "t": 223.843,
      "ct": 223.492,
      "w": [
       223.843
      ],
      "one": true
     },
     {
      "chord": "Bb",
      "text": "صدای",
      "t": 224.464,
      "ct": 223.887,
      "w": [
       224.464
      ]
     },
     {
      "chord": "Ab",
      "text": "گرفته",
      "t": 225.265,
      "ct": 226.255,
      "w": [
       225.265
      ]
     },
     {
      "chord": "Fm7",
      "text": "هی",
      "t": 228.888,
      "ct": 228.624,
      "w": [
       228.888
      ],
      "one": true
     },
     {
      "chord": "Fm",
      "text": "صدات می‌کنم",
      "t": 229.209,
      "ct": 229.042,
      "w": [
       229.209,
       229.769
      ]
     },
     {
      "chord": "Bb",
      "text": "که",
      "t": 230.87,
      "ct": 230.992,
      "w": [
       230.87
      ]
     },
     {
      "chord": "Ab",
      "text": "تو بگی",
      "t": 233.673,
      "ct": 233.361,
      "w": [
       233.673,
       233.873
      ]
     },
     {
      "chord": "Bb",
      "text": "جون",
      "t": 234.854,
      "ct": 234.94,
      "w": [
       234.854
      ],
      "one": true
     },
     {
      "chord": "Fm",
      "text": "بابا",
      "t": 235.275,
      "ct": 235.311,
      "w": [
       235.275
      ],
      "one": true
     },
     {
      "chord": "Gm",
      "text": "—",
      "t": 235.729,
      "ct": 235.729
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Eb",
      "text": "—",
      "t": 238.097,
      "ct": 238.097
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 240.466,
      "ct": 240.466
     },
     {
      "chord": "Ab",
      "text": "—",
      "t": 242.834,
      "ct": 242.834
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 245.203,
      "ct": 245.203
     }
    ]
   ]
  }
 ]
},
{
 "slug": "akhare-paeez-puzzle-band",
 "title": "آخر پاییز",
 "artist": "پازل بند",
 "genre": "پاپ",
 "dateFa": "۲۹ آذر ۱۴۰۵",
 "isNew": true,
 "key": "Fm",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/akhare-paeez-puzzle-band.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/09/Puzzle%20Band-Akhare%20Paeez-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "موزیکدل (musicdel.ir)",
  "url": "https://musicdel.ir/single-tracks/671291/"
 },
 "officialLyrics": true,
 "description": "«آخر پاییز» پازل بند (تنظیم: آرین بهاری، منتشرشده ۲۹ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۴۲ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده حدود ۹۳٫۳٪ توافق خانوادگی داد. گام فا مینور است؛ بند Fm – Cm – Db – Cm، پیش‌همخوان Fm – Eb – Cm – Db و همخوان با Fm شروع می‌شود و میان‌نواز Fm – Cm – Bbm7 – Cm است. هر تکرار جدا تحلیل و نوشته شده و آکوردهای پایان مصرع روی همان خط آمده‌اند، نه خط بعد و بدون داش بی‌منطق. متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "منو ببخش اگه هنوز گیر دلم",
      "t": 10.051,
      "ct": 6.734,
      "w": [
       10.051,
       10.472,
       11.373,
       11.773,
       12.514,
       12.954
      ]
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اگه می‌بینی حالم بده",
      "t": 13.875,
      "ct": 11.726,
      "w": [
       13.875,
       14.216,
       14.997,
       15.878
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "منو ببخش اگه می‌گم پاشو بیا",
      "t": 16.719,
      "ct": 16.765,
      "w": [
       16.719,
       17.139,
       18.04,
       18.36,
       19.201,
       19.642
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دیگه زیادی طولش نده",
      "t": 20.483,
      "ct": 16.765,
      "w": [
       20.483,
       20.843,
       21.524,
       22.525
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "یه طرفه‌ست به طرفت راه دلم",
      "t": 23.406,
      "ct": 23.406,
      "w": [
       23.406,
       23.546,
       24.627,
       24.788,
       25.889,
       26.309
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "اگه می‌تونی دورم نزن",
      "t": 27.19,
      "ct": 23.406,
      "w": [
       27.19,
       27.491,
       28.332,
       29.193
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "اگه می‌گم عاشقتم بگو منم",
      "t": 30.134,
      "ct": 30.07,
      "w": [
       30.134,
       30.454,
       31.355,
       32.556,
       32.957
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "یه دفعه توی ذوقم نزن",
      "t": 33.818,
      "ct": 30.07,
      "w": [
       33.818,
       33.978,
       34.358,
       34.979,
       35.88
      ]
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "هوامو نداری سر به هوایی",
      "t": 37.121,
      "ct": 36.734,
      "w": [
       37.121,
       37.762,
       38.343,
       39.224,
       39.424
      ]
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "هوستو دارم",
      "t": 41.106,
      "ct": 40.054,
      "w": [
       41.106,
       41.686
      ]
     },
     {
      "chord": "Cm",
      "text": "هنوز",
      "t": 42.828,
      "ct": 43.398,
      "w": [
       42.828
      ],
      "one": true
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "اونا یه کپی بیخودن از",
      "t": 43.849,
      "ct": 43.816,
      "w": [
       43.849,
       44.189,
       44.369,
       45.05,
       46.512
      ]
     },
     {
      "chord": "Db",
      "text": "من",
      "t": 46.732,
      "ct": 46.742,
      "w": [
       46.732
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "آتیش من اصل",
      "t": 47.613,
      "ct": 46.742,
      "w": [
       47.613,
       48.154,
       48.955
      ]
     },
     {
      "chord": "Fm",
      "text": "هنوز",
      "t": 49.475,
      "ct": 50.062,
      "w": [
       49.475
      ]
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "یه بوم و دو هوایی شده",
      "t": 50.456,
      "ct": 50.062,
      "w": [
       50.456,
       50.676,
       50.977,
       51.097,
       51.357,
       52.498
      ]
     },
     {
      "chord": "Eb",
      "text": "کارات",
      "t": 52.939,
      "ct": 53.383,
      "w": [
       52.939
      ]
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "هوایی شدی یه چند روزیه",
      "t": 53.9,
      "ct": 53.383,
      "w": [
       53.9,
       54.401,
       54.801,
       54.981,
       55.902
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "گوشیتو همه جا می‌ذاری",
      "t": 57.144,
      "ct": 56.726,
      "w": [
       57.144,
       57.824,
       58.145,
       58.385
      ]
     },
     {
      "chord": "Db",
      "text": "برعکس",
      "t": 59.646,
      "ct": 60.047,
      "w": [
       59.646
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تو تماسا اسم کیه",
      "t": 60.11,
      "ct": 60.047,
      "w": [
       60.11,
       60.5,
       61.3,
       62.1
      ]
     }
    ]
   ]
  },
  {
   "label": "میان‌نواز",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "—",
      "t": 66.734,
      "ct": 66.734
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 73.398,
      "ct": 73.398
     },
     {
      "chord": "Bbm7",
      "text": "—",
      "t": 80.062,
      "ct": 80.062
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 86.727,
      "ct": 86.727
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "عشق یعنی یه خط وسط خاطره‌ها خاطرتم",
      "t": 90.14,
      "ct": 90.07,
      "w": [
       90.14,
       91.061,
       91.342,
       91.642,
       92.723,
       93.344,
       95.426
      ]
     },
     {
      "chord": "Cm",
      "text": "نیست",
      "t": 96.688,
      "ct": 96.734,
      "w": [
       96.688
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "که منو تو چه جایی آشنا شدیم آخر",
      "t": 97.709,
      "ct": 96.734,
      "w": [
       97.709,
       97.929,
       98.31,
       99.391,
       99.591,
       100.172,
       100.852,
       102.234
      ]
     },
     {
      "chord": "Db",
      "text": "پاییز",
      "t": 102.975,
      "ct": 103.398,
      "w": [
       102.975
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "بعد چشات افتادم تو یه شب سرد غم‌انگیز",
      "t": 104.416,
      "ct": 103.398,
      "w": [
       104.416,
       104.777,
       106.118,
       106.679,
       107.32,
       107.5,
       108.761,
       109.402
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "بعد تو من همه رو دیدم هنوز هیشکی مثلت نیست",
      "t": 111.064,
      "ct": 110.063,
      "w": [
       111.064,
       111.444,
       111.684,
       112.746,
       113.166,
       113.366,
       114.307,
       115.469,
       116.069,
       116.73
      ]
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "هوامو نداری سر به هوایی",
      "t": 117.251,
      "ct": 116.727,
      "w": [
       117.251,
       117.771,
       118.352,
       119.233,
       119.453
      ]
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "هوستو دارم",
      "t": 121.115,
      "ct": 120.07,
      "w": [
       121.115,
       121.696
      ]
     },
     {
      "chord": "Cm",
      "text": "هنوز",
      "t": 122.837,
      "ct": 123.414,
      "w": [
       122.837
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "اونا یه کپی بیخودن از",
      "t": 123.858,
      "ct": 123.414,
      "w": [
       123.858,
       124.218,
       124.379,
       125.059,
       126.521
      ]
     },
     {
      "chord": "Db",
      "text": "من",
      "t": 126.781,
      "ct": 126.735,
      "w": [
       126.781
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "آتیش من اصل هنوز",
      "t": 127.622,
      "ct": 126.735,
      "w": [
       127.622,
       128.163,
       128.503,
       129.444
      ]
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "یه بوم و دو هوایی شده",
      "t": 130.465,
      "ct": 130.055,
      "w": [
       130.465,
       130.686,
       130.986,
       131.106,
       131.366,
       132.508
      ]
     },
     {
      "chord": "Eb",
      "text": "کارات",
      "t": 132.948,
      "ct": 133.399,
      "w": [
       132.948
      ]
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "هوایی شدی یه چند روزیه",
      "t": 133.889,
      "ct": 133.399,
      "w": [
       133.889,
       134.41,
       134.81,
       135.01,
       135.911
      ]
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "گوشیتو همه جا می‌ذاری",
      "t": 137.153,
      "ct": 136.742,
      "w": [
       137.153,
       137.774,
       138.174,
       138.414
      ]
     },
     {
      "chord": "Db",
      "text": "برعکس",
      "t": 139.656,
      "ct": 140.063,
      "w": [
       139.656
      ]
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تو تماسا اسم کیه",
      "t": 140.837,
      "ct": 140.063,
      "w": [
       140.837,
       141.227,
       142.027,
       142.827
      ]
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Db",
      "text": "—",
      "t": 143.406,
      "ct": 143.406
     },
     {
      "chord": "Bbm7",
      "text": "—",
      "t": 146.75,
      "ct": 146.75
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 150.094,
      "ct": 150.094
     },
     {
      "chord": "Eb",
      "text": "—",
      "t": 153.437,
      "ct": 153.437
     },
     {
      "chord": "Cm",
      "text": "—",
      "t": 154.273,
      "ct": 154.273
     }
    ]
   ]
  }
 ]
},
{
 "slug": "dokhtare-khoob-majid-razavi",
 "title": "دختر خوب",
 "artist": "مجید رضوی",
 "genre": "پاپ",
 "dateFa": "۱۱ آذر ۱۴۰۵",
 "isNew": true,
 "key": "F#m",
 "tempo": 89,
 "difficulty": "متوسط",
 "poster": "posters/dokhtare-khoob-majid-razavi.svg",
 "source": "bot",
 "audio": "https://dl.gisomusic.com/Music/1405/09/11/Majid%20Razavi%20-%20Dokhtare%20Khoob.mp3",
 "sourceRef": {
  "name": "گیسوموزیک (gisomusic.com)",
  "url": "https://gisomusic.com/%d9%85%d8%ac%db%8c%d8%af-%d8%b1%d8%b6%d9%88%db%8c-%d8%af%d8%ae%d8%aa%d8%b1-%d8%ae%d9%88%d8%a8/"
 },
 "officialLyrics": true,
 "description": "«دختر خوب» مجید رضوی (ترانه و موزیک: مجید رضوی و آرشا رادین، تنظیم: میلاد ترابی و محسن افراسیابی، منتشرشده ۱۱ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۸۶ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده حدود ۹۵٫۵٪ توافق خانوادگی داد. گام فا دیز مینور و چرخه‌ی اصلی بند F#m – C#m – D و همخوان C#7 – Bm7 – E7 – A – D است؛ هر تکرار جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع روی همان خط آمده‌اند، نه خط بعد و بدون داش بی‌منطق. متن از نوا‌هنگ و فایل صوتی از گیسوموزیک آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "روی شونه‌هات سرمو می‌ذارمو",
      "t": 6.968,
      "ct": 6.664,
      "w": [
       6.968,
       7.248,
       7.808,
       8.289
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "وقتی خسته‌ام از همه می‌برمو",
      "t": 9.61,
      "ct": 9.056,
      "w": [
       9.61,
       9.951,
       10.511,
       10.672,
       10.972
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "تا فیس تو رو نگاه می‌کنمو",
      "t": 12.474,
      "ct": 11.773,
      "w": [
       12.474,
       12.614,
       12.834,
       13.114,
       13.254,
       13.595
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "همه چی میره سریع از یادمو",
      "t": 14.476,
      "ct": 14.476,
      "w": [
       14.476,
       14.756,
       15.116,
       15.377,
       15.637,
       15.757
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D",
      "text": "دختر",
      "t": 16.258,
      "ct": 16.258,
      "w": [
       16.258
      ]
     },
     {
      "chord": "F#m",
      "text": "خوب من تو همه جوره",
      "t": 17.139,
      "ct": 16.625,
      "w": [
       17.139,
       17.759,
       18.92,
       19.261,
       19.801
      ]
     },
     {
      "chord": "C#m7",
      "text": "خوبی",
      "t": 20.422,
      "ct": 20.619,
      "w": [
       20.422
      ]
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "من می‌میرم",
      "t": 21.563,
      "ct": 20.619,
      "w": [
       21.563,
       21.864
      ]
     },
     {
      "chord": "D",
      "text": "بری مطمئنم",
      "t": 22.905,
      "ct": 22.593,
      "w": [
       22.905,
       24.206
      ]
     },
     {
      "chord": "A",
      "text": "می‌دونی",
      "t": 25.508,
      "ct": 25.263,
      "w": [
       25.508
      ]
     }
    ],
    [
     {
      "chord": "E",
      "text": "دختر",
      "t": 26.849,
      "ct": 26.587,
      "w": [
       26.849
      ]
     },
     {
      "chord": "F#m",
      "text": "خوب من شاید حس کنی",
      "t": 27.71,
      "ct": 27.91,
      "w": [
       27.71,
       28.371,
       29.512,
       29.832,
       30.173
      ]
     },
     {
      "chord": "C#m",
      "text": "بفهمی",
      "t": 30.854,
      "ct": 30.557,
      "w": [
       30.854
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "که قشنگ‌ترین",
      "t": 32.155,
      "ct": 30.557,
      "w": [
       32.155,
       32.295
      ]
     },
     {
      "chord": "D",
      "text": "صدف ته عمق",
      "t": 33.476,
      "ct": 33.205,
      "w": [
       33.476,
       34.838,
       35.258
      ]
     },
     {
      "chord": "A",
      "text": "این",
      "t": 35.899,
      "ct": 35.875,
      "w": [
       35.899
      ],
      "one": true
     },
     {
      "chord": "F#m",
      "text": "دلمی",
      "t": 36.139,
      "ct": 36.548,
      "w": [
       36.139
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#7",
      "text": "بمون پیش",
      "t": 40.464,
      "ct": 38.522,
      "w": [
       40.464,
       40.764
      ]
     },
     {
      "chord": "Bm7",
      "text": "من حتی اگه یه شهر باهام",
      "t": 41.145,
      "ct": 41.169,
      "w": [
       41.145,
       41.986,
       42.146,
       42.486,
       42.747,
       43.107
      ]
     },
     {
      "chord": "E7",
      "text": "نبود",
      "t": 43.447,
      "ct": 43.816,
      "w": [
       43.447
      ]
     }
    ],
    [
     {
      "chord": "E7",
      "text": "سفیده ما اسب",
      "t": 44.428,
      "ct": 43.816,
      "w": [
       44.428,
       44.969,
       45.189
      ]
     },
     {
      "chord": "A",
      "text": "قصه‌مون",
      "t": 45.83,
      "ct": 46.486,
      "w": [
       45.83
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "عشقای قبل از تو عشق",
      "t": 47.151,
      "ct": 46.486,
      "w": [
       47.151,
       47.612,
       47.952,
       48.132,
       48.533
      ]
     },
     {
      "chord": "D",
      "text": "نبود",
      "t": 48.773,
      "ct": 49.133,
      "w": [
       48.773
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "کاشکی نشه این روزا",
      "t": 49.734,
      "ct": 49.133,
      "w": [
       49.734,
       50.115,
       50.535,
       50.835
      ]
     },
     {
      "chord": "Bm",
      "text": "تموم",
      "t": 51.356,
      "ct": 51.78,
      "w": [
       51.356
      ]
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نگهت می‌دارم من",
      "t": 52.417,
      "ct": 52.431,
      "w": [
       52.417,
       52.918,
       53.738
      ]
     },
     {
      "chord": "C#m7",
      "text": "پهلوم",
      "t": 54.039,
      "ct": 54.428,
      "w": [
       54.039
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#7",
      "text": "بمون پیش",
      "t": 56.401,
      "ct": 54.428,
      "w": [
       56.401,
       56.702
      ]
     },
     {
      "chord": "Bm7",
      "text": "من حتی اگه یه شهر باهام",
      "t": 57.062,
      "ct": 57.098,
      "w": [
       57.062,
       57.923,
       58.063,
       58.404,
       58.684,
       59.024
      ]
     },
     {
      "chord": "E7",
      "text": "نبود",
      "t": 59.385,
      "ct": 59.745,
      "w": [
       59.385
      ]
     }
    ],
    [
     {
      "chord": "E7",
      "text": "سفیده ما اسب",
      "t": 60.326,
      "ct": 59.745,
      "w": [
       60.326,
       60.866,
       61.127
      ]
     },
     {
      "chord": "A",
      "text": "قصه‌مون",
      "t": 61.727,
      "ct": 62.392,
      "w": [
       61.727
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "عشقای قبل از تو عشق",
      "t": 63.069,
      "ct": 62.392,
      "w": [
       63.069,
       63.509,
       63.829,
       64.03,
       64.43
      ]
     },
     {
      "chord": "D",
      "text": "نبود",
      "t": 64.65,
      "ct": 65.039,
      "w": [
       64.65
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "کاشکی نشه این روزا",
      "t": 65.631,
      "ct": 65.039,
      "w": [
       65.631,
       66.012,
       66.452,
       66.713
      ]
     },
     {
      "chord": "Bm",
      "text": "تموم",
      "t": 67.273,
      "ct": 67.686,
      "w": [
       67.273
      ]
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نگهت می‌دارم من",
      "t": 68.314,
      "ct": 67.686,
      "w": [
       68.314,
       68.835,
       69.636
      ]
     },
     {
      "chord": "C#7",
      "text": "پهلوم",
      "t": 69.936,
      "ct": 70.356,
      "w": [
       69.936
      ]
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "Bm7",
      "text": "—",
      "t": 72.98,
      "ct": 72.98
     },
     {
      "chord": "E7",
      "text": "—",
      "t": 75.651,
      "ct": 75.651
     }
    ],
    [
     {
      "chord": "A",
      "text": "—",
      "t": 78.298,
      "ct": 78.298
     },
     {
      "chord": "D",
      "text": "—",
      "t": 80.945,
      "ct": 80.945
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "—",
      "t": 83.592,
      "ct": 83.592
     },
     {
      "chord": "C#7",
      "text": "—",
      "t": 86.239,
      "ct": 86.239
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "توو بغلت که گم",
      "t": 89.477,
      "ct": 88.909,
      "w": [
       89.477,
       89.758,
       90.679,
       90.879
      ]
     },
     {
      "chord": "C#m",
      "text": "میشم",
      "t": 91.119,
      "ct": 91.556,
      "w": [
       91.119
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "قطره قطره از",
      "t": 91.84,
      "ct": 91.556,
      "w": [
       91.84,
       92.34,
       92.921
      ]
     },
     {
      "chord": "C#m7",
      "text": "عشقت پر",
      "t": 93.141,
      "ct": 92.88,
      "w": [
       93.141,
       93.562
      ]
     },
     {
      "chord": "D",
      "text": "میشم",
      "t": 93.842,
      "ct": 94.203,
      "w": [
       93.842
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "تو برام با همه فرق داری",
      "t": 95.003,
      "ct": 94.203,
      "w": [
       95.003,
       95.184,
       95.524,
       95.724,
       96.145,
       96.505
      ]
     },
     {
      "chord": "A",
      "text": "عشق",
      "t": 97.126,
      "ct": 96.85,
      "w": [
       97.126
      ]
     },
     {
      "chord": "E",
      "text": "—",
      "t": 98.197,
      "ct": 98.197
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "من که از تو خسته نمیشم",
      "t": 99.789,
      "ct": 99.498,
      "w": [
       99.789,
       100.089,
       100.389,
       100.609,
       100.77,
       101.31
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "می‌کنم به تو عشقمو بیشتر",
      "t": 102.431,
      "ct": 102.145,
      "w": [
       102.431,
       103.092,
       103.272,
       103.573,
       104.093
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "تو برام فرق داری با همه",
      "t": 105.595,
      "ct": 104.815,
      "w": [
       105.595,
       105.775,
       106.095,
       106.456,
       106.816,
       107.077
      ]
     },
     {
      "chord": "A",
      "text": "عشق",
      "t": 107.75,
      "ct": 107.462,
      "w": [
       107.75
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#7",
      "text": "دختر",
      "t": 111.742,
      "ct": 110.782,
      "w": [
       111.742
      ]
     },
     {
      "chord": "F#m",
      "text": "خوب من تو همه جوره",
      "t": 112.623,
      "ct": 112.779,
      "w": [
       112.623,
       113.243,
       114.404,
       114.745,
       115.285
      ]
     },
     {
      "chord": "C#m7",
      "text": "خوبی",
      "t": 115.906,
      "ct": 116.077,
      "w": [
       115.906
      ]
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "من می‌میرم",
      "t": 117.047,
      "ct": 116.077,
      "w": [
       117.047,
       117.368
      ]
     },
     {
      "chord": "D",
      "text": "بری مطمئنم",
      "t": 118.389,
      "ct": 118.073,
      "w": [
       118.389,
       119.69
      ]
     },
     {
      "chord": "A",
      "text": "می‌دونی",
      "t": 120.972,
      "ct": 120.721,
      "w": [
       120.972
      ]
     }
    ],
    [
     {
      "chord": "E",
      "text": "دختر",
      "t": 122.313,
      "ct": 122.067,
      "w": [
       122.313
      ]
     },
     {
      "chord": "F#m",
      "text": "خوب من شاید حس کنی",
      "t": 123.174,
      "ct": 123.368,
      "w": [
       123.174,
       123.835,
       124.976,
       125.316,
       125.657
      ]
     },
     {
      "chord": "C#m",
      "text": "بفهمی",
      "t": 126.317,
      "ct": 126.038,
      "w": [
       126.317
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "که قشنگ‌ترین",
      "t": 127.619,
      "ct": 127.361,
      "w": [
       127.619,
       127.759
      ]
     },
     {
      "chord": "D",
      "text": "صدف ته عمق این",
      "t": 128.96,
      "ct": 128.685,
      "w": [
       128.96,
       130.282,
       130.702,
       131.363
      ]
     },
     {
      "chord": "F#m",
      "text": "دلمی",
      "t": 131.623,
      "ct": 132.005,
      "w": [
       131.623
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#7",
      "text": "بمون پیش",
      "t": 135.948,
      "ct": 133.979,
      "w": [
       135.948,
       136.248
      ]
     },
     {
      "chord": "Bm7",
      "text": "من حتی اگه یه شهر باهام",
      "t": 136.629,
      "ct": 136.649,
      "w": [
       136.629,
       137.369,
       137.65,
       137.99,
       138.23,
       138.591
      ]
     },
     {
      "chord": "E7",
      "text": "نبود",
      "t": 138.931,
      "ct": 139.297,
      "w": [
       138.931
      ]
     }
    ],
    [
     {
      "chord": "E7",
      "text": "سفیده ما اسب",
      "t": 140.012,
      "ct": 139.297,
      "w": [
       140.012,
       140.433,
       140.673
      ]
     },
     {
      "chord": "A",
      "text": "قصه‌مون",
      "t": 141.294,
      "ct": 141.944,
      "w": [
       141.294
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "عشقای قبل از تو عشق",
      "t": 142.635,
      "ct": 141.944,
      "w": [
       142.635,
       143.076,
       143.376,
       143.596,
       143.716
      ]
     },
     {
      "chord": "D",
      "text": "نبود",
      "t": 144.237,
      "ct": 144.591,
      "w": [
       144.237
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "کاشکی نشه این روزا",
      "t": 145.198,
      "ct": 144.591,
      "w": [
       145.198,
       145.578,
       146.019,
       146.259
      ]
     },
     {
      "chord": "Bm",
      "text": "تموم",
      "t": 146.84,
      "ct": 147.238,
      "w": [
       146.84
      ]
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نگهت می‌دارم من",
      "t": 147.901,
      "ct": 147.238,
      "w": [
       147.901,
       148.401,
       149.202
      ]
     },
     {
      "chord": "C#7",
      "text": "پهلوم",
      "t": 149.503,
      "ct": 149.908,
      "w": [
       149.503
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#7",
      "text": "بمون پیش",
      "t": 151.865,
      "ct": 149.908,
      "w": [
       151.865,
       152.166
      ]
     },
     {
      "chord": "Bm7",
      "text": "من حتی اگه یه شهر باهام",
      "t": 152.546,
      "ct": 152.555,
      "w": [
       152.546,
       153.387,
       153.527,
       153.887,
       154.148,
       154.508
      ]
     },
     {
      "chord": "E7",
      "text": "نبود",
      "t": 154.869,
      "ct": 155.202,
      "w": [
       154.869
      ]
     }
    ],
    [
     {
      "chord": "E7",
      "text": "سفیده ما اسب قصه‌مون",
      "t": 155.81,
      "ct": 155.202,
      "w": [
       155.81,
       156.33,
       156.61,
       157.111
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "عشقای قبل از تو عشق",
      "t": 158.51,
      "ct": 157.849,
      "w": [
       158.51,
       158.95,
       159.27,
       159.47,
       159.59
      ]
     },
     {
      "chord": "D",
      "text": "نبود",
      "t": 160.11,
      "ct": 160.496,
      "w": [
       160.11
      ]
     }
    ],
    [
     {
      "chord": "D",
      "text": "کاشکی نشه این روزا",
      "t": 161.115,
      "ct": 160.496,
      "w": [
       161.115,
       161.476,
       161.916,
       162.136
      ]
     },
     {
      "chord": "Bm",
      "text": "تموم",
      "t": 162.757,
      "ct": 163.167,
      "w": [
       162.757
      ]
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نگهت می‌دارم من",
      "t": 163.798,
      "ct": 163.167,
      "w": [
       163.798,
       164.319,
       165.1
      ]
     },
     {
      "chord": "C#7",
      "text": "پهلوم",
      "t": 165.42,
      "ct": 165.814,
      "w": [
       165.42
      ]
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 168.461,
      "ct": 168.461
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 171.108,
      "ct": 171.108
     }
    ],
    [
     {
      "chord": "D",
      "text": "—",
      "t": 173.755,
      "ct": 173.755
     },
     {
      "chord": "A",
      "text": "—",
      "t": 176.425,
      "ct": 176.425
     },
     {
      "chord": "E",
      "text": "—",
      "t": 177.749,
      "ct": 177.749
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 179.072,
      "ct": 179.072
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 181.719,
      "ct": 181.719
     }
    ],
    [
     {
      "chord": "D",
      "text": "—",
      "t": 184.366,
      "ct": 184.366
     },
     {
      "chord": "F#m",
      "text": "—",
      "t": 189.01,
      "ct": 189.01
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "—",
      "t": 192.331,
      "ct": 192.331
     },
     {
      "chord": "D",
      "text": "—",
      "t": 194.978,
      "ct": 194.978
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 199.715,
      "ct": 199.715
     }
    ]
   ]
  }
 ]
},
{
 "slug": "to-baladi-mano-sami-beigi",
 "title": "تو بلدی منو",
 "artist": "سامی بیگی",
 "genre": "پاپ",
 "dateFa": "۱۲ آذر ۱۴۰۵",
 "isNew": true,
 "key": "C#m",
 "tempo": 68,
 "difficulty": "متوسط",
 "poster": "posters/to-baladi-mano-sami-beigi.svg",
 "source": "bot",
 "audio": "https://dl.gisomusic.com/Music/1405/09/12/Sami%20Beigi%20-%20To%20Baladi%20Mano.mp3",
 "sourceRef": {
  "name": "گیسوموزیک (gisomusic.com)",
  "url": "https://gisomusic.com/%d8%b3%d8%a7%d9%85%db%8c-%d8%a8%db%8c%da%af%db%8c-%d8%aa%d9%88-%d8%a8%d9%84%d8%af%db%8c-%d9%85%d9%86%d9%88/"
 },
 "officialLyrics": true,
 "description": "«تو بلدی منو» سامی بیگی (ترانه: سامی بیگی، ارسلان و میلاد کرد نظری، موزیک: سامی بیگی و ارسلان، تنظیم: ABZ، منتشرشده ۱۲ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۶۱ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده حدود ۹۳٪ توافق خانوادگی داد. گام دو دیز مینور و چرخه‌ی اصلی F#m – C#m – G# است و همخوان با F#m شروع می‌شود؛ هر تکرار جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع روی همان خط آمده‌اند، نه خط بعد. متن از نوا‌هنگ و فایل صوتی از گیسوموزیک آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     }
    ],
    [
     {
      "chord": "F#m7",
      "text": "—",
      "t": 7.082,
      "ct": 7.082
     },
     {
      "chord": "G#7",
      "text": "—",
      "t": 8.429,
      "ct": 8.429
     },
     {
      "chord": "F#m7",
      "text": "—",
      "t": 9.311,
      "ct": 9.311
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "G#7",
      "text": "می‌شناسی",
      "t": 16.997,
      "ct": 12.423,
      "w": [
       16.997
      ]
     },
     {
      "chord": "C#m7",
      "text": "حال و",
      "t": 17.718,
      "ct": 17.786,
      "w": [
       17.718,
       18.258
      ]
     },
     {
      "chord": "F#m",
      "text": "هوامو درد و دوامو",
      "t": 18.358,
      "ct": 19.528,
      "w": [
       18.358,
       20.34,
       20.861,
       21.001
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "می‌دونی هیچ جا نمیرم من گوشه‌گیرم",
      "t": 22.403,
      "ct": 19.528,
      "w": [
       22.403,
       23.023,
       23.364,
       23.724,
       25.706,
       26.126
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "می‌خونی از",
      "t": 27.708,
      "ct": 19.528,
      "w": [
       27.708,
       28.449
      ]
     },
     {
      "chord": "G#",
      "text": "ته چشمام اینکه چی می‌خوام",
      "t": 28.769,
      "ct": 28.352,
      "w": [
       28.769,
       29.249,
       31.091,
       31.632,
       31.912
      ]
     }
    ],
    [
     {
      "chord": "G#",
      "text": "تو",
      "t": 32.753,
      "ct": 31.068,
      "w": [
       32.753
      ]
     },
     {
      "chord": "F#m",
      "text": "منو",
      "t": 33.013,
      "ct": 33.297,
      "w": [
       33.013
      ],
      "one": true
     },
     {
      "chord": "F#m7",
      "text": "می‌بوسی اونجا که پرم از",
      "t": 33.714,
      "ct": 33.762,
      "w": [
       33.714,
       34.775,
       35.736,
       35.936,
       36.517
      ]
     },
     {
      "chord": "G#7",
      "text": "همه دنیا",
      "t": 36.797,
      "ct": 36.432,
      "w": [
       36.797,
       37.278
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "G#7",
      "text": "آخه",
      "t": 38.439,
      "ct": 36.432,
      "w": [
       38.439
      ]
     },
     {
      "chord": "F#m7",
      "text": "تو بلدی منو تو بلدی منو",
      "t": 39.019,
      "ct": 39.079,
      "w": [
       39.019,
       39.5,
       40.381,
       41.682,
       42.183,
       43.063
      ]
     }
    ],
    [
     {
      "chord": "F#m7",
      "text": "می‌ترسم از",
      "t": 43.944,
      "ct": 39.079,
      "w": [
       43.944,
       44.725
      ]
     },
     {
      "chord": "C#m7",
      "text": "نبودنت نفسامو نگیر نرو",
      "t": 45.005,
      "ct": 44.42,
      "w": [
       45.005,
       46.627,
       47.708,
       48.409
      ]
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "آره",
      "t": 49.37,
      "ct": 44.42,
      "w": [
       49.37
      ]
     },
     {
      "chord": "F#m",
      "text": "تو بلدی منو تو بلدی منو فقط",
      "t": 49.67,
      "ct": 49.76,
      "w": [
       49.67,
       50.151,
       51.071,
       52.313,
       52.853,
       53.714,
       54.375
      ]
     },
     {
      "chord": "G#",
      "text": "تو",
      "t": 55.015,
      "ct": 55.101,
      "w": [
       55.015
      ]
     }
    ],
    [
     {
      "chord": "G#",
      "text": "بلدی",
      "t": 57.057,
      "ct": 55.101,
      "w": [
       57.057
      ]
     },
     {
      "chord": "F#m",
      "text": "بلدی فقط تو منو بلدی",
      "t": 58.399,
      "ct": 57.771,
      "w": [
       58.399,
       60.0,
       60.341,
       60.601,
       61.042
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بد و",
      "t": 62.603,
      "ct": 57.771,
      "w": [
       62.603,
       62.883
      ]
     },
     {
      "chord": "C#m",
      "text": "خوبمو می‌دونی درد دلمو می‌فهمی",
      "t": 63.003,
      "ct": 63.089,
      "w": [
       63.003,
       63.704,
       65.246,
       65.726,
       66.347
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو",
      "t": 67.708,
      "ct": 63.089,
      "w": [
       67.708
      ]
     },
     {
      "chord": "F#m",
      "text": "همدم شبامی تو دنیا تو خدامی",
      "t": 67.928,
      "ct": 68.429,
      "w": [
       67.928,
       68.99,
       70.331,
       70.611,
       71.452,
       71.672
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "من هر",
      "t": 73.034,
      "ct": 68.429,
      "w": [
       73.034,
       73.334
      ]
     },
     {
      "chord": "G#",
      "text": "سمتی",
      "t": 73.654,
      "ct": 73.723,
      "w": [
       73.654
      ],
      "one": true
     },
     {
      "chord": "G#7",
      "text": "رو دیدم به تو بازم رسیدم",
      "t": 74.375,
      "ct": 74.188,
      "w": [
       74.375,
       74.595,
       75.716,
       75.916,
       76.397,
       77.318
      ]
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 79.11,
      "ct": 79.11
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 84.428,
      "ct": 84.428
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 89.768,
      "ct": 89.768
     },
     {
      "chord": "Cdim",
      "text": "—",
      "t": 95.109,
      "ct": 95.109
     },
     {
      "chord": "D#dim",
      "text": "—",
      "t": 96.432,
      "ct": 96.432
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "نگام کن نگام کن بمون منو روبه‌رام",
      "t": 100.101,
      "ct": 99.103,
      "w": [
       100.101,
       100.361,
       101.042,
       101.682,
       102.643,
       103.064,
       103.464
      ]
     },
     {
      "chord": "B",
      "text": "کن",
      "t": 104.325,
      "ct": 104.42,
      "w": [
       104.325
      ]
     }
    ],
    [
     {
      "chord": "B",
      "text": "یکم داشته باش",
      "t": 105.306,
      "ct": 104.42,
      "w": [
       105.306,
       105.727,
       106.167
      ]
     },
     {
      "chord": "G#m7",
      "text": "هوامو بازم دلبری",
      "t": 106.427,
      "ct": 107.09,
      "w": [
       106.427,
       107.949,
       108.369
      ]
     },
     {
      "chord": "C#",
      "text": "برام",
      "t": 109.03,
      "ct": 109.32,
      "w": [
       109.03
      ],
      "one": true
     },
     {
      "chord": "F#m",
      "text": "کن",
      "t": 109.671,
      "ct": 109.761,
      "w": [
       109.671
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "تو",
      "t": 110.591,
      "ct": 109.761,
      "w": [
       110.591
      ]
     },
     {
      "chord": "A",
      "text": "همدم شبامی تو دنیا تو خدامی",
      "t": 110.792,
      "ct": 111.084,
      "w": [
       110.792,
       111.693,
       113.034,
       113.274,
       114.175,
       114.355
      ]
     }
    ],
    [
     {
      "chord": "A",
      "text": "من هر",
      "t": 115.717,
      "ct": 111.084,
      "w": [
       115.717,
       116.017
      ]
     },
     {
      "chord": "G#",
      "text": "سمتی رو دیدم به تو بازم رسیدم",
      "t": 116.317,
      "ct": 116.378,
      "w": [
       116.317,
       117.018,
       117.238,
       118.359,
       118.579,
       119.04,
       119.881
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان دوم",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "آخه تو بلدی منو تو بلدی منو",
      "t": 122.443,
      "ct": 121.765,
      "w": [
       122.443,
       123.004,
       123.504,
       124.385,
       125.687,
       126.187,
       127.068
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "می‌ترسم از",
      "t": 127.949,
      "ct": 121.765,
      "w": [
       127.949,
       128.75
      ]
     },
     {
      "chord": "C#m",
      "text": "نبودنت نفسامو نگیر نرو",
      "t": 129.01,
      "ct": 128.43,
      "w": [
       129.01,
       130.632,
       131.713,
       132.413
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "آره",
      "t": 133.374,
      "ct": 128.43,
      "w": [
       133.374
      ]
     },
     {
      "chord": "F#m",
      "text": "تو بلدی منو تو بلدی منو فقط",
      "t": 133.675,
      "ct": 133.677,
      "w": [
       133.675,
       134.155,
       135.076,
       136.317,
       136.858,
       137.719,
       138.379
      ]
     },
     {
      "chord": "G#",
      "text": "تو",
      "t": 139.019,
      "ct": 139.111,
      "w": [
       139.019
      ]
     }
    ],
    [
     {
      "chord": "G#",
      "text": "آخه",
      "t": 141.1,
      "ct": 140.875,
      "w": [
       141.1
      ]
     },
     {
      "chord": "F#m7",
      "text": "تو بلدی منو تو بلدی منو",
      "t": 141.661,
      "ct": 141.758,
      "w": [
       141.661,
       142.161,
       143.042,
       144.344,
       144.844,
       145.725
      ]
     }
    ],
    [
     {
      "chord": "F#m7",
      "text": "می‌ترسم از",
      "t": 146.608,
      "ct": 141.758,
      "w": [
       146.608,
       147.409
      ]
     },
     {
      "chord": "C#m7",
      "text": "نبودنت نفسامو نگیر",
      "t": 147.689,
      "ct": 147.098,
      "w": [
       147.689,
       149.29,
       150.372
      ]
     },
     {
      "chord": "F#m",
      "text": "نرو",
      "t": 151.072,
      "ct": 151.092,
      "w": [
       151.072
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "آره تو بلدی منو تو بلدی منو فقط",
      "t": 152.033,
      "ct": 151.092,
      "w": [
       152.033,
       152.354,
       152.814,
       153.755,
       154.996,
       155.517,
       156.378,
       157.038
      ]
     },
     {
      "chord": "G#",
      "text": "تو",
      "t": 157.679,
      "ct": 157.756,
      "w": [
       157.679
      ]
     }
    ],
    [
     {
      "chord": "G#",
      "text": "بلدی",
      "t": 159.721,
      "ct": 157.756,
      "w": [
       159.721
      ]
     },
     {
      "chord": "F#m",
      "text": "بلدی فقط تو منو بلدی",
      "t": 161.042,
      "ct": 160.427,
      "w": [
       161.042,
       162.584,
       163.004,
       163.265,
       163.705
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بد و",
      "t": 165.287,
      "ct": 160.427,
      "w": [
       165.287,
       165.547
      ]
     },
     {
      "chord": "C#m",
      "text": "خوبمو می‌دونی درد دلمو می‌فهمی",
      "t": 165.687,
      "ct": 165.767,
      "w": [
       165.687,
       166.368,
       167.929,
       168.39,
       169.01
      ]
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو",
      "t": 170.372,
      "ct": 165.767,
      "w": [
       170.372
      ]
     },
     {
      "chord": "F#m",
      "text": "همدم",
      "t": 170.592,
      "ct": 171.085,
      "w": [
       170.592
      ],
      "one": true
     },
     {
      "chord": "F#m7",
      "text": "شبامی",
      "t": 171.653,
      "ct": 171.549,
      "w": [
       171.653
      ],
      "one": true
     },
     {
      "chord": "F#m",
      "text": "تو دنیا تو خدامی",
      "t": 172.994,
      "ct": 171.99,
      "w": [
       172.994,
       173.275,
       174.135,
       174.336
      ]
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "من هر",
      "t": 175.697,
      "ct": 171.99,
      "w": [
       175.697,
       175.997
      ]
     },
     {
      "chord": "G#7",
      "text": "سمتی رو دیدم به تو بازم رسیدم",
      "t": 176.318,
      "ct": 176.425,
      "w": [
       176.318,
       177.038,
       177.279,
       178.38,
       178.6,
       179.06,
       179.92
      ]
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 181.766,
      "ct": 181.766
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 187.106,
      "ct": 187.106
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "—",
      "t": 192.424,
      "ct": 192.424
     },
     {
      "chord": "G#",
      "text": "—",
      "t": 197.764,
      "ct": 197.764
     }
    ],
    [
     {
      "chord": "C#",
      "text": "—",
      "t": 203.105,
      "ct": 203.105
     }
    ]
   ]
  }
 ],
 "bot": {
  "duration": "3:25",
  "tempo": 68,
  "key": "C#m",
  "confidence": 0.659,
  "sections": []
 }
},
{
 "slug": "chape-sineh-mohammad-lotfi",
 "title": "چپ سینه",
 "artist": "محمد لطفی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": true,
 "key": "B",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/chape-sineh-mohammad-lotfi.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/09/Mohammad%20Lotfi-Chape%20Sineh-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "موزیکدل (musicdel.ir)",
  "url": "https://musicdel.ir/single-tracks/670904/"
 },
 "officialLyrics": true,
 "description": "«چپ سینه» محمد لطفی (منتشرشده ۲۸ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۶۴ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده حدود ۹۰٪ توافق داد. گام سی ماژور و چرخه‌ی اصلی Emaj7 – C#m7 – F# – Bmaj7 است؛ هر تکرار همخوان جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع روی همان خط آمده‌اند، نه خط بعد. متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "بغل",
      "t": 1.281,
      "ct": 0.0,
      "w": [
       1.281
      ]
     },
     {
      "chord": "D#m7",
      "text": "—",
      "t": 1.533,
      "ct": 1.533,
      "one": true
     },
     {
      "chord": "D#m",
      "text": "کی مث تو",
      "t": 2.182,
      "ct": 2.206,
      "w": [
       2.182,
       2.523,
       3.003
      ]
     },
     {
      "chord": "Emaj7",
      "text": "منو خوشبو",
      "t": 3.924,
      "ct": 3.506,
      "w": [
       3.924,
       4.325
      ]
     },
     {
      "chord": "E",
      "text": "میکنه",
      "t": 5.146,
      "ct": 4.83,
      "w": [
       5.146
      ]
     },
     {
      "chord": "D#m7",
      "text": "—",
      "t": 6.13,
      "ct": 6.13
     }
    ],
    [
     {
      "chord": "D#m7",
      "text": "کی واسه حال تو هرچی",
      "t": 6.447,
      "ct": 6.13,
      "w": [
       6.447,
       6.687,
       7.388,
       7.989,
       8.249
      ]
     },
     {
      "chord": "E",
      "text": "بلده",
      "t": 9.07,
      "ct": 8.707,
      "w": [
       9.07
      ],
      "one": true
     },
     {
      "chord": "Emaj7",
      "text": "—",
      "t": 9.358,
      "ct": 9.358,
      "one": true
     },
     {
      "chord": "E",
      "text": "رو میکنه",
      "t": 10.191,
      "ct": 10.008,
      "w": [
       10.191,
       10.391
      ]
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 11.308,
      "ct": 11.308
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "تو بگو چیکار کنم",
      "t": 11.693,
      "ct": 11.308,
      "w": [
       11.693,
       11.953,
       12.554,
       13.235
      ]
     },
     {
      "chord": "F#7",
      "text": "کم کنی دل دلتو",
      "t": 14.316,
      "ct": 13.932,
      "w": [
       14.316,
       14.756,
       15.357,
       15.657
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 16.533,
      "ct": 16.533
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "دلمو کادو",
      "t": 16.959,
      "ct": 16.533,
      "w": [
       16.959,
       17.82
      ]
     },
     {
      "chord": "B",
      "text": "کنم",
      "t": 18.46,
      "ct": 18.483,
      "w": [
       18.46
      ],
      "one": true
     },
     {
      "chord": "E",
      "text": "بیام بدم",
      "t": 19.121,
      "ct": 19.156,
      "w": [
       19.121,
       19.782
      ]
     },
     {
      "chord": "C#m7",
      "text": "هدیه به تو",
      "t": 20.643,
      "ct": 20.434,
      "w": [
       20.643,
       21.083,
       21.324
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "هنوز جات چپ",
      "t": 22.124,
      "ct": 20.434,
      "w": [
       22.124,
       22.525,
       22.945
      ]
     },
     {
      "chord": "F#7",
      "text": "سینمه به",
      "t": 23.426,
      "ct": 23.499,
      "w": [
       23.426,
       24.087
      ],
      "one": true
     },
     {
      "chord": "F#",
      "text": "والله",
      "t": 24.687,
      "ct": 24.172,
      "w": [
       24.687
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 26.958,
      "ct": 26.958
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "بری شبام بی تو میشه شب",
      "t": 27.41,
      "ct": 26.958,
      "w": [
       27.41,
       27.811,
       28.271,
       28.451,
       28.692,
       29.112
      ]
     },
     {
      "chord": "Emaj7",
      "text": "یلدا",
      "t": 29.993,
      "ct": 29.582,
      "w": [
       29.993
      ]
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 32.183,
      "ct": 32.183
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "هوا پسه بیا لازممه",
      "t": 32.616,
      "ct": 32.183,
      "w": [
       32.616,
       33.057,
       33.517,
       33.938
      ]
     },
     {
      "chord": "F#",
      "text": "دستات",
      "t": 34.839,
      "ct": 34.807,
      "w": [
       34.839
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 37.407,
      "ct": 37.407
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "جات تو دلمه حالا",
      "t": 37.842,
      "ct": 37.407,
      "w": [
       37.842,
       38.242,
       38.483,
       39.143
      ]
     },
     {
      "chord": "Emaj7",
      "text": "بری",
      "t": 39.604,
      "ct": 40.008,
      "w": [
       39.604
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "هرجا",
      "t": 40.05,
      "ct": 40.008,
      "w": [
       40.05
      ]
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "—",
      "t": 42.632,
      "ct": 42.632
     },
     {
      "chord": "F#7",
      "text": "—",
      "t": 45.232,
      "ct": 45.232
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 46.533,
      "ct": 46.533
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 47.833,
      "ct": 47.833
     }
    ],
    [
     {
      "chord": "Emaj7",
      "text": "—",
      "t": 50.457,
      "ct": 50.457
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 53.058,
      "ct": 53.058
     },
     {
      "chord": "F#7",
      "text": "—",
      "t": 55.658,
      "ct": 55.658,
      "one": true
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 56.308,
      "ct": 56.308
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 58.259,
      "ct": 58.259
     },
     {
      "chord": "Emaj7",
      "text": "—",
      "t": 60.883,
      "ct": 60.883
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "سلامتی جفت",
      "t": 63.851,
      "ct": 63.483,
      "w": [
       63.851,
       64.952
      ]
     },
     {
      "chord": "F#7",
      "text": "چشمات",
      "t": 65.633,
      "ct": 66.107,
      "w": [
       65.633
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 68.708,
      "ct": 68.708
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "دو تا ماه پشت",
      "t": 69.116,
      "ct": 68.708,
      "w": [
       69.116,
       69.317,
       69.577,
       70.178
      ]
     },
     {
      "chord": "E",
      "text": "پلکات",
      "t": 70.878,
      "ct": 71.308,
      "w": [
       70.878
      ]
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 73.909,
      "ct": 73.909
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "سلامتی دلت که",
      "t": 74.342,
      "ct": 73.909,
      "w": [
       74.342,
       75.203,
       75.824
      ]
     },
     {
      "chord": "F#7",
      "text": "صافه",
      "t": 76.104,
      "ct": 76.533,
      "w": [
       76.104
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 79.134,
      "ct": 79.134
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "همه دل میشکنن",
      "t": 79.568,
      "ct": 79.134,
      "w": [
       79.568,
       80.049,
       80.429
      ]
     },
     {
      "chord": "E",
      "text": "آخه",
      "t": 81.43,
      "ct": 81.757,
      "w": [
       81.43
      ]
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 84.358,
      "ct": 84.358
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "دل من تنگته",
      "t": 84.774,
      "ct": 84.358,
      "w": [
       84.774,
       85.194,
       85.575
      ]
     },
     {
      "chord": "F#7",
      "text": "دلتنگتم آ",
      "t": 86.636,
      "ct": 86.982,
      "w": [
       86.636,
       87.917
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 89.559,
      "ct": 89.559
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "نفسم عین هوا",
      "t": 89.96,
      "ct": 89.559,
      "w": [
       89.96,
       91.141,
       91.501
      ]
     },
     {
      "chord": "E",
      "text": "لنگتم آ",
      "t": 92.262,
      "ct": 92.276,
      "w": [
       92.262,
       93.203
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "E",
      "text": "هنوز جات چپ",
      "t": 95.145,
      "ct": 92.276,
      "w": [
       95.145,
       95.606,
       95.986
      ]
     },
     {
      "chord": "F#",
      "text": "سینمه به والله",
      "t": 96.487,
      "ct": 96.734,
      "w": [
       96.487,
       97.147,
       97.368
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 100.008,
      "ct": 100.008
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "بری شبام بی تو میشه شب",
      "t": 100.451,
      "ct": 100.008,
      "w": [
       100.451,
       100.872,
       101.312,
       101.492,
       101.713,
       102.173
      ]
     },
     {
      "chord": "Emaj7",
      "text": "یلدا",
      "t": 102.774,
      "ct": 102.609,
      "w": [
       102.774
      ]
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 105.233,
      "ct": 105.233
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "هوا پسه بیا لازممه",
      "t": 105.677,
      "ct": 105.233,
      "w": [
       105.677,
       106.097,
       106.558,
       106.978
      ]
     },
     {
      "chord": "F#",
      "text": "دستات",
      "t": 107.859,
      "ct": 107.833,
      "w": [
       107.859
      ]
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 110.434,
      "ct": 110.434
     }
    ],
    [
     {
      "chord": "Bmaj7",
      "text": "جات تو دلمه حالا بری",
      "t": 110.883,
      "ct": 110.434,
      "w": [
       110.883,
       111.303,
       111.523,
       112.184,
       112.645
      ]
     },
     {
      "chord": "Emaj7",
      "text": "هرجا",
      "t": 113.065,
      "ct": 113.058,
      "w": [
       113.065
      ]
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "—",
      "t": 116,
      "ct": 115.659
     },
     {
      "chord": "F#7",
      "text": "—",
      "t": 118.259,
      "ct": 118.259
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 120.883,
      "ct": 120.883
     },
     {
      "chord": "E",
      "text": "—",
      "t": 123.484,
      "ct": 123.484
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "—",
      "t": 126.108,
      "ct": 126.108
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 128.708,
      "ct": 128.708
     },
     {
      "chord": "Bmaj7",
      "text": "—",
      "t": 131.309,
      "ct": 131.309
     },
     {
      "chord": "Emaj7",
      "text": "—",
      "t": 133.909,
      "ct": 133.909
     }
    ]
   ]
  }
 ],
 "bot": {
  "duration": "2:27",
  "tempo": 92,
  "key": "B",
  "confidence": 0.699,
  "sections": []
 }
},
{
 "slug": "delam-tange-moein-z",
 "title": "دلم تنگه",
 "artist": "معین زد",
 "genre": "پاپ",
 "dateFa": "۲۵ آذر ۱۴۰۵",
 "isNew": true,
 "key": "Em",
 "tempo": 112,
 "difficulty": "متوسط",
 "poster": "posters/delam-tange-moein-z.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/09/Moein%20Z-Delam%20Tange-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "موزیکدل (musicdel.ir)",
  "url": "https://musicdel.ir/single-tracks/669084/"
 },
 "officialLyrics": true,
 "description": "«دلم تنگه» معین زد (ترانه: محمد کلار و معین زندی، موزیک: امیر ماهان و حامد دهقانی، تنظیم: حامد دهقانی، منتشرشده ۲۵ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۶۸ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده ۹۷٫۸٪ توافق داد. گام می مینور و چرخه‌ی اصلی Em – F – Dm و در پیش‌همخوان Am – Em – G – F است؛ همخوان با Em شروع می‌شود، هر تکرار جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع روی همان خط آمده‌اند، نه خط بعد. متن و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "Em7",
      "text": "—",
      "t": 4.412,
      "ct": 4.412,
      "one": true
     },
     {
      "chord": "Em",
      "text": "—",
      "t": 4.946,
      "ct": 4.946
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "دلم تنگه",
      "t": 5.806,
      "ct": 4.946,
      "w": [
       5.806,
       6.567
      ]
     },
     {
      "chord": "F",
      "text": "برات",
      "t": 7.768,
      "ct": 7.802,
      "w": [
       7.768
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "وای دلم تنگ برات",
      "t": 8.789,
      "ct": 7.802,
      "w": [
       8.789,
       10.15,
       10.911,
       12.072
      ]
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 13.142,
      "ct": 13.142,
      "one": true
     },
     {
      "chord": "Dm7",
      "text": "—",
      "t": 13.677,
      "ct": 13.677
     }
    ],
    [
     {
      "chord": "Dm7",
      "text": "دلت",
      "t": 14.475,
      "ct": 13.677,
      "w": [
       14.475
      ]
     },
     {
      "chord": "Dm",
      "text": "سنگه چرا",
      "t": 15.275,
      "ct": 15.325,
      "w": [
       15.275,
       16.336
      ]
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "—",
      "t": 15.325,
      "ct": 15.325
     },
     {
      "chord": "Em",
      "text": "من دلم",
      "t": 17.478,
      "ct": 17.508,
      "w": [
       17.478,
       18.819
      ]
     },
     {
      "chord": "G",
      "text": "تنگه",
      "t": 20.2,
      "ct": 20.248,
      "w": [
       20.2
      ],
      "one": true
     },
     {
      "chord": "Em",
      "text": "برات",
      "t": 20.721,
      "ct": 20.759,
      "w": [
       20.721
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "رو آتیش دلم",
      "t": 23.183,
      "ct": 20.759,
      "w": [
       23.183,
       23.544,
       25.085
      ]
     },
     {
      "chord": "F",
      "text": "کاش یه بارون بزنه",
      "t": 25.826,
      "ct": 26.215,
      "w": [
       25.826,
       27.548,
       27.808,
       29.189
      ]
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 30.581,
      "ct": 30.581
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "مهم نیست آخه حالم",
      "t": 31.912,
      "ct": 30.581,
      "w": [
       31.912,
       32.713,
       33.614,
       34.054
      ]
     },
     {
      "chord": "Em",
      "text": "—",
      "t": 34.946,
      "ct": 34.946
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نداشت فرقی برات",
      "t": 36.236,
      "ct": 34.946,
      "w": [
       36.236,
       37.117,
       38.178
      ]
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تقصیر تو",
      "t": 40.301,
      "ct": 34.946,
      "w": [
       40.301,
       41.141
      ]
     },
     {
      "chord": "Am",
      "text": "نیست اگه بارون چشات خواب چشامو",
      "t": 41.442,
      "ct": 41.494,
      "w": [
       41.442,
       42.363,
       43.344,
       44.665,
       45.746,
       46.807
      ]
     },
     {
      "chord": "Em",
      "text": "میبره",
      "t": 48.209,
      "ct": 48.042,
      "w": [
       48.209
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "تقصیر تو",
      "t": 51.212,
      "ct": 48.042,
      "w": [
       51.212,
       52.072
      ]
     },
     {
      "chord": "G",
      "text": "نیست با تو دنیا واسه من",
      "t": 52.393,
      "ct": 52.407,
      "w": [
       52.393,
       53.234,
       53.434,
       53.734,
       55.396,
       55.876
      ]
     },
     {
      "chord": "F",
      "text": "قشنگتره",
      "t": 56.697,
      "ct": 56.75,
      "w": [
       56.697
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "تقصیر تو",
      "t": 60.0,
      "ct": 56.75,
      "w": [
       60.0,
       60.801
      ]
     },
     {
      "chord": "Am",
      "text": "نیست اگه آغوش تو خاموشیه",
      "t": 61.082,
      "ct": 61.138,
      "w": [
       61.082,
       62.002,
       63.064,
       64.325,
       64.625
      ]
     },
     {
      "chord": "Em",
      "text": "دردای منه",
      "t": 66.807,
      "ct": 67.663,
      "w": [
       66.807,
       69.17
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "—",
      "t": 67.663,
      "ct": 67.663
     },
     {
      "chord": "Em7",
      "text": "تقصیر",
      "t": 70.871,
      "ct": 70.96,
      "w": [
       70.871
      ],
      "one": true
     },
     {
      "chord": "Em",
      "text": "تو",
      "t": 71.752,
      "ct": 71.494,
      "w": [
       71.752
      ],
      "one": true
     },
     {
      "chord": "G",
      "text": "نیست اگه عشق تو",
      "t": 72.073,
      "ct": 72.028,
      "w": [
       72.073,
       72.933,
       73.894,
       74.996
      ]
     },
     {
      "chord": "F",
      "text": "تمنای منه",
      "t": 75.256,
      "ct": 76.394,
      "w": [
       75.256,
       77.858
      ]
     },
     {
      "chord": "Am",
      "text": "—",
      "t": 80.759,
      "ct": 80.759
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "گم شدی کف تهرون شلوغ",
      "t": 81.002,
      "ct": 80.759,
      "w": [
       81.002,
       81.282,
       81.582,
       81.862,
       82.383
      ]
     }
    ],
    [
     {
      "chord": "Am",
      "text": "قاصدک بود همه ی پیغومات",
      "t": 82.903,
      "ct": 80.759,
      "w": [
       82.903,
       83.624,
       83.804,
       83.965,
       84.005
      ]
     },
     {
      "chord": "Em",
      "text": "دروغ",
      "t": 84.545,
      "ct": 85.124,
      "w": [
       84.545
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "فهمیدم و به روت نزدم",
      "t": 85.366,
      "ct": 85.124,
      "w": [
       85.366,
       85.967,
       86.047,
       86.187,
       86.427
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ولی تو نداشته هام هی زدی تو",
      "t": 86.968,
      "ct": 85.124,
      "w": [
       86.968,
       87.248,
       87.388,
       87.889,
       88.409,
       88.569,
       88.89
      ]
     },
     {
      "chord": "F",
      "text": "روم",
      "t": 89.07,
      "ct": 89.466,
      "w": [
       89.07
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "دروغ بوده عشق تو دروغ",
      "t": 89.69,
      "ct": 89.466,
      "w": [
       89.69,
       90.291,
       90.551,
       90.952,
       91.092
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "توف سر بالایی افتادی تو روم",
      "t": 91.532,
      "ct": 89.466,
      "w": [
       91.532,
       92.113,
       92.213,
       92.793,
       93.274,
       93.414
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "ریسمون",
      "t": 93.574,
      "ct": 89.466,
      "w": [
       93.574
      ]
     },
     {
      "chord": "Em",
      "text": "سیاهی",
      "t": 94.095,
      "ct": 93.855,
      "w": [
       94.095
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "سفید نمیشی که",
      "t": 94.815,
      "ct": 93.855,
      "w": [
       94.815,
       95.196,
       95.596
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "سکه طلاهم باشی باز داری دو رو",
      "t": 95.736,
      "ct": 93.855,
      "w": [
       95.736,
       96.257,
       96.817,
       97.118,
       97.378,
       97.698,
       97.959
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو این هجوم",
      "t": 98.159,
      "ct": 93.855,
      "w": [
       98.159,
       98.519,
       99.28
      ]
     },
     {
      "chord": "F",
      "text": "بی کسی",
      "t": 100.621,
      "ct": 100.403,
      "w": [
       100.621,
       101.402
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "پناه",
      "t": 103.604,
      "ct": 100.403,
      "w": [
       103.604
      ]
     },
     {
      "chord": "Em",
      "text": "آخر منی",
      "t": 104.405,
      "ct": 104.768,
      "w": [
       104.405,
       105.767
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "تو گیر و دار",
      "t": 106.868,
      "ct": 104.768,
      "w": [
       106.868,
       107.148,
       107.909,
       108.269
      ]
     },
     {
      "chord": "F",
      "text": "زندگی شوق ادامه",
      "t": 109.35,
      "ct": 109.134,
      "w": [
       109.35,
       112.313,
       112.754
      ]
     },
     {
      "chord": "Em",
      "text": "دادنی",
      "t": 113.755,
      "ct": 113.499,
      "w": [
       113.755
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "من آسمون",
      "t": 115.636,
      "ct": 113.499,
      "w": [
       115.636,
       116.037
      ]
     },
     {
      "chord": "F",
      "text": "شب زدم تو آخرین",
      "t": 118.059,
      "ct": 117.841,
      "w": [
       118.059,
       118.92,
       121.062,
       121.182
      ]
     },
     {
      "chord": "Em",
      "text": "ستاره ای",
      "t": 122.143,
      "ct": 122.23,
      "w": [
       122.143,
       123.524
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "دچار هر",
      "t": 124.325,
      "ct": 122.23,
      "w": [
       124.325,
       125.707
      ]
     },
     {
      "chord": "F",
      "text": "غمی بشم تویی که راه",
      "t": 126.487,
      "ct": 126.572,
      "w": [
       126.487,
       127.608,
       129.811,
       130.331,
       130.551
      ]
     },
     {
      "chord": "Em",
      "text": "چاره ای",
      "t": 131.132,
      "ct": 130.937,
      "w": [
       131.132,
       132.293
      ]
     }
    ]
   ]
  },
  {
   "label": "بند اول (تکرار)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "دلم تنگه برات",
      "t": 134.515,
      "ct": 130.937,
      "w": [
       134.515,
       135.276,
       136.457
      ]
     },
     {
      "chord": "F",
      "text": "—",
      "t": 137.485,
      "ct": 137.485
     }
    ],
    [
     {
      "chord": "F",
      "text": "وای دلم تنگ برات",
      "t": 138.319,
      "ct": 137.485,
      "w": [
       138.319,
       138.88,
       140.221,
       140.782
      ]
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 141.851,
      "ct": 141.851
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "دلت سنگه چرا",
      "t": 143.204,
      "ct": 141.851,
      "w": [
       143.204,
       143.985,
       145.046
      ]
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "—",
      "t": 141.851,
      "ct": 141.851
     },
     {
      "chord": "Em",
      "text": "من دلم تنگه برات",
      "t": 146.187,
      "ct": 146.216,
      "w": [
       146.187,
       147.549,
       148.309,
       149.45
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "رو آتیش دلم",
      "t": 151.913,
      "ct": 146.216,
      "w": [
       151.913,
       152.273,
       153.815
      ]
     },
     {
      "chord": "F",
      "text": "کاش یه بارون بزنه",
      "t": 154.576,
      "ct": 154.947,
      "w": [
       154.576,
       156.297,
       156.538,
       157.919
      ]
     },
     {
      "chord": "Dm",
      "text": "—",
      "t": 159.312,
      "ct": 159.312
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "مهم نیست آخه حالم",
      "t": 160.6,
      "ct": 159.312,
      "w": [
       160.6,
       161.4,
       162.3,
       162.8
      ]
     },
     {
      "chord": "Em",
      "text": "—",
      "t": 163.677,
      "ct": 163.677
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نداشت فرقی برات",
      "t": 164.9,
      "ct": 163.677,
      "w": [
       164.9,
       165.8,
       166.9
      ]
     }
    ]
   ]
  },
  {
   "label": "بند سوم",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو",
      "t": 167.829,
      "ct": 163.677,
      "w": [
       167.829
      ]
     },
     {
      "chord": "Am",
      "text": "برگردی ولی به نظر دیره",
      "t": 168.009,
      "ct": 168.043,
      "w": [
       168.009,
       168.85,
       169.09,
       169.21,
       169.611
      ]
     }
    ],
    [
     {
      "chord": "Am",
      "text": "می خواهم برم نشو به چشم خیره",
      "t": 169.871,
      "ct": 168.043,
      "w": [
       169.871,
       169.991,
       170.171,
       170.952,
       171.252,
       171.373,
       171.813
      ]
     }
    ],
    [
     {
      "chord": "Am",
      "text": "یه",
      "t": 172.093,
      "ct": 168.043,
      "w": [
       172.093
      ]
     },
     {
      "chord": "Em",
      "text": "چشمم تارو یه چشمم گیره",
      "t": 172.233,
      "ct": 172.408,
      "w": [
       172.233,
       172.654,
       173.475,
       173.615,
       173.995
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "اینا دود خوبیامه تو چشم",
      "t": 174.296,
      "ct": 172.408,
      "w": [
       174.296,
       174.536,
       174.816,
       175.657,
       175.777
      ]
     },
     {
      "chord": "F",
      "text": "میره",
      "t": 176.217,
      "ct": 176.75,
      "w": [
       176.217
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "زدم قید تنهایی مو با همیم ولی واسه انگار تنهایی مو",
      "t": 177.018,
      "ct": 176.75,
      "w": [
       177.018,
       177.579,
       177.839,
       178.38,
       178.68,
       178.84,
       179.2,
       179.481,
       179.781,
       179.981,
       180.542
      ]
     }
    ],
    [
     {
      "chord": "F",
      "text": "من",
      "t": 180.822,
      "ct": 176.75,
      "w": [
       180.822
      ]
     },
     {
      "chord": "Em",
      "text": "اونیم که به خاطر تو وارد جنگ شدم",
      "t": 181.002,
      "ct": 181.139,
      "w": [
       181.002,
       181.383,
       181.503,
       181.623,
       182.063,
       182.223,
       182.604,
       182.884
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ولی آخر قصه باز تنهایی مو",
      "t": 183.144,
      "ct": 181.139,
      "w": [
       183.144,
       183.405,
       183.805,
       184.085,
       184.406,
       184.906
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "—",
      "t": 181.139,
      "ct": 181.139
     },
     {
      "chord": "Am",
      "text": "یادت رفت که بارون زد دلتو",
      "t": 185.407,
      "ct": 185.481,
      "w": [
       185.407,
       186.568,
       187.128,
       187.369,
       188.45,
       189.01
      ]
     },
     {
      "chord": "Em",
      "text": "یادش رفت",
      "t": 189.811,
      "ct": 189.846,
      "w": [
       189.811,
       190.952
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "که دستاتو مال منه",
      "t": 191.493,
      "ct": 189.846,
      "w": [
       191.493,
       191.753,
       193.074,
       193.595
      ]
     },
     {
      "chord": "F",
      "text": "یادت رفت",
      "t": 194.296,
      "ct": 194.212,
      "w": [
       194.296,
       195.297
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "F",
      "text": "تو این هجوم",
      "t": 196.618,
      "ct": 194.212,
      "w": [
       196.618,
       197.239,
       197.479
      ]
     },
     {
      "chord": "Em",
      "text": "بی کسی",
      "t": 198.24,
      "ct": 198.577,
      "w": [
       198.24,
       199.901
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "پناه آخر منی",
      "t": 202.0,
      "ct": 198.577,
      "w": [
       202.0,
       202.8,
       204.2
      ]
     },
     {
      "chord": "F",
      "text": "—",
      "t": 205.195,
      "ct": 205.195
     }
    ],
    [
     {
      "chord": "F",
      "text": "تو گیر",
      "t": 207.269,
      "ct": 205.195,
      "w": [
       207.269,
       208.17
      ]
     },
     {
      "chord": "Dm",
      "text": "و دار زندگی شوق",
      "t": 209.211,
      "ct": 209.49,
      "w": [
       209.211,
       210.832,
       211.633,
       212.694
      ]
     },
     {
      "chord": "Em",
      "text": "ادامه دادنی",
      "t": 213.935,
      "ct": 213.856,
      "w": [
       213.935,
       220.042
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "من",
      "t": 220.682,
      "ct": 213.856,
      "w": [
       220.682
      ]
     },
     {
      "chord": "F",
      "text": "آسمون شب",
      "t": 221.523,
      "ct": 222.586,
      "w": [
       221.523,
       223.805
      ]
     },
     {
      "chord": "Dm",
      "text": "زدم تو آخرین ستاره ای",
      "t": 225.767,
      "ct": 226.952,
      "w": [
       225.767,
       228.27,
       228.45,
       229.831,
       230.472
      ]
     },
     {
      "chord": "Em",
      "text": "—",
      "t": 231.317,
      "ct": 231.317
     }
    ],
    [
     {
      "chord": "Em",
      "text": "دچار هر غمی بشم تویی که",
      "t": 231.5,
      "ct": 231.317,
      "w": [
       231.5,
       232.9,
       233.7,
       234.8,
       237.0,
       237.5
      ]
     },
     {
      "chord": "Am7",
      "text": "راه",
      "t": 237.8,
      "ct": 237.865,
      "w": [
       237.8
      ],
      "one": true
     },
     {
      "chord": "Am",
      "text": "چاره ای",
      "t": 238.3,
      "ct": 238.399,
      "w": [
       238.3,
       238.6
      ]
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "در عشق تو کس پای ندارد جز من",
      "t": 238.881,
      "ct": 238.399,
      "w": [
       238.881,
       239.241,
       239.541,
       239.701,
       240.102,
       240.622,
       241.303,
       241.663
      ]
     }
    ],
    [
     {
      "chord": "Am",
      "text": "در شوره کسی",
      "t": 243.125,
      "ct": 238.399,
      "w": [
       243.125,
       243.425,
       243.846
      ]
     },
     {
      "chord": "Em",
      "text": "دانه نکارد جز من",
      "t": 244.446,
      "ct": 244.39,
      "w": [
       244.446,
       245.107,
       245.988,
       246.348
      ]
     }
    ],
    [
     {
      "chord": "Em",
      "text": "با دشمن و با",
      "t": 247.509,
      "ct": 244.39,
      "w": [
       247.509,
       247.769,
       248.29,
       248.41
      ]
     },
     {
      "chord": "G",
      "text": "دوست بدت می گویم",
      "t": 248.67,
      "ct": 248.755,
      "w": [
       248.67,
       250.012,
       250.592,
       250.813
      ]
     }
    ],
    [
     {
      "chord": "G",
      "text": "تا هیچ کست",
      "t": 251.794,
      "ct": 248.755,
      "w": [
       251.794,
       252.234,
       252.795
      ]
     },
     {
      "chord": "F",
      "text": "دوست ندارد جز من",
      "t": 253.415,
      "ct": 253.121,
      "w": [
       253.415,
       254.316,
       255.077,
       255.437
      ]
     },
     {
      "chord": "Am",
      "text": "—",
      "t": 257.486,
      "ct": 257.486
     }
    ]
   ]
  },
  {
   "label": "اوترو (بی‌کلام)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "—",
      "t": 258.437,
      "ct": 257.486
     },
     {
      "chord": "Em",
      "text": "—",
      "t": 261.851,
      "ct": 261.851
     },
     {
      "chord": "Em7",
      "text": "—",
      "t": 264.591,
      "ct": 264.591
     },
     {
      "chord": "Em",
      "text": "—",
      "t": 265.66,
      "ct": 265.66,
      "one": true
     },
     {
      "chord": "G",
      "text": "—",
      "t": 266.217,
      "ct": 266.217
     },
     {
      "chord": "F",
      "text": "—",
      "t": 270.582,
      "ct": 270.582,
      "one": true
     }
    ]
   ]
  }
 ]
},
{
 slug: "zakhme-khatereha-reza-bahram",
 "title": "زخم خاطره‌ها",
 "artist": "رضا بهرام",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": true,
 "key": "G#m",
 "tempo": 78,
 "difficulty": "متوسط",
 "poster": "posters/zakhme-khatereha-reza-bahram.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/09/reza-bahram-zakhme-khatereha-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "موج موزیک (mojmusic.ir)",
  "url": "https://mojmusic.ir/song/%d8%b1%d8%b6%d8%a7-%d8%a8%d9%87%d8%b1%d8%a7%d9%85-%d8%b2%d8%ae%d9%85-%d8%ae%d8%a7%d8%b7%d8%b1%d9%87-%d9%87%d8%a7/"
 },
 "officialLyrics": true,
 "description": "«زخم خاطره‌ها» رضا بهرام (ترانه: حسین غیاثی، آهنگ: مهرداد نصرتی، تنظیم: سعید رضایی، میکس و مسترینگ: مهیار رحیمی، منتشرشده ۲۸ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۷۶ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده ۸۷٫۴٪ توافق داد. گام سل‌دیز مینور و چرخه‌ی اصلی G#m – E – D# و در همخوان C#m7 – G#m – D#7 است؛ هر تکرار همخوان جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع روی همان خط آمده‌اند، نه خط بعد. متن و پوستر از موج موزیک و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 15.418,
      "ct": 15.418
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 17.717,
      "ct": 17.717
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 22.338,
      "ct": 22.338
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 23.847,
      "ct": 23.847
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 24.59,
      "ct": 24.59
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 26.912,
      "ct": 26.912
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "ای قرار دلم",
      "t": 29.27,
      "ct": 26.912,
      "w": [
       29.27,
       29.711,
       30.472
      ]
     },
     {
      "chord": "E",
      "text": "بی تو میکشدم",
      "t": 31.453,
      "ct": 31.486,
      "w": [
       31.453,
       31.973,
       32.274
      ]
     },
     {
      "chord": "D#",
      "text": "زخم خاطره هایت",
      "t": 33.735,
      "ct": 33.785,
      "w": [
       33.735,
       34.476,
       35.257
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 36.084,
      "ct": 36.084
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "می زند به سرم",
      "t": 38.34,
      "ct": 36.084,
      "w": [
       38.34,
       38.9,
       39.421,
       39.721
      ]
     },
     {
      "chord": "E",
      "text": "می پرم شبی از",
      "t": 40.542,
      "ct": 40.658,
      "w": [
       40.542,
       41.183,
       41.723,
       42.624
      ]
     },
     {
      "chord": "D#",
      "text": "چشم پنجره هایت",
      "t": 42.885,
      "ct": 42.98,
      "w": [
       42.885,
       43.685,
       44.446
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 45.256,
      "ct": 45.256
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 47.554,
      "ct": 47.554,
      "one": true
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 47.949,
      "ct": 47.949
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "به درد دلم عاشقانه رسیدی",
      "t": 48.15,
      "ct": 47.949,
      "w": [
       48.15,
       48.31,
       48.871,
       49.952,
       51.173
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 52.129,
      "ct": 52.129
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "همیشه مرا بی بهانه شنیدی",
      "t": 52.695,
      "ct": 52.129,
      "w": [
       52.695,
       53.476,
       54.377,
       54.977,
       55.758
      ]
     },
     {
      "chord": "D#7",
      "text": "—",
      "t": 56.726,
      "ct": 56.726
     }
    ],
    [
     {
      "chord": "D#7",
      "text": "تو از غم این ماجرا چه کشیدی",
      "t": 57.199,
      "ct": 56.726,
      "w": [
       57.199,
       57.52,
       57.8,
       58.321,
       58.961,
       60.082,
       60.303
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 61.301,
      "ct": 61.301
     },
     {
      "chord": "G#7",
      "text": "—",
      "t": 62.462,
      "ct": 62.462
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 63.599,
      "ct": 63.599
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "تو خنده ی محبوب خاطره هایی",
      "t": 64.127,
      "ct": 63.599,
      "w": [
       64.127,
       64.367,
       64.907,
       65.128,
       66.649,
       67.49
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 68.174,
      "ct": 68.174
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "تو لحظه پایان دلهره هایی",
      "t": 68.651,
      "ct": 68.174,
      "w": [
       68.651,
       68.912,
       69.632,
       71.254,
       71.995
      ]
     },
     {
      "chord": "D#7",
      "text": "—",
      "t": 72.771,
      "ct": 72.771
     }
    ],
    [
     {
      "chord": "D#7",
      "text": "در این شب گیسو بریده کجایی",
      "t": 73.316,
      "ct": 72.771,
      "w": [
       73.316,
       73.556,
       73.837,
       74.297,
       75.599,
       76.319
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 77.369,
      "ct": 77.369
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 79.644,
      "ct": 79.644
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 81.943,
      "ct": 81.943
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "—",
      "t": 82.319,
      "ct": 81.943
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 83.87,
      "ct": 83.87,
      "one": true
     },
     {
      "chord": "D#7",
      "text": "—",
      "t": 84.242,
      "ct": 84.242
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 86.541,
      "ct": 86.541
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 88.816,
      "ct": 88.816
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 91.115,
      "ct": 91.115
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "در این شب غم پیچکی",
      "t": 93.938,
      "ct": 91.115,
      "w": [
       93.938,
       94.018,
       94.458,
       94.879,
       95.619
      ]
     },
     {
      "chord": "G#m7",
      "text": "شده عشق",
      "t": 96.821,
      "ct": 96.85,
      "w": [
       96.821,
       97.121
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 97.617,
      "ct": 97.617,
      "one": true
     },
     {
      "chord": "F#",
      "text": "بی تو دور گلویم",
      "t": 97.982,
      "ct": 98.011,
      "w": [
       97.982,
       98.562,
       98.783,
       99.343
      ]
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 100.287,
      "ct": 100.287
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "عذاب من است",
      "t": 103.167,
      "ct": 100.287,
      "w": [
       103.167,
       103.848,
       104.629
      ]
     },
     {
      "chord": "F#",
      "text": "این که با دگران",
      "t": 104.949,
      "ct": 104.861,
      "w": [
       104.949,
       105.41,
       105.69,
       106.03
      ]
     },
     {
      "chord": "C#m",
      "text": "بی تو از تو بگویم",
      "t": 107.151,
      "ct": 107.16,
      "w": [
       107.151,
       107.872,
       108.132,
       108.413,
       108.673
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 109.459,
      "ct": 109.459
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "چه شد که نشد",
      "t": 112.217,
      "ct": 109.459,
      "w": [
       112.217,
       112.437,
       112.797,
       113.018
      ]
     },
     {
      "chord": "E",
      "text": "بعد رفتن تو",
      "t": 113.999,
      "ct": 114.033,
      "w": [
       113.999,
       114.799,
       115.54
      ]
     },
     {
      "chord": "F#",
      "text": "اشک غصه نریزم",
      "t": 116.021,
      "ct": 116.332,
      "w": [
       116.021,
       117.282,
       117.863
      ]
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 118.631,
      "ct": 118.631
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "چه شد که نشد از",
      "t": 121.386,
      "ct": 118.631,
      "w": [
       121.386,
       121.586,
       121.967,
       122.187,
       122.848
      ]
     },
     {
      "chord": "F#",
      "text": "خیال خوش",
      "t": 123.749,
      "ct": 123.205,
      "w": [
       123.749,
       124.55
      ]
     },
     {
      "chord": "C#m",
      "text": "خنده ات بگریزم",
      "t": 125.45,
      "ct": 125.527,
      "w": [
       125.45,
       126.431,
       126.972
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 127.803,
      "ct": 127.803
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 130.101,
      "ct": 130.101
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "C#m7",
      "text": "به درد دلم عاشقانه رسیدی",
      "t": 130.656,
      "ct": 130.101,
      "w": [
       130.656,
       130.816,
       131.377,
       132.438,
       133.679
      ]
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 134.699,
      "ct": 134.699
     }
    ],
    [
     {
      "chord": "G#m7",
      "text": "همیشه مرا بی بهانه شنیدی",
      "t": 135.221,
      "ct": 134.699,
      "w": [
       135.221,
       136.001,
       136.922,
       137.523,
       138.304
      ]
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 139.297,
      "ct": 139.297
     }
    ],
    [
     {
      "chord": "D#7",
      "text": "تو از غم این ماجرا چه کشیدی",
      "t": 139.845,
      "ct": 139.297,
      "w": [
       139.845,
       140.186,
       140.406,
       140.686,
       141.507,
       142.628,
       142.869
      ]
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 143.848,
      "ct": 143.848
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 146.146,
      "ct": 146.146
     }
    ],
    [
     {
      "chord": "C#m7",
      "text": "تو خنده ی",
      "t": 146.693,
      "ct": 146.146,
      "w": [
       146.693,
       146.913,
       147.473
      ]
     },
     {
      "chord": "C#m",
      "text": "محبوب",
      "t": 147.674,
      "ct": 147.679,
      "w": [
       147.674
      ],
      "one": true
     },
     {
      "chord": "C#m7",
      "text": "—",
      "t": 148.074,
      "ct": 148.074,
      "one": true
     },
     {
      "chord": "C#m",
      "text": "خاطره",
      "t": 149.235,
      "ct": 148.445,
      "w": [
       149.235
      ]
     },
     {
      "chord": "C#m7",
      "text": "هایی",
      "t": 150.036,
      "ct": 149.583,
      "w": [
       150.036
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 150.721,
      "ct": 150.721
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "تو لحظه",
      "t": 151.197,
      "ct": 150.721,
      "w": [
       151.197,
       151.457
      ]
     },
     {
      "chord": "G#m7",
      "text": "پایان دلهره",
      "t": 152.198,
      "ct": 153.02,
      "w": [
       152.198,
       153.8
      ]
     },
     {
      "chord": "G#m",
      "text": "هایی",
      "t": 154.561,
      "ct": 154.552,
      "w": [
       154.561
      ],
      "one": true
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 154.924,
      "ct": 154.924,
      "one": true
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 155.318,
      "ct": 155.318
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "در این",
      "t": 155.9,
      "ct": 155.318,
      "w": [
       155.9,
       156.2
      ]
     },
     {
      "chord": "D#7",
      "text": "شب",
      "t": 156.4,
      "ct": 156.479,
      "w": [
       156.4
      ]
     },
     {
      "chord": "C#m7",
      "text": "گیسو بریده کجایی",
      "t": 156.9,
      "ct": 157.617,
      "w": [
       156.9,
       158.2,
       158.9
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 159.916,
      "ct": 159.916
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "در",
      "t": 161.4,
      "ct": 159.916,
      "w": [
       161.4
      ]
     },
     {
      "chord": "E",
      "text": "این شب",
      "t": 162.8,
      "ct": 162.191,
      "w": [
       162.8,
       163.2
      ]
     },
     {
      "chord": "D#",
      "text": "گیسو بریده کجایی",
      "t": 163.7,
      "ct": 164.467,
      "w": [
       163.7,
       165.1,
       166.9
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 167.927,
      "ct": 167.927
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 170.225,
      "ct": 170.225
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 171.363,
      "ct": 171.363
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 172.501,
      "ct": 172.501
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "D#",
      "text": "—",
      "t": 172.9,
      "ct": 172.501
     },
     {
      "chord": "D#7",
      "text": "—",
      "t": 173.662,
      "ct": 173.662
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 174.428,
      "ct": 174.428,
      "one": true
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 174.8,
      "ct": 174.8
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 179.444,
      "ct": 179.444
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 180.651,
      "ct": 180.651
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 181.835,
      "ct": 181.835
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 183.832,
      "ct": 183.832
     }
    ]
   ]
  }
 ]
},
{
 slug: "khoone-madarbozorghe-masih-arash-ap",
 "title": "خونه مادربزرگه",
 "artist": "مسیح و آرش",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": true,
 "key": "D#m",
 "tempo": 86,
 "difficulty": "متوسط",
 "poster": "posters/khoone-madarbozorghe-masih-arash-ap.svg",
 "source": "bot",
 "audio": "https://dl.gisomusic.com/Music/1405/09/28/Masih%20&%20Arash%20-%20Khone%20Madar%20Bozorge.mp3",
 "sourceRef": {
  "name": "موزیک وب (musicsweb.ir)",
  "url": "https://musicsweb.ir/content/74998/"
 },
 "officialLyrics": true,
 "description": "«خونه مادربزرگه» مسیح و آرش AP (ترانه و آهنگ: مسیح و آرش AP، تنظیم: مسعود جهانی، منتشرشده ۲۸ آذر ۱۴۰۵)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۱۱۰ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده ۶۷٫۸٪ توافق داد. گام ر دیز مینور (D#m) و چرخه‌ی اصلی D#m – A#m – B – G#m است؛ همخوان با D#m روی «مادربزرگم» شروع می‌شود (اصلاح ۲۹ آذر: نام‌گذاری قبلی Bbm/Ebm هم‌صدا ولی غلط بود و D#m در برگه دیده نمی‌شد)؛ هر تکرار همخوان و بیت «از اون هزار تا قصه» جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع روی همان خط آمده‌اند، نه خط بعد. متن و پوستر از موزیک وب و فایل صوتی از گیسوموزیک آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 17.02,
      "ct": 17.02
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 28.305,
      "ct": 28.305
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "کنار خونه ی ما نه دیگه",
      "t": 33.155,
      "ct": 28.305,
      "w": [
       33.155,
       33.896,
       34.436,
       34.817,
       36.038,
       36.258
      ]
     },
     {
      "chord": "G#",
      "text": "سبزه زار نیست",
      "t": 36.739,
      "ct": 36.78,
      "w": [
       36.739,
       37.299,
       37.84
      ]
     },
     {
      "chord": "C#",
      "text": "—",
      "t": 38.545,
      "ct": 38.545,
      "one": true
     },
     {
      "chord": "G#",
      "text": "—",
      "t": 38.87,
      "ct": 38.87
     }
    ],
    [
     {
      "chord": "G#",
      "text": "از وقتی که",
      "t": 38.881,
      "ct": 38.87,
      "w": [
       38.881,
       39.041,
       39.562
      ]
     },
     {
      "chord": "B",
      "text": "تو رفتی خبری از",
      "t": 39.902,
      "ct": 39.59,
      "w": [
       39.902,
       40.322,
       41.624,
       42.284
      ]
     },
     {
      "chord": "A#m",
      "text": "بهار نیست",
      "t": 42.745,
      "ct": 42.423,
      "w": [
       42.745,
       43.566
      ]
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "دیگه بارون با ترانه نمیاد",
      "t": 44.867,
      "ct": 42.423,
      "w": [
       44.867,
       45.248,
       46.108,
       46.409,
       47.51
      ]
     },
     {
      "chord": "G#m",
      "text": "حالی نداره",
      "t": 48.231,
      "ct": 48.065,
      "w": [
       48.231,
       48.731
      ]
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "دیگه از وقتی تو رفتی خونمون",
      "t": 49.792,
      "ct": 48.065,
      "w": [
       49.792,
       50.513,
       50.873,
       51.574,
       51.754,
       52.956
      ]
     },
     {
      "chord": "A#m",
      "text": "قصه نداره",
      "t": 53.656,
      "ct": 53.708,
      "w": [
       53.656,
       54.417
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "خونه ی",
      "t": 55.959,
      "ct": 53.708,
      "w": [
       55.959,
       56.299
      ]
     },
     {
      "chord": "D#m",
      "text": "مادربزرگم با",
      "t": 56.499,
      "ct": 56.541,
      "w": [
       56.499,
       58.642
      ]
     },
     {
      "chord": "A#m",
      "text": "خودش",
      "t": 58.802,
      "ct": 57.957,
      "w": [
       58.802
      ]
     },
     {
      "chord": "B",
      "text": "رفت زیر",
      "t": 59.382,
      "ct": 59.35,
      "w": [
       59.382,
       60.063
      ]
     },
     {
      "chord": "A#m",
      "text": "خاک",
      "t": 60.524,
      "ct": 60.767,
      "w": [
       60.524
      ]
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "فقط از اون روزا",
      "t": 61.605,
      "ct": 60.767,
      "w": [
       61.605,
       62.025,
       62.205,
       62.806
      ]
     },
     {
      "chord": "D#m",
      "text": "مونده",
      "t": 63.246,
      "ct": 63.599,
      "w": [
       63.246
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "برام یه",
      "t": 64.248,
      "ct": 63.948,
      "w": [
       64.248,
       64.808
      ]
     },
     {
      "chord": "A#m7",
      "text": "تصویر",
      "t": 64.988,
      "ct": 64.993,
      "w": [
       64.988
      ]
     },
     {
      "chord": "G#m",
      "text": "مات",
      "t": 66.21,
      "ct": 66.409,
      "w": [
       66.21
      ]
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "دیگه",
      "t": 67.291,
      "ct": 66.409,
      "w": [
       67.291
      ]
     },
     {
      "chord": "D#m",
      "text": "خنده نمیاد از",
      "t": 67.611,
      "ct": 67.825,
      "w": [
       67.611,
       68.472,
       69.393
      ]
     },
     {
      "chord": "A#m",
      "text": "ته دل",
      "t": 69.893,
      "ct": 69.59,
      "w": [
       69.893,
       70.294
      ]
     },
     {
      "chord": "B",
      "text": "رو صورتم",
      "t": 70.654,
      "ct": 70.658,
      "w": [
       70.654,
       71.175
      ]
     },
     {
      "chord": "A#m7",
      "text": "—",
      "t": 72.075,
      "ct": 72.075
     }
    ],
    [
     {
      "chord": "A#m7",
      "text": "حتی تو شهر خودم",
      "t": 72.917,
      "ct": 72.075,
      "w": [
       72.917,
       73.237,
       73.437,
       74.338
      ]
     },
     {
      "chord": "D#m",
      "text": "انگار تو",
      "t": 75.099,
      "ct": 74.884,
      "w": [
       75.099,
       75.72
      ]
     },
     {
      "chord": "C#",
      "text": "قلب غربتم",
      "t": 75.92,
      "ct": 76.301,
      "w": [
       75.92,
       76.961
      ]
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "C#",
      "text": "از",
      "t": 77.882,
      "ct": 76.301,
      "w": [
       77.882
      ]
     },
     {
      "chord": "D#m",
      "text": "اون هزار تا",
      "t": 79.343,
      "ct": 78.785,
      "w": [
       79.343,
       79.824,
       80.485
      ]
     },
     {
      "chord": "A#m",
      "text": "قصه حتی",
      "t": 80.705,
      "ct": 80.898,
      "w": [
       80.705,
       81.406
      ]
     },
     {
      "chord": "B",
      "text": "نصفشم",
      "t": 82.146,
      "ct": 81.943,
      "w": [
       82.146
      ]
     },
     {
      "chord": "C#",
      "text": "نمونده",
      "t": 83.328,
      "ct": 83.36,
      "w": [
       83.328
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 83.708,
      "ct": 83.708
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "انگار یکی",
      "t": 84.809,
      "ct": 83.708,
      "w": [
       84.809,
       85.47
      ]
     },
     {
      "chord": "D#m",
      "text": "اون",
      "t": 86.151,
      "ct": 86.192,
      "w": [
       86.151
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "خونه رو از",
      "t": 86.471,
      "ct": 86.541,
      "w": [
       86.471,
       87.072,
       87.632
      ]
     },
     {
      "chord": "A#m",
      "text": "بیخ و بن",
      "t": 87.872,
      "ct": 87.586,
      "w": [
       87.872,
       88.353,
       88.473
      ]
     },
     {
      "chord": "G#m",
      "text": "سوزونده",
      "t": 88.974,
      "ct": 89.002,
      "w": [
       88.974
      ]
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 90.419,
      "ct": 90.419
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "از اون هزار تا",
      "t": 90.435,
      "ct": 90.419,
      "w": [
       90.435,
       90.675,
       91.116,
       91.796
      ]
     },
     {
      "chord": "A#m",
      "text": "قصه حتی",
      "t": 91.997,
      "ct": 92.183,
      "w": [
       91.997,
       92.717
      ]
     },
     {
      "chord": "B",
      "text": "نصفشم",
      "t": 93.458,
      "ct": 93.228,
      "w": [
       93.458
      ]
     },
     {
      "chord": "C#",
      "text": "نمونده",
      "t": 94.639,
      "ct": 94.645,
      "w": [
       94.639
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 95.016,
      "ct": 95.016
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "انگار یکی",
      "t": 96.121,
      "ct": 95.016,
      "w": [
       96.121,
       96.762
      ]
     },
     {
      "chord": "D#m",
      "text": "اون",
      "t": 97.462,
      "ct": 97.477,
      "w": [
       97.462
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "خونه رو از",
      "t": 97.763,
      "ct": 97.826,
      "w": [
       97.763,
       98.383,
       98.944
      ]
     },
     {
      "chord": "A#m",
      "text": "بیخ و بن",
      "t": 99.184,
      "ct": 98.894,
      "w": [
       99.184,
       99.665,
       99.765
      ]
     },
     {
      "chord": "G#m",
      "text": "سوزونده",
      "t": 99.965,
      "ct": 100.31,
      "w": [
       99.965
      ],
      "one": true
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 100.659,
      "ct": 100.659,
      "one": true
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 101.007,
      "ct": 101.007
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "کف",
      "t": 104.85,
      "ct": 101.007,
      "w": [
       104.85
      ]
     },
     {
      "chord": "A#m",
      "text": "سینم جا خیلیا",
      "t": 105.231,
      "ct": 105.233,
      "w": [
       105.231,
       105.771,
       105.971
      ]
     },
     {
      "chord": "B",
      "text": "خالیه",
      "t": 106.652,
      "ct": 106.998,
      "w": [
       106.652
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "مثل طفلی که خیلی",
      "t": 107.713,
      "ct": 107.346,
      "w": [
       107.713,
       108.054,
       108.574,
       108.774
      ]
     },
     {
      "chord": "D#m",
      "text": "باباییه",
      "t": 109.315,
      "ct": 109.83,
      "w": [
       109.315
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 110.179,
      "ct": 110.179
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "بی قرارم بی قرارم روی سینم غم عالم",
      "t": 110.536,
      "ct": 110.179,
      "w": [
       110.536,
       110.736,
       111.597,
       111.777,
       113.399,
       113.699,
       114.42,
       114.721
      ]
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 115.473,
      "ct": 115.473
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "از اون شباست که",
      "t": 115.982,
      "ct": 115.473,
      "w": [
       115.982,
       116.142,
       116.502,
       117.283
      ]
     },
     {
      "chord": "A#m7",
      "text": "خاطراتو",
      "t": 117.483,
      "ct": 117.238,
      "w": [
       117.483
      ]
     },
     {
      "chord": "B",
      "text": "برمیدارم",
      "t": 118.885,
      "ct": 118.654,
      "w": [
       118.885
      ]
     },
     {
      "chord": "A#m7",
      "text": "—",
      "t": 120.07,
      "ct": 120.07
     }
    ],
    [
     {
      "chord": "A#m7",
      "text": "چشای",
      "t": 121.428,
      "ct": 120.07,
      "w": [
       121.428
      ]
     },
     {
      "chord": "B",
      "text": "خیسمو باهاش",
      "t": 122.389,
      "ct": 122.88,
      "w": [
       122.389,
       123.61
      ]
     },
     {
      "chord": "A#m7",
      "text": "رو هم میذارم",
      "t": 124.351,
      "ct": 124.296,
      "w": [
       124.351,
       124.511,
       125.011
      ]
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 125.713,
      "ct": 125.713
     }
    ]
   ]
  },
  {
   "label": "پایان‌بندی",
   "lines": [
    [
     {
      "chord": "G#m7",
      "text": "—",
      "t": 125.713,
      "ct": 125.713
     },
     {
      "chord": "B",
      "text": "میبوسه این",
      "t": 127.114,
      "ct": 127.129,
      "w": [
       127.114,
       128.215
      ]
     },
     {
      "chord": "C#",
      "text": "لبامو",
      "t": 128.575,
      "ct": 128.546,
      "w": [
       128.575
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 128.894,
      "ct": 128.894
     },
     {
      "chord": "C#7",
      "text": "نخ به نخ",
      "t": 129.456,
      "ct": 129.591,
      "w": [
       129.456,
       129.937,
       130.157
      ]
     }
    ],
    [
     {
      "chord": "C#7",
      "text": "دیگه",
      "t": 132.379,
      "ct": 129.591,
      "w": [
       132.379
      ]
     },
     {
      "chord": "D#m7",
      "text": "بومی نمونده واسه",
      "t": 132.719,
      "ct": 132.772,
      "w": [
       132.719,
       133.44,
       134.862
      ]
     },
     {
      "chord": "A#m7",
      "text": "اون اشی مشیم",
      "t": 135.442,
      "ct": 135.581,
      "w": [
       135.442,
       135.983,
       136.463
      ]
     }
    ],
    [
     {
      "chord": "A#m7",
      "text": "دیگه",
      "t": 137.905,
      "ct": 135.581,
      "w": [
       137.905
      ]
     },
     {
      "chord": "G#m7",
      "text": "اینجا همه با هم خیلی",
      "t": 138.305,
      "ct": 138.414,
      "w": [
       138.305,
       138.966,
       139.326,
       139.607,
       140.488
      ]
     },
     {
      "chord": "A#m7",
      "text": "وقته که غریبن",
      "t": 141.008,
      "ct": 141.247,
      "w": [
       141.008,
       141.689,
       141.929
      ]
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 142.64,
      "ct": 142.64
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "منم",
      "t": 143.531,
      "ct": 142.64,
      "w": [
       143.531
      ]
     },
     {
      "chord": "G#m7",
      "text": "اینجور",
      "t": 143.971,
      "ct": 144.057,
      "w": [
       143.971
      ],
      "one": true
     },
     {
      "chord": "G#m",
      "text": "شده تنهایی نصیبم",
      "t": 144.712,
      "ct": 144.428,
      "w": [
       144.712,
       145.253,
       146.154
      ]
     },
     {
      "chord": "A#m7",
      "text": "—",
      "t": 146.889,
      "ct": 146.889
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "A#m7",
      "text": "خونه ی",
      "t": 149.137,
      "ct": 146.889,
      "w": [
       149.137,
       149.477
      ]
     },
     {
      "chord": "D#m",
      "text": "مادربزرگم",
      "t": 149.697,
      "ct": 149.722,
      "w": [
       149.697
      ]
     },
     {
      "chord": "A#m",
      "text": "با",
      "t": 151.84,
      "ct": 151.162,
      "w": [
       151.84
      ]
     },
     {
      "chord": "A#m7",
      "text": "خودش",
      "t": 152.0,
      "ct": 152.184,
      "w": [
       152.0
      ],
      "one": true
     },
     {
      "chord": "D#m",
      "text": "رفت",
      "t": 152.66,
      "ct": 152.555,
      "w": [
       152.66
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "—",
      "t": 152.903,
      "ct": 152.903,
      "one": true
     },
     {
      "chord": "D#m",
      "text": "زیر",
      "t": 153.201,
      "ct": 153.252,
      "w": [
       153.201
      ]
     },
     {
      "chord": "A#m",
      "text": "خاک",
      "t": 153.882,
      "ct": 153.948,
      "w": [
       153.882
      ]
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "فقط از اون روزا",
      "t": 154.803,
      "ct": 153.948,
      "w": [
       154.803,
       155.203,
       155.443,
       156.004
      ]
     },
     {
      "chord": "D#m",
      "text": "مونده",
      "t": 156.444,
      "ct": 156.781,
      "w": [
       156.444
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "برام یه",
      "t": 157.445,
      "ct": 157.129,
      "w": [
       157.445,
       157.986
      ]
     },
     {
      "chord": "A#m",
      "text": "تصویر",
      "t": 158.186,
      "ct": 158.174,
      "w": [
       158.186
      ]
     },
     {
      "chord": "G#m",
      "text": "مات",
      "t": 159.408,
      "ct": 159.591,
      "w": [
       159.408
      ]
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "دیگه",
      "t": 160.449,
      "ct": 159.591,
      "w": [
       160.449
      ]
     },
     {
      "chord": "D#m",
      "text": "خنده نمیاد از",
      "t": 160.789,
      "ct": 161.007,
      "w": [
       160.789,
       161.65,
       162.791
      ]
     },
     {
      "chord": "A#m",
      "text": "ته دل",
      "t": 163.272,
      "ct": 162.772,
      "w": [
       163.272,
       163.452
      ]
     },
     {
      "chord": "B",
      "text": "رو صورتم",
      "t": 163.832,
      "ct": 163.817,
      "w": [
       163.832,
       164.353
      ]
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 165.233,
      "ct": 165.233,
      "one": true
     },
     {
      "chord": "A#m7",
      "text": "—",
      "t": 165.581,
      "ct": 165.581
     }
    ],
    [
     {
      "chord": "A#m7",
      "text": "حتی تو شهر خودم",
      "t": 166.095,
      "ct": 165.581,
      "w": [
       166.095,
       166.415,
       166.615,
       167.516
      ]
     },
     {
      "chord": "D#m",
      "text": "انگار تو",
      "t": 168.277,
      "ct": 168.066,
      "w": [
       168.277,
       168.898
      ]
     },
     {
      "chord": "C#",
      "text": "قلب غربتم",
      "t": 169.098,
      "ct": 169.482,
      "w": [
       169.098,
       170.119
      ]
     }
    ]
   ]
  },
  {
   "label": "پایان‌بندی (تکرار)",
   "lines": [
    [
     {
      "chord": "C#",
      "text": "از",
      "t": 171.06,
      "ct": 169.482,
      "w": [
       171.06
      ]
     },
     {
      "chord": "D#m",
      "text": "اون هزار تا",
      "t": 172.581,
      "ct": 171.967,
      "w": [
       172.581,
       173.002,
       173.683
      ]
     },
     {
      "chord": "A#m",
      "text": "قصه حتی",
      "t": 173.903,
      "ct": 174.057,
      "w": [
       173.903,
       174.624
      ]
     },
     {
      "chord": "B",
      "text": "نصفشم",
      "t": 175.344,
      "ct": 175.125,
      "w": [
       175.344
      ]
     },
     {
      "chord": "C#",
      "text": "نمونده",
      "t": 176.526,
      "ct": 176.541,
      "w": [
       176.526
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 176.89,
      "ct": 176.89
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "انگار یکی اون خونه",
      "t": 177.0,
      "ct": 176.89,
      "w": [
       177.0,
       177.7,
       178.4,
       178.7
      ]
     },
     {
      "chord": "D#m",
      "text": "رو از",
      "t": 179.3,
      "ct": 179.351,
      "w": [
       179.3,
       179.8
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "بیخ و",
      "t": 180.1,
      "ct": 179.722,
      "w": [
       180.1,
       180.6
      ]
     },
     {
      "chord": "A#m",
      "text": "بن سوزونده",
      "t": 180.7,
      "ct": 180.767,
      "w": [
       180.7,
       181.2
      ]
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 182.184,
      "ct": 182.184
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 183.6,
      "ct": 183.6
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "از اون هزار تا",
      "t": 183.613,
      "ct": 183.6,
      "w": [
       183.613,
       183.873,
       184.294,
       184.974
      ]
     },
     {
      "chord": "A#m",
      "text": "قصه حتی",
      "t": 185.175,
      "ct": 185.365,
      "w": [
       185.175,
       185.895
      ]
     },
     {
      "chord": "B",
      "text": "نصفشم",
      "t": 186.636,
      "ct": 186.41,
      "w": [
       186.636
      ]
     },
     {
      "chord": "C#",
      "text": "نمونده",
      "t": 187.817,
      "ct": 187.826,
      "w": [
       187.817
      ],
      "one": true
     },
     {
      "chord": "A#m",
      "text": "—",
      "t": 188.175,
      "ct": 188.175
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "انگار یکی",
      "t": 189.279,
      "ct": 188.175,
      "w": [
       189.279,
       190.04
      ]
     },
     {
      "chord": "D#m",
      "text": "اون",
      "t": 190.64,
      "ct": 190.659,
      "w": [
       190.64
      ],
      "one": true
     },
     {
      "chord": "B",
      "text": "خونه رو از",
      "t": 190.941,
      "ct": 191.007,
      "w": [
       190.941,
       191.561,
       192.102
      ]
     },
     {
      "chord": "A#m",
      "text": "بیخ و",
      "t": 192.362,
      "ct": 192.052,
      "w": [
       192.362,
       192.843
      ]
     },
     {
      "chord": "G#m",
      "text": "بن",
      "t": 192.943,
      "ct": 193.469,
      "w": [
       192.943
      ],
      "one": true
     },
     {
      "chord": "G#m7",
      "text": "—",
      "t": 193.84,
      "ct": 193.84,
      "one": true
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 194.188,
      "ct": 194.188
     },
     {
      "chord": "A#m",
      "text": "سوزونده",
      "t": 203.154,
      "ct": 197.718,
      "w": [
       203.154
      ]
     }
    ]
   ]
  }
 ]
},
{
 slug: "donyaye-dige-asef-aria",
 "title": "دنیای دیگه",
 "artist": "آصف آریا",
 "genre": "پاپ",
 "dateFa": "۲۲ آذر ۱۴۰۵",
 "isNew": true,
 "key": "Bbm",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/donyaye-dige-asef-aria.svg",
 "source": "bot",
 "audio": "https://dl.mahanmusic.net/Music/1405/09/Asef%20Aria-Donyaye%20Dige%20128.mp3",
 "sourceRef": {
  "name": "ناواهنگ (navahang.com)",
  "url": "https://www.navahang.com/mp3/asef-aria-donyaye-dige/"
 },
 "officialLyrics": true,
 "description": "«دنیای دیگه» آصف آریا (ترانه و آهنگ: آصف آریا، تنظیم: آرمین رضوی، میکس و مسترینگ: معین حبیبی، منتشرشده ۲۲ آذر ۱۴۰۵، چهارمین قطعه‌ی آلبوم «کارما»)؛ کل آهنگ با موتور عمیق ChordNet شنیده شد (۹۴ سگمنت، quality=deep)، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شد و چک متقابل روی stem بدون خواننده ۸۳٫۱٪ توافق داد. گام سی‌بمل مینور و چرخه‌ی اصلی Bbm – Ebm7 – Ab – C# – F# – Ebm7 – F7 است؛ هر تکرار همخوان جدا تحلیل و نوشته شده و آکوردهای تک‌ضرب و پایان مصرع (مثل Ebm تک‌ضرب روی «تو» و F7/F پایان همخوان) روی همان خط آمده‌اند، نه خط بعد. متن و پوستر از ناواهنگ و فایل صوتی از ماهان موزیک آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند و گوش انسان مرجع نهایی است.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 3.274,
      "ct": 3.274
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 4.11,
      "ct": 4.11
     },
     {
      "chord": "Ebm7",
      "text": "—",
      "t": 4.946,
      "ct": 4.946
     },
     {
      "chord": "Ab7",
      "text": "—",
      "t": 8.406,
      "ct": 8.406,
      "one": true
     },
     {
      "chord": "Ab",
      "text": "—",
      "t": 8.824,
      "ct": 8.824
     },
     {
      "chord": "C#",
      "text": "—",
      "t": 11.842,
      "ct": 11.842
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 15.302,
      "ct": 15.302
     },
     {
      "chord": "Ebm7",
      "text": "—",
      "t": 18.692,
      "ct": 18.692
     },
     {
      "chord": "F7",
      "text": "—",
      "t": 22.105,
      "ct": 22.105
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "تو فکرت بودم تا",
      "t": 26.5,
      "ct": 25.565,
      "w": [
       26.5,
       26.768,
       27.649,
       28.509
      ]
     },
     {
      "chord": "Ebm",
      "text": "تو",
      "t": 28.95,
      "ct": 29.071,
      "w": [
       28.95
      ],
      "one": true
     },
     {
      "chord": "Ebm7",
      "text": "خوابم دیدمت",
      "t": 29.17,
      "ct": 29.559,
      "w": [
       29.17,
       30.011
      ]
     },
     {
      "chord": "Ab7",
      "text": "—",
      "t": 32.624,
      "ct": 32.624
     }
    ],
    [
     {
      "chord": "Ab7",
      "text": "دلم",
      "t": 33.435,
      "ct": 32.624,
      "w": [
       33.435
      ]
     },
     {
      "chord": "Ab",
      "text": "تنگ شده بود",
      "t": 34.035,
      "ct": 34.342,
      "w": [
       34.035,
       34.676,
       35.156
      ]
     },
     {
      "chord": "C#",
      "text": "برا خندیدنت",
      "t": 35.877,
      "ct": 36.061,
      "w": [
       35.877,
       36.478
      ]
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 39.474,
      "ct": 39.474
     }
    ],
    [
     {
      "chord": "F#",
      "text": "همون بوی همیشگی",
      "t": 40.282,
      "ct": 39.474,
      "w": [
       40.282,
       40.882,
       41.763
      ]
     },
     {
      "chord": "F7",
      "text": "بود رو تنت",
      "t": 43.325,
      "ct": 42.91,
      "w": [
       43.325,
       44.166,
       44.346
      ]
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 45.07,
      "ct": 45.07,
      "one": true
     },
     {
      "chord": "F",
      "text": "—",
      "t": 45.488,
      "ct": 45.488,
      "one": true
     },
     {
      "chord": "F7",
      "text": "—",
      "t": 45.906,
      "ct": 45.906,
      "one": true
     },
     {
      "chord": "Bbm7",
      "text": "—",
      "t": 46.347,
      "ct": 46.347
     }
    ],
    [
     {
      "chord": "Bbm7",
      "text": "منتظر بودم باز ببینمت",
      "t": 47.349,
      "ct": 46.347,
      "w": [
       47.349,
       48.03,
       48.65,
       49.091
      ]
     },
     {
      "chord": "Ebm7",
      "text": "—",
      "t": 49.76,
      "ct": 49.76
     }
    ],
    [
     {
      "chord": "Ebm7",
      "text": "دوباره گم بشم تو",
      "t": 50.792,
      "ct": 49.76,
      "w": [
       50.792,
       51.453,
       51.874,
       52.494
      ]
     },
     {
      "chord": "Fm7",
      "text": "بغلت",
      "t": 52.755,
      "ct": 53.197,
      "w": [
       52.755
      ]
     },
     {
      "chord": "Fm7",
      "text": "بگی",
      "t": 54.216,
      "ct": 53.197,
      "w": [
       54.216
      ]
     },
     {
      "chord": "Ebm7",
      "text": "همه چی مثل",
      "t": 54.677,
      "ct": 54.915,
      "w": [
       54.677,
       55.177,
       55.457
      ]
     },
     {
      "chord": "Ab7",
      "text": "قبلنه",
      "t": 55.998,
      "ct": 55.751,
      "w": [
       55.998
      ]
     },
     {
      "chord": "C#",
      "text": "—",
      "t": 56.633,
      "ct": 56.633
     },
     {
      "chord": "Bbm7",
      "text": "—",
      "t": 60.047,
      "ct": 60.047
     }
    ],
    [
     {
      "chord": "Bbm7",
      "text": "شبیه",
      "t": 61.023,
      "ct": 60.047,
      "w": [
       61.023
      ]
     },
     {
      "chord": "Bbm",
      "text": "بیداری بود",
      "t": 61.724,
      "ct": 61.347,
      "w": [
       61.724,
       62.565
      ]
     },
     {
      "chord": "Ebm7",
      "text": "حالمون",
      "t": 62.985,
      "ct": 63.483,
      "w": [
       62.985
      ]
     },
     {
      "chord": "Ebm7",
      "text": "به تو می‌گفتم کنارم",
      "t": 64.487,
      "ct": 63.483,
      "w": [
       64.487,
       64.647,
       64.927,
       65.768
      ]
     },
     {
      "chord": "Fm7",
      "text": "بمون",
      "t": 66.669,
      "ct": 66.897,
      "w": [
       66.669
      ]
     }
    ],
    [
     {
      "chord": "Fm7",
      "text": "ولی",
      "t": 67.95,
      "ct": 66.897,
      "w": [
       67.95
      ]
     },
     {
      "chord": "Ebm7",
      "text": "پریدم از خواب و",
      "t": 68.371,
      "ct": 68.615,
      "w": [
       68.371,
       69.332,
       69.672,
       70.032
      ]
     },
     {
      "chord": "F7",
      "text": "تموم",
      "t": 70.173,
      "ct": 70.333,
      "w": [
       70.173
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "F7",
      "text": "دیدم",
      "t": 73.256,
      "ct": 70.333,
      "w": [
       73.256
      ]
     },
     {
      "chord": "Bbm",
      "text": "یه خوابه",
      "t": 73.736,
      "ct": 73.77,
      "w": [
       73.736,
       73.936
      ]
     },
     {
      "chord": "Bbm",
      "text": "رسیدن",
      "t": 76.98,
      "ct": 73.77,
      "w": [
       76.98
      ]
     },
     {
      "chord": "Ebm7",
      "text": "من به چشای قشنگ تو",
      "t": 78.021,
      "ct": 77.206,
      "w": [
       78.021,
       78.401,
       78.581,
       79.502,
       80.283
      ]
     },
     {
      "chord": "Ab",
      "text": "خیاله",
      "t": 80.523,
      "ct": 80.62,
      "w": [
       80.523
      ]
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "چجوری",
      "t": 83.306,
      "ct": 80.62,
      "w": [
       83.306
      ]
     },
     {
      "chord": "C#",
      "text": "رفت اون که فکر می‌کردم یه روز مثل",
      "t": 83.987,
      "ct": 84.033,
      "w": [
       83.987,
       84.307,
       84.587,
       84.768,
       85.248,
       86.289,
       86.569,
       87.01
      ]
     },
     {
      "chord": "F#",
      "text": "چشامه",
      "t": 87.39,
      "ct": 87.47,
      "w": [
       87.39
      ]
     }
    ],
    [
     {
      "chord": "F#",
      "text": "تو یه",
      "t": 90.373,
      "ct": 87.47,
      "w": [
       90.373,
       90.594
      ]
     },
     {
      "chord": "Ebm7",
      "text": "دنیای دیگه شاید عشق من شدی",
      "t": 90.794,
      "ct": 90.836,
      "w": [
       90.794,
       91.655,
       92.275,
       92.996,
       93.437,
       93.817
      ]
     },
     {
      "chord": "F7",
      "text": "دوباره",
      "t": 94.297,
      "ct": 94.343,
      "w": [
       94.297
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "F7",
      "text": "دیدم",
      "t": 97.281,
      "ct": 94.343,
      "w": [
       97.281
      ]
     },
     {
      "chord": "Bbm7",
      "text": "یه خوابه",
      "t": 97.741,
      "ct": 97.756,
      "w": [
       97.741,
       97.961
      ]
     },
     {
      "chord": "Bbm7",
      "text": "رسیدن",
      "t": 100.924,
      "ct": 97.756,
      "w": [
       100.924
      ]
     },
     {
      "chord": "Ebm7",
      "text": "من به چشای قشنگ تو",
      "t": 101.985,
      "ct": 101.193,
      "w": [
       101.985,
       102.406,
       102.586,
       103.467,
       104.288
      ]
     },
     {
      "chord": "Ab",
      "text": "خیاله",
      "t": 104.548,
      "ct": 104.606,
      "w": [
       104.548
      ]
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "چجوری",
      "t": 107.331,
      "ct": 104.606,
      "w": [
       107.331
      ]
     },
     {
      "chord": "C#",
      "text": "رفت اون که فکر می‌کردم یه روز مثل",
      "t": 107.972,
      "ct": 108.042,
      "w": [
       107.972,
       108.292,
       108.592,
       108.792,
       109.273,
       110.334,
       110.574,
       111.035
      ]
     },
     {
      "chord": "F#",
      "text": "چشامه",
      "t": 111.455,
      "ct": 111.479,
      "w": [
       111.455
      ]
     }
    ],
    [
     {
      "chord": "F#",
      "text": "تو یه",
      "t": 114.378,
      "ct": 111.479,
      "w": [
       114.378,
       114.598
      ]
     },
     {
      "chord": "Ebm7",
      "text": "دنیای دیگه شاید عشق من شدی",
      "t": 114.799,
      "ct": 114.846,
      "w": [
       114.799,
       115.66,
       116.28,
       116.981,
       117.441,
       117.842
      ]
     },
     {
      "chord": "F7",
      "text": "دوباره",
      "t": 118.302,
      "ct": 118.329,
      "w": [
       118.302
      ],
      "one": true
     },
     {
      "chord": "F",
      "text": "—",
      "t": 118.724,
      "ct": 118.724,
      "one": true
     },
     {
      "chord": "F7",
      "text": "—",
      "t": 119.165,
      "ct": 119.165
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "Bbm7",
      "text": "—",
      "t": 121.765,
      "ct": 121.765
     },
     {
      "chord": "Ebm7",
      "text": "—",
      "t": 125.202,
      "ct": 125.202
     },
     {
      "chord": "Ab",
      "text": "—",
      "t": 128.615,
      "ct": 128.615
     },
     {
      "chord": "C#",
      "text": "—",
      "t": 132.052,
      "ct": 132.052
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 135.488,
      "ct": 135.488
     },
     {
      "chord": "Ebm7",
      "text": "—",
      "t": 138.902,
      "ct": 138.902
     },
     {
      "chord": "F7",
      "text": "—",
      "t": 142.338,
      "ct": 142.338
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "F7",
      "text": "الان",
      "t": 145.41,
      "ct": 142.338,
      "w": [
       145.41
      ]
     },
     {
      "chord": "Bbm",
      "text": "همه چی دارم تو رو ندارم",
      "t": 145.811,
      "ct": 145.775,
      "w": [
       145.811,
       146.111,
       146.411,
       147.392,
       147.673,
       147.873
      ]
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 149.188,
      "ct": 149.188
     }
    ],
    [
     {
      "chord": "F#",
      "text": "با تو چه",
      "t": 149.374,
      "ct": 149.188,
      "w": [
       149.374,
       149.555,
       149.755
      ]
     },
     {
      "chord": "F#",
      "text": "رویاها الکی ساختم",
      "t": 150.015,
      "ct": 149.188,
      "carry": true,
      "w": [
       150.015,
       150.916,
       151.497
      ]
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "همه چیو بردم ولی کم آوردم",
      "t": 152.498,
      "ct": 152.625,
      "w": [
       152.498,
       152.778,
       153.238,
       154.139,
       154.46,
       154.8
      ]
     },
     {
      "chord": "C#",
      "text": "—",
      "t": 156.038,
      "ct": 156.038
     }
    ],
    [
     {
      "chord": "C#",
      "text": "بعد تو هر چی",
      "t": 156.221,
      "ct": 156.038,
      "w": [
       156.221,
       156.602,
       156.862,
       157.263
      ]
     },
     {
      "chord": "Bbm7",
      "text": "داشتمو باختم",
      "t": 157.683,
      "ct": 157.733,
      "w": [
       157.683,
       158.384
      ]
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 159.057,
      "ct": 159.057,
      "one": true
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "دوباره دیشب خوابتو دیدم",
      "t": 159.405,
      "ct": 159.475,
      "w": [
       159.405,
       160.085,
       161.106,
       161.807
      ]
     },
     {
      "chord": "Ebm",
      "text": "یعنی الان",
      "t": 163.089,
      "ct": 159.475,
      "w": [
       163.089,
       163.589
      ]
     },
     {
      "chord": "F",
      "text": "کجایی بی من",
      "t": 164.65,
      "ct": 164.606,
      "w": [
       164.65,
       165.231,
       165.651
      ]
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 167.16,
      "ct": 167.16
     }
    ]
   ]
  },
  {
   "label": "همخوان دوم",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "دیدم",
      "t": 169.255,
      "ct": 167.16,
      "w": [
       169.255
      ]
     },
     {
      "chord": "Bbm",
      "text": "یه خوابه",
      "t": 169.715,
      "ct": 169.715,
      "w": [
       169.715,
       169.916
      ]
     },
     {
      "chord": "Bbm",
      "text": "رسیدن",
      "t": 172.979,
      "ct": 169.715,
      "w": [
       172.979
      ]
     },
     {
      "chord": "Ebm7",
      "text": "من به چشای قشنگ تو",
      "t": 174.02,
      "ct": 173.198,
      "w": [
       174.02,
       174.4,
       174.58,
       175.481,
       176.302
      ]
     },
     {
      "chord": "Ab",
      "text": "خیاله",
      "t": 176.542,
      "ct": 176.634,
      "w": [
       176.542
      ]
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "چجوری",
      "t": 179.325,
      "ct": 176.634,
      "w": [
       179.325
      ]
     },
     {
      "chord": "C#",
      "text": "رفت اون که فکر می‌کردم یه روز مثل",
      "t": 180.126,
      "ct": 180.048,
      "w": [
       180.126,
       180.306,
       180.587,
       180.787,
       181.247,
       182.288,
       182.569,
       183.009
      ]
     },
     {
      "chord": "F#",
      "text": "چشامه",
      "t": 183.41,
      "ct": 183.484,
      "w": [
       183.41
      ]
     }
    ],
    [
     {
      "chord": "F#",
      "text": "تو یه",
      "t": 186.373,
      "ct": 183.484,
      "w": [
       186.373,
       186.593
      ]
     },
     {
      "chord": "Ebm7",
      "text": "دنیای دیگه شاید عشق من شدی",
      "t": 186.793,
      "ct": 186.851,
      "w": [
       186.793,
       187.654,
       188.275,
       188.975,
       189.416,
       189.816
      ]
     },
     {
      "chord": "F7",
      "text": "دوباره",
      "t": 190.297,
      "ct": 190.334,
      "w": [
       190.297
      ]
     }
    ]
   ]
  },
  {
   "label": "همخوان دوم (تکرار)",
   "lines": [
    [
     {
      "chord": "F7",
      "text": "دیدم",
      "t": 193.28,
      "ct": 190.334,
      "w": [
       193.28
      ]
     },
     {
      "chord": "Bbm7",
      "text": "یه خوابه",
      "t": 193.74,
      "ct": 193.771,
      "w": [
       193.74,
       193.96
      ]
     },
     {
      "chord": "Bbm7",
      "text": "رسیدن",
      "t": 196.944,
      "ct": 193.771,
      "w": [
       196.944
      ]
     },
     {
      "chord": "Ebm7",
      "text": "من به چشای قشنگ",
      "t": 198.005,
      "ct": 197.207,
      "w": [
       198.005,
       198.425,
       198.605,
       199.486
      ]
     },
     {
      "chord": "Ebm",
      "text": "تو",
      "t": 200.287,
      "ct": 200.179,
      "w": [
       200.287
      ],
      "one": true
     },
     {
      "chord": "Ab",
      "text": "خیاله",
      "t": 200.547,
      "ct": 200.62,
      "w": [
       200.547
      ]
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "چجوری",
      "t": 203.33,
      "ct": 200.62,
      "w": [
       203.33
      ]
     },
     {
      "chord": "C#",
      "text": "رفت اون که فکر می‌کردم یه روز مثل",
      "t": 203.971,
      "ct": 204.034,
      "w": [
       203.971,
       204.291,
       204.591,
       204.792,
       205.252,
       206.353,
       206.573,
       207.034
      ]
     },
     {
      "chord": "F#",
      "text": "چشامه",
      "t": 207.454,
      "ct": 207.494,
      "w": [
       207.454
      ]
     }
    ],
    [
     {
      "chord": "F#",
      "text": "تو یه",
      "t": 210.377,
      "ct": 207.494,
      "w": [
       210.377,
       210.598
      ]
     },
     {
      "chord": "Ebm7",
      "text": "دنیای دیگه شاید عشق من شدی",
      "t": 210.798,
      "ct": 210.837,
      "w": [
       210.798,
       211.659,
       212.279,
       212.98,
       213.441,
       213.841
      ]
     },
     {
      "chord": "F",
      "text": "دوباره",
      "t": 214.301,
      "ct": 214.343,
      "w": [
       214.301
      ]
     },
     {
      "chord": "F7",
      "text": "—",
      "t": 215.62,
      "ct": 215.62
     },
     {
      "chord": "F",
      "text": "—",
      "t": 217.757,
      "ct": 217.757,
      "one": true
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 218.198,
      "ct": 218.198
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Ebm",
      "text": "—",
      "t": 221.193,
      "ct": 221.193
     },
     {
      "chord": "Ab",
      "text": "—",
      "t": 222.912,
      "ct": 222.912
     },
     {
      "chord": "C#",
      "text": "—",
      "t": 228.043,
      "ct": 228.043
     },
     {
      "chord": "F#",
      "text": "—",
      "t": 231.48,
      "ct": 231.48
     },
     {
      "chord": "Ebm",
      "text": "—",
      "t": 234.893,
      "ct": 234.893
     },
     {
      "chord": "F7",
      "text": "—",
      "t": 238.446,
      "ct": 238.446
     },
     {
      "chord": "F",
      "text": "—",
      "t": 241.557,
      "ct": 241.557,
      "one": true
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 241.998,
      "ct": 241.998
     }
    ]
   ]
  }
 ]
},
{
 "slug": "zemestan-alireza-ghorbani",
 "title": "زمستان",
 "artist": "علیرضا قربانی",
 "genre": "سنتی، تلفیقی",
 "dateFa": "۲۷ آذر ۱۴۰۵",
 "isNew": true,
 "key": "Cm",
 "tempo": 65,
 "difficulty": "متوسط",
 "poster": "posters/zemestan-alireza-ghorbani.svg",
 "source": "bot",
 "audio": "https://dl.musicdel.ir/Music/1405/09/alireza-ghorbani-zemestan-musicdel.ir-128.mp3",
 "sourceRef": {
  "name": "آپ‌تون (uptune.ir)",
  "url": "https://uptune.ir/music/21824/"
 },
 "officialLyrics": true,
 "description": "«زمستان» علیرضا قربانی (شعر: محمدعلی بهمنی، آهنگساز و تنظیم: علیرضا افکاری، منتشرشده ۲۷ آذر ۱۴۰۵)؛ نسخه‌ی اول این برگه با موتور ضعیف ساخته شده بود و اصلاح شد: حالا کل آهنگ با موتور عمیق ChordNet شنیده شده، صدای خواننده با demucs جدا و متن روی همان هم‌تراز شده و هر تکرار جدا تحلیل شده است (بند دوم و همخوان دوم آکوردهای متفاوتی دارند و همان‌طور نوشته شده‌اند): گام دو مینور، اینترو Cm – Eb – Ab – G و چرخه‌ی اصلی Cm – Eb – Ab – G – Fm – Dm7b5 – G. اصلاح ۱۹ دسامبر (v7.9): آکوردهای تک‌ضرب و پایان مصرع که قبلاً جا می‌افتادند یا به خط بعد می‌رفتند حالا روی همان خط نوشته شده‌اند (مثل G تک‌ضرب وسط «که در بارش باورش جان» و آکوردهای بعد از آخرین کلمه‌ی هر مصرع)؛ برچسب‌های عجیب (maj7/sus) ساده شده‌اند تا زمان تغییرها خوانا بماند. متن از آپ‌تون و فایل صوتی از موزیکدل آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند.",
 "sections": [
 {
  "label": "اینترو",
  "lines": [
   [
    {
     "chord": "Cm",
     "text": "—",
     "t": 0.0,
     "ct": 0.0
    },
    {
     "chord": "Eb",
     "text": "—",
     "t": 4.23,
     "ct": 4.23
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 7.92,
     "ct": 7.92
    },
    {
     "chord": "G",
     "text": "—",
     "t": 11.61,
     "ct": 11.61
    }
   ]
  ]
 },
 {
  "label": "بند اول",
  "lines": [
   [
    {
     "chord": "G",
     "text": "من آن ابر خشکم که باران که",
     "t": 18.35,
     "ct": 14.838,
     "w": [
      18.35,
      18.6,
      18.9,
      20.4,
      21.7,
      22.6,
      25.3
     ]
    },
    {
     "chord": "Cm",
     "text": "باران ندارد",
     "t": 26.0,
     "ct": 26.331,
     "w": [
      26.0,
      26.8
     ]
    }
   ],
   [
    {
     "chord": "Cm",
     "text": "که در",
     "t": 33.0,
     "ct": 26.331,
     "w": [
      33.0,
      33.5
     ]
    },
    {
     "chord": "G7",
     "text": "بارش باورش",
     "t": 33.7,
     "ct": 33.762,
     "w": [
      33.7,
      35.4
     ]
    },
    {
     "chord": "G",
     "text": "—",
     "t": 36.92,
     "ct": 36.92,
     "one": true
    },
    {
     "chord": "G7",
     "text": "جان",
     "t": 37.4,
     "ct": 37.338,
     "w": [
      37.4
     ]
    },
    {
     "chord": "G",
     "text": "—",
     "t": 39.66,
     "ct": 39.66
    }
   ],
   [
    {
     "chord": "G",
     "text": "که در",
     "t": 40.1,
     "ct": 39.66,
     "w": [
      40.1,
      40.8
     ],
     "one": true
    },
    {
     "chord": "G7",
     "text": "بارش باورش جان",
     "t": 41.0,
     "ct": 40.658,
     "w": [
      41.0,
      41.9,
      43.0
     ]
    },
    {
     "chord": "Cm",
     "text": "ندارد",
     "t": 44.3,
     "ct": 44.582,
     "w": [
      44.3
     ]
    }
   ],
   [
    {
     "chord": "Cm",
     "text": "من آن ابر خشکم که در",
     "t": 51.15,
     "ct": 44.582,
     "w": [
      51.15,
      51.6,
      52.1,
      53.6,
      54.9,
      55.7
     ]
    },
    {
     "chord": "Ab",
     "text": "واژه‌هایم",
     "t": 55.9,
     "ct": 55.937,
     "w": [
      55.9
     ]
    }
   ],
   [
    {
     "chord": "Ab",
     "text": "سلامی برای",
     "t": 58.47,
     "ct": 55.937,
     "w": [
      58.47,
      60.0
     ]
    },
    {
     "chord": "Fm",
     "text": "زمستان ندارد",
     "t": 60.7,
     "ct": 59.629,
     "w": [
      60.7,
      61.8
     ]
    }
   ],
   [
    {
     "chord": "Fm",
     "text": "که باور به",
     "t": 66.15,
     "ct": 59.629,
     "w": [
      66.15,
      66.7,
      67.7
     ]
    },
    {
     "chord": "Fm7",
     "text": "فصل",
     "t": 68.5,
     "ct": 68.336,
     "w": [
      68.5
     ],
     "one": true
    },
    {
     "chord": "Fm",
     "text": "زمستان",
     "t": 69.0,
     "ct": 68.801,
     "w": [
      69.0
     ]
    },
    {
     "chord": "Fm7",
     "text": "ندارد",
     "t": 72.3,
     "ct": 70.658,
     "w": [
      72.3
     ]
    },
    {
     "chord": "Gm7",
     "text": "—",
     "t": 74.35,
     "ct": 74.35
    }
   ],
   [
    {
     "chord": "G",
     "text": "—",
     "t": 76.21,
     "ct": 76.21
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 77.62,
     "ct": 77.62
    },
    {
     "chord": "Gm7",
     "text": "—",
     "t": 79.41,
     "ct": 79.41,
     "one": true
    },
    {
     "chord": "Gm",
     "text": "—",
     "t": 79.88,
     "ct": 79.88,
     "one": true
    },
    {
     "chord": "Eb",
     "text": "—",
     "t": 80.78,
     "ct": 80.78,
     "one": true
    },
    {
     "chord": "Gm",
     "text": "—",
     "t": 81.25,
     "ct": 81.25,
     "one": true
    },
    {
     "chord": "G",
     "text": "—",
     "t": 82.59,
     "ct": 82.59
    }
   ]
  ]
 },
 {
  "label": "همخوان",
  "lines": [
   [
    {
     "chord": "G",
     "text": "زمستان",
     "t": 84.38,
     "ct": 82.593,
     "w": [
      84.38
     ]
    },
    {
     "chord": "Gm",
     "text": "—",
     "t": 84.799,
     "ct": 84.799,
     "one": true
    },
    {
     "chord": "Cm",
     "text": "زمستان",
     "t": 86.9,
     "ct": 85.24,
     "w": [
      86.9
     ]
    },
    {
     "chord": "Bb",
     "text": "—",
     "t": 88.12,
     "ct": 88.12,
     "one": true
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 88.584,
     "ct": 88.584,
     "one": true
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 89.025,
     "ct": 89.025
    },
    {
     "chord": "G7",
     "text": "زمین را",
     "t": 91.3,
     "ct": 90.906,
     "w": [
      91.3,
      92.7
     ]
    },
    {
     "chord": "Fm7",
     "text": "به سرمای",
     "t": 93.3,
     "ct": 92.74,
     "w": [
      93.3,
      93.4
     ]
    },
    {
     "chord": "Fm",
     "text": "نامت",
     "t": 94.3,
     "ct": 94.552,
     "w": [
      94.3
     ]
    },
    {
     "chord": "Dm7b5",
     "text": "نلرزان",
     "t": 95.9,
     "ct": 96.409,
     "w": [
      95.9
     ]
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 98.244,
     "ct": 98.244
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 100.06,
     "ct": 100.06
    }
   ],
   [
    {
     "chord": "Cm",
     "text": "نلرزان",
     "t": 103.74,
     "ct": 100.055,
     "w": [
      103.74
     ]
    },
    {
     "chord": "Eb",
     "text": "زمستان زمستان",
     "t": 105.1,
     "ct": 105.767,
     "w": [
      105.1,
      106.5
     ]
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 107.601,
     "ct": 107.601
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 109.459,
     "ct": 109.459
    }
   ],
   [
    {
     "chord": "G7",
     "text": "چه",
     "t": 110.08,
     "ct": 109.459,
     "w": [
      110.08
     ]
    },
    {
     "chord": "Fm7",
     "text": "می‌خواهی از جان این",
     "t": 111.2,
     "ct": 111.293,
     "w": [
      111.2,
      112.0,
      112.2,
      112.8
     ]
    },
    {
     "chord": "Fm",
     "text": "ابر",
     "t": 113.2,
     "ct": 113.151,
     "w": [
      113.2
     ]
    },
    {
     "chord": "Dm7b5",
     "text": "بی‌جان",
     "t": 114.7,
     "ct": 114.985,
     "w": [
      114.7
     ]
    },
    {
     "chord": "G7",
     "text": "زمستان",
     "t": 116.7,
     "ct": 116.843,
     "w": [
      116.7
     ]
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 118.654,
     "ct": 118.654
    }
   ]
  ]
 },
 {
  "label": "میان‌نواز",
  "lines": [
   [
    {
     "chord": "Cm",
     "text": "—",
     "t": 119.6,
     "ct": 118.65
    },
    {
     "chord": "Eb",
     "text": "—",
     "t": 124.23,
     "ct": 124.23
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 126.06,
     "ct": 126.06
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 127.92,
     "ct": 127.92
    },
    {
     "chord": "Fm7",
     "text": "—",
     "t": 129.75,
     "ct": 129.75
    },
    {
     "chord": "Fm",
     "text": "—",
     "t": 131.61,
     "ct": 131.61
    },
    {
     "chord": "Dm7b5",
     "text": "—",
     "t": 133.42,
     "ct": 133.42
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 135.3,
     "ct": 135.3
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 137.14,
     "ct": 137.14
    },
    {
     "chord": "Bb",
     "text": "—",
     "t": 142.69,
     "ct": 142.69
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 144.52,
     "ct": 144.52
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 146.38,
     "ct": 146.38
    },
    {
     "chord": "Gm7",
     "text": "—",
     "t": 147.77,
     "ct": 147.77,
     "one": true
    },
    {
     "chord": "Fm7",
     "text": "—",
     "t": 148.21,
     "ct": 148.21
    },
    {
     "chord": "Fm",
     "text": "—",
     "t": 150.07,
     "ct": 150.07
    },
    {
     "chord": "Dm7b5",
     "text": "—",
     "t": 151.91,
     "ct": 151.91
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 153.76,
     "ct": 153.76
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 155.6,
     "ct": 155.6
    }
   ]
  ]
 },
 {
  "label": "بند دوم",
  "lines": [
   [
    {
     "chord": "Cm",
     "text": "ببین",
     "t": 158.53,
     "ct": 155.597,
     "w": [
      158.53
     ]
    },
    {
     "chord": "Gm",
     "text": "پوششی بر تن شاخه‌ها",
     "t": 159.2,
     "ct": 159.289,
     "w": [
      159.2,
      160.8,
      161.5,
      161.8
     ]
    },
    {
     "chord": "Fm",
     "text": "نیست",
     "t": 162.4,
     "ct": 162.981,
     "w": [
      162.4
     ]
    }
   ],
   [
    {
     "chord": "Fm",
     "text": "ببین بر",
     "t": 165.43,
     "ct": 162.981,
     "w": [
      165.43,
      166.6
     ]
    },
    {
     "chord": "Bb7",
     "text": "لب هیچ برگی صدا",
     "t": 167.1,
     "ct": 166.696,
     "w": [
      167.1,
      167.7,
      168.2,
      168.5
     ]
    },
    {
     "chord": "Cm",
     "text": "نیست",
     "t": 169.9,
     "ct": 170.388,
     "w": [
      169.9
     ]
    },
    {
     "chord": "Bb",
     "text": "—",
     "t": 172.222,
     "ct": 172.222,
     "one": true
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 173.151,
     "ct": 173.151
    }
   ],
   [
    {
     "chord": "Ab",
     "text": "ببین",
     "t": 173.25,
     "ct": 173.151,
     "w": [
      173.25
     ],
     "one": true
    },
    {
     "chord": "Gm",
     "text": "یخ در این راه لغزان چه",
     "t": 173.9,
     "ct": 174.057,
     "w": [
      173.9,
      175.2,
      175.6,
      175.7,
      176.4,
      177.1
     ]
    },
    {
     "chord": "Bb",
     "text": "کرده",
     "t": 177.9,
     "ct": 177.702,
     "w": [
      177.9
     ]
    }
   ],
   [
    {
     "chord": "Bb",
     "text": "ببین",
     "t": 180.53,
     "ct": 177.702,
     "w": [
      180.53
     ]
    },
    {
     "chord": "Cm",
     "text": "برف با جان",
     "t": 181.3,
     "ct": 181.441,
     "w": [
      181.3,
      181.9,
      182.3
     ]
    },
    {
     "chord": "Ab",
     "text": "انسان چه",
     "t": 183.1,
     "ct": 183.298,
     "w": [
      183.1,
      184.1
     ]
    },
    {
     "chord": "G",
     "text": "کرده",
     "t": 185.6,
     "ct": 185.156,
     "w": [
      185.6
     ]
    }
   ]
  ]
 },
 {
  "label": "همخوان دوم",
  "lines": [
   [
    {
     "chord": "G",
     "text": "زمستان",
     "t": 187.99,
     "ct": 185.156,
     "w": [
      187.99
     ]
    },
    {
     "chord": "Cm",
     "text": "زمستان",
     "t": 190.5,
     "ct": 188.848,
     "w": [
      190.5
     ]
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 192.517,
     "ct": 192.517
    },
    {
     "chord": "G7",
     "text": "زمین را",
     "t": 194.7,
     "ct": 194.281,
     "w": [
      194.7,
      196.1
     ]
    },
    {
     "chord": "Fm7",
     "text": "به سرمای",
     "t": 196.6,
     "ct": 196.116,
     "w": [
      196.6,
      196.8
     ]
    },
    {
     "chord": "Fm",
     "text": "نامت",
     "t": 197.7,
     "ct": 197.95,
     "w": [
      197.7
     ]
    },
    {
     "chord": "Dm7b5",
     "text": "نلرزان",
     "t": 199.3,
     "ct": 199.808,
     "w": [
      199.3
     ]
    },
    {
     "chord": "G",
     "text": "—",
     "t": 201.758,
     "ct": 201.758
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 203.62,
     "ct": 203.62
    }
   ],
   [
    {
     "chord": "Cm",
     "text": "نلرزان زمستان",
     "t": 205.77,
     "ct": 203.616,
     "w": [
      205.77,
      207.2
     ]
    },
    {
     "chord": "Bb",
     "text": "زمستان",
     "t": 210.2,
     "ct": 209.607,
     "w": [
      210.2
     ]
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 211.0,
     "ct": 211.0
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 212.834,
     "ct": 212.834
    }
   ],
   [
    {
     "chord": "G7",
     "text": "چه",
     "t": 213.37,
     "ct": 212.834,
     "w": [
      213.37
     ]
    },
    {
     "chord": "Fm7",
     "text": "می‌خواهی از جان این",
     "t": 214.5,
     "ct": 214.692,
     "w": [
      214.5,
      215.4,
      215.6,
      216.2
     ]
    },
    {
     "chord": "Fm",
     "text": "ابر",
     "t": 216.6,
     "ct": 216.549,
     "w": [
      216.6
     ]
    },
    {
     "chord": "Dm7b5",
     "text": "بی‌جان",
     "t": 218.1,
     "ct": 218.384,
     "w": [
      218.1
     ]
    },
    {
     "chord": "G7",
     "text": "زمستان",
     "t": 220.1,
     "ct": 220.218,
     "w": [
      220.1
     ]
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 222.029,
     "ct": 222.029
    }
   ]
  ]
 },
 {
  "label": "اوترو",
  "lines": [
   [
    {
     "chord": "Cm",
     "text": "—",
     "t": 222.7,
     "ct": 222.03
    },
    {
     "chord": "Eb",
     "text": "—",
     "t": 227.6,
     "ct": 227.6
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 229.46,
     "ct": 229.46
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 231.27,
     "ct": 231.27
    },
    {
     "chord": "Fm7",
     "text": "—",
     "t": 233.15,
     "ct": 233.15,
     "one": true
    },
    {
     "chord": "Fm",
     "text": "—",
     "t": 233.62,
     "ct": 233.62,
     "one": true
    },
    {
     "chord": "Fm7",
     "text": "—",
     "t": 234.08,
     "ct": 234.08,
     "one": true
    },
    {
     "chord": "Fm",
     "text": "—",
     "t": 234.52,
     "ct": 234.52
    },
    {
     "chord": "Dm7b5",
     "text": "—",
     "t": 236.84,
     "ct": 236.84
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 238.68,
     "ct": 238.68
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 240.51,
     "ct": 240.51
    },
    {
     "chord": "Eb",
     "text": "—",
     "t": 246.06,
     "ct": 246.06
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 247.9,
     "ct": 247.9
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 249.75,
     "ct": 249.75
    },
    {
     "chord": "Fm7",
     "text": "—",
     "t": 251.61,
     "ct": 251.61
    },
    {
     "chord": "Fm",
     "text": "—",
     "t": 253.45,
     "ct": 253.45,
     "one": true
    },
    {
     "chord": "Ab",
     "text": "—",
     "t": 254.38,
     "ct": 254.38,
     "one": true
    },
    {
     "chord": "Dm7b5",
     "text": "—",
     "t": 255.3,
     "ct": 255.3
    },
    {
     "chord": "G7",
     "text": "—",
     "t": 257.14,
     "ct": 257.14
    },
    {
     "chord": "Cm",
     "text": "—",
     "t": 259.0,
     "ct": 259.0
    }
   ]
  ]
 }
]
},
{
  slug: 'farari-sogand',
 "title": "فراری",
 "artist": "سوگند",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": true,
 "key": "Fm",
 "tempo": 123,
 "difficulty": "آسان",
 "poster": "posters/farari.svg",
 "source": "bot",
 "audio": "https://dl.uptune.ir/music/1405/09/25/Sogand-Farari-128.mp3",
 "sourceRef": {
  "name": "دلاهنگ (delahang.com)",
  "url": "https://delahang.com/%d8%b3%d9%88%da%af%d9%86%d8%af-%d9%81%d8%b1%d8%a7%d8%b1%db%8c/"
 },
 "officialLyrics": true,
 "description": "«فراری» سوگند، دومین قطعه‌ی آلبوم «گُم» (GOM؛ ترانه: سینا و حمید، تنظیم و پروداکشن: Shug)؛ گیتارکینگ کل آهنگ را با موتور تشخیص آکورد خودش شنیده و کیارا متن و آکوردها را ضرب‌به‌ضرب بازبینی کرده است (تغییرهای تک‌ضرب و لنگر دقیق هر آکورد روی کلمه‌ای که تغییر رویش اتفاق می‌افتد): گام فا مینور و لوپ دوآکوردی Bbm – Fm در سراسر آهنگ. متن از دلاهنگ و فایل صوتی از آپ‌تون آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند.",
 "sections":  [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 3.634,
      "ct": 3.634
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 8.882,
      "ct": 8.882
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 11.25,
      "ct": 11.25
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 15.081,
      "ct": 15.081
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 18.866,
      "ct": 18.866
     }
    ]
   ]
  },
  {
   "label": "بند",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "نمیشه برگردی",
      "t": 23.042,
      "w": [
       23.042,
       23.802
      ],
      "ct": 22.698
     },
     {
      "chord": "Fm",
      "text": "تو باشی قلبم",
      "t": 26.885,
      "w": [
       26.885,
       27.126,
       27.646
      ],
      "ct": 26.482
     },
     {
      "chord": "Fm",
      "text": "نیست",
      "t": 28.807,
      "w": [
       28.807
      ],
      "ct": 26.482,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "این همه عمرم",
      "t": 30.729,
      "w": [
       30.729,
       30.949,
       31.61
      ],
      "ct": 30.29
     },
     {
      "chord": "Bbm",
      "text": "رفت",
      "t": 33.091,
      "w": [
       33.091
      ],
      "ct": 30.29,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "انگاری بسم نیست",
      "t": 34.593,
      "w": [
       34.593,
       35.253,
       36.454
      ],
      "ct": 34.099
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "چی میشد میفهمید",
      "t": 38.36,
      "w": [
       38.36,
       38.9,
       39.6
      ],
      "ct": 37.907
     },
     {
      "chord": "Fm",
      "text": "من دلم میترسید",
      "t": 42.12,
      "w": [
       42.12,
       42.38,
       42.941
      ],
      "ct": 40.298
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "یه روزی تنها",
      "t": 45.923,
      "w": [
       45.923,
       46.184,
       46.624
      ],
      "ct": 45.546
     },
     {
      "chord": "Bbm",
      "text": "شه",
      "t": 48.266,
      "w": [
       48.266
      ],
      "ct": 45.546,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "نه دیگه پیشم",
      "t": 49.767,
      "w": [
       49.767,
       50.007,
       50.448
      ],
      "ct": 49.354
     },
     {
      "chord": "Bbm",
      "text": "نیست",
      "t": 51.649,
      "w": [
       51.649
      ],
      "ct": 51.258
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "از تو سرم",
      "t": 53.45,
      "w": [
       53.45,
       53.791,
       54.231
      ],
      "ct": 51.258,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "فکرت نمیره",
      "t": 55.012,
      "w": [
       55.012,
       55.933
      ],
      "ct": 51.258,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "بیرون از تو",
      "t": 56.673,
      "w": [
       56.673,
       57.254,
       57.614
      ],
      "ct": 56.97
     },
     {
      "chord": "Fm",
      "text": "سرم",
      "t": 58.055,
      "w": [
       58.055
      ],
      "ct": 56.97,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "از تو دلت",
      "t": 61.038,
      "w": [
       61.038,
       61.398,
       61.878
      ],
      "ct": 60.778
     },
     {
      "chord": "Bbm",
      "text": "رفتم چون",
      "t": 62.619,
      "w": [
       62.619,
       63.5
      ],
      "ct": 60.778,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "خسته‌ای از بودنم",
      "t": 63.78,
      "w": [
       63.78,
       64.861,
       65.242
      ],
      "ct": 64.586
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "از تو سرم",
      "t": 68.685,
      "w": [
       68.685,
       69.025,
       69.466
      ],
      "ct": 68.394
     },
     {
      "chord": "Bbm",
      "text": "فکرت نمیره",
      "t": 70.186,
      "w": [
       70.186,
       71.187
      ],
      "ct": 68.394,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "بیرون از تو",
      "t": 71.908,
      "w": [
       71.908,
       72.508,
       72.869
      ],
      "ct": 72.202
     },
     {
      "chord": "Fm",
      "text": "سرم",
      "t": 73.289,
      "w": [
       73.289
      ],
      "ct": 72.202,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "از تو دلت",
      "t": 76.272,
      "w": [
       76.272,
       76.652,
       77.133
      ],
      "ct": 76.011
     },
     {
      "chord": "Bbm",
      "text": "رفتم چون",
      "t": 77.853,
      "w": [
       77.853,
       78.754
      ],
      "ct": 76.011,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "خسته‌ای از بودنم",
      "t": 79.035,
      "w": [
       79.035,
       80.116,
       80.476
      ],
      "ct": 79.819
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "—",
      "t": 83.627,
      "ct": 83.627
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 87.435,
      "ct": 87.435
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 91.243,
      "ct": 91.243
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 95.051,
      "ct": 95.051
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 98.859,
      "ct": 98.859
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 102.667,
      "ct": 102.667
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "فراری شدم دیگه",
      "t": 106.841,
      "w": [
       106.841,
       107.562,
       108.102
      ],
      "ct": 106.498
     },
     {
      "chord": "Bbm",
      "text": "از خاطرات",
      "t": 108.602,
      "w": [
       108.602,
       108.823
      ],
      "ct": 106.498,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "مثل یه برگ",
      "t": 110.704,
      "w": [
       110.704,
       111.145,
       111.425
      ],
      "ct": 110.306
     },
     {
      "chord": "Fm",
      "text": "توی دستای باد",
      "t": 111.886,
      "w": [
       111.886,
       112.366,
       113.107
      ],
      "ct": 110.306,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تو دلم پر",
      "t": 114.528,
      "w": [
       114.528,
       114.768,
       115.249
      ],
      "ct": 114.114
     },
     {
      "chord": "Bbm",
      "text": "شد از دریای",
      "t": 115.689,
      "w": [
       115.689,
       116.03,
       116.19
      ],
      "ct": 114.114,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "بغض",
      "t": 116.91,
      "w": [
       116.91
      ],
      "ct": 114.114,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "خالی میشه اگه",
      "t": 118.332,
      "w": [
       118.332,
       118.792,
       119.613
      ],
      "ct": 117.923
     },
     {
      "chord": "Fm",
      "text": "اشکا بخواد",
      "t": 120.113,
      "w": [
       120.113,
       120.454
      ],
      "ct": 117.923,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "نه انقدی بدی",
      "t": 122.355,
      "w": [
       122.355,
       122.696,
       123.316
      ],
      "ct": 121.731
     },
     {
      "chord": "Bbm",
      "text": "حالم ازت",
      "t": 123.817,
      "w": [
       123.817,
       124.838
      ],
      "ct": 121.731,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "بهم بخوره نه",
      "t": 125.478,
      "w": [
       125.478,
       126.079,
       126.64
      ],
      "ct": 125.539
     },
     {
      "chord": "Fm",
      "text": "خب دیگه پایم",
      "t": 126.86,
      "w": [
       126.86,
       127.14,
       127.58
      ],
      "ct": 125.539,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "که",
      "t": 128.822,
      "w": [
       128.822
      ],
      "ct": 125.539,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "بخوام یه بار",
      "t": 129.022,
      "w": [
       129.022,
       129.983,
       130.243
      ],
      "ct": 129.347
     },
     {
      "chord": "Bbm",
      "text": "دیگه باشی بازم",
      "t": 130.523,
      "w": [
       130.523,
       130.944,
       131.424
      ],
      "ct": 129.347,
      "carry": true
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اونی که بود",
      "t": 132.765,
      "w": [
       132.765,
       133.046,
       133.306
      ],
      "ct": 133.155
     },
     {
      "chord": "Fm",
      "text": "کنارم مثل",
      "t": 133.766,
      "w": [
       133.766,
       134.747
      ],
      "ct": 133.155,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "سایه‌ام",
      "t": 135.208,
      "w": [
       135.208
      ],
      "ct": 136.963
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "از تو سرم",
      "t": 137.27,
      "w": [
       137.27,
       137.61,
       138.05
      ],
      "ct": 136.963,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "فکرت نمیره",
      "t": 138.791,
      "w": [
       138.791,
       139.912
      ],
      "ct": 136.963,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "بیرون از تو",
      "t": 140.473,
      "w": [
       140.473,
       141.033,
       141.433
      ],
      "ct": 140.771
     },
     {
      "chord": "Fm",
      "text": "سرم",
      "t": 141.834,
      "w": [
       141.834
      ],
      "ct": 140.771,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "از تو دلت",
      "t": 144.837,
      "w": [
       144.837,
       145.197,
       145.677
      ],
      "ct": 144.579
     },
     {
      "chord": "Bbm",
      "text": "رفتم چون",
      "t": 146.418,
      "w": [
       146.418,
       147.299
      ],
      "ct": 144.579,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "خسته‌ای از بودنم",
      "t": 147.599,
      "w": [
       147.599,
       148.68,
       149.041
      ],
      "ct": 148.387
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "از تو سرم",
      "t": 152.484,
      "w": [
       152.484,
       152.824,
       153.265
      ],
      "ct": 152.195
     },
     {
      "chord": "Bbm",
      "text": "فکرت نمیره",
      "t": 153.965,
      "w": [
       153.965,
       154.986
      ],
      "ct": 152.195,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "بیرون از تو",
      "t": 155.707,
      "w": [
       155.707,
       156.308,
       156.668
      ],
      "ct": 156.003
     },
     {
      "chord": "Fm",
      "text": "سرم",
      "t": 157.088,
      "w": [
       157.088
      ],
      "ct": 156.003,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "از تو دلت",
      "t": 160.111,
      "w": [
       160.111,
       160.451,
       160.932
      ],
      "ct": 159.811
     },
     {
      "chord": "Bbm",
      "text": "رفتم چون",
      "t": 161.653,
      "w": [
       161.653,
       162.533
      ],
      "ct": 159.811,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "خسته‌ای از بودنم",
      "t": 162.834,
      "w": [
       162.834,
       163.915,
       164.275
      ],
      "ct": 163.643
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "—",
      "t": 167.451,
      "ct": 167.451
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 171.259,
      "ct": 171.259
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 175.067,
      "ct": 175.067
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 178.875,
      "ct": 178.875
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 182.683,
      "ct": 182.683
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 186.491,
      "ct": 186.491
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "تو",
      "t": 190.42,
      "w": [
       190.42
      ],
      "ct": 190.276
     },
     {
      "chord": "Fm",
      "text": "رفتی از پیشم",
      "t": 193.282,
      "w": [
       193.282,
       193.963,
       194.223
      ],
      "ct": 193.991
     },
     {
      "chord": "Fm",
      "text": "شاید",
      "t": 195.665,
      "w": [
       195.665
      ],
      "ct": 193.991,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "ولی قلبمو میدم",
      "t": 197.867,
      "w": [
       197.867,
       200.189,
       200.93
      ],
      "ct": 197.939
     },
     {
      "chord": "Fm",
      "text": "واست",
      "t": 201.67,
      "w": [
       201.67
      ],
      "ct": 201.723
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "چشام",
      "t": 205.174,
      "w": [
       205.174
      ],
      "ct": 201.723,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "قفله بازم رو",
      "t": 207.836,
      "w": [
       207.836,
       208.297,
       208.957
      ],
      "ct": 205.555
     },
     {
      "chord": "Fm",
      "text": "ساعت",
      "t": 209.278,
      "w": [
       209.278
      ],
      "ct": 209.34
     },
     {
      "chord": "Fm",
      "text": "دیدی",
      "t": 212.861,
      "w": [
       212.861
      ],
      "ct": 209.34,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "گفتم تو میری",
      "t": 215.463,
      "w": [
       215.463,
       215.944,
       216.204
      ],
      "ct": 213.148
     },
     {
      "chord": "Fm",
      "text": "آخر",
      "t": 218.0,
      "w": [
       218.0
      ],
      "ct": 216.956
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "—",
      "t": 220.787,
      "ct": 220.787
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 224.572,
      "ct": 224.572
     },
     {
      "chord": "Bbm",
      "text": "—",
      "t": 228.403,
      "ct": 228.403
     },
     {
      "chord": "Fm",
      "text": "—",
      "t": 232.211,
      "ct": 232.211
     }
    ]
   ]
  }
 ]
},
{
  slug: 'atre-moohat-babak-jahanbakhsh',
 "title": "عطر موهات",
 "artist": "بابک جهانبخش",
 "genre": "پاپ",
 "dateFa": "۲۴ آذر ۱۴۰۵",
 "isNew": true,
 "key": "G#m",
 "tempo": 65,
 "difficulty": "متوسط",
 "poster": "posters/atre-moohat.svg",
 "source": "bot",
 "audio": "https://dl.mahanmusic.net/Music/1405/09/Babak%20Jahanbakhsh-Atre%20Moohat%20128.mp3",
 "sourceRef": {
  "name": "نوا‌هَنگ (navahang.com)",
  "url": "https://www.navahang.com/mp3/babak-jahanbakhsh-atre-moohat/"
 },
 "officialLyrics": true,
 "description": "«عطر موهات» بابک جهانبخش (ترانه: مهدی کریمی، موزیک: وحید پویان، تنظیم: مهرداد احمدزاده)؛ گیتارکینگ کل آهنگ را با موتور تشخیص آکورد خودش شنیده و کیارا متن و آکوردها را ضرب‌به‌ضرب بازبینی کرده است (تغییرهای تک‌ضرب مثل B روی «جا» و C#m روی «باشی» و لنگر دقیق هر آکورد روی کلمه‌ای که تغییر رویش اتفاق می‌افتد): گام سل‌دیز مینور، بندها G#m – C#m – B – A و همخوان G#m – C#m – A – B – F#m. متن از نوا‌هَنگ و فایل صوتی از ماهان موزیک آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند.",
 "sections":  [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "—",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "E",
      "text": "—",
      "t": 4.435,
      "ct": 4.435
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 6.78,
      "ct": 6.78
     },
     {
      "chord": "E",
      "text": "—",
      "t": 11.819,
      "ct": 11.819
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "زندگیمو با خودت",
      "t": 14.794,
      "w": [
       14.794,
       15.715,
       16.396
      ],
      "ct": 15.766
     },
     {
      "chord": "G#m",
      "text": "بردی",
      "t": 17.797,
      "w": [
       17.797
      ],
      "ct": 15.766,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "ولی تا می‌شد",
      "t": 18.278,
      "w": [
       18.278,
       20.32,
       20.54
      ],
      "ct": 19.017
     },
     {
      "chord": "C#m",
      "text": "خاطره",
      "t": 20.981,
      "w": [
       20.981
      ],
      "ct": 19.017,
      "carry": true
     },
     {
      "chord": "B",
      "text": "جا",
      "t": 22.142,
      "w": [
       22.142
      ],
      "ct": 22.175,
      "one": true
     },
     {
      "chord": "A",
      "text": "گذاشتی",
      "t": 22.822,
      "w": [
       22.822
      ],
      "ct": 22.616
     }
    ],
    [
     {
      "chord": "A",
      "text": "رو تموم",
      "t": 25.845,
      "w": [
       25.845,
       26.045
      ],
      "ct": 22.616,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "لحظه‌های خوبمون",
      "t": 26.786,
      "w": [
       26.786,
       29.149
      ],
      "ct": 26.61
     },
     {
      "chord": "B",
      "text": "چشماتو",
      "t": 31.391,
      "w": [
       31.391
      ],
      "ct": 30.465
     },
     {
      "chord": "A",
      "text": "بستی و پا",
      "t": 32.091,
      "w": [
       32.091,
       33.132,
       33.253
      ],
      "ct": 32.81
     },
     {
      "chord": "A",
      "text": "گذاشتی",
      "t": 33.993,
      "w": [
       33.993
      ],
      "ct": 32.81,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "تنهایی",
      "t": 36.856,
      "w": [
       36.856
      ],
      "ct": 34.18
     },
     {
      "chord": "E",
      "text": "سهم من از",
      "t": 37.637,
      "w": [
       37.637,
       38.738,
       39.078
      ],
      "ct": 37.709
     },
     {
      "chord": "E",
      "text": "عشق توئه",
      "t": 40.019,
      "w": [
       40.019,
       40.38
      ],
      "ct": 37.709,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "منی که زیاده",
      "t": 41.581,
      "w": [
       41.581,
       42.902,
       43.162
      ],
      "ct": 41.378
     },
     {
      "chord": "B",
      "text": "خواهی",
      "t": 44.323,
      "w": [
       44.323
      ],
      "ct": 44.606,
      "one": true
     },
     {
      "chord": "A",
      "text": "کردم",
      "t": 46.205,
      "w": [
       46.205
      ],
      "ct": 45.07
     }
    ],
    [
     {
      "chord": "A",
      "text": "وقتی ساکتو",
      "t": 47.987,
      "w": [
       47.987,
       48.447
      ],
      "ct": 45.07,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "می‌بستی ندیدی",
      "t": 49.609,
      "w": [
       49.609,
       51.33
      ],
      "ct": 48.762
     },
     {
      "chord": "B",
      "text": "قبل تو قلبمو",
      "t": 53.532,
      "w": [
       53.532,
       53.933,
       54.213
      ],
      "ct": 52.454
     },
     {
      "chord": "A",
      "text": "راهی",
      "t": 55.915,
      "w": [
       55.915
      ],
      "ct": 55.217
     },
     {
      "chord": "G#m",
      "text": "کردم",
      "t": 56.776,
      "w": [
       56.776
      ],
      "ct": 56.123
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "غم دوری",
      "t": 60.239,
      "w": [
       60.239,
       60.679
      ],
      "ct": 56.123,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "تو از کنار",
      "t": 61.6,
      "w": [
       61.6,
       61.961,
       62.301
      ],
      "ct": 61.672
     },
     {
      "chord": "C#m",
      "text": "من حتی",
      "t": 63.222,
      "w": [
       63.222,
       64.203
      ],
      "ct": 61.672,
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "وقتایی که شادم",
      "t": 64.583,
      "w": [
       64.583,
       65.244,
       65.484
      ],
      "ct": 65.295
     },
     {
      "chord": "E",
      "text": "نمیره",
      "t": 66.465,
      "w": [
       66.465
      ],
      "ct": 67.222,
      "one": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "هرچقد",
      "t": 68.287,
      "w": [
       68.287
      ],
      "ct": 67.686
     },
     {
      "chord": "B",
      "text": "دور شده",
      "t": 68.987,
      "w": [
       68.987,
       69.728
      ],
      "ct": 69.056
     },
     {
      "chord": "C#m",
      "text": "باشی",
      "t": 70.149,
      "w": [
       70.149
      ],
      "ct": 70.914,
      "one": true
     },
     {
      "chord": "B",
      "text": "بازم",
      "t": 71.57,
      "w": [
       71.57
      ],
      "ct": 71.378
     },
     {
      "chord": "A",
      "text": "عطر",
      "t": 73.852,
      "w": [
       73.852
      ],
      "ct": 72.748
     },
     {
      "chord": "G#m",
      "text": "موهاتو که یادم",
      "t": 74.293,
      "w": [
       74.293,
       75.474,
       75.734
      ],
      "ct": 74.606
     },
     {
      "chord": "F#m",
      "text": "نمیره",
      "t": 77.196,
      "w": [
       77.196
      ],
      "ct": 76.44
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "ساده دل",
      "t": 79.418,
      "w": [
       79.418,
       79.818
      ],
      "ct": 76.44,
      "carry": true
     },
     {
      "chord": "B",
      "text": "کندی از این",
      "t": 80.078,
      "w": [
       80.078,
       81.119,
       81.34
      ],
      "ct": 80.132
     },
     {
      "chord": "C#m",
      "text": "عشق",
      "t": 82.02,
      "w": [
       82.02
      ],
      "ct": 81.99,
      "one": true
     },
     {
      "chord": "B",
      "text": "ولی",
      "t": 82.841,
      "w": [
       82.841
      ],
      "ct": 82.477
     },
     {
      "chord": "A",
      "text": "دل من",
      "t": 85.003,
      "w": [
       85.003,
       85.344
      ],
      "ct": 83.824
     },
     {
      "chord": "E",
      "text": "اگه بخوادم",
      "t": 85.684,
      "w": [
       85.684,
       86.505
      ],
      "ct": 85.682
     },
     {
      "chord": "F#m",
      "text": "نمیره",
      "t": 88.847,
      "w": [
       88.847
      ],
      "ct": 87.516
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "—",
      "t": 89.374,
      "ct": 89.374
     },
     {
      "chord": "C#m",
      "text": "—",
      "t": 93.066,
      "ct": 93.066
     },
     {
      "chord": "F#m",
      "text": "—",
      "t": 96.758,
      "ct": 96.758
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 100.45,
      "ct": 100.45
     },
     {
      "chord": "E",
      "text": "—",
      "t": 104.141,
      "ct": 104.141
     },
     {
      "chord": "G#m",
      "text": "—",
      "t": 106.463,
      "ct": 106.463
     },
     {
      "chord": "A",
      "text": "—",
      "t": 107.833,
      "ct": 107.833
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "این",
      "t": 114.252,
      "w": [
       114.252
      ],
      "ct": 111.525
     },
     {
      "chord": "F#m",
      "text": "همه",
      "t": 114.892,
      "w": [
       114.892
      ],
      "ct": 115.217
     },
     {
      "chord": "A",
      "text": "عکسی که جا",
      "t": 116.054,
      "w": [
       116.054,
       116.514,
       116.754
      ],
      "ct": 116.564,
      "one": true
     },
     {
      "chord": "C#m",
      "text": "مونده ازت شک",
      "t": 117.075,
      "w": [
       117.075,
       118.015,
       120.017
      ],
      "ct": 117.075
     },
     {
      "chord": "B",
      "text": "ندارم",
      "t": 120.298,
      "w": [
       120.298
      ],
      "ct": 120.767
     },
     {
      "chord": "A",
      "text": "عمرمو",
      "t": 121.659,
      "w": [
       121.659
      ],
      "ct": 121.673
     },
     {
      "chord": "G#m",
      "text": "میده به باد",
      "t": 122.5,
      "w": [
       122.5,
       123.441,
       123.641
      ],
      "ct": 122.578
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "یقه‌مو",
      "t": 125.543,
      "w": [
       125.543
      ],
      "ct": 122.578,
      "carry": true
     },
     {
      "chord": "E",
      "text": "می‌گیره پرت",
      "t": 126.904,
      "w": [
       126.904,
       127.565
      ],
      "ct": 126.293
     },
     {
      "chord": "B",
      "text": "می‌کنه سمت",
      "t": 128.866,
      "w": [
       128.866,
       131.048
      ],
      "ct": 128.128
     },
     {
      "chord": "A",
      "text": "هر",
      "t": 131.489,
      "w": [
       131.489
      ],
      "ct": 131.843
     },
     {
      "chord": "G#m",
      "text": "خاطره",
      "t": 131.749,
      "w": [
       131.749
      ],
      "ct": 132.772,
      "one": true
     },
     {
      "chord": "A",
      "text": "که",
      "t": 132.95,
      "w": [
       132.95
      ],
      "ct": 133.213,
      "one": true
     },
     {
      "chord": "F#m",
      "text": "دلش بخواد",
      "t": 134.371,
      "w": [
       134.371,
       134.832
      ],
      "ct": 133.677
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "هنوز آروم‌ترین",
      "t": 136.654,
      "w": [
       136.654,
       137.214
      ],
      "ct": 133.677,
      "carry": true
     },
     {
      "chord": "A",
      "text": "جای",
      "t": 139.156,
      "w": [
       139.156
      ],
      "ct": 137.369
     },
     {
      "chord": "B",
      "text": "جهان",
      "t": 140.117,
      "w": [
       140.117
      ],
      "ct": 140.132
     },
     {
      "chord": "C#m",
      "text": "واسه",
      "t": 142.159,
      "w": [
       142.159
      ],
      "ct": 141.061
     },
     {
      "chord": "B",
      "text": "من",
      "t": 142.62,
      "w": [
       142.62
      ],
      "ct": 142.919
     },
     {
      "chord": "A",
      "text": "میون آغوش",
      "t": 143.741,
      "w": [
       143.741,
       144.401
      ],
      "ct": 143.824
     },
     {
      "chord": "G#m",
      "text": "توئه",
      "t": 146.083,
      "w": [
       146.083
      ],
      "ct": 144.753
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "مقصد",
      "t": 147.644,
      "w": [
       147.644
      ],
      "ct": 144.753,
      "carry": true
     },
     {
      "chord": "E",
      "text": "هر شب دلتنگی‌هام",
      "t": 149.326,
      "w": [
       149.326,
       149.566,
       149.947
      ],
      "ct": 148.445
     },
     {
      "chord": "B",
      "text": "گوشی",
      "t": 153.23,
      "w": [
       153.23
      ],
      "ct": 150.303
     },
     {
      "chord": "A",
      "text": "همیشه",
      "t": 153.931,
      "w": [
       153.931
      ],
      "ct": 153.995
     },
     {
      "chord": "G#m",
      "text": "خاموش",
      "t": 155.092,
      "w": [
       155.092
      ],
      "ct": 154.924
     },
     {
      "chord": "F#m",
      "text": "توئه",
      "t": 156.954,
      "w": [
       156.954
      ],
      "ct": 155.829
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "B",
      "text": "—",
      "t": 159.451,
      "ct": 159.451
     },
     {
      "chord": "F#m",
      "text": "—",
      "t": 160.334,
      "ct": 160.334
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "غم دوری",
      "t": 165.502,
      "w": [
       165.502,
       165.922
      ],
      "ct": 161.239
     },
     {
      "chord": "C#m",
      "text": "تو از کنار",
      "t": 166.803,
      "w": [
       166.803,
       167.184,
       167.524
      ],
      "ct": 166.859
     },
     {
      "chord": "C#m",
      "text": "من حتی",
      "t": 168.425,
      "w": [
       168.425,
       169.446
      ],
      "ct": 166.859,
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "وقتایی که شادم",
      "t": 169.826,
      "w": [
       169.826,
       170.507,
       170.747
      ],
      "ct": 170.481
     },
     {
      "chord": "G#m",
      "text": "نمیره",
      "t": 171.708,
      "w": [
       171.708
      ],
      "ct": 170.481,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "هرچقد",
      "t": 173.59,
      "w": [
       173.59
      ],
      "ct": 173.151
     },
     {
      "chord": "B",
      "text": "دور شده",
      "t": 174.19,
      "w": [
       174.19,
       175.151
      ],
      "ct": 174.057
     },
     {
      "chord": "C#m",
      "text": "باشی",
      "t": 175.572,
      "w": [
       175.572
      ],
      "ct": 176.379,
      "one": true
     },
     {
      "chord": "B",
      "text": "بازم",
      "t": 176.773,
      "w": [
       176.773
      ],
      "ct": 176.82
     },
     {
      "chord": "A",
      "text": "عطر",
      "t": 179.135,
      "w": [
       179.135
      ],
      "ct": 177.772
     },
     {
      "chord": "G#m",
      "text": "موهاتو که یادم",
      "t": 179.516,
      "w": [
       179.516,
       180.717,
       180.997
      ],
      "ct": 179.583
     },
     {
      "chord": "F#m",
      "text": "نمیره",
      "t": 182.439,
      "w": [
       182.439
      ],
      "ct": 181.371
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "ساده دل",
      "t": 184.601,
      "w": [
       184.601,
       185.001
      ],
      "ct": 181.371,
      "carry": true
     },
     {
      "chord": "B",
      "text": "کندی از این",
      "t": 185.281,
      "w": [
       185.281,
       186.302,
       186.543
      ],
      "ct": 185.342
     },
     {
      "chord": "C#m",
      "text": "عشق",
      "t": 187.804,
      "w": [
       187.804
      ],
      "ct": 187.199
     },
     {
      "chord": "B",
      "text": "ولی",
      "t": 188.084,
      "w": [
       188.084
      ],
      "ct": 188.151
     },
     {
      "chord": "A",
      "text": "دل من",
      "t": 190.306,
      "w": [
       190.306,
       190.606
      ],
      "ct": 189.034
     },
     {
      "chord": "E",
      "text": "اگه بخوادم",
      "t": 190.887,
      "w": [
       190.887,
       191.768
      ],
      "ct": 190.845
     },
     {
      "chord": "F#m",
      "text": "نمیره",
      "t": 195.912,
      "w": [
       195.912
      ],
      "ct": 192.749
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "—",
      "t": 196.464,
      "ct": 196.464
     }
    ]
   ]
  }
 ]
},
{
 slug: 'ghame-paeez-siavash-ghomayshi',
 "title": "غم پاییز",
 "artist": "سیاوش قمیشی",
 "genre": "پاپ",
 "dateFa": "۲۷ آذر ۱۴۰۵",
 "isNew": true,
 "key": "Fm",
 "tempo": 65,
 "difficulty": "متوسط",
 "poster": "posters/ghame-paeez.svg",
 "source": "bot",
 "audio": "https://dl.gisomusic.com/Music/1405/09/21/Siavash%20Ghomayshi%20-%20Ghame%20Paeez.mp3",
 "sourceRef": {
  "name": "گیسو موزیک (gisomusic.com)",
  "url": "https://gisomusic.com/%d8%b3%db%8c%d8%a7%d9%88%d8%b4-%d9%82%d9%85%db%8c%d8%b4%db%8c-%d8%ba%d9%85-%d9%be%d8%a7%db%8c%db%8c%d8%b2-9/"
 },
 "officialLyrics": true,
 "description": "ترانه‌ی تازه‌ی «غم پاییز» سیاوش قمیشی (ترانه: معصومه رضایی‌زاده)؛ گیتارکینگ کل آهنگ را با موتور تشخیص آکورد خودش شنیده و کیارا متن و آکوردها را عبارت‌به‌عبارت بازبینی کرده است: گام فا مینور، بند C – Db – Eb – Fm – Eb و همخوان Ab – Eb – Db. متن و فایل صوتی از گیسو موزیک آمده (با ذکر منبع)؛ آکوردها از برگه‌ی آماده‌ای کپی نشده‌اند.",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "C",
      "text": "بداهه‌ی گیتار",
      "t": 0.0,
      "ct": 0.0
     }
    ]
   ]
  },
  {
   "label": "بند",
   "lines": [
    [
     {
      "chord": "C",
      "text": "بعد از تو گذشته",
      "t": 19.4,
      "w": [
       19.4,
       19.62,
       19.861,
       20.081
      ],
      "ct": 19.365
     },
     {
      "chord": "C",
      "text": "همه عمر و هنوزم",
      "t": 21.723,
      "w": [
       21.723,
       23.225,
       23.685,
       23.805
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Db",
      "text": "از حافظه من",
      "t": 26.488,
      "w": [
       26.488,
       26.708,
       28.79
      ],
      "ct": 26.773
     },
     {
      "chord": "Db",
      "text": "غم پاییز نرفته",
      "t": 29.291,
      "w": [
       29.291,
       29.771,
       31.513
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "سردرگم اینم که",
      "t": 34.016,
      "w": [
       34.016,
       35.618,
       36.959
      ],
      "ct": 34.366
     },
     {
      "chord": "Eb",
      "text": "چرا از دل تقویم",
      "t": 37.159,
      "w": [
       37.159,
       38.501,
       38.821,
       39.282
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "سنگینی",
      "t": 41.544,
      "w": [
       41.544
      ],
      "ct": 40.078
     },
     {
      "chord": "Eb",
      "text": "این فصل غم‌انگیز نرفته",
      "t": 42.985,
      "w": [
       42.985,
       44.027,
       44.747,
       45.128,
       46.669
      ],
      "ct": 41.958
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "—",
      "t": 47.671,
      "ct": 47.671
     }
    ],
    [
     {
      "chord": "C",
      "text": "از نم‌نم بارون",
      "t": 54.958,
      "w": [
       54.958,
       55.158,
       55.899
      ],
      "ct": 55.217
     },
     {
      "chord": "C",
      "text": "توی هر کوچه گرفته",
      "t": 56.38,
      "w": [
       56.38,
       57.781,
       58.282,
       59.203,
       59.883
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تا زردی برگای",
      "t": 62.506,
      "w": [
       62.506,
       62.746,
       63.968
      ],
      "ct": 62.833
     },
     {
      "chord": "Db",
      "text": "زمین خاطره دارم",
      "t": 65.609,
      "w": [
       65.609,
       66.731,
       67.732
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "با یاد تو هر",
      "t": 70.074,
      "w": [
       70.074,
       70.314,
       71.315,
       71.536
      ],
      "ct": 70.403
     },
     {
      "chord": "Eb",
      "text": "گوشه این شهر به سمت",
      "t": 72.497,
      "w": [
       72.497,
       73.197,
       74.138,
       75.099,
       75.32
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "پاییزی",
      "t": 77.662,
      "w": [
       77.662
      ],
      "ct": 76.092
     },
     {
      "chord": "Eb",
      "text": "ترین خاطره‌ها پنجره دارم",
      "t": 78.943,
      "w": [
       78.943,
       80.065,
       80.865,
       81.947,
       82.908
      ],
      "ct": 77.996
     }
    ]
   ]
  },
  {
   "label": "میان‌نوازی",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "—",
      "t": 83.66,
      "ct": 83.661
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "من موندم و این",
      "t": 90.956,
      "w": [
       90.956,
       91.176,
       92.157,
       92.358
      ],
      "ct": 90.999
     },
     {
      "chord": "Ab",
      "text": "آه عمیق رفتی که رفتی",
      "t": 93.379,
      "w": [
       93.379,
       93.859,
       95.221,
       95.821,
       96.122
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "من موندم و این",
      "t": 98.484,
      "w": [
       98.484,
       98.704,
       100.146,
       100.186
      ],
      "ct": 98.545
     },
     {
      "chord": "Eb",
      "text": "چشمای خیس رفتی که رفتی",
      "t": 100.786,
      "w": [
       100.786,
       101.748,
       102.749,
       103.589,
       103.87
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Db",
      "text": "دور منو یه",
      "t": 106.032,
      "w": [
       106.032,
       106.973,
       107.434
      ],
      "ct": 106.092
     },
     {
      "chord": "Db",
      "text": "عالمه تنهایی گرفته",
      "t": 108.495,
      "w": [
       108.495,
       109.336,
       111.017
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Db",
      "text": "من موندم و آغوشی",
      "t": 113.56,
      "w": [
       113.56,
       113.78,
       114.841,
       115.102
      ],
      "ct": 113.615
     },
     {
      "chord": "Db",
      "text": "که نیست رفتی که رفتی",
      "t": 116.643,
      "w": [
       116.643,
       116.884,
       118.065,
       118.886,
       119.186
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "—",
      "t": 119.258,
      "ct": 119.258
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار)",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "من موندم و این",
      "t": 126.734,
      "w": [
       126.734,
       126.954,
       127.995,
       128.115
      ],
      "ct": 126.781
     },
     {
      "chord": "Ab",
      "text": "آه عمیق رفتی که رفتی",
      "t": 129.197,
      "w": [
       129.197,
       129.857,
       131.058,
       131.839,
       132.12
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "من موندم و این",
      "t": 134.282,
      "w": [
       134.282,
       134.482,
       135.503,
       135.623
      ],
      "ct": 134.281
     },
     {
      "chord": "Eb",
      "text": "چشمای خیس رفتی که رفتی",
      "t": 136.564,
      "w": [
       136.564,
       137.565,
       138.546,
       139.828,
       139.888
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Db",
      "text": "دور منو یه",
      "t": 141.71,
      "w": [
       141.71,
       142.631,
       143.111
      ],
      "ct": 141.758
     },
     {
      "chord": "Db",
      "text": "عالمه تنهایی گرفته",
      "t": 143.231,
      "w": [
       143.231,
       145.013,
       146.675
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "Db",
      "text": "من موندم و آغوشی",
      "t": 149.178,
      "w": [
       149.178,
       149.438,
       150.439,
       150.479
      ],
      "ct": 149.235
     },
     {
      "chord": "Db",
      "text": "که نیست رفتی که رفتی",
      "t": 152.261,
      "w": [
       152.261,
       152.501,
       153.582,
       154.403,
       154.723
      ],
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "اوترو",
   "lines": [
    [
     {
      "chord": "Eb",
      "text": "—",
      "t": 155.02,
      "ct": 155.016
     },
     {
      "chord": "C",
      "text": "—",
      "t": 162.56,
      "ct": 162.563
     },
     {
      "chord": "Db",
      "text": "—",
      "t": 168.18,
      "ct": 168.182
     },
     {
      "chord": "C",
      "text": "—",
      "t": 175.64,
      "ct": 175.636
     }
    ]
   ]
  }
 ]
},
{
  slug: 'vali-man-shervin-hajipour',
 "title": "ولی من",
 "artist": "شروین حاجی‌پور",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": true,
 "key": "G#m",
 "tempo": 99,
 "difficulty": "متوسط",
 "poster": "posters/vali-man.svg",
 "source": "bot",
 "audio": "https://dl.mahanmusic.net/Music/1405/09/Shervin-Vali%20Man%20128.mp3",
 "sourceRef": {
  "name": "ماهان موزیک (mahanmusic.net)",
  "url": "https://mahanmusic.net/shervin-vali-man/"
 },
 "officialLyrics": true,
 "description": "ترانه‌ی «ولی من» شروین حاجی‌پور؛ گیتارکینگ کل آهنگ را با موتور تشخیص شنیده و کیارا متن و آکوردها را بازبینی کرده است: گام سل‌دیز مینور، بندها G#m – G#m/A# – D#m – E و همخوان G#m – F# – D#m – E. متن از نوا‌هَنگ و فایل صوتی از ماهان موزیک آمده (با ذکر منبع).",
 "sections": [
  {
   "label": "اینترو",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "بداهه‌ی گیتار",
      "t": 0.0,
      "ct": 0.0
     },
     {
      "chord": "D#m",
      "text": "—",
      "t": 4.83,
      "ct": 4.83
     },
     {
      "chord": "C#m/E",
      "text": "—",
      "t": 7.245,
      "ct": 7.245
     }
    ]
   ]
  },
  {
   "label": "بند اول",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "هنوز یه تیکه نور",
      "t": 9.57,
      "ct": 9.683,
      "w": [
       9.57,
       9.85,
       10.031,
       10.471
      ]
     },
     {
      "chord": "G#m",
      "text": "بود تو قلب سنگیم",
      "t": 10.771,
      "ct": 10.771,
      "w": [
       10.771,
       10.911,
       11.072,
       11.512
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m/A#",
      "text": "آخه فکر می‌کردم برمی‌گردیم",
      "t": 12.293,
      "w": [
       12.293,
       12.513,
       12.793,
       13.434
      ],
      "ct": 12.307
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "ولی دنیا نبود اونقدرا رنگی",
      "t": 14.335,
      "w": [
       14.335,
       14.615,
       15.036,
       15.556,
       16.297
      ],
      "ct": 14.675
     }
    ],
    [
     {
      "chord": "E",
      "text": "به هم نرسیدیم هر",
      "t": 16.958,
      "ct": 17.067,
      "w": [
       16.958,
       17.138,
       17.298,
       17.939
      ]
     },
     {
      "chord": "E",
      "text": "چی زمین چرخید",
      "t": 18.039,
      "ct": 18.039,
      "w": [
       18.039,
       18.179,
       18.6
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "چیزای ناجوری جدیداً شنیدم",
      "t": 19.561,
      "w": [
       19.561,
       20.121,
       20.542,
       21.122
      ],
      "ct": 19.435
     }
    ],
    [
     {
      "chord": "G#m/A#",
      "text": "شنیدم می‌گردی پی یکی",
      "t": 21.723,
      "ct": 21.804,
      "w": [
       21.723,
       22.323,
       22.944,
       23.224
      ]
     },
     {
      "chord": "G#m/A#",
      "text": "شبیه من",
      "t": 23.485,
      "ct": 23.485,
      "w": [
       23.485,
       23.825
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "شاید همه چی از",
      "t": 24.406,
      "ct": 24.172,
      "w": [
       24.406,
       24.746,
       24.986,
       25.126
      ]
     },
     {
      "chord": "D#m",
      "text": "یادت رفته",
      "t": 25.387,
      "ct": 25.387,
      "w": [
       25.387,
       25.747
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "چقدر فراموشکار شدی عزیزم",
      "t": 26.168,
      "w": [
       26.168,
       26.428,
       27.389,
       27.749
      ],
      "ct": 26.168,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "ولی من اون سریالی",
      "t": 28.27,
      "ct": 28.932,
      "w": [
       28.27,
       28.59,
       28.75,
       28.89
      ]
     },
     {
      "chord": "G#m",
      "text": "که با تو می‌دیدمو",
      "t": 29.351,
      "ct": 29.351,
      "w": [
       29.351,
       29.511,
       29.631,
       29.791
      ],
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "دیگه ندیدم",
      "t": 30.392,
      "ct": 30.392,
      "w": [
       30.392,
       30.692
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "F#",
      "text": "من موزیکی که با",
      "t": 31.173,
      "ct": 31.324,
      "w": [
       31.173,
       31.293,
       31.713,
       31.853
      ]
     },
     {
      "chord": "F#",
      "text": "تو شنیدمو گوش نمیدم",
      "t": 32.014,
      "ct": 32.014,
      "w": [
       32.014,
       32.154,
       32.774,
       33.075
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تو مهمونی تا رفیقاتو",
      "t": 33.515,
      "ct": 33.692,
      "w": [
       33.515,
       33.655,
       34.096,
       34.256
      ]
     },
     {
      "chord": "D#m",
      "text": "می‌بینم می‌پیچم",
      "t": 34.857,
      "ct": 34.857,
      "w": [
       34.857,
       35.457
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "E",
      "text": "اون کافه‌هایی که با",
      "t": 35.938,
      "ct": 36.061,
      "w": [
       35.938,
       36.038,
       36.478,
       36.639
      ]
     },
     {
      "chord": "E",
      "text": "تو رفتمو دیگه نمیرم",
      "t": 36.779,
      "ct": 36.779,
      "w": [
       36.779,
       36.939,
       37.499,
       37.82
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "جردن کوچیک کرمت کنار تختمه",
      "t": 38.42,
      "w": [
       38.42,
       38.841,
       39.281,
       39.762,
       40.202
      ],
      "ct": 38.429
     }
    ],
    [
     {
      "chord": "F#",
      "text": "نامه‌ای که نوشتی برام",
      "t": 40.763,
      "ct": 40.821,
      "w": [
       40.763,
       41.203,
       41.363,
       41.824
      ]
     },
     {
      "chord": "F#",
      "text": "هنوز لای دفتره",
      "t": 42.184,
      "ct": 42.184,
      "w": [
       42.184,
       42.425,
       42.545
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "هر کاری می‌کنی منو",
      "t": 43.165,
      "ct": 43.189,
      "w": [
       43.165,
       43.306,
       43.586,
       44.046
      ]
     },
     {
      "chord": "D#m",
      "text": "پاک کنی از سرت",
      "t": 44.307,
      "ct": 44.307,
      "w": [
       44.307,
       44.627,
       45.027,
       45.208
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "E",
      "text": "هر کاری می‌کنم من",
      "t": 45.448,
      "ct": 45.581,
      "w": [
       45.448,
       45.688,
       45.988,
       46.429
      ]
     },
     {
      "chord": "E",
      "text": "ولی تو رو",
      "t": 46.569,
      "ct": 46.569,
      "w": [
       46.569,
       46.849,
       47.009
      ],
      "carry": true
     },
     {
      "chord": "E",
      "text": "یادم نره",
      "t": 47.13,
      "ct": 47.13,
      "w": [
       47.13,
       47.61
      ],
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "پل",
   "lines": [
    [
     {
      "chord": "E",
      "text": "از اینکه دوست دارم",
      "t": 48.251,
      "w": [
       48.251,
       48.511,
       49.032,
       49.652
      ],
      "ct": 47.949
     },
     {
      "chord": "C#m",
      "text": "متنفرم",
      "t": 50.273,
      "ct": 50.318,
      "w": [
       50.273
      ],
      "auto": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "منی که هنوز",
      "t": 53.276,
      "w": [
       53.276,
       53.496,
       53.817
      ],
      "ct": 52.709
     },
     {
      "chord": "F#",
      "text": "واست",
      "t": 54.397,
      "ct": 54.474,
      "w": [
       54.397
      ],
      "auto": true
     },
     {
      "chord": "E",
      "text": "تنگ میشه دلم",
      "t": 54.998,
      "ct": 55.055,
      "w": [
       54.998,
       55.598,
       56.82
      ],
      "auto": true
     }
    ],
    [
     {
      "chord": "D#",
      "text": "متنفرم",
      "t": 57.446,
      "w": [
       57.446
      ],
      "ct": 57.446
     },
     {
      "chord": "G#m",
      "text": "از اینکه",
      "t": 62.6,
      "ct": 62.206,
      "w": [
       62.6,
       63.2
      ],
      "auto": true
     },
     {
      "chord": "F#",
      "text": "هنوز",
      "t": 63.96,
      "ct": 63.971,
      "w": [
       63.96
      ],
      "auto": true
     },
     {
      "chord": "E",
      "text": "واست تنگ میشه",
      "t": 64.54,
      "ct": 64.575,
      "w": [
       64.54,
       65.12,
       65.76
      ],
      "auto": true
     },
     {
      "chord": "D#",
      "text": "دلم",
      "t": 66.94,
      "ct": 66.943,
      "w": [
       66.94
      ],
      "auto": true
     },
     {
      "chord": "B",
      "text": "—",
      "t": 68.151,
      "ct": 68.151,
      "w": [],
      "auto": true
     }
    ]
   ]
  },
  {
   "label": "بند دوم",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "نمی‌خوام بدونم کجایی کیه دم‌خورت",
      "t": 71.295,
      "w": [
       71.295,
       71.655,
       72.116,
       72.516,
       72.837
      ],
      "ct": 71.703
     }
    ],
    [
     {
      "chord": "G#m/A#",
      "text": "آدم دوزاری ندیدم که",
      "t": 73.798,
      "ct": 74.095,
      "w": [
       73.798,
       74.038,
       74.618,
       75.059
      ]
     },
     {
      "chord": "G#m/A#",
      "text": "کم دورت",
      "t": 75.219,
      "ct": 75.219,
      "w": [
       75.219,
       75.66
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تکست میدی میگی تو",
      "t": 76.1,
      "ct": 76.463,
      "w": [
       76.1,
       76.42,
       76.701,
       76.981
      ]
     },
     {
      "chord": "D#m",
      "text": "سینه‌اته قلب هنوز",
      "t": 77.161,
      "ct": 77.161,
      "w": [
       77.161,
       77.602,
       78.042
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "E",
      "text": "ولی واسه اینه که",
      "t": 78.523,
      "ct": 78.832,
      "w": [
       78.523,
       78.783,
       79.023,
       79.363
      ]
     },
     {
      "chord": "E",
      "text": "تو خونت الکله",
      "t": 79.524,
      "ct": 79.524,
      "w": [
       79.524,
       79.664,
       80.144
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "نگاه کجاها پشت سرم",
      "t": 80.985,
      "ct": 81.2,
      "w": [
       80.985,
       81.145,
       81.606,
       82.046
      ]
     },
     {
      "chord": "G#m",
      "text": "حرف زدی",
      "t": 82.567,
      "ct": 82.567,
      "w": [
       82.567,
       82.767
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m/A#",
      "text": "می‌دونم واسم از بدخواهام بدتری",
      "t": 83.107,
      "w": [
       83.107,
       83.548,
       83.868,
       83.968,
       84.729
      ],
      "ct": 83.592
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "شاید بتونی که منو",
      "t": 85.57,
      "ct": 85.96,
      "w": [
       85.57,
       85.89,
       86.331,
       86.491
      ]
     },
     {
      "chord": "D#m",
      "text": "فراموش کنی",
      "t": 86.771,
      "ct": 86.771,
      "w": [
       86.771,
       87.552
      ],
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "همخوان دوم",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "ولی من اون سریالی",
      "t": 89.895,
      "ct": 90.72,
      "w": [
       89.895,
       90.275,
       90.515,
       90.655
      ]
     },
     {
      "chord": "G#m",
      "text": "که با تو می‌دیدمو",
      "t": 91.136,
      "ct": 91.136,
      "w": [
       91.136,
       91.276,
       91.416,
       91.576
      ],
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "دیگه ندیدم",
      "t": 92.177,
      "ct": 92.177,
      "w": [
       92.177,
       92.497
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "F#",
      "text": "من موزیکی که با",
      "t": 92.918,
      "ct": 93.089,
      "w": [
       92.918,
       93.058,
       93.498,
       93.638
      ]
     },
     {
      "chord": "F#",
      "text": "تو شنیدمو گوش نمیدم",
      "t": 93.779,
      "ct": 93.779,
      "w": [
       93.779,
       93.919,
       94.539,
       94.84
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تو مهمونی تا رفیقاتو",
      "t": 95.3,
      "ct": 95.457,
      "w": [
       95.3,
       95.42,
       95.861,
       96.021
      ]
     },
     {
      "chord": "D#m",
      "text": "می‌بینم می‌پیچم",
      "t": 96.602,
      "ct": 96.602,
      "w": [
       96.602,
       97.222
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "E",
      "text": "اون کافه‌هایی که با",
      "t": 97.723,
      "ct": 97.849,
      "w": [
       97.723,
       97.823,
       98.263,
       98.403
      ]
     },
     {
      "chord": "E",
      "text": "تو رفتمو دیگه نمیرم",
      "t": 98.544,
      "ct": 98.544,
      "w": [
       98.544,
       98.724,
       99.284,
       99.585
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "جردن کوچیک کرمت کنار تختمه",
      "t": 100.205,
      "w": [
       100.205,
       100.606,
       101.026,
       101.507,
       101.927
      ],
      "ct": 100.217
     }
    ],
    [
     {
      "chord": "F#",
      "text": "نامه‌ای که نوشتی برام",
      "t": 102.568,
      "ct": 102.609,
      "w": [
       102.568,
       102.948,
       103.128,
       103.569
      ]
     },
     {
      "chord": "F#",
      "text": "هنوز لای دفتره",
      "t": 103.929,
      "ct": 103.929,
      "w": [
       103.929,
       104.19,
       104.33
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "هر کاری می‌کنی منو",
      "t": 104.95,
      "ct": 104.977,
      "w": [
       104.95,
       105.091,
       105.371,
       105.811
      ]
     },
     {
      "chord": "D#m",
      "text": "پاک کنی از سرت",
      "t": 106.092,
      "ct": 106.092,
      "w": [
       106.092,
       106.392,
       106.812,
       106.972
      ],
      "carry": true
     }
    ],
    [
     {
      "chord": "E",
      "text": "هر کاری می‌کنم من",
      "t": 107.393,
      "ct": 107.346,
      "w": [
       107.393,
       107.473,
       107.753,
       108.194
      ]
     },
     {
      "chord": "E",
      "text": "ولی تو رو",
      "t": 108.334,
      "ct": 108.334,
      "w": [
       108.334,
       108.594,
       108.774
      ],
      "carry": true
     },
     {
      "chord": "E",
      "text": "یادم نره",
      "t": 108.915,
      "ct": 108.915,
      "w": [
       108.915,
       109.375
      ],
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "E",
      "text": "از اینکه دوست دارم",
      "t": 110.056,
      "w": [
       110.056,
       110.316,
       110.837,
       111.457
      ],
      "ct": 110.318
     },
     {
      "chord": "C#m",
      "text": "متنفرم",
      "t": 112.138,
      "ct": 112.106,
      "w": [
       112.138
      ],
      "auto": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "منی که هنوز",
      "t": 114.741,
      "w": [
       114.741,
       115.301,
       115.622
      ],
      "ct": 114.474
     },
     {
      "chord": "F#",
      "text": "واست",
      "t": 116.182,
      "ct": 116.262,
      "w": [
       116.182
      ],
      "auto": true
     },
     {
      "chord": "E",
      "text": "تنگ میشه دلم",
      "t": 116.783,
      "ct": 116.843,
      "w": [
       116.783,
       117.383,
       118.465
      ],
      "auto": true
     }
    ],
    [
     {
      "chord": "D#",
      "text": "متنفرم",
      "t": 118.565,
      "w": [
       118.565
      ],
      "ct": 118.631
     },
     {
      "chord": "G#m",
      "text": "از اینکه هنوز",
      "t": 123.75,
      "ct": 123.995,
      "w": [
       123.75,
       124.351,
       125.112
      ]
     },
     {
      "chord": "F#",
      "text": "واست",
      "t": 125.692,
      "ct": 125.759,
      "w": [
       125.692
      ],
      "auto": true
     },
     {
      "chord": "E",
      "text": "تنگ میشه دلم",
      "t": 126.273,
      "ct": 126.34,
      "w": [
       126.273,
       126.913,
       128.095
      ],
      "auto": true
     },
     {
      "chord": "D#",
      "text": "—",
      "t": 128.731,
      "ct": 128.731,
      "w": [],
      "auto": true
     },
     {
      "chord": "B",
      "text": "—",
      "t": 129.916,
      "ct": 129.916,
      "w": [],
      "auto": true
     }
    ]
   ]
  }
 ],
 "beats": [
  0.023,
  0.627,
  1.254,
  1.858,
  2.461,
  3.042,
  3.646,
  4.249,
  4.83,
  5.433,
  6.037,
  6.641,
  7.245,
  7.872,
  8.475,
  9.079,
  9.683,
  10.333,
  10.983,
  11.61,
  12.307,
  12.887,
  13.491,
  14.071,
  14.675,
  15.279,
  15.859,
  16.463,
  17.067,
  17.67,
  18.251,
  18.831,
  19.435,
  20.016,
  20.596,
  21.2,
  21.804,
  22.384,
  22.988,
  23.568,
  24.172,
  24.752,
  25.379,
  25.96,
  26.54,
  27.144,
  27.748,
  28.328,
  28.932,
  29.513,
  30.116,
  30.72,
  31.324,
  31.904,
  32.508,
  33.088,
  33.692,
  34.273,
  34.876,
  35.457,
  36.061,
  36.664,
  37.268,
  37.849,
  38.429,
  39.033,
  39.636,
  40.217,
  40.821,
  41.401,
  42.005,
  42.585,
  43.189,
  43.77,
  44.373,
  44.977,
  45.581,
  46.161,
  46.765,
  47.345,
  47.949,
  48.553,
  49.133,
  49.714,
  50.318,
  50.898,
  51.502,
  52.106,
  52.709,
  53.29,
  53.87,
  54.474,
  55.055,
  55.658,
  56.262,
  56.842,
  57.446,
  58.027,
  58.63,
  59.234,
  59.815,
  60.418,
  61.022,
  61.603,
  62.206,
  62.787,
  63.39,
  63.971,
  64.575,
  65.178,
  65.759,
  66.363,
  66.943,
  67.547,
  68.151,
  68.731,
  69.312,
  69.892,
  70.496,
  71.1,
  71.703,
  72.284,
  72.887,
  73.491,
  74.095,
  74.675,
  75.256,
  75.86,
  76.463,
  77.044,
  77.648,
  78.228,
  78.832,
  79.412,
  80.016,
  80.62,
  81.2,
  81.804,
  82.408,
  82.988,
  83.592,
  84.172,
  84.776,
  85.357,
  85.96,
  86.541,
  87.144,
  87.748,
  88.329,
  88.909,
  89.49,
  90.117,
  90.72,
  91.301,
  91.905,
  92.485,
  93.089,
  93.693,
  94.273,
  94.877,
  95.457,
  96.061,
  96.665,
  97.245,
  97.849,
  98.429,
  99.033,
  99.614,
  100.217,
  100.798,
  101.402,
  102.005,
  102.609,
  103.189,
  103.793,
  104.374,
  104.977,
  105.558,
  106.162,
  106.742,
  107.346,
  107.926,
  108.53,
  109.134,
  109.714,
  110.318,
  110.899,
  111.479,
  112.106,
  112.686,
  113.29,
  113.871,
  114.474,
  115.055,
  115.659,
  116.262,
  116.843,
  117.447,
  118.027,
  118.631,
  119.234,
  119.815,
  120.419,
  120.999,
  121.603,
  122.183,
  122.787,
  123.391,
  123.995,
  124.575,
  125.179,
  125.759,
  126.34,
  126.943,
  127.547,
  128.128,
  128.731,
  129.312,
  129.916,
  130.519,
  131.1,
  131.68,
  132.261,
  132.865,
  133.468,
  134.072,
  134.676,
  135.279
 ],
 "downbeats": [
  0.023,
  2.461,
  4.83,
  7.245,
  9.683,
  12.307,
  14.675,
  17.067,
  19.435,
  21.804,
  24.172,
  26.54,
  28.932,
  31.324,
  33.692,
  36.061,
  38.429,
  40.821,
  43.189,
  45.581,
  47.949,
  50.318,
  52.709,
  55.055,
  57.446,
  59.815,
  62.206,
  64.575,
  66.943,
  69.312,
  71.703,
  74.095,
  76.463,
  78.832,
  81.2,
  83.592,
  85.96,
  88.329,
  90.72,
  93.089,
  95.457,
  97.849,
  100.217,
  102.609,
  104.977,
  107.346,
  109.714,
  112.106,
  114.474,
  116.843,
  119.234,
  121.603,
  123.995,
  126.34,
  128.731,
  131.1,
  133.468
 ],
 "bpb": 4
},
{
  slug: 'bazi-valayar',
  title: 'بازی',
  artist: 'والایار',
  genre: 'پاپ',
  dateFa: '۲۶ آذر ۱۴۰۵',
  isNew: false,
  key: 'Em',
  tempo: 118,
  difficulty: 'آسان',
  poster: 'posters/bazi.svg',
  source: 'bot',
  audio: 'https://dl.hamavayetaraneh.com/music/Valayar-Bazi-128.mp3',
  sourceRef: {
    name: 'هم‌آوای ترانه (hamavayetaraneh.com)',
    url: 'https://hamavayetaraneh.com/دانلود-آکورد-آهنگ-بازی-از-والایار',
  },
  officialLyrics: true,
  description: 'ترانه‌ی «بازی» والایار؛ برگه‌ی آکورد رسمی همین سایت مبنا شد (متر ۲/۴ و چرخه‌ی Em – F – G – Dm) و گیتارکینگ کل آهنگ را بند‌به‌بند با موتور تشخیص شنیده و کیارا متن و آکوردها را بازبینی و پاک‌سازی کرده است (Dm به‌جای Am اشتباه ربات، حذف تکرارها). متن و فایل صوتی از هم‌آوای ترانه آمده (با ذکر منبع). ویدیوی رسمی همین ترانه با نام «از خواب برگشتم به تنهایی» هم منتشر شده (خط نخست شعر)؛ هر دو یک اثرند.',
      sections: [
      {
        label: "اینترو",
        lines: [
          [
            {"chord": "Em", "text": "بداهه‌ی گیتار", "t": 0.0, "ct": 0.0},
            {"chord": "F", "text": "—", "t": 5.294, "ct": 5.294, "auto": true},
            {"chord": "G", "text": "—", "t": 9.451, "ct": 9.451, "auto": true},
            {"chord": "Dm", "text": "—", "t": 13.398, "ct": 13.398, "auto": true},
            {"chord": "F", "text": "—", "t": 17.554, "ct": 17.554, "auto": true},
            {"chord": "G", "text": "—", "t": 20.0, "ct": 19.667},
            {"chord": "F", "text": "—", "t": 25.89, "ct": 25.89, "auto": true},
            {"chord": "Em", "text": "—", "t": 30.0, "ct": 30.093},
            {"chord": "Em", "text": "—", "t": 34.249, "ct": 34.249, "auto": true},
          ],
        ],
      },
      {
        label: "بند اول",
        lines: [
          [
            {"chord": "Em", "text": "از", "t": 36.578, "ct": 36.362, "carry": true, "w": [36.578]},
            {"chord": "Em", "text": "خواب برگشتم به", "t": 36.858, "ct": 36.362, "w": [36.858, 37.318, 38.119]},
            {"chord": "F", "text": "تنهایی", "t": 38.259, "ct": 38.429, "w": [38.259]},
            {"chord": "F", "text": "پل میزنم از تو به", "t": 40.662, "ct": 40.519, "carry": true, "w": [40.662, 41.022, 41.803, 42.103, 42.263]},
            {"chord": "G", "text": "زیبایی", "t": 42.424, "ct": 42.609, "w": [42.424]},
          ],
          [
            {"chord": "G", "text": "چشمامو میبندمو", "t": 44.866, "ct": 44.698, "w": [44.866, 45.607, 46.488]},
            {"chord": "F", "text": "میبینم", "t": 46.788, "ct": 46.788, "w": [46.788]},
            {"chord": "Dm", "text": "دنیارو", "t": 49.05, "ct": 48.878, "w": [49.05]},
            {"chord": "G", "text": "با", "t": 49.831, "ct": 49.923, "w": [49.831]},
            {"chord": "F", "text": "چشم تو", "t": 50.031, "ct": 50.434, "w": [50.031, 50.552]},
            {"chord": "Em", "text": "میبینم", "t": 50.772, "ct": 51.479, "w": [50.772]},
          ],
          [
            {"chord": "Em", "text": "دنیای من با عشق", "t": 53.235, "ct": 53.058, "w": [53.235, 53.955, 54.316, 54.636]},
            {"chord": "F", "text": "درگیره", "t": 55.117, "ct": 55.147, "w": [55.117]},
            {"chord": "F", "text": "عشقی که تو نباشی", "t": 57.439, "ct": 57.214, "carry": true, "w": [57.439, 57.919, 58.1, 58.48]},
            {"chord": "G", "text": "میمیره", "t": 59.361, "ct": 59.304, "w": [59.361]},
          ],
          [
            {"chord": "G", "text": "عشقی که تو دست تو", "t": 61.583, "ct": 61.394, "w": [61.583, 62.104, 62.304, 62.584, 63.105]},
            {"chord": "G", "text": "گل", "t": 63.285, "ct": 63.483, "carry": true, "w": [63.285]},
            {"chord": "F", "text": "داده", "t": 63.645, "ct": 63.483, "w": [63.645]},
            {"chord": "Dm", "text": "عشقی که به", "t": 65.747, "ct": 65.573, "w": [65.747, 66.428, 66.588]},
            {"chord": "G", "text": "دست", "t": 66.748, "ct": 66.92, "w": [66.748]},
            {"chord": "F", "text": "من", "t": 67.349, "ct": 67.408, "w": [67.349]},
            {"chord": "Em", "text": "افتاده", "t": 67.649, "ct": 67.918, "w": [67.649]},
          ],
          [
            {"chord": "Em", "text": "تو مثل من رویاتو", "t": 69.832, "ct": 70.008, "w": [69.832, 70.152, 70.673, 71.013]},
            {"chord": "F", "text": "میبافی", "t": 71.834, "ct": 72.098, "w": [71.834]},
            {"chord": "F", "text": "با", "t": 74.096, "ct": 74.165, "carry": true, "w": [74.096]},
            {"chord": "Dm", "text": "دست من موهاتو", "t": 74.336, "ct": 74.165, "w": [74.336, 74.817, 75.157]},
            {"chord": "Em", "text": "میبافی", "t": 75.878, "ct": 76.254, "w": [75.878]},
          ],
          [
            {"chord": "Em", "text": "خورشید و با چشمات روشن", "t": 78.22, "ct": 78.344, "w": [78.22, 78.6, 79.041, 79.301, 80.102]},
            {"chord": "F", "text": "کن", "t": 81.404, "ct": 80.434, "w": [81.404]},
            {"chord": "Dm", "text": "یکبار ماهو قسمت من", "t": 82.505, "ct": 82.524, "w": [82.505, 83.265, 83.746, 84.227]},
            {"chord": "Em", "text": "کن", "t": 85.441, "ct": 84.614, "w": [85.441]},
          ],
        ],
      },
      {
        label: "تکرار بند اول",
        lines: [
          [
            {"chord": "Em", "text": "تو مثل من رویاتو", "t": 86.532, "ct": 86.703, "w": [86.532, 86.852, 87.373, 87.713]},
            {"chord": "F", "text": "میبافی", "t": 88.534, "ct": 88.793, "w": [88.534]},
            {"chord": "F", "text": "با", "t": 90.796, "ct": 90.86, "carry": true, "w": [90.796]},
            {"chord": "Dm", "text": "دست من موهاتو", "t": 91.036, "ct": 90.86, "w": [91.036, 91.517, 91.857]},
            {"chord": "Em", "text": "میبافی", "t": 92.578, "ct": 92.949, "w": [92.578]},
          ],
          [
            {"chord": "Em", "text": "خورشید و با چشمات روشن", "t": 94.92, "ct": 95.039, "w": [94.92, 95.3, 95.741, 96.001, 96.802]},
            {"chord": "F", "text": "کن", "t": 98.104, "ct": 97.129, "w": [98.104]},
            {"chord": "Dm", "text": "یکبار ماهو قسمت من", "t": 99.205, "ct": 99.219, "w": [99.205, 99.965, 100.446, 100.927]},
            {"chord": "Em", "text": "کن", "t": 102.141, "ct": 101.309, "w": [102.141]},
          ],
        ],
      },
      {
        label: "بند دوم",
        lines: [
          [
            {"chord": "Em", "text": "من پشت این پنجره", "t": 103.386, "ct": 103.445, "w": [103.386, 103.626, 104.107, 104.387]},
            {"chord": "F", "text": "میشینم بارونو تو چشم تو", "t": 105.268, "ct": 105.442, "w": [105.268, 107.51, 108.331, 108.491, 109.012]},
            {"chord": "G", "text": "میبینم", "t": 109.272, "ct": 109.645, "w": [109.272]},
          ],
          [
            {"chord": "G", "text": "عیبی نداره چشمتو وا", "t": 111.835, "ct": 111.711, "w": [111.835, 112.195, 112.896, 113.757]},
            {"chord": "F", "text": "کن", "t": 113.977, "ct": 113.847, "w": [113.977]},
            {"chord": "Dm", "text": "عیبی", "t": 115.939, "ct": 115.914, "w": [115.939]},
            {"chord": "G", "text": "نداره", "t": 116.54, "ct": 116.448, "w": [116.54]},
            {"chord": "F", "text": "باز", "t": 117.1, "ct": 116.982, "w": [117.1]},
            {"chord": "Em", "text": "غمگینم", "t": 117.721, "ct": 118.515, "w": [117.721]},
          ],
          [
            {"chord": "Em", "text": "بازی نکن با قلب", "t": 120.063, "ct": 119.954, "w": [120.063, 120.564, 121.104, 121.304]},
            {"chord": "F", "text": "داغونم", "t": 121.865, "ct": 121.928, "w": [121.865]},
            {"chord": "F", "text": "من آخر بازی رو", "t": 124.167, "ct": 123.995, "carry": true, "w": [124.167, 124.508, 125.188, 125.769]},
            {"chord": "G", "text": "میدونم", "t": 126.129, "ct": 126.084, "w": [126.129]},
          ],
          [
            {"chord": "G", "text": "حیفه بخوایم از هم جدا", "t": 128.332, "ct": 128.174, "w": [128.332, 128.892, 129.473, 129.733, 129.933]},
            {"chord": "F", "text": "باشیم", "t": 130.474, "ct": 130.635, "w": [130.474]},
            {"chord": "Dm", "text": "من خیلی", "t": 132.596, "ct": 132.609, "w": [132.596, 132.776]},
            {"chord": "G", "text": "وقته با", "t": 133.237, "ct": 133.143, "w": [133.237, 133.777]},
            {"chord": "F", "text": "تو", "t": 134.058, "ct": 134.188, "w": [134.058]},
            {"chord": "Em", "text": "هم‌خونم", "t": 134.258, "ct": 134.699, "w": [134.258, 134.618]},
          ],
        ],
      },
      {
        label: "سلو",
        lines: [
          [
            {"chord": "Em", "text": "بداهه‌ی گیتار", "t": 135.0, "ct": 135.233},
            {"chord": "F", "text": "—", "t": 138.879, "ct": 138.879, "auto": true},
            {"chord": "G", "text": "—", "t": 143.012, "ct": 143.012, "auto": true},
            {"chord": "Dm", "text": "—", "t": 147.215, "ct": 147.215, "auto": true},
            {"chord": "F", "text": "—", "t": 150.0, "ct": 149.304},
            {"chord": "G", "text": "—", "t": 150.0, "ct": 150.372, "auto": true},
            {"chord": "F", "text": "—", "t": 151.394, "ct": 151.394, "auto": true},
            {"chord": "Em", "text": "—", "t": 155.574, "ct": 155.574, "auto": true},
            {"chord": "Em", "text": "—", "t": 160.0, "ct": 159.73},
            {"chord": "F", "text": "—", "t": 163.91, "ct": 163.91, "auto": true},
            {"chord": "G", "text": "—", "t": 168.089, "ct": 168.089, "auto": true},
            {"chord": "Dm", "text": "—", "t": 172.269, "ct": 172.269, "auto": true},
            {"chord": "F", "text": "—", "t": 176.425, "ct": 176.425, "auto": true},
            {"chord": "G", "text": "—", "t": 180.0, "ct": 180.605},
            {"chord": "F", "text": "—", "t": 188.894, "ct": 188.894, "auto": true},
            {"chord": "Em", "text": "—", "t": 192.958, "ct": 192.958, "auto": true},
          ],
        ],
      },
      {
        label: "پایان",
        lines: [
          [
            {"chord": "G", "text": "عیبی نداره چشمتو وا", "t": 195.3, "ct": 194.932, "w": [195.3, 195.601, 196.361, 197.222]},
            {"chord": "F", "text": "کن", "t": 197.423, "ct": 197.045, "w": [197.423]},
            {"chord": "Dm", "text": "عیبی", "t": 199.425, "ct": 199.134, "w": [199.425]},
            {"chord": "G", "text": "نداره", "t": 200.045, "ct": 199.668, "w": [200.045]},
            {"chord": "F", "text": "باز", "t": 200.526, "ct": 200.202, "w": [200.526]},
            {"chord": "Em", "text": "غمگینم", "t": 201.126, "ct": 201.758, "w": [201.126]},
          ],
          [
            {"chord": "Em", "text": "بازی نکن با قلب", "t": 203.509, "ct": 203.314, "w": [203.509, 204.009, 204.55, 204.75]},
            {"chord": "F", "text": "داغونم", "t": 205.511, "ct": 205.38, "w": [205.511]},
            {"chord": "F", "text": "من آخر بازی رو", "t": 207.613, "ct": 207.47, "carry": true, "w": [207.613, 207.953, 208.634, 209.215]},
            {"chord": "G", "text": "میدونم", "t": 209.595, "ct": 209.56, "w": [209.595]},
          ],
          [
            {"chord": "G", "text": "حیفه بخوایم از هم جدا", "t": 211.777, "ct": 211.65, "w": [211.777, 212.338, 212.918, 213.179, 213.379]},
            {"chord": "F", "text": "باشیم", "t": 213.899, "ct": 213.647, "w": [213.899]},
            {"chord": "Dm", "text": "من خیلی", "t": 216.002, "ct": 215.574, "w": [216.002, 216.222]},
            {"chord": "G", "text": "وقته با", "t": 216.682, "ct": 216.085, "w": [216.682, 217.223]},
            {"chord": "F", "text": "تو", "t": 217.503, "ct": 217.13, "w": [217.503]},
            {"chord": "Em", "text": "هم‌خونم", "t": 217.723, "ct": 218.175, "w": [217.723, 218.044]},
          ],
        ],
      },
    ],
    beats: [0.163,0.673,1.184,1.695,2.206,2.694,3.204,3.738,4.272,4.783,5.294,5.805,6.316,6.850,7.361,7.895,8.406,8.940,9.451,9.961,10.449,10.913,11.401,11.865,12.353,12.864,13.398,13.909,14.443,14.954,15.488,15.999,16.509,17.020,17.554,18.088,18.599,19.133,19.667,20.178,20.689,21.223,21.734,22.268,22.779,23.290,23.824,24.358,24.869,25.379,25.890,26.424,26.958,27.469,28.003,28.537,29.048,29.559,30.093,30.604,31.138,31.626,32.183,32.694,33.205,33.739,34.249,34.783,35.294,35.828,36.362,36.873,37.384,37.918,38.429,38.963,39.474,40.008,40.519,41.053,41.564,42.098,42.609,43.143,43.654,44.164,44.698,45.232,45.743,46.254,46.788,47.299,47.833,48.344,48.878,49.389,49.923,50.434,50.968,51.479,51.989,52.524,53.058,53.568,54.102,54.613,55.147,55.658,56.169,56.703,57.214,57.748,58.259,58.793,59.304,59.815,60.349,60.860,61.394,61.928,62.438,62.949,63.483,64.017,64.528,65.039,65.573,66.014,66.479,66.920,67.408,67.918,68.429,68.963,69.497,70.008,70.519,71.030,71.564,72.098,72.609,73.143,73.654,74.165,74.699,75.209,75.743,76.254,76.788,77.299,77.810,78.344,78.878,79.389,79.923,80.434,80.968,81.479,81.990,82.524,83.035,83.569,84.103,84.614,85.124,85.658,86.169,86.703,87.237,87.748,88.259,88.770,89.304,89.815,90.349,90.883,91.394,91.905,92.439,92.949,93.484,93.994,94.505,95.039,95.573,96.084,96.618,97.129,97.663,98.174,98.685,99.219,99.753,100.264,100.798,101.309,101.820,102.354,102.888,103.445,103.979,104.467,104.954,105.442,105.976,106.510,107.021,107.532,108.042,108.530,109.064,109.645,110.179,110.690,111.200,111.711,112.245,112.756,113.313,113.847,114.358,114.892,115.403,115.914,116.448,116.982,117.493,118.004,118.515,119.025,119.490,119.954,120.419,120.883,121.394,121.928,122.439,122.950,123.460,123.995,124.482,125.039,125.574,126.084,126.595,127.129,127.640,128.174,128.708,129.219,129.730,130.194,130.635,131.053,131.587,132.098,132.609,133.143,133.677,134.188,134.699,135.233,135.744,136.278,136.812,137.346,137.857,138.391,138.879,139.366,139.877,140.388,140.922,141.433,141.967,142.501,143.012,143.546,144.080,144.591,145.125,145.612,146.170,146.704,147.215,147.749,148.259,148.793,149.304,149.838,150.372,150.883,151.394,151.928,152.439,152.973,153.484,154.018,154.552,155.040,155.574,156.085,156.595,157.106,157.640,158.174,158.662,159.196,159.730,160.264,160.775,161.286,161.820,162.331,162.865,163.399,163.910,164.444,164.955,165.489,165.999,166.534,167.068,167.578,168.089,168.600,169.111,169.645,170.179,170.713,171.224,171.735,172.269,172.780,173.314,173.825,174.335,174.869,175.380,175.914,176.425,176.959,177.470,177.981,178.515,179.049,179.560,180.094,180.605,181.139,181.650,182.161,182.695,183.229,183.740,184.274,184.784,185.295,185.829,186.340,186.897,187.408,187.919,188.407,188.894,189.428,189.962,190.497,191.007,191.495,191.959,192.447,192.958,193.445,193.933,194.444,194.932,195.466,195.976,196.534,197.045,197.579,198.089,198.623,199.134,199.668,200.202,200.737,201.247,201.758,202.269,202.780,203.314,203.848,204.359,204.870,205.380,205.915,206.425,206.936,207.470,207.935,208.515,209.049,209.560,210.094,210.605,211.116,211.650,212.161,212.695,213.206,213.647,214.088,214.529,215.063,215.574,216.085,216.619,217.130,217.664,218.175,218.709,219.220,219.754,220.241,220.775,221.309,221.843,222.378,222.888,223.399,223.910,224.421,224.932,225.443,225.953],
    downbeats: [1.184,3.204,5.294,7.361,9.451,11.401,13.398,15.488,17.554,19.667,21.734,23.824,25.890,28.003,30.093,32.183,34.249,36.362,38.429,40.519,42.609,44.698,46.788,48.878,50.968,53.058,55.147,57.214,59.304,61.394,63.483,65.573,67.408,69.497,72.098,74.165,76.254,78.344,80.434,82.524,84.614,86.703,88.770,90.883,92.949,95.039,97.129,99.219,101.309,103.445,105.442,107.532,109.645,111.711,113.847,115.914,118.004,119.954,121.928,123.995,126.084,128.708,130.635,132.609,134.699,136.812,138.879,140.922,143.012,145.125,147.215,149.304,151.394,153.484,155.574,157.640,159.730,161.820,163.910,165.999,168.089,170.179,172.269,174.335,176.425,178.515,180.605,182.695,184.784,186.897,188.894,191.007,192.958,194.932,197.045,199.134,201.247,203.314,205.380,207.470,209.560,211.650,213.647,215.574,217.664,219.754,221.843,223.910,225.953],
    bpb: 4,
},
{
  slug: 'taghas-hamid-askari',
  title: 'تقاص',
  artist: 'حمید عسکری',
  genre: 'پاپ',
  dateFa: '۲۶ آذر ۱۴۰۵',
  isNew: false,
  key: 'Am',
  tempo: 96,
  difficulty: 'متوسط',
  poster: 'posters/taghas.svg',
  source: 'bot',
  audio: 'https://media.tebyan.net/old2/1397/07/291189_291189.mp4',
  sourceRef: {
    name: 'تبیان (tebyan.net)',
    url: 'https://www.tebyan.net/news/10291189/صوت-آهنگ-تقاص-از-حمید-عسکری-را-بشنوید',
  },
  officialLyrics: true,
  description: 'ترانه‌ی «تقاص» حمید عسکری با برگه‌ی آکورد لامینور (لا مینور، چرخه‌ی Am – Em – Dm – E)؛ گیتارکینگ کل آهنگ را بند‌به‌بند با موتور تشخیص شنیده، همخوان‌ها و بند دوم را با خود صدا تطبیق داده و هر جای برگه که همخوان تکرار شده، اکوردهایش دوباره بازبینی شده است. فایل صوتی از تبیان آمده (با ذکر منبع).',
      sections: [
      {
        label: "اینترو",
        lines: [
          [
            {"chord": "Am", "text": "بداهه‌ی گیتار", "t": 0.0, "ct": 0.0},
            {"chord": "F", "text": "—", "t": 8.0, "ct": 7.988},
            {"chord": "E", "text": "—", "t": 14.0, "ct": 15.65},
            {"chord": "Am", "text": "—", "t": 18.158, "ct": 18.158, "auto": true},
            {"chord": "Em", "text": "—", "t": 26.308, "ct": 26.308, "auto": true},
            {"chord": "Dm", "text": "—", "t": 31.417, "ct": 31.417, "auto": true},
            {"chord": "E", "text": "—", "t": 33.971, "ct": 33.971, "auto": true},
            {"chord": "Am", "text": "—", "t": 36.502, "ct": 36.502, "auto": true},
          ],
        ],
      },
      {
        label: "بند اول",
        lines: [
          [
            {"chord": "Am", "text": "دل من عاشق و", "t": 41.861, "ct": 41.633, "w": [41.861, 42.181, 42.562, 43.062]},
            {"chord": "Am", "text": "می سوزونی و به", "t": 43.122, "ct": 42.872, "w": [43.122, 43.302, 43.903, 44.443], "carry": true},
            {"chord": "Am", "text": "اشکام میخندی", "t": 44.584, "ct": 44.334, "w": [44.584, 45.064], "carry": true},
          ],
          [
            {"chord": "Em", "text": "چرا منه ساده فکر", "t": 46.986, "ct": 46.742, "w": [46.986, 47.306, 47.606, 48.107]},
            {"chord": "Em", "text": "می کردم که به", "t": 48.427, "ct": 48.177, "w": [48.427, 48.587, 49.528, 49.688], "carry": true},
            {"chord": "Em", "text": "عشقت پا بندی", "t": 49.869, "ct": 49.619, "w": [49.869, 50.489, 51.11], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "رو کارات چشمامو میبندم", "t": 52.091, "ct": 51.85, "w": [52.091, 52.251, 52.691, 53.532]},
            {"chord": "E", "text": "تو رو من چشم", "t": 54.613, "ct": 54.381, "w": [54.613, 54.773, 54.954, 55.254]},
            {"chord": "E", "text": "می بندی", "t": 55.674, "ct": 55.031, "w": [55.674, 56.235], "carry": true},
          ],
          [
            {"chord": "Am", "text": "بگو مگه دلت", "t": 57.216, "ct": 56.959, "w": [57.216, 57.516, 57.836]},
            {"chord": "Am", "text": "پیش کی گیره", "t": 58.197, "ct": 57.947, "w": [58.197, 58.637, 58.797], "carry": true},
            {"chord": "Am", "text": "بگو واسه کی", "t": 59.738, "ct": 59.513, "w": [59.738, 60.059, 60.539], "carry": true},
            {"chord": "Em", "text": "میمیری", "t": 60.739, "ct": 60.14, "w": [60.739]},
          ],
          [
            {"chord": "Em", "text": "بگو از من تو انتقام", "t": 62.281, "ct": 62.044, "w": [62.281, 62.641, 62.901, 63.242, 63.482]},
            {"chord": "Em", "text": "، چی رو داری میگیری", "t": 64.162, "ct": 63.912, "w": [64.162, 64.843, 65.043, 65.184, 65.804], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "چی شده که تو", "t": 67.406, "ct": 67.152, "w": [67.406, 67.566, 68.026, 68.207]},
            {"chord": "Dm", "text": "از من و عشقم", "t": 68.427, "ct": 68.177, "w": [68.427, 68.667, 68.887, 69.047], "carry": true},
            {"chord": "E", "text": "داری فاصله میگیری", "t": 69.948, "ct": 69.706, "w": [69.948, 70.289, 70.969], "auto": true},
          ],
        ],
      },
      {
        label: "همخوان",
        lines: [
          [
            {"chord": "Am", "text": "آه تو که یه روز", "t": 77.696, "ct": 77.369, "w": [77.696, 77.956, 78.116, 78.276, 78.437]},
            {"chord": "Am", "text": "عشق منی و", "t": 78.677, "ct": 78.427, "w": [78.677, 79.117, 79.678], "carry": true},
            {"chord": "Am", "text": "یه روز دیگه", "t": 80.198, "ct": 79.923, "w": [80.198, 80.358, 80.519], "carry": true},
            {"chord": "Am", "text": "عشق یکی دیگه", "t": 80.859, "ct": 80.609, "w": [80.859, 81.459, 81.78], "carry": true},
          ],
          [
            {"chord": "Em", "text": "خدا اشکام و", "t": 82.741, "ct": 82.477, "w": [82.741, 83.101, 83.782]},
            {"chord": "Em", "text": "دید یه روزی", "t": 83.862, "ct": 83.612, "w": [83.862, 84.182, 84.402], "carry": true},
            {"chord": "Em", "text": "خودش تقاص", "t": 85.283, "ct": 85.031, "w": [85.283, 85.644], "carry": true},
            {"chord": "Em", "text": "کاراتو میده", "t": 86.284, "ct": 86.034, "w": [86.284, 86.925], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "پشیمون میشی یه", "t": 87.846, "ct": 87.586, "w": [87.846, 88.486, 88.827]},
            {"chord": "Dm", "text": "روزی که دیره،", "t": 88.987, "ct": 88.737, "w": [88.987, 89.307, 89.467], "carry": true},
            {"chord": "Dm", "text": "تو قلبم یکی جاتو", "t": 90.368, "ct": 90.118, "w": [90.368, 90.548, 91.069, 91.369], "carry": true},
            {"chord": "E", "text": "می گیره", "t": 92.03, "ct": 91.417, "w": [92.03, 92.33]},
          ],
        ],
      },
      {
        label: "همخوان دوم",
        lines: [
          [
            {"chord": "Am", "text": "آه تو که یه روز", "t": 93.011, "ct": 92.694, "w": [93.011, 93.251, 93.431, 93.591, 93.751]},
            {"chord": "Am", "text": "عشق منی و", "t": 93.992, "ct": 93.742, "w": [93.992, 94.432, 94.973], "carry": true},
            {"chord": "Am", "text": "یه روز دیگه", "t": 95.513, "ct": 95.248, "w": [95.513, 95.673, 95.854], "carry": true},
            {"chord": "Am", "text": "عشق یکی دیگه", "t": 96.194, "ct": 95.944, "w": [96.194, 96.794, 97.135], "carry": true},
          ],
          [
            {"chord": "Em", "text": "خدا اشکام و", "t": 98.0, "ct": 97.802},
            {"chord": "Em", "text": "دید یه روزی", "t": 98.96, "ct": 98.71, "carry": true},
            {"chord": "Em", "text": "خودش تقاص", "t": 100.598, "ct": 100.357, "w": [100.598, 100.938], "carry": true},
            {"chord": "Em", "text": "کاراتو میده", "t": 101.599, "ct": 101.349, "w": [101.599, 102.24], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "پشیمون میشی یه", "t": 103.161, "ct": 102.911, "w": [103.161, 103.821, 104.142]},
            {"chord": "Dm", "text": "روزی که دیره،", "t": 104.302, "ct": 104.052, "w": [104.302, 104.602, 104.782], "carry": true},
            {"chord": "Dm", "text": "تو قلبم یکی جاتو", "t": 105.683, "ct": 105.433, "w": [105.683, 105.843, 106.384, 106.704], "carry": true},
            {"chord": "E", "text": "می گیره", "t": 107.345, "ct": 106.742, "w": [107.345, 107.645]},
          ],
        ],
      },
      {
        label: "سلو",
        lines: [
          [
            {"chord": "Am", "text": "سولوی گیتار", "t": 108.646, "ct": 108.646},
            {"chord": "Em", "text": "—", "t": 115.0, "ct": 115.659},
            {"chord": "Dm", "text": "—", "t": 118.213, "ct": 118.213, "auto": true},
            {"chord": "E", "text": "—", "t": 120.767, "ct": 120.767, "auto": true},
            {"chord": "Am", "text": "—", "t": 123.321, "ct": 123.321, "auto": true},
            {"chord": "Dm", "text": "—", "t": 125.0, "ct": 125.875},
            {"chord": "Em", "text": "—", "t": 128.43, "ct": 128.43, "auto": true},
            {"chord": "Dm", "text": "—", "t": 133.538, "ct": 133.538, "auto": true},
            {"chord": "E", "text": "—", "t": 135.0, "ct": 136.092},
            {"chord": "Am", "text": "—", "t": 138.646, "ct": 138.646, "auto": true},
          ],
        ],
      },
      {
        label: "بند دوم",
        lines: [
          [
            {"chord": "Am", "text": "دل من عاشق و", "t": 143.98, "ct": 143.755, "w": [143.98, 144.301, 144.701, 145.182]},
            {"chord": "Am", "text": "می سوزونی و به", "t": 145.262, "ct": 145.012, "w": [145.262, 145.422, 146.022, 146.563], "carry": true},
            {"chord": "Am", "text": "اشکام میخندی", "t": 146.723, "ct": 146.473, "w": [146.723, 147.184], "carry": true},
          ],
          [
            {"chord": "Em", "text": "چرا منه ساده فکر", "t": 149.126, "ct": 148.863, "w": [149.126, 149.446, 149.746, 150.227]},
            {"chord": "Em", "text": "می کردم که به", "t": 150.567, "ct": 150.317, "w": [150.567, 150.707, 151.648, 151.828], "carry": true},
            {"chord": "Em", "text": "عشقت پا بندی", "t": 152.008, "ct": 151.758, "w": [152.008, 152.609, 153.25], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "رو کارات چشمامو میبندم", "t": 154.21, "ct": 153.972, "w": [154.21, 154.391, 154.811, 155.652]},
            {"chord": "E", "text": "تو رو من چشم", "t": 156.733, "ct": 156.526, "w": [156.733, 156.913, 157.073, 157.374]},
            {"chord": "E", "text": "می بندی", "t": 157.774, "ct": 157.153, "w": [157.774, 158.355], "carry": true},
          ],
          [
            {"chord": "Am", "text": "بگو مگه دلت", "t": 159.335, "ct": 159.057, "w": [159.335, 159.636, 159.916]},
            {"chord": "Am", "text": "پیش کی گیره", "t": 160.356, "ct": 160.106, "w": [160.356, 160.737, 160.917], "carry": true},
            {"chord": "Am", "text": "بگو واسه کی", "t": 161.858, "ct": 161.634, "w": [161.858, 162.158, 162.659], "carry": true},
            {"chord": "Em", "text": "میمیری", "t": 162.859, "ct": 162.609, "w": [162.859]},
          ],
          [
            {"chord": "Em", "text": "بگو از من تو انتقام", "t": 164.4, "ct": 164.188, "w": [164.4, 164.781, 165.021, 165.361, 165.602]},
            {"chord": "Em", "text": "، چی رو داری میگیری", "t": 166.293, "ct": 166.043, "w": [166.293, 166.983, 167.163, 167.323, 167.944], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "چی شده که تو", "t": 169.525, "ct": 169.297, "w": [169.525, 169.686, 170.146, 170.326]},
            {"chord": "Dm", "text": "از من و عشقم", "t": 170.546, "ct": 170.296, "w": [170.546, 170.807, 171.007, 171.167], "carry": true},
            {"chord": "E", "text": "داری فاصله میگیری", "t": 172.068, "ct": 171.828, "w": [172.068, 172.388, 173.089], "auto": true},
          ],
        ],
      },
      {
        label: "همخوان سوم",
        lines: [
          [
            {"chord": "Am", "text": "آه تو که یه روز", "t": 179.795, "ct": 179.49, "w": [179.795, 180.096, 180.236, 180.376, 180.556]},
            {"chord": "Am", "text": "عشق منی و", "t": 180.776, "ct": 180.526, "w": [180.776, 181.237, 181.637], "carry": true},
            {"chord": "Am", "text": "یه روز دیگه", "t": 181.677, "ct": 181.418, "w": [181.677, 182.478, 182.638], "carry": true},
            {"chord": "Am", "text": "عشق یکی دیگه", "t": 182.979, "ct": 182.729, "w": [182.979, 183.579, 183.899], "carry": true},
          ],
          [
            {"chord": "Em", "text": "خدا اشکام و", "t": 184.86, "ct": 184.622, "w": [184.86, 185.241, 185.901]},
            {"chord": "Em", "text": "دید یه روزی", "t": 186.001, "ct": 185.751, "w": [186.001, 186.302, 186.542], "carry": true},
            {"chord": "Em", "text": "خودش تقاص", "t": 187.423, "ct": 187.153, "w": [187.423, 187.763], "carry": true},
            {"chord": "Em", "text": "کاراتو میده", "t": 188.404, "ct": 188.154, "w": [188.404, 189.044], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "پشیمون میشی یه", "t": 189.985, "ct": 189.707, "w": [189.985, 190.626, 190.966]},
            {"chord": "Dm", "text": "روزی که دیره،", "t": 191.126, "ct": 190.876, "w": [191.126, 191.427, 191.587], "carry": true},
            {"chord": "Dm", "text": "تو قلبم یکی جاتو", "t": 192.508, "ct": 192.258, "w": [192.508, 192.668, 193.128, 193.509], "carry": true},
            {"chord": "E", "text": "می گیره", "t": 194.149, "ct": 193.538, "w": [194.149, 194.45]},
          ],
        ],
      },
      {
        label: "همخوان چهارم",
        lines: [
          [
            {"chord": "Am", "text": "آه تو که یه روز", "t": 195.11, "ct": 194.805, "w": [195.11, 195.411, 195.551, 195.691, 195.871, 196.091]},
            {"chord": "Am", "text": "عشق منی و", "t": 196.552, "ct": 196.3, "w": [196.552, 196.952], "carry": true},
            {"chord": "Am", "text": "یه روز دیگه", "t": 196.992, "ct": 196.733, "w": [196.992, 197.793, 197.953], "carry": true},
            {"chord": "Am", "text": "عشق یکی دیگه", "t": 198.294, "ct": 198.04, "w": [198.294, 198.894, 199.214], "carry": true},
          ],
          [
            {"chord": "Em", "text": "خدا اشکام و", "t": 200.175, "ct": 199.924, "w": [200.175, 200.576, 201.076]},
            {"chord": "Em", "text": "دید یه روزی", "t": 201.316, "ct": 201.066, "w": [201.316, 201.617, 201.857], "carry": true},
            {"chord": "Em", "text": "خودش تقاص", "t": 202.738, "ct": 202.478, "w": [202.738, 203.078], "carry": true},
            {"chord": "Em", "text": "کاراتو میده", "t": 203.719, "ct": 203.469, "w": [203.719, 204.379], "carry": true},
          ],
          [
            {"chord": "Dm", "text": "پشیمون میشی یه", "t": 205.28, "ct": 205.032, "w": [205.28, 205.921, 206.281]},
            {"chord": "Dm", "text": "روزی که دیره،", "t": 206.441, "ct": 206.191, "w": [206.441, 206.742, 206.902], "carry": true},
            {"chord": "Dm", "text": "تو قلبم یکی جاتو", "t": 207.823, "ct": 207.573, "w": [207.823, 207.983, 208.483, 208.824], "carry": true},
            {"chord": "E", "text": "می گیره", "t": 209.464, "ct": 208.863, "w": [209.464, 209.785]},
          ],
        ],
      },
      {
        label: "پایان",
        lines: [
          [
            {"chord": "Dm", "text": "تو قلبم", "t": 210.768, "ct": 210.768},
            {"chord": "Dm", "text": "یکی", "t": 213.09, "ct": 213.322, "carry": true},
            {"chord": "Dm", "text": "جاتو", "t": 215.84, "ct": 215.249, "carry": true},
            {"chord": "E", "text": "می گیره", "t": 219.51, "ct": 219.707},
            {"chord": "E", "text": "—", "t": 222.912, "ct": 222.912, "auto": true},
          ],
        ],
      },
      {
        label: "اوترو",
        lines: [
          [
            {"chord": "Am", "text": "بداهه‌ی گیتار", "t": 225.0, "ct": 225.443},
            {"chord": "Em", "text": "—", "t": 230.574, "ct": 230.574, "auto": true},
            {"chord": "Dm", "text": "—", "t": 235.659, "ct": 235.659, "auto": true},
            {"chord": "E", "text": "—", "t": 238.214, "ct": 238.214, "auto": true},
            {"chord": "Am", "text": "—", "t": 240.768, "ct": 240.768, "auto": true},
            {"chord": "Em", "text": "—", "t": 245.876, "ct": 245.876, "auto": true},
          ],
        ],
      },
    ],
    beats: [0.627,1.231,1.834,2.392,2.972,3.622,4.272,4.899,5.550,6.177,6.780,7.338,7.988,8.661,9.311,10.008,10.681,11.238,11.889,12.585,13.212,13.793,14.396,15.023,15.650,16.300,16.927,17.531,18.158,18.785,19.435,20.039,20.619,21.200,21.850,22.477,23.127,23.754,24.381,25.008,25.681,26.308,26.935,27.585,28.235,28.862,29.489,30.116,30.790,31.417,32.044,32.694,33.344,33.971,34.598,35.225,35.875,36.502,37.152,37.802,38.429,39.079,39.706,40.356,40.983,41.633,42.260,42.910,43.561,44.188,44.838,45.465,46.092,46.742,47.369,48.019,48.646,49.296,49.923,50.550,51.200,51.850,52.477,53.104,53.754,54.381,55.031,55.681,56.308,56.959,57.585,58.212,58.863,59.513,60.140,60.790,61.417,62.044,62.694,63.321,63.971,64.598,65.248,65.875,66.525,67.152,67.802,68.429,69.056,69.706,70.356,70.983,71.634,72.260,72.911,73.538,74.188,74.815,75.442,76.092,76.742,77.369,78.019,78.646,79.296,79.923,80.573,81.200,81.850,82.477,83.127,83.754,84.405,85.031,85.682,86.309,86.959,87.586,88.236,88.863,89.513,90.140,90.790,91.417,92.067,92.694,93.344,93.971,94.621,95.248,95.898,96.525,97.176,97.802,98.429,99.080,99.730,100.357,101.007,101.634,102.284,102.911,103.538,104.188,104.838,105.465,106.092,106.742,107.369,108.019,108.646,109.273,109.923,110.573,111.200,111.827,112.477,113.104,113.755,114.381,115.032,115.659,116.309,116.936,117.586,118.213,118.863,119.490,120.140,120.767,121.417,122.044,122.694,123.321,123.971,124.621,125.248,125.875,126.526,127.152,127.803,128.430,129.080,129.707,130.357,130.984,131.634,132.261,132.911,133.538,134.188,134.815,135.465,136.092,136.742,137.369,138.019,138.646,139.297,139.923,140.574,141.201,141.827,142.478,143.105,143.755,144.382,145.032,145.682,146.309,146.959,147.586,148.213,148.863,149.490,150.140,150.767,151.417,152.067,152.671,153.321,153.972,154.598,155.225,155.876,156.526,157.153,157.803,158.430,159.057,159.707,160.357,160.984,161.634,162.261,162.911,163.538,164.188,164.815,165.442,166.092,166.742,167.369,168.020,168.647,169.297,169.924,170.551,171.201,171.828,172.478,173.128,173.755,174.382,175.032,175.659,176.309,176.936,177.586,178.213,178.863,179.490,180.140,180.767,181.418,182.044,182.695,183.322,183.972,184.622,185.249,185.899,186.526,187.153,187.803,188.453,189.080,189.707,190.357,190.984,191.634,192.261,192.911,193.538,194.188,194.839,195.466,196.116,196.743,197.370,198.020,198.647,199.297,199.924,200.574,201.201,201.851,202.478,203.128,203.755,204.405,205.032,205.682,206.309,206.959,207.586,208.237,208.863,209.514,210.141,210.768,211.418,212.068,212.695,213.322,213.949,214.599,215.249,215.876,216.526,217.153,217.803,218.430,219.057,219.707,220.334,220.984,221.634,222.261,222.912,223.539,224.165,224.816,225.443,226.093,226.720,227.370,228.020,228.647,229.274,229.924,230.574,231.201,231.828,232.478,233.105,233.755,234.382,235.032,235.659,236.309,236.936,237.587,238.214,238.864,239.491,240.141,240.768,241.418,242.045,242.695,243.322,243.972,244.599,245.249,245.876,246.526,247.153,247.803,248.430,249.080,249.731,250.358,250.984,251.635,252.285,252.912,253.539,254.119,254.746,255.373,256.000],
    downbeats: [1.231,5.550,7.988,10.681,13.212,15.650,18.158,20.619,21.200,23.754,26.308,28.862,31.417,33.971,36.502,39.079,41.633,44.188,46.742,49.296,51.850,54.381,56.959,59.513,62.044,64.598,67.152,69.706,72.260,74.815,77.369,79.923,82.477,85.031,87.586,90.140,92.694,95.248,97.802,100.357,102.911,105.465,108.019,110.573,113.104,115.659,118.213,120.767,123.321,125.875,128.430,130.984,133.538,136.092,138.646,141.201,143.755,146.309,148.863,151.417,153.972,156.526,159.057,161.634,164.188,166.742,169.297,171.828,174.382,176.936,179.490,182.044,184.622,187.153,189.707,192.261,194.839,197.370,199.924,202.478,205.032,207.586,210.141,212.695,215.249,217.803,220.334,222.912,225.443,228.020,230.574,233.105,235.659,238.214,240.768,243.322,245.876,248.430,250.984,253.539,256.000],
    bpb: 4,
},
  {
    slug: "sad-gozashtam-ramin-bibak",
    title: "صد گذاشتم",
    artist: "رامین بی باک",
    genre: "پاپ",
    dateFa: "۲۶ آذر ۱۴۰۵",
    isNew: false,
    key: "Fm",
    tempo: 123,
    difficulty: "متوسط",
    poster: "posters/sad-gozashtam.svg",
    source: "bot",
    audio:
      "https://dl.rozmusic.com/Music/1405/08/08/Ramin%20Bibak%20-%20Sad%20Gozashtam%20%28128%29.mp3",
    sourceRef: {
      name: "رزمیوزیک (rozmusic.com)",
      url: "https://rozmusic.com/رامین-بی-باک-صد-گذاشتم.html",
    },
    officialLyrics: true,
    description:
      "ترانه‌ی تازه‌ی رامین بی باک. گیتارکینگ کل آهنگ را بند‌به‌بند با موتور تشخیص شنیده، جای هر بیت را با خود صدا تطبیق داده و هر جای برگه که همخوان یا بند تکرار شده، اکوردهایش دوباره بازبینی شده است: گام فا مینور، چرخه‌ی اصلی Fm – Cm – Bbm – Cm و سولوی گیتار روی همین چرخه. متن و فایل صوتی از رزمیوزیک آمده (با ذکر منبع).",
  sections: [
    {
      label: 'اینترو',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'بداهه‌ی گیتار',
            t: 1.65,
            ct: 0,
          },
          {
            chord: 'Cm',
            text: '—',
            t: 5.97,
            ct: 6.606,
          },
          {
            chord: 'Bbm',
            text: '—',
            t: 11.4,
            ct: 11.714,
          },
          {
            chord: 'Cm',
            text: 'تا ورود صدا',
            t: 14.2,
            ct: 13.9,
          },
        ],
      ],
    },
    {
      label: 'بند اول',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'یهو شدم واست غریبه کارای تو واقعا عجیبه',
            t: 14.895,
            ct: 14.408,
            w: [14.895, 22.643, 23.004, 23.644, 24.905, 25.366, 25.526, 26.247],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'اون چشای آدم فریبت انگار مارو اصلا ندیده',
            t: 27.468,
            ct: 27.202,
            w: [27.468, 27.608, 28.269, 28.709, 30.071, 30.331, 30.711, 31.292],
          },
        ],
        [
          {
            chord: 'Bbm',
            text: 'اونکه بدون من شبو یه لحظه خوابش نمیرفت',
            t: 32.553,
            ct: 32.311,
            w: [32.553, 32.934, 33.394, 33.855, 34.976, 35.136, 35.716, 36.437],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'حالا دیگه کنار من نیست',
            t: 37.658,
            ct: 37.396,
            w: [37.658, 37.999, 38.299, 39.18, 39.46],
          },
          {
            chord: 'Cm',
            text: 'میگن پیش آدم جدیده',
            t: 40.161,
            ct: 39.95,
            w: [40.161, 40.601, 40.922, 41.482],
          },
          {
            chord: 'Fm',
            text: '—',
            t: 42.19,
            ct: 42.504,
          },
        ],
      ],
    },
    {
      label: 'همخوان',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'واست چیو کم گذاشتم من که واست صد گذاشتم',
            t: 42.784,
            ct: 43.154,
            w: [42.784, 43.104, 43.424, 43.765, 45.286, 45.506, 45.687, 45.967, 46.287],
          },
        ],
        [
          {
            chord: 'Cm7',
            text: 'زیاد من کم بود برات رو بود آخه هرچی داشتم',
            t: 47.849,
            ct: 47.613,
            w: [47.849, 48.329, 48.51, 48.85, 49.17, 50.452, 50.612, 50.812, 51.092, 51.573],
          },
        ],
      ],
    },
    {
      label: 'بند دوم',
      lines: [
        [
          {
            chord: 'Bbm',
            text: 'گفتم بمون درست میشه',
            t: 52.734,
            ct: 52.721,
            w: [52.734, 53.334, 53.655, 54.135],
          },
          {
            chord: 'Bbm',
            text: 'فکر نمیکردم که بغض میشه',
            t: 54.976,
            ct: 55.275,
            w: [54.976, 55.276, 56.157, 56.378, 56.698],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'همه حرفام میمونه تو گلوم اون میاد میشینه درست پیشت',
            t: 57.879,
            ct: 57.829,
            w: [57.879, 58.079, 58.74, 59.18, 59.361, 60.101, 60.302, 60.882, 61.323, 61.763],
          },
          {
            chord: 'Ab',
            text: '—',
            t: 60.7,
            ct: 60.383,
          },
          {
            chord: 'Fm',
            text: '—',
            t: 61.84,
            ct: 62.938,
          },
        ],
      ],
    },
    {
      label: 'تکرار همخوان',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'واست چیو کم گذاشتم من که واست صد گذاشتم',
            t: 63.185,
            ct: 63.565,
            w: [63.185, 63.505, 63.805, 64.146, 65.727, 65.907, 66.088, 66.388, 66.708],
          },
        ],
        [
          {
            chord: 'Cm7',
            text: 'زیاد من کم بود برات رو بود آخه هرچی داشتم',
            t: 68.29,
            ct: 68.046,
            w: [68.29, 68.77, 68.95, 69.291, 69.571, 70.912, 71.053, 71.253, 71.513, 72.014],
          },
        ],
      ],
    },
    {
      label: 'تکرار بند دوم',
      lines: [
        [
          {
            chord: 'Bbm',
            text: 'گفتم بمون درست میشه',
            t: 73.135,
            ct: 73.154,
            w: [73.135, 73.755, 74.076, 74.576],
          },
          {
            chord: 'Bbm',
            text: 'فکر نمیکردم که بغض میشه',
            t: 75.297,
            ct: 75.082,
            w: [75.297, 75.657, 76.598, 76.798, 77.139],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'همه حرفام میمونه تو گلوم اون میاد میشینه درست پیشت',
            t: 78.41,
            ct: 78.263,
            w: [81.11, 81.13, 81.13, 81.35, 81.35, 81.59, 81.59, 81.83, 81.83, 82.03],
          },
        ],
      ],
    },
    {
      label: 'سولو گیتار',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'سولو گیتار',
            t: 82.08,
            ct: 83.348,
            w: [82.08, 82.08],
          },
          {
            chord: 'Cm',
            text: '—',
            t: 88.96,
            ct: 88.317,
          },
          {
            chord: 'Bbm',
            text: '—',
            t: 94.39,
            ct: 93.565,
          },
          {
            chord: 'Cm',
            text: '—',
            t: 98.68,
            ct: 98.673,
          },
          {
            chord: 'Fm',
            text: '—',
            t: 103.47,
            ct: 103.782,
          },
        ],
      ],
    },
    {
      label: 'پل',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'شاید نرسه کوه به کوه',
            t: 104.607,
            ct: 104.432,
            w: [104.607, 104.987, 105.468, 105.948, 106.108],
          },
          {
            chord: 'Fm',
            text: 'میرسه به آدم به آدم',
            t: 107.47,
            ct: 107.613,
            w: [107.47, 107.95, 108.05, 108.511, 108.951],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'چیزایی یادت میدم که یادت ندادن',
            t: 111.194,
            ct: 111.444,
            w: [111.194, 111.654, 112.395, 112.835, 112.995, 113.636],
          },
          {
            chord: 'Bbm',
            text: 'تو گل بودی ولی اون خارت برا من',
            t: 116.459,
            ct: 116.529,
            w: [116.459, 116.799, 117.14, 117.46, 117.8, 118.061, 118.801, 119.422],
          },
        ],
        [
          {
            chord: 'Cm',
            text: '—',
            t: 118.79,
            ct: 119.107,
          },
          {
            chord: 'Cm',
            text: '—',
            t: 121.51,
            ct: 121.661,
          },
        ],
      ],
    },
    {
      label: 'همخوان',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'واست چیو کم گذاشتم من که واست صد گذاشتم',
            t: 124.467,
            ct: 124.215,
            w: [124.467, 124.808, 125.128, 125.468, 127.01, 127.21, 127.39, 127.65, 127.991],
          },
        ],
        [
          {
            chord: 'Cm7',
            text: 'زیاد من کم بود برات رو بود آخه هرچی داشتم',
            t: 129.552,
            ct: 129.324,
            w: [129.552, 130.033, 130.213, 130.553, 130.874, 132.155, 132.315, 132.495, 132.796, 133.276],
          },
        ],
      ],
    },
    {
      label: 'تکرار بند دوم',
      lines: [
        [
          {
            chord: 'Bbm',
            text: 'گفتم بمون درست میشه',
            t: 134.437,
            ct: 134.432,
            w: [134.437, 135.038, 135.338, 135.839],
          },
          {
            chord: 'Bbm',
            text: 'فکر نمیکردم که بغض میشه',
            t: 136.68,
            ct: 136.986,
            w: [136.68, 137, 137.881, 138.101, 138.421],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'همه حرفام میمونه تو گلوم اون میاد میشینه درست پیشت',
            t: 138.802,
            ct: 139.54,
            w: [138.802, 139.583, 140.443, 140.884, 141.064, 141.785, 142.005, 142.586, 143.026, 143.467],
          },
        ],
      ],
    },
    {
      label: 'همخوان',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'واست چیو کم گذاشتم من که واست صد گذاشتم',
            t: 144.888,
            ct: 144.649,
            w: [144.888, 145.208, 145.529, 145.849, 147.431, 147.611, 147.791, 148.091, 148.412],
          },
        ],
        [
          {
            chord: 'Cm7',
            text: 'زیاد من کم بود برات رو بود آخه هرچی داشتم',
            t: 149.993,
            ct: 149.734,
            w: [149.993, 150.474, 150.654, 150.994, 151.275, 152.576, 152.736, 152.936, 153.257, 153.717],
          },
        ],
      ],
    },
    {
      label: 'تکرار بند دوم',
      lines: [
        [
          {
            chord: 'Bbm',
            text: 'گفتم بمون درست میشه',
            t: 154.838,
            ct: 154.842,
            w: [154.838, 155.439, 155.779, 156.28],
          },
          {
            chord: 'Bbm',
            text: 'فکر نمیکردم که بغض میشه',
            t: 157.08,
            ct: 156.793,
            w: [157.08, 157.401, 158.302, 158.522, 158.862],
          },
        ],
        [
          {
            chord: 'Cm',
            text: 'همه حرفام میمونه تو گلوم اون میاد میشینه درست پیشت',
            t: 160.044,
            ct: 159.951,
            w: [160.044, 160.284, 160.864, 161.305, 161.505, 162.226, 162.426, 163.007, 163.407, 163.867],
          },
        ],
      ],
    },
    {
      label: 'پایان',
      lines: [
        [
          {
            chord: 'Fm',
            text: 'فید اوت',
            t: 163.84,
            ct: 165.059,
            w: [163.84, 163.84],
          },
          {
            chord: 'Cm',
            text: '—',
            t: 169.92,
            ct: 170.005,
          },
          {
            chord: 'Bbm',
            text: '—',
            t: 175.65,
            ct: 175.113,
          },
          {
            chord: 'Cm',
            text: '—',
            t: 180.23,
            ct: 180.222,
          },
          {
            chord: 'Fm',
            text: '—',
            t: 185.97,
            ct: 185.33,
          },
          {
            chord: 'Cm',
            text: '—',
            t: 190.61,
            ct: 190.578,
          },
          {
            chord: 'Cm',
            text: 'تا آخر',
            t: 195.6,
            ct: 195.709,
          },
        ],
      ],
    },
  ],
    beats: [0.430,1.080,1.707,2.218,2.844,3.471,4.122,4.748,5.399,6.026,6.676,7.326,7.953,8.580,9.230,9.880,10.507,11.134,11.784,12.411,13.061,13.688,14.478,15.128,15.778,16.405,17.055,17.682,18.332,18.959,19.609,20.236,20.886,21.513,22.140,22.790,23.441,24.091,24.718,25.345,25.995,26.622,27.272,27.899,28.526,29.129,29.803,30.453,31.080,31.730,32.380,33.007,33.634,34.215,34.911,35.561,36.212,36.862,37.489,38.116,38.742,39.393,40.020,40.647,41.273,41.924,42.574,43.224,43.874,44.501,45.128,45.755,46.405,47.055,47.682,48.309,48.959,49.586,50.236,50.887,51.513,52.164,52.791,53.418,54.068,54.718,55.345,55.948,56.599,57.272,57.899,58.549,59.176,59.803,60.453,61.080,61.730,62.380,63.007,63.634,64.261,64.911,65.562,66.188,66.839,67.466,68.116,68.766,69.393,70.020,70.670,71.274,71.947,72.597,73.224,73.851,74.501,75.151,75.778,76.405,77.032,77.706,78.333,78.983,79.610,80.260,80.887,81.514,82.164,82.791,83.418,83.998,84.555,85.182,85.833,86.460,87.110,87.737,88.387,89.014,89.664,90.291,91.080,91.707,92.357,93.008,93.634,94.285,94.912,95.562,96.189,96.816,97.466,98.116,98.743,99.370,100.020,100.670,101.297,101.924,102.574,103.224,103.851,104.501,105.221,105.918,106.545,107.125,107.683,108.309,108.960,109.587,110.237,110.887,111.514,112.164,112.791,113.441,114.068,114.718,115.345,115.995,116.599,117.249,117.899,118.526,119.176,119.827,120.454,121.104,121.731,122.381,123.008,123.635,124.285,124.912,125.562,126.189,126.839,127.466,128.116,128.743,129.393,130.020,130.647,131.297,131.947,132.574,133.224,133.851,134.502,135.129,135.755,136.429,137.056,137.683,138.310,138.983,139.610,140.237,140.887,141.514,142.164,142.791,143.418,144.068,144.718,145.345,145.972,146.599,147.249,147.900,148.550,149.177,149.827,150.454,151.081,151.708,152.358,153.008,153.635,154.285,154.912,155.562,156.189,156.862,157.466,158.093,158.743,159.393,160.020,160.670,161.297,161.948,162.575,163.225,163.852,164.502,165.129,165.709,166.266,166.893,167.520,168.171,168.797,169.448,170.098,170.725,171.352,172.002,172.629,173.279,173.906,174.556,175.183,175.833,176.460,177.110,177.737,178.387,179.014,179.664,180.291,180.941,181.568,182.195,182.846,183.496,184.123,184.750,185.400,186.027,186.677,187.327,188.093,188.743,189.394,190.020,190.647,191.298,191.948,192.575,193.225,193.852,194.502,195.152,195.779,196.406,197.033,197.683,198.333],
    downbeats: [1.707,4.122,6.676,9.230,11.784,14.478,17.055,19.609,22.140,24.718,27.272,29.803,32.380,34.911,37.489,40.020,42.574,45.128,47.682,50.236,52.791,55.345,57.899,60.453,63.007,65.562,68.116,70.670,73.224,75.778,78.333,80.887,83.418,85.833,88.387,91.080,93.634,96.189,98.743,101.297,103.851,106.545,108.960,111.514,114.068,116.599,119.176,121.731,124.285,126.839,129.393,131.947,134.502,137.056,139.610,142.164,144.718,147.249,149.827,152.358,154.912,157.466,160.020,162.575,165.129,167.520,170.098,172.629,175.183,177.737,180.291,182.846,185.400,188.093,190.647,193.225,195.779,198.333],
    bpb: 4,
    bot: {
      duration: "3:19",
      tempo: 123,
      key: "Fm",
      confidence: 68,
      sections: [
        { label: "A", time: "0:00 – 0:22", chords: ["Fm", "Cm", "Bbm", "Cm"] },
        { label: "B", time: "0:22 – 0:42", chords: ["Fm", "Cm", "Bbm"] },
        { label: "C", time: "0:42 – 1:22", chords: ["Fm", "Cm7", "Bbm", "Cm", "Ab"] },
        { label: "A", time: "1:22 – 1:44", chords: ["Fm", "Cm", "Bbm", "Cm"] },
        { label: "D", time: "1:44 – 2:04", chords: ["Fm", "Cm", "Bbm"] },
        { label: "C", time: "2:04 – 2:44", chords: ["Fm", "Cm7", "Bbm", "Cm", "Ab"] },
        { label: "A", time: "2:44 – 3:19", chords: ["Fm", "Cm", "Bbm"] },
      ],
    },
  },
  {
    slug: "koo-beheshtemoon-amin-ghobad",
    title: "کو بهشتمون",
    artist: "امین قباد",
    genre: "پاپ",
    dateFa: "۲۶ آذر ۱۴۰۵",
    isNew: false,
    key: "Am",
    tempo: 112,
    difficulty: "متوسط",
    poster: "posters/koo-beheshtemoon.svg",
    source: "bot",
    audio: "demo/koo-beheshtemoon.mp3",
    sourceRef: {
      name: "رسانه آهنگ (ahaang.com)",
      url: "https://ahaang.com/lyric/متن-آهنگ-کو-بهشتمون-امین-قباد",
    },
    officialLyrics: true,
    description:
      "آهنگی پاپ و دلنشین از امین قباد. گیتارکینگ برگه‌ی اکورد را از روی خودِ آهنگ نوشته و زمان هر بیت را با جداسازی صدا و متن رسمی تطبیق داده: گام لا مینور، تمپوی ۱۱۲ و چرخه‌ی بند Am – Em – Fmaj7 – G که در همخوان به چرخه‌ی Dm – F – G – C/E – Am و در سولو به چرخه‌ی Am – Dm – F – G – Em می‌رسد. متن ترانه از رسانه آهنگ نقل شده (با ذکر منبع) و تکرارهای همخوان هم مثل خود آهنگ، دوبار نوشته شده است.",
    sections: [
      {
        label: "اینترو",
        lines: [
          [
            { chord: "Am", text: "بداهه", t: 0.53, ct: 0.000 },
            { chord: "Am", text: "تا ورود صدا", t: 4.55, ct: 4.714 },
            { chord: "Dm", text: "—", t: 9.9, ct: 9.636 },
          ],
        ],
      },
      {
        label: "بند اول",
        lines: [
          [
            { chord: "Am", text: "چه تفاهمی دوتایی میدیم به دست باد", t: 18.55, ct: 18.321, w: [18.55, 19.03, 20.25, 20.25, 21.23, 21.71, 22.91] },
            { chord: "Em", text: "بداهه‌ی گیتار", t: 23.51, ct: 22.965 },
            { chord: "Fmaj7", text: "تو موهاتو من خاطره هاتو وای", t: 25.55, ct: 25.147, w: [26.77, 28.05, 28.97, 29.43, 31.13, 32.15] },
          ],
          [
            { chord: "G", text: "چه تفاهمی دوتایی داریم", t: 33.32, ct: 33.878, w: [35.43, 35.43, 36.49, 36.49] },
            { chord: "Fmaj7", text: "چشم میبندیم", t: 37.53, ct: 36.061, w: [37.79, 41.05] },
            { chord: "Em", text: "بداهه‌ی گیتار", t: 41.28, ct: 40.426 },
            { chord: "Fmaj7", text: "تو روی منو من رو هرکی غیر تو", t: 44.84, ct: 44.791, w: [44.84, 45.67, 46.01, 46.39, 47.67, 47.95, 48.25, 48.61] },
          ],
        ],
      },
      {
        label: "پیش‌همخوان",
        lines: [
          [
            { chord: "G", text: "یادته", t: 49.06, ct: 49.157, w: [49.06] },
            { chord: "Am", text: "پیش هم هر شب", t: 52.1, ct: 51.339, w: [52.1, 52.37, 53.37, 53.57] },
            { chord: "Am", text: "خیره به آسمون میگفتی", t: 53.62, ct: 53.522, w: [53.62, 53.62, 54.23, 55.65] },
          ],
        ],
      },
      {
        label: "همخوان",
        lines: [
          [
            { chord: "Dm", text: "عشقم نگاه کن اونه ستارمون", t: 56.66, ct: 55.705, w: [56.67, 57.69, 58.41, 58.41, 58.77] },
            { chord: "C/E", text: "ستارمون کو ستارمون", t: 62.03, ct: 62.253, w: [63.95, 63.95, 63.95] },
          ],
          [{ chord: "Am", text: "یادته با شادی پاک میکردیم اشکامونو از گونه مون", t: 64.43, ct: 64.435, w: [64.43, 65.17, 65.39, 66.13, 66.51, 66.67, 67.25, 68.23, 68.57] }],
          [
            { chord: "Dm", text: "تو نباشی فرشته", t: 69.92, ct: 68.778, w: [69.93, 71.25, 72.37] },
            { chord: "F", text: "ای نداره دیگه", t: 72.42, ct: 73.143, w: [72.42, 73.13, 73.75] },
            { chord: "G", text: "بهشتمون", t: 75.06, ct: 74.234, w: [75.53] },
            { chord: "Em", text: "بهشتمون", t: 76.42, ct: 76.417 },
            { chord: "F", text: "کو بهشتمون", t: 77.66, ct: 78.600, w: [77.77, 77.77] },
          ],
          [{ chord: "Dm", text: "کو بهشتمون کو بهشتمون …", t: 80.22, ct: 80.782, w: [84.43, 84.43, 84.43, 84.43, 84.43] }],
        ],
      },
      {
        label: "سولو",
        lines: [
          [
            { chord: "Am", text: "سولو", t: 84.61, ct: 85.148, w: [84.61] },
            { chord: "Dm", text: "—", t: 89.51, ct: 89.513 },
            { chord: "F", text: "—", t: 92.79, ct: 92.787 },
            { chord: "G", text: "—", t: 93.88, ct: 93.878 },
            { chord: "Em", text: "—", t: 96.06, ct: 96.061 },
            { chord: "Am", text: "—", t: 98.24, ct: 98.244 },
            { chord: "Dm", text: "—", t: 102.61, ct: 102.609 },
            { chord: "F", text: "—", t: 105.88, ct: 105.883 },
            { chord: "G", text: "—", t: 106.97, ct: 106.974 },
            { chord: "Am", text: "تا ورود بند دوم", t: 110.78, ct: 111.340, w: [113.93, 113.93, 113.93, 113.93] },
          ],
        ],
      },
      {
        label: "بند دوم",
        lines: [
          [
            { chord: "Am", text: "چه تفاهمی داریم دروغ میگیم", t: 114.08, ct: 114.056, w: [114.08, 114.08, 114.08, 114.08, 114.08] },
            { chord: "Am", text: "دوتاییمون", t: 115.17, ct: 115.148, w: [115.23] },
            { chord: "G", text: "بداهه‌ی گیتار", t: 117.89, ct: 117.864 },
            { chord: "Em", text: "من به خودم", t: 121.7, ct: 122.230, w: [121.97, 121.97, 122.67] },
            { chord: "Em", text: "تو به دوتاییمون", t: 123.88, ct: 123.878, w: [123.89, 125.33, 127.08] },
          ],
          [
            { chord: "F", text: "چه تفاهمی هنوز که عاشقیم", t: 127.13, ct: 126.618, w: [127.13, 127.13, 127.13, 127.13, 127.13] },
            { chord: "Am", text: "دوتاییمون", t: 130.4, ct: 130.961, w: [131.42] },
            { chord: "Am", text: "بداهه‌ی گیتار", t: 133.14, ct: 133.143 },
            { chord: "G", text: "من کجا برم", t: 136.42, ct: 135.326, w: [136.42, 136.42, 136.42] },
            { chord: "G", text: "تا چشات میگه بمون", t: 139.13, ct: 139.134, w: [140.05, 141.33, 142.87, 143.61] },
          ],
        ],
      },
      {
        label: "پیش‌همخوان",
        lines: [
          [
            { chord: "G", text: "یادته", t: 147.33, ct: 147.331, w: [148.47] },
            { chord: "Am", text: "پیش هم هر شب", t: 149.51, ct: 148.422, w: [149.51, 149.51, 150.23, 150.45] },
            { chord: "Am", text: "خیره به آسمون میگفتی", t: 150.6, ct: 150.605, w: [150.6, 150.71, 151.25, 153.77] },
          ],
        ],
      },
      {
        label: "همخوان پایانی",
        lines: [
          [
            { chord: "Dm", text: "عشقم نگاه کن اونه ستارمون", t: 153.88, ct: 152.787, w: [153.88, 154.79, 155.57, 155.89, 157.61] },
            { chord: "G", text: "ستارمون کو ستارمون", t: 157.66, ct: 157.153, w: [157.66, 159.47, 160.11] },
          ],
          [{ chord: "Am", text: "یادته با شادی پاک میکردیم اشکامونو از گونه مون", t: 161.52, ct: 160.961, w: [161.53, 162.25, 162.51, 163.25, 163.61, 163.77, 164.35, 165.05, 165.55] }],
          [
            { chord: "Dm", text: "تو نباشی فرشته", t: 166.97, ct: 167.509, w: [167.09, 168.39, 169.53] },
            { chord: "Dm", text: "ای نداره دیگه", t: 169.67, ct: 169.668, w: [169.67, 170.25, 170.87] },
            { chord: "G", text: "بهشتمون", t: 171.87, ct: 171.085, w: [172.79] },
            { chord: "Em", text: "بهشتمون", t: 173.24, ct: 173.244, w: [173.24] },
            { chord: "F", text: "کو بهشتمون", t: 175.12, ct: 175.450, w: [175.12, 175.12] },
          ],
          [{ chord: "Dm", text: "کو بهشتمون کو بهشتمون …", t: 177.31, ct: 177.633 }],
        ],
      },
      {
        label: "پایان",
        lines: [
          [
            { chord: "G", text: "فید اوت", t: 180.6, ct: 179.792 },
            { chord: "Am", text: "—", t: 181.97, ct: 181.975 },
            { chord: "Dm", text: "—", t: 186.34, ct: 186.340 },
            { chord: "F", text: "—", t: 189.61, ct: 188.523 },
            { chord: "G", text: "—", t: 190.71, ct: 190.705 },
            { chord: "Em", text: "—", t: 192.89, ct: 192.888 },
            { chord: "Am", text: "—", t: 195.07, ct: 195.071 },
            { chord: "Dm", text: "—", t: 199.44, ct: 199.436 },
            { chord: "F", text: "—", t: 202.71, ct: 203.778 },
            { chord: "G", text: "—", t: 203.78, ct: 204.336 },
            { chord: "Em", text: "—", t: 205.98, ct: 205.984 },
            { chord: "Am", text: "تا آخر", t: 208.0, ct: 208.167 },
          ],
        ],
      },
    ],
    beats: [0.302,0.836,1.416,1.974,2.508,3.065,3.622,4.156,4.714,5.248,5.805,6.339,6.896,7.430,7.988,8.545,9.079,9.636,10.170,10.704,11.262,11.796,12.353,12.887,13.421,13.978,14.536,15.093,15.627,16.161,16.718,17.252,17.810,18.321,18.808,19.273,19.714,20.225,20.782,21.316,21.873,22.407,22.965,23.499,24.056,24.590,25.147,25.681,26.239,26.749,27.330,27.864,28.421,28.955,29.513,30.047,30.604,31.138,31.695,32.229,32.787,33.321,33.878,34.412,34.969,35.480,36.061,36.595,37.152,37.686,38.243,38.777,39.335,39.869,40.426,40.960,41.517,42.051,42.609,43.143,43.700,44.211,44.791,45.325,45.883,46.417,46.974,47.531,48.042,48.599,49.157,49.714,50.248,50.782,51.339,51.873,52.431,52.965,53.522,54.056,54.613,55.147,55.705,56.239,56.796,57.330,57.887,58.421,58.979,59.513,60.070,60.604,61.161,61.695,62.253,62.787,63.344,63.878,64.435,64.969,65.503,66.061,66.618,67.152,67.709,68.220,68.778,69.312,69.869,70.403,70.960,71.494,72.052,72.586,73.143,73.677,74.234,74.791,75.326,75.860,76.417,76.974,77.508,78.042,78.600,79.157,79.691,80.225,80.782,81.316,81.874,82.408,82.965,83.499,84.056,84.614,85.148,85.682,86.239,86.773,87.330,87.864,88.422,88.956,89.513,90.047,90.604,91.138,91.696,92.230,92.787,93.321,93.878,94.412,94.970,95.504,96.061,96.595,97.152,97.686,98.244,98.778,99.335,99.869,100.426,100.960,101.518,102.052,102.609,103.143,103.700,104.234,104.792,105.326,105.883,106.417,106.974,107.508,108.066,108.600,109.157,109.691,110.248,110.782,111.340,111.874,112.431,112.965,113.522,114.056,114.614,115.148,115.705,116.239,116.796,117.330,117.864,118.422,118.979,119.513,120.070,120.604,121.162,121.696,122.230,122.787,123.344,123.878,124.436,124.947,125.457,126.061,126.618,127.152,127.687,128.221,128.778,129.312,129.869,130.403,130.961,131.495,132.052,132.586,133.143,133.700,134.235,134.792,135.326,135.860,136.417,136.951,137.509,138.043,138.600,139.134,139.691,140.225,140.783,141.317,141.874,142.408,142.942,143.523,144.080,144.614,145.148,145.705,146.239,146.773,147.331,147.865,148.422,148.956,149.513,150.047,150.605,151.139,151.696,152.230,152.787,153.321,153.879,154.413,154.970,155.504,156.061,156.595,157.153,157.687,158.244,158.778,159.335,159.869,160.427,160.961,161.518,162.052,162.609,163.143,163.701,164.235,164.792,165.326,165.883,166.417,166.975,167.509,168.066,168.600,169.157,169.668,170.133,170.620,171.085,171.619,172.153,172.710,173.244,173.801,174.335,174.893,175.450,175.984,176.518,177.075,177.633,178.167,178.701,179.258,179.792,180.349,180.883,181.441,181.975,182.532,183.066,183.623,184.157,184.692,185.249,185.783,186.340,186.874,187.431,187.966,188.523,189.057,189.614,190.148,190.705,191.240,191.797,192.331,192.888,193.422,193.980,194.514,195.071,195.628,196.162,196.696,197.254,197.788,198.345,198.879,199.436,199.970,200.528,201.062,201.619,202.153,202.710,203.244,203.778,204.336,204.893,205.427,205.984,206.518,207.076,207.610,208.167,208.678,209.189,209.699,210.210,210.698,211.185],
    downbeats: [0.836,3.065,5.248,7.430,9.636,11.796,13.978,16.161,18.321,20.225,20.782,22.965,25.147,27.330,29.513,31.695,33.878,36.061,38.243,40.426,42.609,44.791,46.974,49.157,51.339,53.522,55.705,57.887,60.070,62.253,64.435,66.618,68.778,70.960,73.143,74.234,76.417,78.600,80.782,82.965,85.148,87.330,89.513,91.696,93.878,96.061,98.244,100.426,102.609,104.792,106.974,109.157,111.340,113.522,115.705,117.864,120.070,122.230,124.436,126.618,128.778,130.961,133.143,135.326,137.509,139.691,141.874,144.080,146.239,148.422,150.605,152.787,154.970,157.153,159.335,160.961,163.143,165.326,167.509,171.085,173.244,175.450,177.633,179.792,181.975,184.157,186.340,188.523,190.705,192.888,195.071,197.254,199.436,201.619,203.778,205.984,208.167,210.210],
    bpb: 4,
    bot: {
      duration: "3:31",
      tempo: 112,
      key: "Am",
      confidence: 64,
      sections: [
        { label: "A", time: "0:00 – 0:18", chords: ["Am", "Dm"] },
        { label: "B", time: "0:18 – 0:49", chords: ["Am", "Em", "Fmaj7", "G"] },
        { label: "C", time: "0:49 – 0:56", chords: ["G", "Am"] },
        { label: "D", time: "0:56 – 1:24", chords: ["Dm", "F", "G", "C/E", "Am"] },
        { label: "E", time: "1:24 – 1:53", chords: ["Am", "Dm", "F", "G", "Em"] },
        { label: "B", time: "1:53 – 2:27", chords: ["Am", "G", "Em", "F"] },
        { label: "C", time: "2:27 – 2:33", chords: ["G", "Am"] },
        { label: "D", time: "2:33 – 3:00", chords: ["Dm", "F", "G", "C/E", "Am"] },
        { label: "A", time: "3:00 – 3:31", chords: ["Am", "Dm", "F", "G", "Em"] },
      ],
    },
  },
{
 slug: 'dehati-shadmehr-aghili',
 "title": "دهاتی",
 "artist": "شادمهر عقیلی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "G#m",
 "difficulty": "متوسط",
 "poster": "posters/dehati.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دهاتی از شادمهر عقیلی در گام G#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "ورس ۱",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "ساده بگم ساده بگم، ساده بگم دهاتیم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "اهل همین نزدیکیا، همسایه‌ی روشنیا، ",
      "t": 2.0
     },
     {
      "chord": "G#m",
      "text": "همخونه‌ی تاریکیا",
      "t": 4.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "ساده بگم ساده بگم، بوی علف می‌ده تنم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "هنوز همون دهاتیم، ",
      "t": 8.0
     },
     {
      "chord": "G#m",
      "text": "با همه شهری شدنم",
      "t": 10.0
     }
    ]
   ]
  },
  {
   "label": "ورس ۲",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "باغ غریب ده من، گلای زینتی نداشت",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "اسب نجیب ده من، نعلای قیمتی نداشت",
      "t": 14.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "اما همون چار تا دیوار، ",
      "t": 16.0
     },
     {
      "chord": "G#m",
      "text": "با بوی خوب کاهگلش",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "اما همون چند تا خونه، ",
      "t": 20.0
     },
     {
      "chord": "D#m",
      "text": "با مردم ساده‌دلش",
      "t": 22.0
     }
    ]
   ]
  },
  {
   "label": "کراس",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "برای من که عکسمو، ",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "مدتیه تو آب چشمه ندیدم",
      "t": 26.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "برای من که ",
      "t": 28.0
     },
     {
      "chord": "D#m",
      "text": "شهریم، از اون هوا دل بریدم",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "بریج",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "دنیایی که دیدن اون، ",
      "t": 32.0
     },
     {
      "chord": "F#",
      "text": "اگرچه مثل قدیما",
      "t": 34.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "راه درازی نداره",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "اما می‌دونم که دیگه، ",
      "t": 38.0
     },
     {
      "chord": "F#",
      "text": "دنیای خوب سادگی",
      "t": 40.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "به من نیازی نداره",
      "t": 42.0
     }
    ]
   ]
  }
 ],
 "tempo": 120
},
{
 slug: 'taghdir-shadmehr-aghili',
 "title": "تقدیر",
 "artist": "شادمهر عقیلی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/taghdir.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ تقدیر از شادمهر عقیلی در گام Cm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "ورس ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "باید تو رو پیدا کنم، ",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "شاید هنوزم ",
      "t": 2.0
     },
     {
      "chord": "Ab",
      "text": "دیر نیست",
      "t": 4.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تو ساده دل کندی ولی، ",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "تقدیر بی‌تقصیر نیست",
      "t": 8.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "با اینکه بی‌تاب منی، ",
      "t": 10.0
     },
     {
      "chord": "Bb",
      "text": "بازم منو ",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "خط می‌زنی",
      "t": 14.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "باید تو رو پیدا کنم، ",
      "t": 16.0
     },
     {
      "chord": "Eb",
      "text": "تو با خودت هم دشمنی",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "ورس ۲",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "کی با یه جمله مثل من، ",
      "t": 20.0
     },
     {
      "chord": "Gm",
      "text": "می‌تونه آرومت کنه",
      "t": 22.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اون لحظه‌های آخر، ",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "از رفتن پشیمونت کنه",
      "t": 26.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دلگیرم از این شهر سرد، ",
      "t": 28.0
     },
     {
      "chord": "Gm",
      "text": "این کوچه‌های بی‌عبور",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "وقتی به من فکر می‌کنی، ",
      "t": 32.0
     },
     {
      "chord": "Gm",
      "text": "حس می‌کنم از راه دور",
      "t": 34.0
     }
    ]
   ]
  },
  {
   "label": "کراس",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "آخر یه شب، ",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "این گریه‌ها سوی چشامو می‌بره",
      "t": 38.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "عطرت داره از پیرهنی، ",
      "t": 40.0
     },
     {
      "chord": "Ab",
      "text": "که جا گذاشتی می‌پره",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "باید تو رو پیدا کنم، ",
      "t": 44.0
     },
     {
      "chord": "Bb",
      "text": "هر روز تنهاتر نشی",
      "t": 46.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "راضی به با من بودنت، ",
      "t": 48.0
     },
     {
      "chord": "Ab",
      "text": "حتی از این کمتر نشی",
      "t": 50.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "پیدات کنم، ",
      "t": 52.0
     },
     {
      "chord": "Bb",
      "text": "حتی اگه ",
      "t": 54.0
     },
     {
      "chord": "Ab",
      "text": "پروازمو پرپر کنی",
      "t": 56.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "محکم بگیرم دستتو، ",
      "t": 58.0
     },
     {
      "chord": "Ab",
      "text": "احساسمو باور کنی",
      "t": 60.0
     }
    ]
   ]
  }
 ],
 "tempo": 114
},
{
 slug: 'adat-shadmehr-aghili',
 "title": "عادت",
 "artist": "شادمهر عقیلی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/adat.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عادت از شادمهر عقیلی در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "ورس ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "آغوشتو به غیر من، ",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "به روی هیشکی ",
      "t": 2.0
     },
     {
      "chord": "Bb",
      "text": "وا نکن",
      "t": 4.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "منو از این دلخوشی و ",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "آرامشم، ",
      "t": 8.0
     },
     {
      "chord": "Gm",
      "text": "جدا نکن",
      "t": 10.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "من برای با تو بودن، ",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "پر عشق و خواهشم",
      "t": 14.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "واسه بودن کنارت، ",
      "t": 16.0
     },
     {
      "chord": "Bb",
      "text": "تو بگو ",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "به هر کجا ",
      "t": 20.0
     },
     {
      "chord": "F",
      "text": "پر می‌کشم",
      "t": 22.0
     }
    ]
   ]
  },
  {
   "label": "کراس",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "منو تو آغوشت بگیر، ",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "آغوش تو مقدسه",
      "t": 26.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بوسیدنت برای من، ",
      "t": 28.0
     },
     {
      "chord": "Gm",
      "text": "تولد یک نفسه",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "چشمای مهربون تو، ",
      "t": 32.0
     },
     {
      "chord": "Am",
      "text": "منو به آتیش می‌کشه",
      "t": 34.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نوازش دستای تو، ",
      "t": 36.0
     },
     {
      "chord": "Gm",
      "text": "عادت ترکم نمی‌شه",
      "t": 38.0
     }
    ]
   ]
  },
  {
   "label": "ورس ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "فقط تو آغوش خودم، ",
      "t": 40.0
     },
     {
      "chord": "C",
      "text": "دغدغه‌هاتو ",
      "t": 42.0
     },
     {
      "chord": "Bb",
      "text": "جا بذار",
      "t": 44.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "به پای عشق من بمون، ",
      "t": 46.0
     },
     {
      "chord": "Bb",
      "text": "هیچ‌کسو جای من نیار",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "مهر لباتو رو تن و، ",
      "t": 50.0
     },
     {
      "chord": "Gm",
      "text": "روی لب کسی نزن",
      "t": 52.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "فقط به من بوسه بزن، ",
      "t": 54.0
     },
     {
      "chord": "Gm",
      "text": "به روح و جسم و تن من",
      "t": 56.0
     }
    ]
   ]
  }
 ],
 "tempo": 72
},
{
 slug: 'nashkan-delamo-mohsen-yeganeh',
 "title": "نشکن دلمو",
 "artist": "محسن یگانه",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/nashkan-delamo.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نشکن دلمو از محسن یگانه در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "ورس",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "سرگرمی تو شده بازی با این دل غمگین و خستم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "یادت نمیاد اون همه قول و قرارایی که با تو بستم",
      "t": 2.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "با این همه ظلم تو ببین باز چجوری",
      "t": 4.0
     },
     {
      "chord": "G",
      "text": "پای این همه قول و قرار من نشستم",
      "t": 6.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "نشکن دلمو به خدا آهم میگیره دامنتو عاقبت یه روز",
      "t": 8.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "نگو بی خبری نگو نمیدونی دلم پر از یه نفرین سینه سوز",
      "t": 10.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "نگو بی خبری نگو",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "نمیدونی وقتی که نیستی گریه شده کار",
      "t": 14.0
     },
     {
      "chord": "F#m",
      "text": "این دل عاشق شب و روز",
      "t": 16.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دیوونه نکن دلمو آهم میگیره دامنتو عاقبت یه روز",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 slug: 'sokoot-mohsen-yeganeh',
 "title": "سکوت",
 "artist": "محسن یگانه",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "A#m",
 "difficulty": "متوسط",
 "poster": "posters/sokoot.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ سکوت از محسن یگانه در گام A#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "ورس ۱",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "روزای سخت نبودن با تو",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "خلا امیدو تجربه کردم",
      "t": 2.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "داغ دلم که بی تو تازه میشد",
      "t": 4.0
     },
     {
      "chord": "G#m",
      "text": "همنفسم شد سایه سردم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "تورو میدیدم از اونور ابرا",
      "t": 8.0
     },
     {
      "chord": "A#m",
      "text": "که میخوای سرسری از من رد شی",
      "t": 10.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "آسمونو بی تو خط خطی کردم",
      "t": 12.0
     },
     {
      "chord": "G#",
      "text": "چه جوری میتونی اینقده بد شی",
      "t": 14.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "سکوت قلبتو بشکن و برگرد",
      "t": 16.0
     },
     {
      "chord": "G#",
      "text": "نذار این فاصله بیشتر از این شه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "نمیخوام مثل گذشته که رفتی",
      "t": 20.0
     },
     {
      "chord": "F",
      "text": "دوباره آخر قصه همین شه",
      "t": 22.0
     }
    ]
   ]
  },
  {
   "label": "ورس ۲",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "روزای سخت نبودن با تو",
      "t": 24.0
     },
     {
      "chord": "B",
      "text": "دور نبودنتو خط کشیدم",
      "t": 26.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "تازه میفهمم اشتباهم این بود",
      "t": 28.0
     },
     {
      "chord": "B",
      "text": "چهره ی عشقمو غلط کشیدم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "عشق تو دار و ندار دلم بود",
      "t": 32.0
     },
     {
      "chord": "B",
      "text": "اومدی دار و ندارمو بردی",
      "t": 34.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "بیا سکوتتو بشکن و برگرد",
      "t": 36.0
     },
     {
      "chord": "G#",
      "text": "که هنوزم تو دل من نمردی",
      "t": 38.0
     }
    ]
   ]
  }
 ]
},
{
 slug: 'behet-ghol-midam-mohsen-yeganeh',
 "title": "بهت قول میدم",
 "artist": "محسن یگانه",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "difficulty": "متوسط",
 "poster": "posters/behet-ghol-midam.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بهت قول میدم از محسن یگانه در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "ورس ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "خودت میخوای بری خاطره شی اما دلت میسوزه",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "تظاهر میکنی عاشقمی این بازی هر روزه",
      "t": 2.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "نترس آدم دم رفتن همش دلشوره میگیره",
      "t": 4.0
     },
     {
      "chord": "G#",
      "text": "دو روز بگذره این دلشوره‌ها از خاطرت میره",
      "t": 6.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "بهت قول میدم سخت نیست لااقل برای تو",
      "t": 8.0
     },
     {
      "chord": "B",
      "text": "راحت باش دورم از تو و دنیای تو",
      "t": 10.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "راحت باش هیچ کس نمیاد جای تو",
      "t": 12.0
     },
     {
      "chord": "G#",
      "text": "دلشوره دارم من واسه فردای تو",
      "t": 14.0
     }
    ]
   ]
  },
  {
   "label": "ورس ۲",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "از عشق هر چیزی که میشناسمو از من گرفتی تو",
      "t": 16.0
     },
     {
      "chord": "B",
      "text": "تو باقی مونده ی احساسمو از من گرفتی و",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "میخوای من باشی و یادت بره مایی وجود داره",
      "t": 20.0
     },
     {
      "chord": "G#",
      "text": "خودت آماده ی رفتنی و ترست نمیذاره",
      "t": 22.0
     }
    ]
   ]
  },
  {
   "label": "پل",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "اصلاً نترس راحت برو بی من",
      "t": 24.0
     },
     {
      "chord": "B",
      "text": "هیچکی به جز تو منو یادش نیست",
      "t": 26.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "فکر کردی کی از من خبر داره",
      "t": 28.0
     },
     {
      "chord": "G#",
      "text": "راحت برو هیچکی حواسش نیست",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "مسیرمون با هم یکی بود",
      "t": 32.0
     },
     {
      "chord": "B",
      "text": "ولی مقصد جدا",
      "t": 34.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "دل بی اون پره غم",
      "t": 36.0
     },
     {
      "chord": "G#",
      "text": "پره بغضم خدا",
      "t": 38.0
     }
    ]
   ]
  }
 ]
},
{
 slug: 'man-amadeh-am-googoosh',
 "title": "من آمده‌ام",
 "artist": "گوگوش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/man-amadeh-am.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ من آمده‌ام از گوگوش در گام F#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "من آمده‌ام وای وای، ",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "من آمده‌ام، ",
      "t": 2.0
     },
     {
      "chord": "C#m6",
      "text": "عشق فریاد کند",
      "t": 4.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "من آمده‌ام که ناز ",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "بنیاد ",
      "t": 8.0
     },
     {
      "chord": "C#m",
      "text": "کند، ",
      "t": 10.0
     },
     {
      "chord": "F#m",
      "text": "من آمده‌ام وای",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "E",
      "text": "ای دلبر من الهی ",
      "t": 14.0
     },
     {
      "chord": "B",
      "text": "صد ساله ",
      "t": 16.0
     },
     {
      "chord": "E",
      "text": "شوی، در پهلوی ما نشسته ",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "همسایه ",
      "t": 20.0
     },
     {
      "chord": "E",
      "text": "شوی",
      "t": 22.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "همسایه شوی که دست به ما ",
      "t": 24.0
     },
     {
      "chord": "B",
      "text": "سایه ",
      "t": 26.0
     },
     {
      "chord": "E",
      "text": "کنی، شاید که نصیب من ",
      "t": 28.0
     },
     {
      "chord": "B",
      "text": "بیچاره ",
      "t": 30.0
     },
     {
      "chord": "E",
      "text": "شوی",
      "t": 32.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "E",
      "text": "عشق آمد و خیمه زد به ",
      "t": 34.0
     },
     {
      "chord": "B",
      "text": "صحرای ",
      "t": 36.0
     },
     {
      "chord": "E",
      "text": "دلم، زنجیر وفا فکنده در ",
      "t": 38.0
     },
     {
      "chord": "B",
      "text": "پای ",
      "t": 40.0
     },
     {
      "chord": "E",
      "text": "دلم",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "عشق اگر به فریاد دل ما ",
      "t": 44.0
     },
     {
      "chord": "B",
      "text": "نرسد، ",
      "t": 46.0
     },
     {
      "chord": "E",
      "text": "ای وای دلم وای دلم ",
      "t": 48.0
     },
     {
      "chord": "B",
      "text": "وای ",
      "t": 50.0
     },
     {
      "chord": "E",
      "text": "دلم",
      "t": 52.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "E",
      "text": "بیا که برویم از این ",
      "t": 54.0
     },
     {
      "chord": "B",
      "text": "ولایت ",
      "t": 56.0
     },
     {
      "chord": "E",
      "text": "من و تو، تو دست منو بگیر و ",
      "t": 58.0
     },
     {
      "chord": "B",
      "text": "من دامن ",
      "t": 60.0
     },
     {
      "chord": "E",
      "text": "تو",
      "t": 62.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "جایی برسیم که هر دو ",
      "t": 64.0
     },
     {
      "chord": "B",
      "text": "بیمار ",
      "t": 66.0
     },
     {
      "chord": "E",
      "text": "شویم، تو از غم بی‌کسی و ",
      "t": 68.0
     },
     {
      "chord": "B",
      "text": "من از غم ",
      "t": 70.0
     },
     {
      "chord": "E",
      "text": "تو",
      "t": 72.0
     }
    ]
   ]
  }
 ]
},
{
 slug: 'do-panjereh-googoosh',
 "title": "دو پنجره",
 "artist": "گوگوش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "difficulty": "متوسط",
 "poster": "posters/do-panjereh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دو پنجره از گوگوش در گام Gm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "توی یک دیوار سنگی، ",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "دو تا پنجره ",
      "t": 2.0
     },
     {
      "chord": "Eb",
      "text": "اسیرن، دو تا خسته دو تا تنها، ",
      "t": 4.0
     },
     {
      "chord": "Cm",
      "text": "یکیشون تو ",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "یکیشون ",
      "t": 8.0
     },
     {
      "chord": "Gm",
      "text": "من",
      "t": 10.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دیوار از سنگ سیاهه، ",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "سنگ سرد و سخت ",
      "t": 14.0
     },
     {
      "chord": "Eb",
      "text": "خارا، زده قفل بی‌صدایی ",
      "t": 16.0
     },
     {
      "chord": "Cm",
      "text": "به لبای خسته‌ی ",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "ما",
      "t": 20.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نمی‌تونیم ",
      "t": 22.0
     },
     {
      "chord": "Gm",
      "text": "که بجنبیم، زیر سنگینی ",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "دیوار، همه‌ی عشق من و ",
      "t": 26.0
     },
     {
      "chord": "Gm",
      "text": "تو، قصه هست ",
      "t": 28.0
     },
     {
      "chord": "Eb",
      "text": "قصه‌ی ",
      "t": 30.0
     },
     {
      "chord": "D",
      "text": "دیوار",
      "t": 32.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "همیشه فاصله بوده، ",
      "t": 34.0
     },
     {
      "chord": "Eb",
      "text": "بین دستای من و ",
      "t": 36.0
     },
     {
      "chord": "F",
      "text": "تو، با همین تلخی گذشته، ",
      "t": 38.0
     },
     {
      "chord": "Eb",
      "text": "شب و ",
      "t": 40.0
     },
     {
      "chord": "Cm",
      "text": "روزای ",
      "t": 42.0
     },
     {
      "chord": "F",
      "text": "من و ",
      "t": 44.0
     },
     {
      "chord": "Gm",
      "text": "تو",
      "t": 46.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "راه دوری بین ما نیست، ",
      "t": 48.0
     },
     {
      "chord": "Eb",
      "text": "اما باز اینم ",
      "t": 50.0
     },
     {
      "chord": "F",
      "text": "زیاده، تنها پیوند من و ",
      "t": 52.0
     },
     {
      "chord": "Eb",
      "text": "تو، دست ",
      "t": 54.0
     },
     {
      "chord": "Cm",
      "text": "مهربون ",
      "t": 56.0
     },
     {
      "chord": "Gm",
      "text": "باده",
      "t": 58.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "ما باید ",
      "t": 60.0
     },
     {
      "chord": "Gm",
      "text": "اسیر بمونیم، زنده هستیم تا ",
      "t": 62.0
     },
     {
      "chord": "Cm",
      "text": "اسیریم، واسه ما رهایی ",
      "t": 64.0
     },
     {
      "chord": "Gm",
      "text": "مرگه، تا رها ",
      "t": 66.0
     },
     {
      "chord": "Eb",
      "text": "بشیم ",
      "t": 68.0
     },
     {
      "chord": "D",
      "text": "می‌میریم",
      "t": 70.0
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "کاشکی این ",
      "t": 72.0
     },
     {
      "chord": "Eb",
      "text": "دیوار خراب شه، ",
      "t": 74.0
     },
     {
      "chord": "Gm",
      "text": "من و تو ",
      "t": 76.0
     },
     {
      "chord": "Eb",
      "text": "با هم ",
      "t": 78.0
     },
     {
      "chord": "Gm",
      "text": "بمیریم، توی یک ",
      "t": 80.0
     },
     {
      "chord": "Cm",
      "text": "دنیای ",
      "t": 82.0
     },
     {
      "chord": "F",
      "text": "دیگه، دستای همو ",
      "t": 84.0
     },
     {
      "chord": "D",
      "text": "بگیریم",
      "t": 86.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "شاید ",
      "t": 88.0
     },
     {
      "chord": "Eb",
      "text": "اونجا توی دل‌ها، ",
      "t": 90.0
     },
     {
      "chord": "Gm",
      "text": "درد ",
      "t": 92.0
     },
     {
      "chord": "Eb",
      "text": "بیزاری ",
      "t": 94.0
     },
     {
      "chord": "Gm",
      "text": "نباشه، میون ",
      "t": 96.0
     },
     {
      "chord": "Cm",
      "text": "پنجره‌هاشون، ",
      "t": 98.0
     },
     {
      "chord": "F",
      "text": "دیگه دیواری ",
      "t": 100.0
     },
     {
      "chord": "Gm",
      "text": "نباشه",
      "t": 102.0
     }
    ]
   ]
  }
 ]
},
{
 slug: 'pol-googoosh',
 "title": "پل",
 "artist": "گوگوش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/pol.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ پل از گوگوش در گام F#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "برای خواب ",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "معصومانه‌ی ",
      "t": 2.0
     },
     {
      "chord": "F#m",
      "text": "عشق، ",
      "t": 4.0
     },
     {
      "chord": "Bm",
      "text": "کمک کن بستری ",
      "t": 6.0
     },
     {
      "chord": "C#7",
      "text": "از گل ",
      "t": 8.0
     },
     {
      "chord": "F#m",
      "text": "بسازیم",
      "t": 10.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "برای کوچ ",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "شب‌هنگام ",
      "t": 14.0
     },
     {
      "chord": "F#m",
      "text": "وحشت، ",
      "t": 16.0
     },
     {
      "chord": "Bm",
      "text": "کمک کن با تن هم ",
      "t": 18.0
     },
     {
      "chord": "C#7",
      "text": "پل ",
      "t": 20.0
     },
     {
      "chord": "F#m",
      "text": "بسازیم",
      "t": 22.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "کمک کن سایه‌بونی از ",
      "t": 24.0
     },
     {
      "chord": "E",
      "text": "ترانه، ",
      "t": 26.0
     },
     {
      "chord": "F#m",
      "text": "برای خواب ابریشم بسازیم",
      "t": 28.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "کمک کن با کلام ",
      "t": 30.0
     },
     {
      "chord": "E",
      "text": "عاشقانه، ",
      "t": 32.0
     },
     {
      "chord": "F#m",
      "text": "برای زخم شب مرهم بسازیم",
      "t": 34.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "بذار قسمت کنیم تنهایی‌مونو، ",
      "t": 36.0
     },
     {
      "chord": "E7",
      "text": "میون سفره‌ی شب ",
      "t": 38.0
     },
     {
      "chord": "A",
      "text": "تو با من",
      "t": 40.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "بذار بین من و تو، دستای ",
      "t": 42.0
     },
     {
      "chord": "Bm",
      "text": "ما، پلی باشه واسه ",
      "t": 44.0
     },
     {
      "chord": "C#7",
      "text": "از خود ",
      "t": 46.0
     },
     {
      "chord": "F#m",
      "text": "گذشتن",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "تو رو می‌شناسم ای ",
      "t": 50.0
     },
     {
      "chord": "Bm",
      "text": "شبگرد ",
      "t": 52.0
     },
     {
      "chord": "F#m",
      "text": "عاشق، ",
      "t": 54.0
     },
     {
      "chord": "Bm",
      "text": "تو با اسم شب من ",
      "t": 56.0
     },
     {
      "chord": "C#7",
      "text": "آشنایی",
      "t": 58.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "از اندوه تو و ",
      "t": 60.0
     },
     {
      "chord": "Bm",
      "text": "چشم تو ",
      "t": 62.0
     },
     {
      "chord": "F#m",
      "text": "پیداست، ",
      "t": 64.0
     },
     {
      "chord": "Bm",
      "text": "که از ایل و تبار ",
      "t": 66.0
     },
     {
      "chord": "C#7",
      "text": "عاشقایی",
      "t": 68.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "تو رو می‌شناسم ای سر در ",
      "t": 70.0
     },
     {
      "chord": "E",
      "text": "گریبون، ",
      "t": 72.0
     },
     {
      "chord": "F#m",
      "text": "غریبگی نکن با هق‌هق من",
      "t": 74.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "تن شکستتو بسپار به دستِ ",
      "t": 76.0
     },
     {
      "chord": "E",
      "text": "نوازش‌های دست عاشق ",
      "t": 78.0
     },
     {
      "chord": "F#m",
      "text": "من",
      "t": 80.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "به دنبال کدوم حرف و ",
      "t": 82.0
     },
     {
      "chord": "C#7",
      "text": "کلامی، ",
      "t": 84.0
     },
     {
      "chord": "F#m",
      "text": "سکوتت گفتنِ تمام حرفاست",
      "t": 86.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "تو رو از طپش قلبت ",
      "t": 88.0
     },
     {
      "chord": "C#7",
      "text": "شناختم، ",
      "t": 90.0
     },
     {
      "chord": "F#m",
      "text": "تو قلبت قلب عاشق‌های دنیاست",
      "t": 92.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "تو با تن‌پوشی از گلبرگ و ",
      "t": 94.0
     },
     {
      "chord": "C#7",
      "text": "بوسه، ",
      "t": 96.0
     },
     {
      "chord": "F#m",
      "text": "منو به جشن نور و آینه بردی",
      "t": 98.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "چرا از سایه‌های شب ",
      "t": 100.0
     },
     {
      "chord": "C#7",
      "text": "بترسم، ",
      "t": 102.0
     },
     {
      "chord": "F#m",
      "text": "تو خورشیدو به دست من سپردی",
      "t": 104.0
     }
    ]
   ]
  },
  {
   "label": "بند ۴",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "کمک کن ",
      "t": 106.0
     },
     {
      "chord": "Bm",
      "text": "جاده‌های ",
      "t": 108.0
     },
     {
      "chord": "F#m",
      "text": "مه‌گرفته، ",
      "t": 110.0
     },
     {
      "chord": "Bm",
      "text": "من مسافرو ",
      "t": 112.0
     },
     {
      "chord": "C#7",
      "text": "از تو ",
      "t": 114.0
     },
     {
      "chord": "F#m",
      "text": "نگیرن",
      "t": 116.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "کمک کن تا ",
      "t": 118.0
     },
     {
      "chord": "Bm",
      "text": "کبوترهای ",
      "t": 120.0
     },
     {
      "chord": "F#m",
      "text": "خسته، ",
      "t": 122.0
     },
     {
      "chord": "Bm",
      "text": "روی یخ‌بستگی ",
      "t": 124.0
     },
     {
      "chord": "C#7",
      "text": "شاخه نمیرن",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "کمک کن از مسافرهای ",
      "t": 128.0
     },
     {
      "chord": "E",
      "text": "عاشق، ",
      "t": 130.0
     },
     {
      "chord": "F#m",
      "text": "سراغ مهربونی رو بگیریم",
      "t": 132.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "کمک کن تا برای هم ",
      "t": 134.0
     },
     {
      "chord": "E",
      "text": "بمونیم، ",
      "t": 136.0
     },
     {
      "chord": "F#m",
      "text": "کمک کن تا برای هم بمیریم",
      "t": 138.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "gol-e-baroon-zadeh-dariush",
 "title": "گل بارون‌زده",
 "artist": "داریوش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/gol-e-baroon-zadeh-dariush.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ گل بارون‌زده از داریوش در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "گل بارون‌زده‌ی من، ",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "گل یاس نازنینم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "می‌شکنم، پژمرده می‌شم، ",
      "t": 6.0
     },
     {
      "chord": "E",
      "text": "نذار اشکاتو ",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "ببینم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تا همیشه تو رو داشتن، ",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "داشتنت تمام دنیاست",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "از تو و اسم",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "تو گفتن،",
      "t": 24.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "بهترین همه‌ی ",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "حرفاست",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "با تو، با تو",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "اگه باشم،",
      "t": 36.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "وحشت از مردن ندارم",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "لحظه‌هام پر می‌شه از تو، ",
      "t": 42.0
     },
     {
      "chord": "E",
      "text": "وقت غم خوردن ",
      "t": 45.0
     },
     {
      "chord": "Am",
      "text": "ندارم",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "ای غزلواره‌ی دلتنگ، که ",
      "t": 51.0
     },
     {
      "chord": "E",
      "text": "همه تنت کلامه",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "هنوزم با گل گونه‌ت، ",
      "t": 57.0
     },
     {
      "chord": "E",
      "text": "شرم اولین ",
      "t": 60.0
     },
     {
      "chord": "Am",
      "text": "سلامه",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ای تو جاری توی شعرم، ",
      "t": 66.0
     },
     {
      "chord": "Am",
      "text": "مثل عشق و خون",
      "t": 69.0
     },
     {
      "chord": "Am",
      "text": "و حسرت",
      "t": 72.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "دفتر شعر من از تو، ",
      "t": 75.0
     },
     {
      "chord": "E",
      "text": "سبد خاطره‌هامه",
      "t": 78.0
     }
    ]
   ]
  },
  {
   "label": "پل",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "ای گل شکسته‌ساقه، ",
      "t": 81.0
     },
     {
      "chord": "E",
      "text": "گل پرپر",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "که به یاد هجرت ",
      "t": 87.0
     },
     {
      "chord": "E",
      "text": "پرنده‌هایی",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "توی یأس مبهم چشمات ",
      "t": 93.0
     },
     {
      "chord": "Am",
      "text": "می‌بینم",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "که به فکر یه",
      "t": 99.0
     },
     {
      "chord": "Dm",
      "text": "سفر به",
      "t": 102.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "انتهایی",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "سر به زیر، دل‌شکسته، ",
      "t": 108.0
     },
     {
      "chord": "E",
      "text": "نازنینم",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "اگه ساده‌ست واسه‌ی تو ",
      "t": 114.0
     },
     {
      "chord": "E",
      "text": "گذشتن از من",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "مرثیه سر کن ",
      "t": 120.0
     },
     {
      "chord": "Am",
      "text": "برای رفتن من",
      "t": 123.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "آخه مرگه واسه‌ی من از ",
      "t": 126.0
     },
     {
      "chord": "E",
      "text": "تو",
      "t": 129.0
     },
     {
      "chord": "Am",
      "text": "گذشتن",
      "t": 132.0
     }
    ]
   ]
  },
  {
   "label": "بند پایانی",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "گل بارون‌زده‌ی من، ",
      "t": 135.0
     },
     {
      "chord": "E",
      "text": "اگه دلتنگم و خسته",
      "t": 138.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "اگه کوچیدن طوفان، ",
      "t": 141.0
     },
     {
      "chord": "E",
      "text": "ساقه‌ی منم ",
      "t": 144.0
     },
     {
      "chord": "Am",
      "text": "شکسته",
      "t": 147.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "می‌تونم خستگیاتو از ",
      "t": 150.0
     },
     {
      "chord": "Am",
      "text": "تن پاکت بگیرم",
      "t": 153.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "می‌تونم برای خوبیت، ",
      "t": 156.0
     },
     {
      "chord": "E",
      "text": "واسه‌ی سادگیت ",
      "t": 159.0
     },
     {
      "chord": "Am",
      "text": "بمیرم",
      "t": 162.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "booy-e-gandom-dariush",
 "title": "بوی گندم",
 "artist": "داریوش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/booy-e-gandom-dariush.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بوی گندم از داریوش در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بوی گندم ",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "مال من، ",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "هر چی که دارم",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "مال تو",
      "t": 9.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "یه وجب خاک ",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "مال من، ",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "هر چی می‌کارم مال تو",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "اهل طاعونی این ",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "قبیله‌ی مشرقی‌ام",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "تویی این مسافر شیشه‌ای ",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "شهر فرنگ",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "پوستم از جنس شبه، ",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "پوست تو از مخمل سرخ",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "رختم از تاوله، ",
      "t": 39.0
     },
     {
      "chord": "Dm",
      "text": "تن‌پوش تو از پوست پلنگ",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "تو به فکر جنگل",
      "t": 45.0
     },
     {
      "chord": "Gm",
      "text": "آهن و",
      "t": 48.0,
      "carry": true
     },
     {
      "chord": "Dm",
      "text": "آسمون‌خراش",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "من به فکر یه اتاق ",
      "t": 54.0
     },
     {
      "chord": "C",
      "text": "اندازه‌ی تو واسه‌ی خواب",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تن من خاک منه، ",
      "t": 60.0
     },
     {
      "chord": "Dm",
      "text": "ساقه‌ی گندم تن تو",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تن ما تشنه‌ترین، ",
      "t": 66.0
     },
     {
      "chord": "Dm",
      "text": "تشنه‌ی یک قطره‌ی آب",
      "t": 69.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "شهر تو شهر فرنگ، ",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "آدماش ترمه‌قبا",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "شهر من شهر دعا، ",
      "t": 78.0
     },
     {
      "chord": "C",
      "text": "همه گنبداش طلا",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تن تو مثل تبر، ",
      "t": 84.0
     },
     {
      "chord": "Dm",
      "text": "تن من ریشه‌ی سخت",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "طپش عکس یه قلب ",
      "t": 90.0
     },
     {
      "chord": "Dm",
      "text": "مونده اما رو درخت",
      "t": 93.0
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "نباید مرثیه‌گو باشم ",
      "t": 96.0
     },
     {
      "chord": "Dm",
      "text": "واسه‌ی خاک تنم",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "تو آخه مسافری، ",
      "t": 102.0
     },
     {
      "chord": "C",
      "text": "خون رگ اینجا منم",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "حالا با هر کی",
      "t": 108.0
     },
     {
      "chord": "Gm",
      "text": "که هست،",
      "t": 111.0,
      "carry": true
     },
     {
      "chord": "Dm",
      "text": "هر کی که نیست",
      "t": 114.0
     },
     {
      "chord": "Dm",
      "text": "داد می‌زنم",
      "t": 117.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بوی گندم ",
      "t": 120.0
     },
     {
      "chord": "Gm",
      "text": "مال من، ",
      "t": 123.0
     },
     {
      "chord": "Dm",
      "text": "هر چی که دارم",
      "t": 126.0
     },
     {
      "chord": "Dm",
      "text": "مال من",
      "t": 129.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "یه وجب خاک ",
      "t": 132.0
     },
     {
      "chord": "Gm",
      "text": "مال من، ",
      "t": 135.0
     },
     {
      "chord": "Dm",
      "text": "هر چی می‌کارم مال من",
      "t": 138.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "cheshm-e-man-dariush",
 "title": "چشم من",
 "artist": "داریوش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/cheshm-e-man-dariush.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ چشم من از داریوش در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "چشم من بیا منو ",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "یاری بکن",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "گونه‌هام خشکیده شد، ",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "کاری ",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "بکن",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "غیر گریه مگه ",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "کاری می‌شه کرد",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "کاری از ما نمیاد، ",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "زاری ",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "بکن",
      "t": 27.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "اون که رفته دیگه ",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "هیچ‌وقت ",
      "t": 33.0
     },
     {
      "chord": "Bm",
      "text": "نمیاد",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "تا قیامت ",
      "t": 39.0
     },
     {
      "chord": "A",
      "text": "دل من ",
      "t": 42.0
     },
     {
      "chord": "Bm",
      "text": "گریه می‌خواد",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "هر چی دریا رو زمین ",
      "t": 48.0
     },
     {
      "chord": "Em",
      "text": "داره خدا",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "با تموم ",
      "t": 54.0
     },
     {
      "chord": "D",
      "text": "ابرای ",
      "t": 57.0
     },
     {
      "chord": "F#",
      "text": "آسمونا",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "کاشکی می‌داد همه رو به ",
      "t": 63.0
     },
     {
      "chord": "Em",
      "text": "چشم من",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "تا چشمام به حال من ",
      "t": 69.0
     },
     {
      "chord": "D",
      "text": "گریه ",
      "t": 72.0
     },
     {
      "chord": "F#",
      "text": "کنن",
      "t": 75.0
     }
    ]
   ]
  },
  {
   "label": "پل ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "قصه‌ی گذشته‌های ",
      "t": 78.0
     },
     {
      "chord": "G",
      "text": "خوب من",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "خیلی زود مثل یه خواب ",
      "t": 84.0
     },
     {
      "chord": "A",
      "text": "تموم شدن",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "حالا باید سر رو ",
      "t": 90.0
     },
     {
      "chord": "G",
      "text": "زانوم بذارم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تا قیامت ",
      "t": 96.0
     },
     {
      "chord": "A",
      "text": "اشک حسرت ببارم",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دل هیشکی مثل من ",
      "t": 102.0
     },
     {
      "chord": "G",
      "text": "غم نداره",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "مثل من غربت و ",
      "t": 108.0
     },
     {
      "chord": "A",
      "text": "ماتم نداره",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "حالا که گریه ",
      "t": 114.0
     },
     {
      "chord": "G",
      "text": "دوای دردمه",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "چرا چشمام ",
      "t": 120.0
     },
     {
      "chord": "A",
      "text": "اشکشو کم میاره",
      "t": 123.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "خورشید روشن ما رو ",
      "t": 126.0
     },
     {
      "chord": "Em",
      "text": "دزدیدن",
      "t": 129.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "زیر اون ",
      "t": 132.0
     },
     {
      "chord": "D",
      "text": "ابرای سنگین ",
      "t": 135.0
     },
     {
      "chord": "F#",
      "text": "کشیدن",
      "t": 138.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "همه‌جا رنگ سیاه ",
      "t": 141.0
     },
     {
      "chord": "Em",
      "text": "ماتمه",
      "t": 144.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "فرصت موندنمون ",
      "t": 147.0
     },
     {
      "chord": "D",
      "text": "خیلی ",
      "t": 150.0
     },
     {
      "chord": "F#",
      "text": "کمه",
      "t": 153.0
     }
    ]
   ]
  },
  {
   "label": "پل ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "سرنوشت چشاش کوره، ",
      "t": 156.0
     },
     {
      "chord": "G",
      "text": "نمی‌بینه",
      "t": 159.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "زخم خنجرش می‌مونه ",
      "t": 162.0
     },
     {
      "chord": "A",
      "text": "تو سینه",
      "t": 165.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "لب بسته، ",
      "t": 168.0
     },
     {
      "chord": "G",
      "text": "سینه‌ی غرق به خون",
      "t": 171.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "قصه‌ی موندن آدم ",
      "t": 174.0
     },
     {
      "chord": "A",
      "text": "همینه",
      "t": 177.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "khalij-e-fars-ebi",
 "title": "خلیج فارس",
 "artist": "ابی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/khalij-e-fars-ebi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خلیج فارس از ابی در گام Cm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "با هر نگاه ",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "بر آسمان این خاک",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "هزار بوسه ",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "می‌زنم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نفسم را از رود",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "سپید و",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "Ab",
      "text": "آسمان خزر و ",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "خلیج همیشگی فارس ",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "می‌گیرم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "من نگاهم از تنب",
      "t": 27.0
     },
     {
      "chord": "Fm",
      "text": "کوچک و",
      "t": 30.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "بزرگ و ",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "ابوموسی ",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "نور ",
      "t": 39.0
     },
     {
      "chord": "Cm",
      "text": "می‌گیرد",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "من عشقم را در ",
      "t": 45.0
     },
     {
      "chord": "Cm",
      "text": "کوه گواتر",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "در سرخس و ",
      "t": 51.0
     },
     {
      "chord": "Bb",
      "text": "خرمشهر",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "به زبان مادری ",
      "t": 57.0
     },
     {
      "chord": "Gm",
      "text": "فریاد خواهم ",
      "t": 60.0
     },
     {
      "chord": "Cm",
      "text": "زد",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (مصرع پایانی بند ۱ در اجرا تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "تفنگم در دست، ",
      "t": 66.0
     },
     {
      "chord": "Ab",
      "text": "سرودم بر لب",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "همه‌ی ایران را ",
      "t": 72.0
     },
     {
      "chord": "Cm",
      "text": "می‌بوسم",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "من خورشید هزارپاره‌ی ",
      "t": 78.0
     },
     {
      "chord": "Cm",
      "text": "عشق را",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "بر خاک وطن ",
      "t": 84.0
     },
     {
      "chord": "Bb",
      "text": "می‌آویزم",
      "t": 87.0
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "ای وارثان پاکی من، ",
      "t": 90.0
     },
     {
      "chord": "Cm",
      "text": "آخرین نگاهم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "بر آسمان آبی ",
      "t": 96.0
     },
     {
      "chord": "Bb",
      "text": "این خاک و ",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "خلیج همیشگی ",
      "t": 102.0
     },
     {
      "chord": "Gm",
      "text": "فارس",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "فارس، فارس ",
      "t": 108.0
     },
     {
      "chord": "Bb",
      "text": "خواهد ",
      "t": 111.0
     },
     {
      "chord": "Cm",
      "text": "بود",
      "t": 114.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "setareha-ye-sorbi-ebi",
 "title": "ستاره‌های سربی",
 "artist": "ابی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "tempo": 80,
 "difficulty": "متوسط",
 "poster": "posters/setareha-ye-sorbi-ebi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ستاره‌های سربی از ابی در گام Cm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "ستاره‌های سربی، ",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "فانوسکای خاموش",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "من و هجوم گریه، از ",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "یاد تو فراموش",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو بال و پر",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "گرفتی به",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "Ab",
      "text": "چیدن ستاره",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "دادی منو به خاک ",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "این غربت دوباره",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "دقیقه‌های بی‌تو، ",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "پرنده‌های خسته‌ن",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "آیینه‌های خالی، ",
      "t": 33.0
     },
     {
      "chord": "G",
      "text": "دروازه‌های ",
      "t": 36.0
     },
     {
      "chord": "Cm",
      "text": "بسته‌ن",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "اگه نرفته بودی، ",
      "t": 42.0
     },
     {
      "chord": "Bb",
      "text": "جاده پر از ترانه",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "کوچه پر از غزل",
      "t": 48.0
     },
     {
      "chord": "Ab",
      "text": "بود، به",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "Bb",
      "text": "سوی تو",
      "t": 54.0
     },
     {
      "chord": "Cm",
      "text": "روانه",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "اگه نرفته بودی، ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "گریه منو نمی‌برد",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "پرنده پر نمی‌سوخت، ",
      "t": 66.0
     },
     {
      "chord": "G",
      "text": "آیینه چین ",
      "t": 69.0
     },
     {
      "chord": "Cm",
      "text": "نمی‌خورد",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "شبانه‌های بی‌تو، ",
      "t": 75.0
     },
     {
      "chord": "Ab",
      "text": "یعنی حضور گریه",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "با من نبودن تو، ",
      "t": 81.0
     },
     {
      "chord": "Cm",
      "text": "یعنی وفور گریه",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "از تو به آیینه",
      "t": 87.0
     },
     {
      "chord": "Cm",
      "text": "گفتم، از",
      "t": 90.0,
      "carry": true
     },
     {
      "chord": "Ab",
      "text": "تو به شب رسیدم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "نوشتمت رو گلبرگ، ",
      "t": 96.0
     },
     {
      "chord": "Cm",
      "text": "تو رو نفس کشیدم",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "از رفتن تو گفتم، ",
      "t": 102.0
     },
     {
      "chord": "Bb",
      "text": "ستاره دربدر شد",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "شبنم به گریه افتاد، ",
      "t": 108.0
     },
     {
      "chord": "G",
      "text": "پروانه شعله‌ور ",
      "t": 111.0
     },
     {
      "chord": "Cm",
      "text": "شد",
      "t": 114.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "ghesse-ye-eshgh-ebi",
 "title": "قصه‌ی عشق",
 "artist": "ابی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 118,
 "difficulty": "متوسط",
 "poster": "posters/ghesse-ye-eshgh-ebi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ قصه‌ی عشق از ابی در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "A",
      "text": "شب به اون چشمات ",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "خواب نرسه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "به تو می‌خوام ",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "مهتاب نرسه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "بریم اونجا، اونجا که دیگه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "به تو دست ",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "آفتاب نرسه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "عاشقت بودن ",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "عشق منه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "اینو قلبم ",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "فریاد می‌زنه",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "گریه‌ی مستی ",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "داره صدام",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "این صدای ",
      "t": 39.0
     },
     {
      "chord": "Dm",
      "text": "عاشق شدنه",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "A",
      "text": "قصه‌ی عشقت ",
      "t": 45.0
     },
     {
      "chord": "Bb",
      "text": "باز تو ",
      "t": 48.0
     },
     {
      "chord": "Dm",
      "text": "صدامه",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "یه شب مستی ",
      "t": 54.0
     },
     {
      "chord": "A",
      "text": "باز سر رامه",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "یه نفس بیشتر ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "فاصله‌مون نیست",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "چه تب و تابی ",
      "t": 66.0
     },
     {
      "chord": "A",
      "text": "باز تو شبامه",
      "t": 69.0
     }
    ]
   ]
  },
  {
   "label": "پل (سپس بند ۱ و همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "تو که مهتابی ",
      "t": 72.0
     },
     {
      "chord": "D",
      "text": "تو شب ",
      "t": 75.0
     },
     {
      "chord": "Dm",
      "text": "من",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو که آوازی رو ",
      "t": 81.0
     },
     {
      "chord": "C",
      "text": "لب من",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "اومدی موندی ",
      "t": 87.0
     },
     {
      "chord": "D",
      "text": "شکل ",
      "t": 90.0
     },
     {
      "chord": "Dm",
      "text": "دعا",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "توی هر یارب، ",
      "t": 96.0
     },
     {
      "chord": "C",
      "text": "یارب من",
      "t": 99.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "soghati-hayedeh",
 "title": "سوغاتی",
 "artist": "هایده",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/soghati-hayedeh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ سوغاتی از هایده در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱ (در پایان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "وقتی میای ",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "صدای پات",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "از همه ",
      "t": 6.0
     },
     {
      "chord": "G#",
      "text": "جاده‌ها ",
      "t": 9.0
     },
     {
      "chord": "C#m",
      "text": "میاد",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "انگار نه از یه ",
      "t": 15.0
     },
     {
      "chord": "G#",
      "text": "شهر دور",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "که از همه‌ی ",
      "t": 21.0
     },
     {
      "chord": "C#m",
      "text": "دنیا میاد",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تا وقتی که در ",
      "t": 27.0
     },
     {
      "chord": "E",
      "text": "وا می‌شه",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "لحظه‌ی ",
      "t": 33.0
     },
     {
      "chord": "G#",
      "text": "دیدن ",
      "t": 36.0
     },
     {
      "chord": "C#m",
      "text": "می‌رسه",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "هر چی که جاده‌ست رو ",
      "t": 42.0
     },
     {
      "chord": "G#",
      "text": "زمین",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "به سینه‌ی من ",
      "t": 48.0
     },
     {
      "chord": "C#m",
      "text": "می‌رسه",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "ای که تویی ",
      "t": 54.0
     },
     {
      "chord": "C#m",
      "text": "همه کسم، ",
      "t": 57.0
     },
     {
      "chord": "A",
      "text": "بی‌تو می‌گیره نفسم",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "اگه تو رو ",
      "t": 63.0
     },
     {
      "chord": "C#m",
      "text": "داشته باشم، به ",
      "t": 66.0
     },
     {
      "chord": "A",
      "text": "هر چی می‌خوام",
      "t": 69.0
     },
     {
      "chord": "G#",
      "text": "می‌رسم",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "E",
      "text": "وقتی تو نیستی ",
      "t": 75.0
     },
     {
      "chord": "C#",
      "text": "قلبمو",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "واسه‌ی کی ",
      "t": 81.0
     },
     {
      "chord": "C#m",
      "text": "تکرار بکنم",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "گل‌های خواب‌آلوده رو",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "واسه‌ی کی ",
      "t": 90.0
     },
     {
      "chord": "C#m",
      "text": "بیدار بکنم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "دست کبوترای ",
      "t": 96.0
     },
     {
      "chord": "C#",
      "text": "عشق",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "واسه‌ی کی ",
      "t": 102.0
     },
     {
      "chord": "C#m",
      "text": "دونه بپاشه",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "مگه تن من ",
      "t": 108.0
     },
     {
      "chord": "F#m",
      "text": "می‌تونه",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "بدون تو ",
      "t": 114.0
     },
     {
      "chord": "G#",
      "text": "زنده ",
      "t": 117.0
     },
     {
      "chord": "F#m",
      "text": "باشه",
      "t": 120.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "E",
      "text": "عزیزترین ",
      "t": 123.0
     },
     {
      "chord": "C#",
      "text": "سوغاتیه",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "غبار ",
      "t": 129.0
     },
     {
      "chord": "C#m",
      "text": "پیراهن تو",
      "t": 132.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "عمر دوباره‌ی ",
      "t": 135.0
     },
     {
      "chord": "F#m",
      "text": "منه",
      "t": 138.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "دیدن و ",
      "t": 141.0
     },
     {
      "chord": "E",
      "text": "بوییدن تو",
      "t": 144.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "نه من تو رو ",
      "t": 147.0
     },
     {
      "chord": "C#",
      "text": "واسه‌ی خودم",
      "t": 150.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "نه از سر ",
      "t": 153.0
     },
     {
      "chord": "C#m",
      "text": "هوس می‌خوام",
      "t": 156.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "عمر دوباره‌ی ",
      "t": 159.0
     },
     {
      "chord": "F#m",
      "text": "منی",
      "t": 162.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو رو واسه‌ی ",
      "t": 165.0
     },
     {
      "chord": "G#",
      "text": "نفس ",
      "t": 168.0
     },
     {
      "chord": "F#m",
      "text": "می‌خوام",
      "t": 171.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "roozha-ye-roshan-hayedeh",
 "title": "روزای روشن",
 "artist": "هایده",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 70,
 "difficulty": "متوسط",
 "poster": "posters/roozha-ye-roshan-hayedeh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ روزای روشن از هایده در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "روزای روشن ",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "خداحافظ",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "سرزمین من ",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "خداحافظ، ",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "خداحافظ",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "روزای خوبت ",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "بگو کجا رفت",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو قصه‌ها رفت ",
      "t": 21.0
     },
     {
      "chord": "C",
      "text": "یا از اینجا ",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "رفت",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "انگار که اینجا ",
      "t": 30.0
     },
     {
      "chord": "Gm",
      "text": "هیچکی زنده نیست",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "گریه فراوون، ",
      "t": 36.0
     },
     {
      "chord": "C",
      "text": "وقت خنده ",
      "t": 39.0
     },
     {
      "chord": "Dm",
      "text": "نیست",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "گونه‌ها خیسه، ",
      "t": 45.0
     },
     {
      "chord": "C",
      "text": "دلا پاییزه",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بارون قحطی از ",
      "t": 51.0
     },
     {
      "chord": "C",
      "text": "ابر",
      "t": 54.0
     },
     {
      "chord": "Dm",
      "text": "می‌ریزه",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "همه با هم قهر، ",
      "t": 60.0
     },
     {
      "chord": "C",
      "text": "همه از هم دور",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "روزا مثل شب، ",
      "t": 66.0
     },
     {
      "chord": "C",
      "text": "شبا سوت و ",
      "t": 69.0
     },
     {
      "chord": "Dm",
      "text": "کور",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "همه عزادار، ",
      "t": 75.0
     },
     {
      "chord": "Gm",
      "text": "سر به گریبون",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "مردا سر دار، ",
      "t": 81.0
     },
     {
      "chord": "C",
      "text": "زنا تو ",
      "t": 84.0
     },
     {
      "chord": "Dm",
      "text": "زندون",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نه تو آسمون، ",
      "t": 90.0
     },
     {
      "chord": "Gm",
      "text": "نه رو زمینیم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "انگار که خوابیم، ",
      "t": 96.0
     },
     {
      "chord": "C",
      "text": "کابوس ",
      "t": 99.0
     },
     {
      "chord": "Dm",
      "text": "می‌بینیم",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "نوبت می‌گیریم، ",
      "t": 105.0
     },
     {
      "chord": "C",
      "text": "گیج و بی‌هدف",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "واسه‌ی مردن هم ",
      "t": 111.0
     },
     {
      "chord": "C",
      "text": "باید رفت تو ",
      "t": 114.0
     },
     {
      "chord": "Dm",
      "text": "صف",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "روزا و شبا ",
      "t": 120.0
     },
     {
      "chord": "C",
      "text": "اینجور می‌گذرن",
      "t": 123.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "هرجا که می‌خوان، ",
      "t": 126.0
     },
     {
      "chord": "C",
      "text": "ما رو ",
      "t": 129.0
     },
     {
      "chord": "Dm",
      "text": "می‌برن",
      "t": 132.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳ (در پایان، «همه عزادار» و «پاشو کاری کن» تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "آخه تا به کی ",
      "t": 135.0
     },
     {
      "chord": "Gm",
      "text": "آروم بشینیم",
      "t": 138.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "حسرت بکشیم، ",
      "t": 141.0
     },
     {
      "chord": "C",
      "text": "گریه ",
      "t": 144.0
     },
     {
      "chord": "Dm",
      "text": "ببینیم",
      "t": 147.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ای زن تنها، ",
      "t": 150.0
     },
     {
      "chord": "Gm",
      "text": "مرد آواره",
      "t": 153.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "وطن دل توست، ",
      "t": 156.0
     },
     {
      "chord": "C",
      "text": "شده ",
      "t": 159.0
     },
     {
      "chord": "Dm",
      "text": "صدپاره",
      "t": 162.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "پاشو کاری کن، ",
      "t": 165.0
     },
     {
      "chord": "C",
      "text": "فکر چاره باش",
      "t": 168.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "فکر این دل ",
      "t": 171.0
     },
     {
      "chord": "C",
      "text": "پاره‌پاره ",
      "t": 174.0
     },
     {
      "chord": "Dm",
      "text": "باش",
      "t": 177.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "bahar-bahar-hayedeh",
 "title": "بهار بهار",
 "artist": "هایده",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 102,
 "difficulty": "متوسط",
 "poster": "posters/bahar-bahar-hayedeh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بهار بهار از هایده در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بهار بهار، ",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "باز اومده دوباره",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "باز تموم دل‌ها ",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "چه بی‌قراره",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "اما برای من، ",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "دور ز خونه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بهارا هم مثل ",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "خزون ",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "می‌مونه",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بهار خونه ",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "بوی دیگه داره",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "هوای خونه ",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "همیشه بهاره",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "اما برای من، ",
      "t": 39.0
     },
     {
      "chord": "C",
      "text": "دور ز خونه",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بهارا هم مثل ",
      "t": 45.0
     },
     {
      "chord": "Am",
      "text": "خزون ",
      "t": 48.0
     },
     {
      "chord": "Dm",
      "text": "می‌مونه",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "G",
      "text": "خونه هزار هزارتا ",
      "t": 54.0
     },
     {
      "chord": "Dm",
      "text": "یاد و یادگاری داره",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "بچگی و قلک و",
      "t": 60.0
     },
     {
      "chord": "C",
      "text": "عیدی به",
      "t": 63.0,
      "carry": true
     },
     {
      "chord": "Bb",
      "text": "یادم",
      "t": 66.0
     },
     {
      "chord": "Am",
      "text": "میاره",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "گلدون یاس رازقی، ",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "بنفشه‌های باغچه",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "آیینه و شمعدون جهاز مادرو ",
      "t": 78.0
     },
     {
      "chord": "Bb",
      "text": "تو ",
      "t": 81.0
     },
     {
      "chord": "Dm",
      "text": "طاقچه",
      "t": 84.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "bia-benevisim-mahasti",
 "title": "بیا بنویسیم",
 "artist": "مهستی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/bia-benevisim-mahasti.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بیا بنویسیم از مهستی در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بیا بنویسیم روی خاک",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "رو درخت",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "رو پر پرنده رو ",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "ابرا",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا بنویسیم روی برگ",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "روی آب",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "توی دفتر موج رو ",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "دریا",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا بنویسیم که خدا",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "ته قلب آینه‌ست",
      "t": 27.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "مثل شور فریاد یا نفس ",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "تو حصار سینه‌ست",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "با همیشه موندن وقتی",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "که هیچی موندنی نیست",
      "t": 39.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "اوج هر صدای عاشقه که ",
      "t": 42.0
     },
     {
      "chord": "A",
      "text": "شکستنی نیست",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "با صدام میام همه‌جا",
      "t": 48.0
     },
     {
      "chord": "Dm",
      "text": "تو رو می‌نویسم",
      "t": 51.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "روی آینه‌ی گریه‌هام ",
      "t": 54.0
     },
     {
      "chord": "A",
      "text": "گونه‌های خیسم",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ای که معنی اسم",
      "t": 60.0
     },
     {
      "chord": "Dm",
      "text": "تو آسمون پاکه",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ریشه‌ی صدا نبض عشق ",
      "t": 66.0
     },
     {
      "chord": "Dm",
      "text": "زیر پوست خاکه",
      "t": 69.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "توی خواب خاک ریشه‌ها",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "موسم شکفتن",
      "t": 75.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "همصدای من می‌خونن ",
      "t": 78.0
     },
     {
      "chord": "A",
      "text": "وقت از تو گفتن",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "چشم بستمو تو بیا",
      "t": 84.0
     },
     {
      "chord": "Dm",
      "text": "به سپیده وا کن",
      "t": 87.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "با ترانه‌ی نفسات ",
      "t": 90.0
     },
     {
      "chord": "Dm",
      "text": "باغچه رو صدا کن",
      "t": 93.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "با ترانه‌ی نفسات من",
      "t": 96.0
     },
     {
      "chord": "Dm",
      "text": "ترانه می‌گم",
      "t": 99.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "اسمتو مثل یه غزل ",
      "t": 102.0
     },
     {
      "chord": "A",
      "text": "عاشقانه می‌گم",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا که دیگه وقتشه",
      "t": 108.0
     },
     {
      "chord": "Dm",
      "text": "وقت برگشتنه",
      "t": 111.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بوی پیرهنت که بیاد ",
      "t": 114.0
     },
     {
      "chord": "Dm",
      "text": "لحظه‌ی دیدنه",
      "t": 117.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "goldoon-e-atlasi-mahasti",
 "title": "گلدون اطلسی",
 "artist": "مهستی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/goldoon-e-atlasi-mahasti.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ گلدون اطلسی از مهستی در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "شاید اگر دائم بودی کنارم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "یه روز می‌دیدم که ",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "دوست ندارم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "می‌خوام برم که تا",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "ابد بمونم",
      "t": 12.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "سخته برای هر دومون می‌دونم",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "فکر نکنی دوری و",
      "t": 18.0
     },
     {
      "chord": "Bm",
      "text": "اینجا نیستی",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D",
      "text": "قلب من اونجاست ",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "تو تنها نیستی",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "خودم می‌رم عکسم ولی",
      "t": 30.0
     },
     {
      "chord": "Em",
      "text": "تو قابه",
      "t": 33.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "می‌شنوه حرفو ولی ",
      "t": 36.0
     },
     {
      "chord": "Bm",
      "text": "بی‌جوابه",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "رفتن من شاید یه امتحانه",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "واسه شناخت تو ",
      "t": 45.0
     },
     {
      "chord": "Bm",
      "text": "تو این زمونه",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "غصه نخور زندگی رنگارنگه",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "یه وقتایی دور شدنم ",
      "t": 54.0
     },
     {
      "chord": "Bm",
      "text": "قشنگه",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "مراقب گلدون اطلسی باش",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "یه وقتایی منتظر ",
      "t": 63.0
     },
     {
      "chord": "Bm",
      "text": "کسی باش",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "کسی که چشماش یه",
      "t": 69.0
     },
     {
      "chord": "C",
      "text": "کمی روشنه",
      "t": 72.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D",
      "text": "شاید یه قدری هم ",
      "t": 75.0
     },
     {
      "chord": "Bm",
      "text": "شبیه منه",
      "t": 78.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "taghat-mahasti",
 "title": "طاقت",
 "artist": "مهستی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/taghat-mahasti.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ طاقت از مهستی در گام Gm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "من هنوز چیزی نگفتم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "که تو طاقتت ",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "تموم شد",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "باقیشو بگم می‌بینی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "گریه‌هات کلی ",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "حروم شد",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "من که آسمون نبودم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اما عشق تو یه ",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "ماهه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "سرزنش نکن دلم رو",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "به خدا اون ",
      "t": 30.0
     },
     {
      "chord": "Gm",
      "text": "بی‌گناهه",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bb",
      "text": "باز که ابری شد نگاهت",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بغضتم واسم عزیزه",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "اما اشکاتو نگه دار",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نذار اینجوری ",
      "t": 45.0
     },
     {
      "chord": "Gm",
      "text": "بریزه",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "حال من خیلی عجیبه",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دوست دارم پیشم بشینی",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "من نگاهت بکنم تا",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو چشام عشقو ",
      "t": 60.0
     },
     {
      "chord": "Gm",
      "text": "ببینی",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "بدجوری دیوونتم من",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "فکر نکن این ",
      "t": 69.0
     },
     {
      "chord": "Gm",
      "text": "اعتراضه",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "همیشه نبودن تو",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "کرده این دلو ",
      "t": 78.0
     },
     {
      "chord": "Gm",
      "text": "کلافه",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "می‌دونم فرقی نداره",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "واسه‌ت عاشق ",
      "t": 87.0
     },
     {
      "chord": "Gm",
      "text": "بودن من",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "می‌دونم واسه‌ت یکی شد",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بودن و نبودن ",
      "t": 96.0
     },
     {
      "chord": "Gm",
      "text": "من",
      "t": 99.0
     }
    ]
   ]
  },
  {
   "label": "بند ۴",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "اولش گفتم یه حسه",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "یا یه احترام ",
      "t": 105.0
     },
     {
      "chord": "Gm",
      "text": "ساده",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "اما بعد دیدم یه عشقه",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "آخه اندازه‌ش ",
      "t": 114.0
     },
     {
      "chord": "Gm",
      "text": "زیاده",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "بیا و مثل گذشته",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "جز به من به",
      "t": 123.0
     },
     {
      "chord": "Cm",
      "text": "همه شک کن",
      "t": 126.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "من بدون تو می‌میرم",
      "t": 129.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بیا و بهم کمک کن",
      "t": 132.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "shazdeh-khanoom-sattar",
 "title": "شازده خانوم",
 "artist": "ستار",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/shazdeh-khanoom-sattar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ شازده خانوم از ستار در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "دوتا دستام مرکبی تموم",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "شعرام خط‌خطی",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "پیش شما شازده خانوم ",
      "t": 6.0
     },
     {
      "chord": "B7",
      "text": "منم حقیر پاپتی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "غرورو وردار و ببر",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "دلم می‌گه دلم می‌گه",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "غلامی رو به جون بخر ",
      "t": 18.0
     },
     {
      "chord": "B7",
      "text": "دلم می‌گه دلم می‌گه",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "شازده خانوم قابل باشم",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "باید بگم به شعر",
      "t": 27.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "من",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "خوش آمدی خوش آمدی ",
      "t": 33.0
     },
     {
      "chord": "B7",
      "text": "خوش آمدی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "شازده خانوم چه پاکی",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "و چه بی‌ریا",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "به منزل خود آمدی ",
      "t": 45.0
     },
     {
      "chord": "B7",
      "text": "خود آمدی خود آمدی",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "عجب عجب چه رند",
      "t": 51.0
     },
     {
      "chord": "Am",
      "text": "و چه بلا شده",
      "t": 54.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "دل پدرسوخته‌م",
      "t": 57.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "باور کنید از شوقتون ",
      "t": 60.0
     },
     {
      "chord": "B7",
      "text": "اشکی شده چشم به",
      "t": 63.0
     },
     {
      "chord": "B7",
      "text": "در دوخته‌م",
      "t": 66.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "فرصت بدین عاشقی رو",
      "t": 69.0
     },
     {
      "chord": "Am",
      "text": "خدمتتون عرض می‌کنم",
      "t": 72.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "واسه فرار از دلم",
      "t": 75.0
     },
     {
      "chord": "Em",
      "text": "دو پا دارم",
      "t": 78.0,
      "carry": true
     },
     {
      "chord": "B7",
      "text": "دو پا دیگه قرض می‌کنم",
      "t": 81.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "gol-e-pooneh-sattar",
 "title": "گل پونه",
 "artist": "ستار",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Db",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/gol-e-pooneh-sattar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ گل پونه از ستار در گام Db — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "گل پونه گل پونه",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "دلم از زندگی خونه",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تو این دنیای وارونه ",
      "t": 6.0
     },
     {
      "chord": "Db",
      "text": "برام هر گوشه زندونه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "برای هستی و ساقی",
      "t": 12.0
     },
     {
      "chord": "Ebm",
      "text": "نمونده حرمتی باقی",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تو هر کوچه برای عشق ",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "مهیا مونده شلاقی",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "افسوس افسوس افسوس",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "کسی جز تو نمی‌دونه",
      "t": 27.0
     },
     {
      "chord": "Bbm",
      "text": "چقدر خوابم پریشونه",
      "t": 30.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Ebm",
      "text": "صفوف عاشقان پیوسته پیوسته",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "ز مسلخ می‌روند ",
      "t": 36.0
     },
     {
      "chord": "F",
      "text": "آهسته آهسته",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "همش اعدام گل‌ها پای گلدسته",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "کبوترها همه از ",
      "t": 45.0
     },
     {
      "chord": "F",
      "text": "گنبدها خسته",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تو این دنیای ویرونه",
      "t": 51.0
     },
     {
      "chord": "Db",
      "text": "نه گل مونده نه",
      "t": 54.0,
      "carry": true
     },
     {
      "chord": "Db",
      "text": "گلخونه",
      "t": 57.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "سر دیوار هر خونه ",
      "t": 60.0
     },
     {
      "chord": "Bbm",
      "text": "فقط جغده که می‌خونه",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "گل پونه مگه دنیای",
      "t": 66.0
     },
     {
      "chord": "Bbm",
      "text": "ما خوابه",
      "t": 69.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "نمی‌بینی مگه ",
      "t": 72.0
     },
     {
      "chord": "Db",
      "text": "چشم خدا خوابه",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "که با اسمش یکی",
      "t": 78.0
     },
     {
      "chord": "Ebm",
      "text": "از گرد راه اومد",
      "t": 81.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "خدا رو یاد کرد و ",
      "t": 84.0
     },
     {
      "chord": "F",
      "text": "عشقو گردن زد",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "گل پونه گل پونه",
      "t": 90.0
     },
     {
      "chord": "Bbm",
      "text": "اگه امروز دلم خونه",
      "t": 93.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "امیدم زنده می‌مونه که ",
      "t": 96.0
     },
     {
      "chord": "Db",
      "text": "دنیا رو بلرزونه",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "فردا فردا فردا",
      "t": 102.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "hamsafar-sattar",
 "title": "همسفر",
 "artist": "ستار",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/hamsafar-sattar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ همسفر از ستار در گام Gm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "همسفر تنها نرو بذار",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "تا با هم بریم",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "سرنوشتمون یکی ",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "هر دومون مسافریم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تازه از راه رسیدم",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "هنوزم خسته‌ی راهم",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "همسفر تنها نرو ",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "بذار تا منم بیام",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "سخته دل کندن از",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "این شهر و دلبستگی‌ها",
      "t": 27.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "موندن از خونه جدا با ",
      "t": 30.0
     },
     {
      "chord": "Gm",
      "text": "همه خستگی‌ها",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "جون به لب‌هام رسیده",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "تا به کی دربدری",
      "t": 39.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "گرد غربت رو تنم که ",
      "t": 42.0
     },
     {
      "chord": "Dm",
      "text": "بازم باید بری",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "بذار تا خستگی از",
      "t": 48.0
     },
     {
      "chord": "Gm",
      "text": "این تن خسته بره",
      "t": 51.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "سخته دلبستگی از ",
      "t": 54.0
     },
     {
      "chord": "Gm",
      "text": "شهر دلبسته بره",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "اگه بذاری بیام من",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "می‌شم سنگ صبور",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "گوش به قصه‌هات می‌دم ",
      "t": 66.0
     },
     {
      "chord": "Dm",
      "text": "شهر غربت راه دور",
      "t": 69.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "kaftar-e-kakol-besar-moein",
 "title": "کفتر کاکل به سر",
 "artist": "معین",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/kaftar-e-kakol-besar-moein.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ کفتر کاکل به سر از معین در گام Gm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "کفتر کاکل به سر",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "های های",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "این خبر از من",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "ببر وای وای",
      "t": 9.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "بگو به یارم نکن آزارم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بگو برگرده ",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "چشم به راشم من",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "خاطرخواشم من",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "من برات هر چی می‌گفتم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "همه از دل بود",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تو برام هر چی می‌گفتی",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "همه باطل بود",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "بگو به یارم که",
      "t": 36.0
     },
     {
      "chord": "Cm",
      "text": "دوسش دارم",
      "t": 39.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بگو برگرده ",
      "t": 42.0
     },
     {
      "chord": "Gm",
      "text": "چشم به راشم من",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "خاطرخواشم من",
      "t": 48.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "khalegh-moein",
 "title": "خالق",
 "artist": "معین",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/khalegh-moein.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خالق از معین در گام Cm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "ای خالق هر قصه‌ی من ",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "این من و این تو",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "بر ساز دلم زخمه بزن ",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "این من و این تو",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "هر لحظه جدا از",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "تو برام",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "ماهی و سالی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "با هر نفسم داد می‌زنم ",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "جای تو خالی",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "منم عاشق ناز تو کشیدن",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "به خاطر تو از",
      "t": 30.0
     },
     {
      "chord": "Bb",
      "text": "همه بریدن",
      "t": 33.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "تنها تو رو دیدن",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "منم عاشق انتظار کشیدن",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "صدای پاتو از کوچه شنیدن ",
      "t": 42.0
     },
     {
      "chord": "Cm",
      "text": "تنها تو رو دیدن",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "تو اون ابر بلندی",
      "t": 48.0
     },
     {
      "chord": "Fm",
      "text": "که دستات",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "Eb",
      "text": "شفای شوره‌زاره",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تو اون ساحل نوری",
      "t": 57.0
     },
     {
      "chord": "Fm",
      "text": "که هر موج به",
      "t": 60.0,
      "carry": true
     },
     {
      "chord": "Bb",
      "text": "تو سجده میاره",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو فصل سبز عشقی",
      "t": 66.0
     },
     {
      "chord": "Cm",
      "text": "که هر گل",
      "t": 69.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "بهارو از تو داره",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "اگه نوازش تو نباشه ",
      "t": 75.0
     },
     {
      "chord": "Cm",
      "text": "گل گلخونه خاره",
      "t": 78.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "تو آخرین کلامی که شاعر ",
      "t": 81.0
     },
     {
      "chord": "Eb",
      "text": "تو هر غزل میاره",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "بدون تو خدا هم",
      "t": 87.0
     },
     {
      "chord": "Fm",
      "text": "تو شعراش",
      "t": 90.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "دیگه غزل نداره",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بمون که شوکت عشق",
      "t": 96.0
     },
     {
      "chord": "Bb",
      "text": "بمونه که",
      "t": 99.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "قصه‌گوی عشقی",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "نگو که حرمت عشق شکسته ",
      "t": 105.0
     },
     {
      "chord": "Cm",
      "text": "تو آبروی عشقی",
      "t": 108.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "bahaneh-moein",
 "title": "بهانه",
 "artist": "معین",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/bahaneh-moein.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بهانه از معین در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "ای تو بهانه واسه",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "موندن ای نهایت رسیدن",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "ای تو خود لحظه‌ی",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "بودن تا",
      "t": 9.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "طلوع صبح خورشید و دمیدن",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ای همه خوبی همه",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "پاکی تو کلام آخر",
      "t": 18.0,
      "carry": true
     },
     {
      "chord": "Em",
      "text": "من",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D",
      "text": "ای تو پر از",
      "t": 24.0
     },
     {
      "chord": "D",
      "text": "وسوسه‌ی عشق",
      "t": 27.0,
      "carry": true
     },
     {
      "chord": "Em",
      "text": "تو شدی تمامی زندگی من",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "اسم تو هر چی",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "که می‌گم همه تکرار",
      "t": 36.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "تو حرف‌های دل من",
      "t": 39.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D",
      "text": "چشم تو هر جا",
      "t": 42.0
     },
     {
      "chord": "D",
      "text": "که می‌رم",
      "t": 45.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "جاری تو چشم‌های منتظر من",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو رو اون لحظه",
      "t": 51.0
     },
     {
      "chord": "Em",
      "text": "که دیدم به بهانه‌هام",
      "t": 54.0,
      "carry": true
     },
     {
      "chord": "Em",
      "text": "رسیدم",
      "t": 57.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "از تو تصویری کشیدم که ",
      "t": 60.0
     },
     {
      "chord": "B",
      "text": "اونو هیچ‌جا ندیدم",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "تو رو از نگات",
      "t": 66.0
     },
     {
      "chord": "Em",
      "text": "شناختم قصه از عشق",
      "t": 69.0,
      "carry": true
     },
     {
      "chord": "Em",
      "text": "تو ساختم",
      "t": 72.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "تو رو از خودت",
      "t": 75.0
     },
     {
      "chord": "A",
      "text": "گرفتم با",
      "t": 78.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "تو یک خاطره ساختم",
      "t": 81.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "panjereh-siavash-ghomayshi",
 "title": "پنجره",
 "artist": "سیاوش قمیشی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/panjereh-siavash-ghomayshi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ پنجره از سیاوش قمیشی در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "وقتی که تنگ غروب ",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "بارون به شیشه می‌زنه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "همه غصه‌های دنیا ",
      "t": 6.0
     },
     {
      "chord": "E",
      "text": "توی سینه‌ی منه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "توی قطره‌های بارون ",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "می‌شکنه بغض صدام",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "دیگه غیر از یه",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "دونه پنجره",
      "t": 21.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "هیچی نمی‌خوام",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "پشت این پنجره می‌شینم و ",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "آواز می‌خونم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "منتظر واسه رسیدنت ",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "تو بارون می‌مونم",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "زیر بارون انتظارت ",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "رنگ تازه‌ای داره",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "منم عاشق‌ترم انگار ",
      "t": 45.0
     },
     {
      "chord": "E",
      "text": "وقتی بارون می‌باره",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "بعضی وقتا که میای ",
      "t": 51.0
     },
     {
      "chord": "G",
      "text": "سر روی شونم می‌ذاری",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "تموم غصه‌ها رو از ",
      "t": 57.0
     },
     {
      "chord": "E",
      "text": "دل من برمی‌داری",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "اما این فقط یه خوابه، ",
      "t": 63.0
     },
     {
      "chord": "G",
      "text": "خواب پشت پنجره",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "وقت بیداری بازم ",
      "t": 69.0
     },
     {
      "chord": "E",
      "text": "غم می‌شینه تو حنجره",
      "t": 72.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "jazireh-siavash-ghomayshi",
 "title": "جزیره",
 "artist": "سیاوش قمیشی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/jazireh-siavash-ghomayshi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ جزیره از سیاوش قمیشی در گام Bbm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "من همون جزیره بودم ",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "خاکی و صمیمی و گرم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "واسه عشق‌بازی موجا ",
      "t": 6.0
     },
     {
      "chord": "Gb",
      "text": "قامتم یه بستر نرم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "یه عزیز دردونه بودم ",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "پیش چشم خیس موجا",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "یه نگین سبز خالص ",
      "t": 18.0
     },
     {
      "chord": "Gb",
      "text": "روی انگشتر دریا",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Gb",
      "text": "تا که یک روز",
      "t": 24.0
     },
     {
      "chord": "Gb",
      "text": "تو رسیدی",
      "t": 27.0,
      "carry": true
     },
     {
      "chord": "F",
      "text": "توی قلبم پا گذاشتی",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "غصه‌های عاشقی رو ",
      "t": 33.0
     },
     {
      "chord": "Ab",
      "text": "تو وجودم جا گذاشتی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "زیر رگبار نگاهت ",
      "t": 39.0
     },
     {
      "chord": "Bbm",
      "text": "دلم انگار زیر و",
      "t": 42.0
     },
     {
      "chord": "Bbm",
      "text": "رو شد",
      "t": 45.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "برای داشتن عشقت ",
      "t": 48.0
     },
     {
      "chord": "Gb",
      "text": "همه جونم آرزو شد",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "تا نفس کشیدی انگار ",
      "t": 54.0
     },
     {
      "chord": "Bbm",
      "text": "نفسم برید تو سینه",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "ابر و باد و",
      "t": 60.0
     },
     {
      "chord": "Bbm",
      "text": "دریا گفتن",
      "t": 63.0,
      "carry": true
     },
     {
      "chord": "Gb",
      "text": "حس عاشقی همینه",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "اومدی تو سرنوشتم ",
      "t": 69.0
     },
     {
      "chord": "Bbm",
      "text": "بی‌بهونه پا گذاشتی",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "اما تا قایقی اومد از ",
      "t": 75.0
     },
     {
      "chord": "Gb",
      "text": "من و دلم گذشتی",
      "t": 78.0
     }
    ]
   ]
  },
  {
   "label": "بند ۴",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "رفتی با قایق عشقت ",
      "t": 81.0
     },
     {
      "chord": "Gb",
      "text": "سوی روشنی فردا",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "من و دل اما نشستیم ",
      "t": 87.0
     },
     {
      "chord": "Ab",
      "text": "چشم به راهت لب دریا",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Gb",
      "text": "دیگه رو خاک وجودم ",
      "t": 93.0
     },
     {
      "chord": "F",
      "text": "نه گلی هست نه درختی",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "لحظه‌های بی‌تو بودن ",
      "t": 99.0
     },
     {
      "chord": "Ab",
      "text": "می‌گذره اما به سختی",
      "t": 102.0
     }
    ]
   ]
  },
  {
   "label": "بند ۵",
   "lines": [
    [
     {
      "chord": "Ab",
      "text": "دل تنها و غریبم ",
      "t": 105.0
     },
     {
      "chord": "Bbm",
      "text": "داره این گوشه می‌میره",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "ولی حتی وقت مردن ",
      "t": 111.0
     },
     {
      "chord": "Gb",
      "text": "باز سراغتو می‌گیره",
      "t": 114.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "می‌رسه روزی که دیگه ",
      "t": 117.0
     },
     {
      "chord": "Bbm",
      "text": "قعر دریا می‌شه خونم",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "اما تو دریای عشقت ",
      "t": 123.0
     },
     {
      "chord": "Gb",
      "text": "باز یه گوشه‌ای می‌مونم",
      "t": 126.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "yadegari-siavash-ghomayshi",
 "title": "یادگاری",
 "artist": "سیاوش قمیشی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/yadegari-siavash-ghomayshi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یادگاری از سیاوش قمیشی در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "چند تا عکس یادگاری با ",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "یه بغض و چند",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "تا نامه",
      "t": 6.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "چند تا آهنگ قدیمی که ",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "همه دلخوشیامه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "آینه‌ای که روبه‌رومه ",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "غرق تو بهت یه تصویر",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "بارونای پشت شیشه، ",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "من و تنهایی و تقدیر",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "دست من نیست، نفسم از ",
      "t": 27.0
     },
     {
      "chord": "Bm",
      "text": "عطر تو کلافه می‌شه",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "لحظه‌ای که حسی از",
      "t": 33.0
     },
     {
      "chord": "G",
      "text": "تو به",
      "t": 36.0,
      "carry": true
     },
     {
      "chord": "F#",
      "text": "دلم اضافه می‌شه",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "باورم نمی‌شه اما ",
      "t": 42.0
     },
     {
      "chord": "Bm",
      "text": "این تویی که داره می‌ره",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "خیره می‌مونم به چشمات، ",
      "t": 48.0
     },
     {
      "chord": "F#",
      "text": "حتی گریه‌م نمی‌گیره",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "A",
      "text": "چشمای مونده به راه و ",
      "t": 54.0
     },
     {
      "chord": "Bm",
      "text": "شب تنهایی و ماه و",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "یه دل بی‌سرپناه و ",
      "t": 60.0
     },
     {
      "chord": "G",
      "text": "من و خونه",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "ساعتای غرق خواب و ",
      "t": 66.0
     },
     {
      "chord": "Bm",
      "text": "این منه بی‌تو خراب و",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "یادت هرگز نمی‌مونه، ",
      "t": 72.0
     },
     {
      "chord": "G",
      "text": "نمی‌مونه",
      "t": 75.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "del-ey-del-leila-forouhar",
 "title": "دل ای دل",
 "artist": "لیلا فروهر",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "D#m",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/del-ey-del-leila-forouhar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دل ای دل از لیلا فروهر در گام D#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "دل ای دل، دل",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "ای دل",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "ای دل تو خریداری نداری",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "افسون شدی و ",
      "t": 9.0
     },
     {
      "chord": "D#m",
      "text": "یاری نداری",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "نفرین به تو ای دل، ",
      "t": 15.0
     },
     {
      "chord": "C#m",
      "text": "دل غافل",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "تو که گرمی بازاری ",
      "t": 21.0
     },
     {
      "chord": "D#m",
      "text": "نداری",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "عشق مثل کبوتر ",
      "t": 27.0
     },
     {
      "chord": "F#",
      "text": "میاد یه روز رو بامت",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "تن می‌ده به دامت، ",
      "t": 33.0
     },
     {
      "chord": "D#m",
      "text": "می‌شه اسیر و رامت",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "روزی صد هزار بار ",
      "t": 39.0
     },
     {
      "chord": "F#",
      "text": "زنده می‌شی، می‌میری",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "با گوشه‌ی چشمی ",
      "t": 45.0
     },
     {
      "chord": "D#m",
      "text": "دوباره جون می‌گیری",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "تو که از عاشقی ",
      "t": 51.0
     },
     {
      "chord": "F#",
      "text": "خیری ندیدی",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "یه عمری در پی عشقی ",
      "t": 57.0
     },
     {
      "chord": "D#m",
      "text": "دویدی",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "ندیدی، ندیدی، یه ",
      "t": 63.0
     },
     {
      "chord": "F#",
      "text": "روز خوش ندیدی",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "به حرفم رسیدی، به ",
      "t": 69.0
     },
     {
      "chord": "D#m",
      "text": "عشقت نرسیدی",
      "t": 72.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "bahaneh-leila-forouhar",
 "title": "بهانه",
 "artist": "لیلا فروهر",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/bahaneh-leila-forouhar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بهانه از لیلا فروهر در گام Fm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "بهانه‌ی ترانه‌ی ساده‌ی عاشقونمی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "برای زنده بودنم ",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "تو بهترین بهانه‌می",
      "t": 6.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Db",
      "text": "تو مثه یه روز قشنگ ",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "آفتابی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اومدی به آسمون قلبم ",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "بتابی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "اومدی از سرزمین ",
      "t": 21.0
     },
     {
      "chord": "Eb",
      "text": "آرزو",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "نقره‌ای‌تر از شبای ",
      "t": 27.0
     },
     {
      "chord": "Bbm",
      "text": "مهتابی",
      "t": 30.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "neshooni-leila-forouhar",
 "title": "نشونی",
 "artist": "لیلا فروهر",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/neshooni-leila-forouhar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نشونی از لیلا فروهر در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "نمی‌دونم کدوم حس",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "نشونیتو به من داد",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "گذار من عاشق",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "به خونه‌ی تو افتاد",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نمی‌دونم کدوم یاد",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "عطر تن کدوم باد",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "عکس تو رو تو قاب",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "خاطره‌هام نشون داد",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نمی‌دونم کدوم دست",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "کتاب غصه رو بست",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "نگاه من عاشق",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "به چشمای تو دل بست",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "نمی‌دونم کدوم شوق",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "راه گلومو بسته",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "خنده به جای گریه",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "روی لبام نشسته",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نیاز هر نگاهم",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "سایه و تکیه‌گاهم",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "برای با تو بودن",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "همیشه چشم به راهم",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا تو فصل گلریز",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "از عشق من نپرهیز",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "بیا با من بهار شو",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بزن به قلب پاییز",
      "t": 69.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "diar-shahram-shabpareh",
 "title": "دیار",
 "artist": "شهرام شب‌پره",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/diar-shahram-shabpareh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دیار از شهرام شب‌پره در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "من به چشم خویشتن دیدم ",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "نگارم می‌رود",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "سرخی رخسارم از دنبال ",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "یارم می‌رود",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "من گرفتارم به طوفان در ",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "دل دریای عشق",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "یار من با کشتی",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "نوح از",
      "t": 21.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "کنارم می‌رود",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D",
      "text": "وای که چه حالی دارم، ",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "هوای دیارو دارم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو این دیار غربت، ",
      "t": 33.0
     },
     {
      "chord": "F#",
      "text": "فقط خدا رو دارم",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "آخه من به کی",
      "t": 39.0
     },
     {
      "chord": "Bm",
      "text": "بگم از",
      "t": 42.0,
      "carry": true
     },
     {
      "chord": "F#",
      "text": "این قلب شکسته‌م",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "چی بخونم دیگه من با ",
      "t": 48.0
     },
     {
      "chord": "Bm",
      "text": "این صدای خسته‌م",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دل من پر می‌کشه به ",
      "t": 54.0
     },
     {
      "chord": "F#",
      "text": "اون دیار و شهرم",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "چه کنم عاشقم و ",
      "t": 60.0
     },
     {
      "chord": "Bm",
      "text": "عهدمو اونجا بسته‌م",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "ای رفیق با چشم خود ",
      "t": 66.0
     },
     {
      "chord": "F#",
      "text": "مردن دیدن مشکل است",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "از برای مرغ پربسته ",
      "t": 72.0
     },
     {
      "chord": "Bm",
      "text": "پریدن مشکل است",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "لب من می‌خنده، افسوس ",
      "t": 78.0
     },
     {
      "chord": "F#",
      "text": "پر از رنجه دلم",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "به خدا برای تهرون قشنگ ",
      "t": 84.0
     },
     {
      "chord": "Bm",
      "text": "تنگه دلم",
      "t": 87.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "mosafer-shahram-shabpareh",
 "title": "مسافر",
 "artist": "شهرام شب‌پره",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/mosafer-shahram-shabpareh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مسافر از شهرام شب‌پره در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "آهای آهای خبر خبر",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "داره میادش از سفر",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "اون که هزار هزار نفر",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "براش نشستن شب تا سحر",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "اون که تو جاده‌های عشق",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "هیچکی نداشت ازش خبر",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "اون که یه روزی بی‌خبر",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از پیش من رفته سفر",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "اون که تو جاده‌های عشق",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "هیچکی نداشت ازش خبر",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "خدا کنه دیر نکنه",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تو جاده‌ها گیر نکنه",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "خدا کنه که زود بیاد",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "از هر جا که",
      "t": 39.0
     },
     {
      "chord": "Bb",
      "text": "هست و بود بیاد",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "از راه مهر و عاطفه",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "با همه‌ی وجود بیاد",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "وقتی که می‌خنده اون لباش",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "وقتی می‌فته چشام تو چشاش",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "صدای تاپ‌تاپ قلب من",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "تند تند می‌شه هی",
      "t": 60.0
     },
     {
      "chord": "A",
      "text": "یواش یواش",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "وقتی می‌فته نگام تو نگاش",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "وقتی می‌خوام باشم باهاش",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "می‌میرم و زنده می‌شم",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "روزی هزار دفه براش",
      "t": 75.0
     }
    ]
   ]
  }
 ]
},
{
  slug: "golab-shahram-shabpareh",
 "title": "گلاب",
 "artist": "شهرام شب‌پره",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/golab-shahram-shabpareh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ گلاب از شهرام شب‌پره در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو که بی‌وفا نبودی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "رفیق نیمه‌راه نبودی",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "منو دنبالت کشوندی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "دلمو کلی سوزوندی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "منو به چه روزی نشوندی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "بس که غصه‌ی تو",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "رو خوردم",
      "t": 18.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "بس که هی اسمتو بردم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "به هر جایی که رسیدم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "یادگاری از تو دیدم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "دیگه راستی‌راستی بریدم",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D",
      "text": "تویی همه دار و ندارم",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مونس و یاور و یارم",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "همه دلخوشیم همینه",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "که تو برگردی کنارم",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تا که تنهاییمو دیدی",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تا که قصه‌مو شنیدی",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "نذاشتی برم از دست",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "تو به داد من رسیدی",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "تو که هر جا",
      "t": 57.0
     },
     {
      "chord": "Em",
      "text": "هستم هستی",
      "t": 60.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "من تو، تو تو",
      "t": 63.0
     },
     {
      "chord": "Am",
      "text": "دلم هستی",
      "t": 66.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "جون هر کی که عزیزه",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ذره‌ذره، ریزه‌ریزه",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نذار آبروم بریزه",
      "t": 75.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "عکستو رو طاقچه می‌ذارم",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "از تو چشم برنمی‌دارم",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "تو همه برگم و بارم",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "تویی گل یاس بهارم",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "اسم تو رو گلاب می‌ذارم",
      "t": 90.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "tavallod-andy",
 "title": "تولد",
 "artist": "اندی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C",
 "tempo": 116,
 "difficulty": "متوسط",
 "poster": "posters/tavallod-andy.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ تولد از اندی در گام C — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "جشن تو جشن ",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "تولد ",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "تموم خوبی‌هاست",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "جشن تو شروع ",
      "t": 9.0
     },
     {
      "chord": "E",
      "text": "زیبای ",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "تموم شادی‌هاست",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تولدت مبارک، ",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "تولدت مبارک",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "تولدت مبارک، ",
      "t": 24.0
     },
     {
      "chord": "C",
      "text": "تولدت مبارک",
      "t": 27.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C",
      "text": "امشب شب ما ",
      "t": 30.0
     },
     {
      "chord": "C",
      "text": "غرق گل و شادی و",
      "t": 33.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": " شوره",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "از جشن ستاره ",
      "t": 39.0
     },
     {
      "chord": "E",
      "text": "آسمون یه پارچه ",
      "t": 42.0
     },
     {
      "chord": "Am",
      "text": "نوره",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "امشب خونمون ",
      "t": 48.0
     },
     {
      "chord": "C",
      "text": "پر از طنین",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": " دلنوازه",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تو کوچه پر از ",
      "t": 57.0
     },
     {
      "chord": "E",
      "text": "نوای دلنشین ",
      "t": 60.0
     },
     {
      "chord": "Am",
      "text": "سازه",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عزیزم هدیه‌ی من ",
      "t": 66.0
     },
     {
      "chord": "E",
      "text": "برات یه دنیا ",
      "t": 69.0
     },
     {
      "chord": "Am",
      "text": "عشقه",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "زندگیم با بودنت ",
      "t": 75.0
     },
     {
      "chord": "E",
      "text": "درست مثل ",
      "t": 78.0
     },
     {
      "chord": "Am",
      "text": "بهشته",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تو خونه سبدسبد ",
      "t": 84.0
     },
     {
      "chord": "A",
      "text": "گل‌های سرخ و ",
      "t": 87.0
     },
     {
      "chord": "Dm",
      "text": "میخک",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عزیزم دوستت دارم ",
      "t": 93.0
     },
     {
      "chord": "E",
      "text": "تولدت ",
      "t": 96.0
     },
     {
      "chord": "Am",
      "text": "مبارک",
      "t": 99.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "جشن تو جشن ",
      "t": 102.0
     },
     {
      "chord": "E",
      "text": "تولد ",
      "t": 105.0
     },
     {
      "chord": "Am",
      "text": "تموم خوبی‌هاست",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "جشن تو شروع ",
      "t": 111.0
     },
     {
      "chord": "E",
      "text": "زیبای ",
      "t": 114.0
     },
     {
      "chord": "Am",
      "text": "تموم شادی‌هاست",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "جشن تو طلوع ",
      "t": 120.0
     },
     {
      "chord": "A",
      "text": "یک روز مقدسه ",
      "t": 123.0
     },
     {
      "chord": "Dm",
      "text": "برام",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "وقت شکرگزاریه به سوی ",
      "t": 129.0
     },
     {
      "chord": "E",
      "text": "درگاه ",
      "t": 132.0
     },
     {
      "chord": "Am",
      "text": "خداست",
      "t": 135.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عزیزم هدیه‌ی من ",
      "t": 138.0
     },
     {
      "chord": "E",
      "text": "برات یه دنیا ",
      "t": 141.0
     },
     {
      "chord": "Am",
      "text": "عشقه",
      "t": 144.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "زندگیم با بودنت ",
      "t": 147.0
     },
     {
      "chord": "E",
      "text": "درست مثل ",
      "t": 150.0
     },
     {
      "chord": "Am",
      "text": "بهشته",
      "t": 153.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تو خونه سبدسبد ",
      "t": 156.0
     },
     {
      "chord": "A",
      "text": "گل‌های سرخ و ",
      "t": 159.0
     },
     {
      "chord": "Dm",
      "text": "میخک",
      "t": 162.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عزیزم دوستت دارم ",
      "t": 165.0
     },
     {
      "chord": "E",
      "text": "تولدت ",
      "t": 168.0
     },
     {
      "chord": "Am",
      "text": "مبارک",
      "t": 171.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C",
      "text": "امشب تو ببین ",
      "t": 174.0
     },
     {
      "chord": "C",
      "text": "چه شور و حالی و",
      "t": 177.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": " صفایی",
      "t": 180.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "راستی که گل ",
      "t": 183.0
     },
     {
      "chord": "E",
      "text": "سرسبد محفل ",
      "t": 186.0
     },
     {
      "chord": "Am",
      "text": "مایی",
      "t": 189.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "امشب رو لبا ",
      "t": 192.0
     },
     {
      "chord": "C",
      "text": "گل‌های خنده",
      "t": 195.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": " واسه‌ی توست",
      "t": 198.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "آرزوی ما ",
      "t": 201.0
     },
     {
      "chord": "E",
      "text": "بخت بلند در ",
      "t": 204.0
     },
     {
      "chord": "Am",
      "text": "طالع توست",
      "t": 207.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "salam-e-asheghooneh-andy",
 "title": "سلام عاشقونه",
 "artist": "اندی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/salam-e-asheghooneh-andy.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ سلام عاشقونه از اندی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "قصه از کجا ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "شروع شد، از",
      "t": 3.0,
      "carry": true
     },
     {
      "chord": "B7",
      "text": " گل و باغ و ",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "جوونه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "از صدای مهربون و یه ",
      "t": 12.0
     },
     {
      "chord": "B7",
      "text": "سلام",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "عاشقونه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "اومدم به مهربونی ",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "که بگم با تو",
      "t": 24.0,
      "carry": true
     },
     {
      "chord": "B7",
      "text": " یه‌رنگم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تا بگم چه نازنینی، ",
      "t": 30.0
     },
     {
      "chord": "B7",
      "text": "ای شکوفه‌ی ",
      "t": 33.0
     },
     {
      "chord": "Em",
      "text": "قشنگم",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "ای سلام ",
      "t": 39.0
     },
     {
      "chord": "Em",
      "text": "عاشقونه، ای",
      "t": 42.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " عزیز آشیونه",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "عشقمون کاشکی ",
      "t": 48.0
     },
     {
      "chord": "B7",
      "text": "همین‌جوری ",
      "t": 51.0
     },
     {
      "chord": "Em",
      "text": "بمونه",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "عشق تو برای ",
      "t": 57.0
     },
     {
      "chord": "Em",
      "text": "قلبم، اولین و",
      "t": 60.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " آخرینه",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "تویی تنها هم‌زبونم که ",
      "t": 66.0
     },
     {
      "chord": "B7",
      "text": "همیشه ",
      "t": 69.0
     },
     {
      "chord": "Em",
      "text": "نازنینه",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "اگه ده سال، ",
      "t": 75.0
     },
     {
      "chord": "Am",
      "text": "اگه صد سال",
      "t": 78.0,
      "carry": true
     },
     {
      "chord": "B7",
      "text": "شب و روز با تو ",
      "t": 81.0
     },
     {
      "chord": "Em",
      "text": "باشم",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تو واسم هنوز ",
      "t": 87.0
     },
     {
      "chord": "Am",
      "text": "همونی که برام",
      "t": 90.0,
      "carry": true
     },
     {
      "chord": "B7",
      "text": "عزیزترینی",
      "t": 93.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "khodahafez-andy",
 "title": "خداحافظ",
 "artist": "اندی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/khodahafez-andy.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خداحافظ از اندی در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "اگر زندگیم شد ",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "سراپا حدیثت",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "ترحم نمی‌خوام ",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "تو چشمای خیست",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو و عشق خوبت ",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "اگر قسمتم نیست",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "به زانو نیفتم که ",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "این خصلتم ",
      "t": 21.0
     },
     {
      "chord": "Bm",
      "text": "نیست",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نمی‌خوام تو چشمام ",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "بخونی احساسم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نمی‌خوام ببینی که در ",
      "t": 33.0
     },
     {
      "chord": "F#",
      "text": "التماسم",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "اگر عاشق هستم ",
      "t": 39.0
     },
     {
      "chord": "Em",
      "text": "هنوز که هنوزه",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "می‌خوام دل تو ",
      "t": 45.0
     },
     {
      "chord": "F#",
      "text": "واسه‌ی من ",
      "t": 48.0
     },
     {
      "chord": "Bm",
      "text": "بسوزه",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "خداحافظ ای عشق، ",
      "t": 54.0
     },
     {
      "chord": "Bm",
      "text": "خداحافظ ای گل",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "واسه‌ی دل شکستن ",
      "t": 60.0
     },
     {
      "chord": "F#",
      "text": "نداری ",
      "t": 63.0
     },
     {
      "chord": "Bm",
      "text": "تحمل",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "خداحافظ ای عشق، ",
      "t": 69.0
     },
     {
      "chord": "Bm",
      "text": "برو به سلامت",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "مثل من به غصه ",
      "t": 75.0
     },
     {
      "chord": "F#",
      "text": "نداری تو ",
      "t": 78.0
     },
     {
      "chord": "Bm",
      "text": "عادت",
      "t": 81.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "من از تو نمی‌خوام ",
      "t": 84.0
     },
     {
      "chord": "Em",
      "text": "دلیل و بهونه",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "گناهی نداری، ",
      "t": 90.0
     },
     {
      "chord": "F#",
      "text": "همینه زمونه",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو نیستی به قلبم ",
      "t": 96.0
     },
     {
      "chord": "Em",
      "text": "جوابی بدهکار",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "منم که اسیرم، ",
      "t": 102.0
     },
     {
      "chord": "F#",
      "text": "تو نیستی ",
      "t": 105.0
     },
     {
      "chord": "Bm",
      "text": "گرفتار",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "برو، موندنت رو به ",
      "t": 111.0
     },
     {
      "chord": "Em",
      "text": "اصرار نمی‌خوام",
      "t": 114.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نه هرگز من عشقو به ",
      "t": 117.0
     },
     {
      "chord": "F#",
      "text": "اجبار نمی‌خوام",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "هنوزم عزیزم ",
      "t": 123.0
     },
     {
      "chord": "Em",
      "text": "دلت نازنینه",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دیگه نیستی عاشق، ",
      "t": 129.0
     },
     {
      "chord": "F#",
      "text": "حقیقت ",
      "t": 132.0
     },
     {
      "chord": "Bm",
      "text": "همینه",
      "t": 135.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "naz-nakon-kouros",
 "title": "ناز نکن",
 "artist": "کوروس",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 124,
 "difficulty": "متوسط",
 "poster": "posters/naz-nakon-kouros.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ناز نکن از کوروس در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ناز نکن، ناز نکن، ",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "ناز نکن، ناز نکن",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "با دل عاشقوم ",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "قهرو آغاز ",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "نکن",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تا ببوسم لبات ",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "وقتی خوابه",
      "t": 18.0,
      "carry": true
     },
     {
      "chord": "C",
      "text": " چشات",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تا کشوم شانه‌ای ",
      "t": 24.0
     },
     {
      "chord": "C",
      "text": "سر زلف ",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "سیات",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "دختر بندری، ",
      "t": 33.0
     },
     {
      "chord": "F",
      "text": "خوشگل و دلبری",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو با ناز و ادات ",
      "t": 39.0
     },
     {
      "chord": "C",
      "text": "دلمو ",
      "t": 42.0
     },
     {
      "chord": "Dm",
      "text": "می‌بری",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "زیر نخل‌های شوق، ",
      "t": 48.0
     },
     {
      "chord": "F",
      "text": "لب رود کارون",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "با دل عاشقوم ",
      "t": 54.0
     },
     {
      "chord": "C",
      "text": "بستی عهد و ",
      "t": 57.0
     },
     {
      "chord": "Dm",
      "text": "پیمون",
      "t": 60.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ابروکمون، بالا بلندی، ",
      "t": 63.0
     },
     {
      "chord": "F",
      "text": "ای یار بندر، خیلی قشنگی",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "کاشکی بیای با ",
      "t": 69.0
     },
     {
      "chord": "Bb",
      "text": "ما بمونی، با",
      "t": 72.0,
      "carry": true
     },
     {
      "chord": "C",
      "text": "دل زارم عهدی ",
      "t": 75.0
     },
     {
      "chord": "Dm",
      "text": "ببندی",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "چشمات به دل آتیش کشیده، ",
      "t": 81.0
     },
     {
      "chord": "F",
      "text": "سیدم رویت، رنگم پریده",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بیا بزن آتیش به جانم، ",
      "t": 87.0
     },
     {
      "chord": "C",
      "text": "جون ز فراغت بر لب ",
      "t": 90.0
     },
     {
      "chord": "Dm",
      "text": "رسیده",
      "t": 93.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ای دلبرم، قدت بلنده، ",
      "t": 96.0
     },
     {
      "chord": "F",
      "text": "چشمات سیاه و موهات کمنده",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "وقتی میای با صد کرشمه، ",
      "t": 102.0
     },
     {
      "chord": "C",
      "text": "ناز و اداتو دل ",
      "t": 105.0
     },
     {
      "chord": "Dm",
      "text": "می‌پسنده",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ای یار دل، ",
      "t": 111.0
     },
     {
      "chord": "Dm",
      "text": "بنشین کنارم تا",
      "t": 114.0,
      "carry": true
     },
     {
      "chord": "F",
      "text": "روی سینت مو سر بزارم",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "از سر نگیر نامهربونی، ",
      "t": 120.0
     },
     {
      "chord": "C",
      "text": "دختر بندر، باز ",
      "t": 123.0
     },
     {
      "chord": "Dm",
      "text": "بی‌قرارم",
      "t": 126.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "yasaman-kouros",
 "title": "یاسمن",
 "artist": "کوروس",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 96,
 "difficulty": "متوسط",
 "poster": "posters/yasaman-kouros.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یاسمن از کوروس در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ای یاسمن، ای یاس من، ",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "ای دونه‌ی الماس ",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "من",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "کاشکی می‌دونستی چیه ",
      "t": 9.0
     },
     {
      "chord": "C",
      "text": "عشق من و ",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "احساس من",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "شکوفه‌ی بهار من، ",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "آخر انتظار ",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "من",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو اومدی که تا ابد ",
      "t": 27.0
     },
     {
      "chord": "A",
      "text": "بمونی در کنار ",
      "t": 30.0
     },
     {
      "chord": "Dm",
      "text": "من",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "یاسی‌جون، وقتی میاد ",
      "t": 36.0
     },
     {
      "chord": "Gm",
      "text": "صدای تو",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "یاسی‌جون، قربون اون ",
      "t": 42.0
     },
     {
      "chord": "C",
      "text": "قد و ",
      "t": 45.0
     },
     {
      "chord": "Dm",
      "text": "بالات",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "یاسی‌جون، فدای اون ",
      "t": 51.0
     },
     {
      "chord": "Gm",
      "text": "ناز و ادات",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "غم و غصه‌هامو از ",
      "t": 57.0
     },
     {
      "chord": "A",
      "text": "من ",
      "t": 60.0
     },
     {
      "chord": "Dm",
      "text": "می‌گیره",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "وقتی که خنده ",
      "t": 66.0
     },
     {
      "chord": "C",
      "text": "می‌شینه رو ",
      "t": 69.0
     },
     {
      "chord": "Dm",
      "text": "لبات",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "دوست دارم ای یاسمن، ",
      "t": 75.0
     },
     {
      "chord": "Gm",
      "text": "تویی تو تنها عشق ",
      "t": 78.0
     },
     {
      "chord": "Dm",
      "text": "من",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "دیوونتم، عاشقتم، ",
      "t": 84.0
     },
     {
      "chord": "A",
      "text": "باید که باشی مال ",
      "t": 87.0
     },
     {
      "chord": "Dm",
      "text": "من",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ای یاسمن، ",
      "t": 93.0
     },
     {
      "chord": "Dm",
      "text": "هزار ساله",
      "t": 96.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "یاسی‌جون، فدای اون ",
      "t": 99.0
     },
     {
      "chord": "A",
      "text": "ناز و ",
      "t": 102.0
     },
     {
      "chord": "Dm",
      "text": "ادات",
      "t": 105.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "dokhtare-hamsayeh-kouros",
 "title": "دختر همسایه",
 "artist": "کوروس",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Ebm",
 "tempo": 118,
 "difficulty": "متوسط",
 "poster": "posters/dokhtare-hamsayeh-kouros.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دختر همسایه از کوروس در گام Ebm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Ebm",
      "text": "دختر همسایه، ",
      "t": 0.0
     },
     {
      "chord": "Ebm",
      "text": "شبای تابستون",
      "t": 3.0,
      "carry": true
     },
     {
      "chord": "Abm",
      "text": " گاهی می‌اومد روی ",
      "t": 6.0
     },
     {
      "chord": "Ebm",
      "text": "بوم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "هر دفعه یک گلی ",
      "t": 12.0
     },
     {
      "chord": "Abm",
      "text": "پرت می‌کرد میون ",
      "t": 15.0
     },
     {
      "chord": "Ebm",
      "text": "خونمون",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "یعنی زود بیا روی بوم، ",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "دلش نمی‌گرفت ",
      "t": 24.0
     },
     {
      "chord": "Ebm",
      "text": "آروم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "طی می‌کردم با چابکی ",
      "t": 30.0
     },
     {
      "chord": "Abm",
      "text": "پله‌ها رو ده تا ",
      "t": 33.0
     },
     {
      "chord": "Ebm",
      "text": "یکی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "تا می‌رسیدم اون بالا، ",
      "t": 39.0
     },
     {
      "chord": "Bb",
      "text": "قائم می‌شد، می‌گفت ",
      "t": 42.0
     },
     {
      "chord": "Ebm",
      "text": "حالا",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Db",
      "text": "اگه راستش مردی، ",
      "t": 48.0
     },
     {
      "chord": "Ab",
      "text": "باید دنبالم ",
      "t": 51.0
     },
     {
      "chord": "Ebm",
      "text": "بگردی",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "اگه راستش مردی، ",
      "t": 57.0
     },
     {
      "chord": "Ab",
      "text": "باید دنبالم ",
      "t": 60.0
     },
     {
      "chord": "Ebm",
      "text": "بگردی",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس بند ۱ و همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Ebm",
      "text": "بازی قایم‌موشک ",
      "t": 66.0
     },
     {
      "chord": "Abm",
      "text": "حالی داره",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "با یه دختر بانمک ",
      "t": 72.0
     },
     {
      "chord": "Abm",
      "text": "حالی داره",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "موش‌موشک، آسه برو، ",
      "t": 78.0
     },
     {
      "chord": "Bb",
      "text": "بازی کردی",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "اگه پیداش بکنی، ",
      "t": 84.0
     },
     {
      "chord": "Bb",
      "text": "خیلی ",
      "t": 87.0
     },
     {
      "chord": "Ebm",
      "text": "مردی",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Ebm",
      "text": "خلاصه آخر پیداش می‌کردم، ",
      "t": 93.0
     },
     {
      "chord": "Abm",
      "text": "تو می‌تونستم نگاش ",
      "t": 96.0
     },
     {
      "chord": "Ebm",
      "text": "می‌کردم",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "می‌گفت دوره بگردم، ",
      "t": 102.0
     },
     {
      "chord": "Bb",
      "text": "منم دورش ",
      "t": 105.0
     },
     {
      "chord": "Ebm",
      "text": "می‌گشتم",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "می‌گفت دوره بگردم، ",
      "t": 111.0
     },
     {
      "chord": "Bb",
      "text": "منم دورش ",
      "t": 114.0
     },
     {
      "chord": "Ebm",
      "text": "می‌گشتم",
      "t": 117.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "age-ye-rooz-beri-safar-faramarz-aslani",
 "title": "اگه یه روز بری سفر",
 "artist": "فرامرز اصلانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 88,
 "difficulty": "متوسط",
 "poster": "posters/age-ye-rooz-beri-safar-faramarz-aslani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ اگه یه روز بری سفر از فرامرز اصلانی در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "اگه یه روز بری سفر، ",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "بری ز پیشم بی‌خبر",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "اسیر رویاها می‌شم، ",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "دوباره باز تنها می‌شم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "به شب می‌گم ",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "پیشم بمونه، به",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "F#",
      "text": "باد می‌گم تا صبح بخونه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "بخونه از دیار یاری، ",
      "t": 21.0
     },
     {
      "chord": "F#",
      "text": "چرا می‌ری ",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "تنهام می‌ذاری",
      "t": 27.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "اگه فراموشم کنی، ",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "ترک آغوشم کنی",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "پرنده‌ی دریا می‌شم، ",
      "t": 36.0
     },
     {
      "chord": "F#",
      "text": "تو چنگ موج رها می‌شم",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "به دل می‌گم خاموش بمونه، ",
      "t": 42.0
     },
     {
      "chord": "F#",
      "text": "می‌رم که هر کسی بدونه",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "می‌رم به سوی ",
      "t": 48.0
     },
     {
      "chord": "Bm",
      "text": "اون دیاری که توش منو",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "F#",
      "text": "تنها ",
      "t": 54.0
     },
     {
      "chord": "Bm",
      "text": "نذاری",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "اگه یه روزی نوم تو ",
      "t": 60.0
     },
     {
      "chord": "A",
      "text": "تو گوش من صدا کنه",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "دوباره باز غمت میاد، ",
      "t": 66.0
     },
     {
      "chord": "F#",
      "text": "منو ز غم رها کنه",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "اگه بازم دلت می‌خواد ",
      "t": 72.0
     },
     {
      "chord": "A",
      "text": "یار یکدگر باشیم",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تموم جونم که باز ",
      "t": 78.0
     },
     {
      "chord": "F#",
      "text": "تو رو ",
      "t": 81.0
     },
     {
      "chord": "Bm",
      "text": "صدا کنه",
      "t": 84.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "ahoo-ye-vahshi-faramarz-aslani",
 "title": "آهوی وحشی",
 "artist": "فرامرز اصلانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/ahoo-ye-vahshi-faramarz-aslani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ آهوی وحشی از فرامرز اصلانی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "الا ای آهوی ",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "وحشی،",
      "t": 3.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " کجایی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مرا با توست ",
      "t": 9.0
     },
     {
      "chord": "B7",
      "text": "چندین ",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "آشنایی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "دو تنها و دو ",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "سرگردان، دو",
      "t": 21.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " بی‌کس",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "دد و دامت کمین از ",
      "t": 27.0
     },
     {
      "chord": "B7",
      "text": "پیش و از ",
      "t": 30.0
     },
     {
      "chord": "Em",
      "text": "پس",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بیا تا حال ",
      "t": 36.0
     },
     {
      "chord": "Em",
      "text": "یکدیگر",
      "t": 39.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " بدانیم",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مراد هم بجوییم ",
      "t": 45.0
     },
     {
      "chord": "B7",
      "text": "ار ",
      "t": 48.0
     },
     {
      "chord": "Em",
      "text": "توانیم",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "که می‌بینم که ",
      "t": 54.0
     },
     {
      "chord": "Em",
      "text": "این دشت",
      "t": 57.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " مشوش",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "چراگاهی ندارد ",
      "t": 63.0
     },
     {
      "chord": "B7",
      "text": "خرم و ",
      "t": 66.0
     },
     {
      "chord": "Em",
      "text": "خوش",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "که خواهد شد، ",
      "t": 72.0
     },
     {
      "chord": "Em",
      "text": "بگویید ای",
      "t": 75.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " رفیقان",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "رفیق بی‌کسان، ",
      "t": 81.0
     },
     {
      "chord": "B7",
      "text": "یار ",
      "t": 84.0
     },
     {
      "chord": "Em",
      "text": "غریبان",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "مگر خضر مبارک‌پی ",
      "t": 90.0
     },
     {
      "chord": "Am",
      "text": "درآید",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "ز یمن همتش ",
      "t": 96.0
     },
     {
      "chord": "B7",
      "text": "کاری ",
      "t": 99.0
     },
     {
      "chord": "Em",
      "text": "گشاید",
      "t": 102.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "چو آن سرو روان ",
      "t": 105.0
     },
     {
      "chord": "Am",
      "text": "شد کاروانی",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "ز شاخ سرو می‌کن ",
      "t": 111.0
     },
     {
      "chord": "B7",
      "text": "سایبانی",
      "t": 114.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "لب سرچشمه‌ای و ",
      "t": 117.0
     },
     {
      "chord": "Am",
      "text": "طرف جویی",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "نم اشکی و با خود ",
      "t": 123.0
     },
     {
      "chord": "B7",
      "text": "گفت‌وگویی",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "به یاد رفتگان و ",
      "t": 129.0
     },
     {
      "chord": "Am",
      "text": "دوستداران",
      "t": 132.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "موافق گرد با ",
      "t": 135.0
     },
     {
      "chord": "B7",
      "text": "ابر ",
      "t": 138.0
     },
     {
      "chord": "Em",
      "text": "بهاران",
      "t": 141.0
     }
    ]
   ]
  },
  {
   "label": "بند ۴",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "چو نالان آمدت ",
      "t": 144.0
     },
     {
      "chord": "Am",
      "text": "آب روان پیش",
      "t": 147.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مدد بخشش ز آب ",
      "t": 150.0
     },
     {
      "chord": "B7",
      "text": "دیده‌ی ",
      "t": 153.0
     },
     {
      "chord": "Em",
      "text": "خویش",
      "t": 156.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نکرد آن همدم ",
      "t": 159.0
     },
     {
      "chord": "Am",
      "text": "دیرین مدارا",
      "t": 162.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مسلمانان، مسلمانان، ",
      "t": 165.0
     },
     {
      "chord": "B7",
      "text": "خدا را ",
      "t": 168.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "مگر خضر مبارک‌پی ",
      "t": 171.0
     },
     {
      "chord": "Am",
      "text": "تواند",
      "t": 174.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "که این تنها بدان ",
      "t": 177.0
     },
     {
      "chord": "B7",
      "text": "تنها ",
      "t": 180.0
     },
     {
      "chord": "Em",
      "text": "رساند",
      "t": 183.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "del-asireh-faramarz-aslani",
 "title": "دل اسیره",
 "artist": "فرامرز اصلانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 100,
 "difficulty": "متوسط",
 "poster": "posters/del-asireh-faramarz-aslani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دل اسیره از فرامرز اصلانی در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱ (در پایان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "می‌دونی دل اسیره، ",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "اسیره تا ",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "بمیره",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "می‌دونی بدون تو ",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "دلم ",
      "t": 12.0
     },
     {
      "chord": "E",
      "text": "آروم ",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "نگیره",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "می‌دونی دل تنگ تو، ",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "نموده آهنگ ",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "تو",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "ولی بیهوده جوید، ",
      "t": 30.0
     },
     {
      "chord": "Dm",
      "text": "بسی ",
      "t": 33.0
     },
     {
      "chord": "E",
      "text": "بیهوده ",
      "t": 36.0
     },
     {
      "chord": "Am",
      "text": "پوید",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "G",
      "text": "به من بگو بی‌وفا، ",
      "t": 42.0
     },
     {
      "chord": "G",
      "text": "حالا یار که",
      "t": 45.0,
      "carry": true
     },
     {
      "chord": "C",
      "text": " هستی",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "خزان عمرم رسید، ",
      "t": 51.0
     },
     {
      "chord": "E",
      "text": "نوبهار که ",
      "t": 54.0
     },
     {
      "chord": "Am",
      "text": "هستی",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "می‌خوام برم دور دورا، ",
      "t": 60.0
     },
     {
      "chord": "G",
      "text": "دلم طاقت",
      "t": 63.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": " نداره",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "دست غم تو داره ",
      "t": 69.0
     },
     {
      "chord": "E",
      "text": "روزامو ",
      "t": 72.0
     },
     {
      "chord": "Am",
      "text": "می‌شماره",
      "t": 75.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "mard-e-tanha-ye-shab-habib",
 "title": "مرد تنهای شب",
 "artist": "حبیب",
 "genre": "راک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 82,
 "difficulty": "متوسط",
 "poster": "posters/mard-e-tanha-ye-shab-habib.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مرد تنهای شب از حبیب در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "من مرد تنهای شبم، ",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "مهر خموشی بر لبم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تنها و غمگین رفته‌ام، ",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "دل از همه گسسته‌ام",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "تنهای تنها، ",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "غمگین و رسوا",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تنها و بی‌فردا ",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "منم",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "من مرد تنهای شبم، ",
      "t": 24.0
     },
     {
      "chord": "D",
      "text": "صد قصه مانده بر لبم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از شهر تو من رفته‌ام، ",
      "t": 30.0
     },
     {
      "chord": "G",
      "text": "کوله‌بارم را بسته‌ام",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بی‌فکر فردا، با ",
      "t": 36.0
     },
     {
      "chord": "D",
      "text": "خود و تنها",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "عابر این شب‌ها ",
      "t": 42.0
     },
     {
      "chord": "Em",
      "text": "منم",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار بندها",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "من مرد تنهای شبم، ",
      "t": 48.0
     },
     {
      "chord": "D",
      "text": "مهر خموشی بر لبم",
      "t": 51.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "madar-habib",
 "title": "مادر",
 "artist": "حبیب",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/madar-habib.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مادر از حبیب در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "مادر، بی‌تو تنها و غریبم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "اتاق خالی‌ام بی‌تو چه سرده",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "مادر، مادر خوب و قشنگم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "بدون تو دل من ",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "پر درده",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "فضای خونه بی‌بوی تو هیچه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "صدای تو هنوز اینجا می‌پیچه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مادر، ",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "مادر",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "هنوزم تو دلم ",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "تموم قصه‌هات جوونه",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D",
      "text": "خاله سوسکه دیگه شعر آشتی",
      "t": 33.0
     },
     {
      "chord": "D",
      "text": " مثه قدیما نمی‌خونه",
      "t": 36.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "مادر، ",
      "t": 39.0
     },
     {
      "chord": "Em",
      "text": "مادر",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "شبا با صدای ",
      "t": 45.0
     },
     {
      "chord": "Em",
      "text": "لالایی‌های تو خوابیدم",
      "t": 48.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "D",
      "text": "لالایی مادرم، حالا نوبت توست",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تو بخواب ",
      "t": 54.0
     },
     {
      "chord": "Em",
      "text": "امیدم",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مادر، ",
      "t": 60.0
     },
     {
      "chord": "Em",
      "text": "مادر",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار بند ۱ و ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "مادر، بی‌تو تنها و غریبم",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "kharchangha-ye-mordabi-habib",
 "title": "خرچنگ‌های مردابی",
 "artist": "حبیب",
 "genre": "راک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 88,
 "difficulty": "متوسط",
 "poster": "posters/kharchangha-ye-mordabi-habib.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خرچنگ‌های مردابی از حبیب در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "در این زمانه‌ی بی‌های‌وهوی ",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "لال‌پرست",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "خوشا به حال کلاغان ",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "قیل‌وقال‌پرست",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "چگونه شرح دهم لحظه‌لحظه‌ی ",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "خود را",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "برای این همه ",
      "t": 18.0
     },
     {
      "chord": "D",
      "text": "ناباور ",
      "t": 21.0
     },
     {
      "chord": "C",
      "text": "خیال‌پرست",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بعد از هر بند تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "به شب‌نشینی خرچنگ‌های ",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "مردابی",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "چگونه رقص کند ماهی ",
      "t": 33.0
     },
     {
      "chord": "D",
      "text": "زلال‌پرست",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "رسیده‌ها چه غریب و نچیده ",
      "t": 39.0
     },
     {
      "chord": "Em",
      "text": "می‌افتند",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "به پای هرزه‌علف‌های ",
      "t": 45.0
     },
     {
      "chord": "C",
      "text": "باغ ",
      "t": 48.0
     },
     {
      "chord": "Bm",
      "text": "کال‌پرست",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "رسیده‌ام به کمالی که جز ",
      "t": 54.0
     },
     {
      "chord": "C",
      "text": "انالحق نیست",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "کمال دار برای منِ ",
      "t": 60.0
     },
     {
      "chord": "Bm",
      "text": "کمال‌پرست",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "هنوز زنده‌ام و زنده بودنم ",
      "t": 66.0
     },
     {
      "chord": "Em",
      "text": "خاری‌ست",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "به تنگ‌چشمی نامردم ",
      "t": 72.0
     },
     {
      "chord": "C",
      "text": "زوال‌پرست",
      "t": 75.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "jomeh-farhad-mehrad",
 "title": "جمعه",
 "artist": "فرهاد مهراد",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/jomeh-farhad-mehrad.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ جمعه از فرهاد مهراد در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "توی قاب خیس این پنجره‌ها",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عکسی از جمعه‌ی غمگین ",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "می‌بینم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "چه سیاهه به ",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "تنش رخت عزا",
      "t": 12.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تو چشاش ابرای سنگین ",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "می‌بینم",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C",
      "text": "داره از ابر سیاه ",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "خون می‌چکه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "جمعه‌ها خون جای بارون می‌چکه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نفسم درنمیاد، جمعه‌ها سر نمیاد",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "B7",
      "text": "کاش می‌بستم چشامو، ",
      "t": 33.0
     },
     {
      "chord": "Em",
      "text": "این ازم برنمیاد",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "عمر جمعه به ",
      "t": 39.0
     },
     {
      "chord": "Em",
      "text": "هزار سال می‌رسه",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "جمعه‌ها غم دیگه بیداد ",
      "t": 45.0
     },
     {
      "chord": "Em",
      "text": "می‌کنه",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "آدم از دست ",
      "t": 51.0
     },
     {
      "chord": "Em",
      "text": "خودش خسته می‌شه",
      "t": 54.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "با لبای بسته فریاد ",
      "t": 57.0
     },
     {
      "chord": "Em",
      "text": "می‌کنه",
      "t": 60.0
     }
    ]
   ]
  },
  {
   "label": "بند پایانی",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "جمعه وقت رفتنه، موسم دل‌کندنه",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "خنجر از پشت می‌زنه ",
      "t": 66.0
     },
     {
      "chord": "B7",
      "text": "اون که همراه ",
      "t": 69.0
     },
     {
      "chord": "Em",
      "text": "منه",
      "t": 72.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "mard-e-tanha-farhad-mehrad",
 "title": "مرد تنها",
 "artist": "فرهاد مهراد",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/mard-e-tanha-farhad-mehrad.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مرد تنها از فرهاد مهراد در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "با صدای بی‌صدا، ",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "مثل یک کوه بلند",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "مثل یک خواب کوتاه، یه ",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "مرد بود، یه مرد",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "با دستای فقیر، با ",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "چشمای محروم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "با پاهای خسته، یه ",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "مرد بود، یه مرد",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "شب با تابوت سیاه ",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "نشست توی چشماش",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "خاموش شد ستاره، ",
      "t": 30.0
     },
     {
      "chord": "Dm",
      "text": "افتاد روی خاک",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "سایه‌اش هم نمی‌موند ",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "هرگز پشت سرش",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "غمگین بود و خسته، ",
      "t": 42.0
     },
     {
      "chord": "Dm",
      "text": "تنهای تنها",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "پل",
   "lines": [
    [
     {
      "chord": "F",
      "text": "با لب‌های تشنه به ",
      "t": 48.0
     },
     {
      "chord": "C",
      "text": "عکس یه چشمه",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "نرسید تا ببینه ",
      "t": 54.0
     },
     {
      "chord": "A7",
      "text": "قطره، قطره، قطره آب",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "در شب بی‌تپش، ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "این طرف، اون طرف",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "می‌افتاد تا بشنفه ",
      "t": 66.0
     },
     {
      "chord": "Dm",
      "text": "صدا، صدای پا",
      "t": 69.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "gonjeshkak-e-ashi-mashi-farhad-mehrad",
 "title": "گنجشکک اشی‌مشی",
 "artist": "فرهاد مهراد",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 96,
 "difficulty": "متوسط",
 "poster": "posters/gonjeshkak-e-ashi-mashi-farhad-mehrad.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ گنجشکک اشی‌مشی از فرهاد مهراد در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "G",
      "text": "گنجشکک اشی‌مشی، ",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "لب بوم ما ",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "مشین",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "بارون میاد خیس می‌شی، ",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "برف میاد ",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "گوله می‌شی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "می‌افتی تو حوض ",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "نقاشی",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "خیس می‌شی، گوله می‌شی، ",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "می‌افتی تو ",
      "t": 27.0
     },
     {
      "chord": "A",
      "text": "حوض ",
      "t": 30.0
     },
     {
      "chord": "Bm",
      "text": "نقاشی",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "پرسش و پاسخ",
   "lines": [
    [
     {
      "chord": "A",
      "text": "کی می‌گیره؟ ",
      "t": 36.0
     },
     {
      "chord": "Bm",
      "text": "فراش‌باشی",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "کی می‌کشه؟ ",
      "t": 42.0
     },
     {
      "chord": "Bm",
      "text": "قصاب‌باشی",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "کی می‌پزه؟ ",
      "t": 48.0
     },
     {
      "chord": "G",
      "text": "آشپزباشی",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "کی می‌خوره؟ ",
      "t": 54.0
     },
     {
      "chord": "G",
      "text": "حاکم‌باشی",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار بند",
   "lines": [
    [
     {
      "chord": "G",
      "text": "گنجشکک اشی‌مشی، ",
      "t": 60.0
     },
     {
      "chord": "A",
      "text": "لب بوم ما ",
      "t": 63.0
     },
     {
      "chord": "Bm",
      "text": "مشین",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "vaysa-donya-reza-sadeghi",
 "title": "وایسا دنیا",
 "artist": "رضا صادقی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 118,
 "difficulty": "متوسط",
 "poster": "posters/vaysa-donya-reza-sadeghi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ وایسا دنیا از رضا صادقی در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "من دیگه خسته ",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "شدم بس که چشمام بارونیه",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "پس دلم تا ",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "کی فضای غصه رو",
      "t": 9.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "مهمونیه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "من دیگه بسه ",
      "t": 15.0
     },
     {
      "chord": "C#m",
      "text": "برام تحمل این همه غم",
      "t": 18.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "بسه جنگ بی‌ثمر برای هر ",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "زیاد و کم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "وقتی فایده‌ای نداره ",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "غصه خوردن واسه چی",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "واسه عشقای توخالی ساده مردن ",
      "t": 33.0
     },
     {
      "chord": "B",
      "text": "واسه چی",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "نمی‌خوام چوب حراجی ",
      "t": 39.0
     },
     {
      "chord": "C#m",
      "text": "رو به قلبم بزنم",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "نمی‌خوام گناه بی‌عشقی ",
      "t": 45.0
     },
     {
      "chord": "A",
      "text": "بیفته گردنم",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "نمی‌خوام دربه‌در پیچ‌وخم ",
      "t": 51.0
     },
     {
      "chord": "C#m",
      "text": "این جاده شم",
      "t": 54.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "واسه آتیش همه یه هیزم ",
      "t": 57.0
     },
     {
      "chord": "A",
      "text": "آماده شم",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "یا یه موجود ",
      "t": 63.0
     },
     {
      "chord": "F#m",
      "text": "کم و خالی پرافاده شم",
      "t": 66.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "وایسا دنیا، وایسا دنیا، ",
      "t": 69.0
     },
     {
      "chord": "C#m",
      "text": "من می‌خوام پیاده شم",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "همه حرف خوب ",
      "t": 75.0
     },
     {
      "chord": "C#m",
      "text": "می‌زنن اما کی ",
      "t": 78.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "خوبه این وسط",
      "t": 81.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "بد و خوبش ",
      "t": 84.0
     },
     {
      "chord": "B",
      "text": "به شما، ما که رسیدیم",
      "t": 87.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "ته خط",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "قربونت برم خدا، ",
      "t": 93.0
     },
     {
      "chord": "F#m",
      "text": "چقدر غریبی رو زمین",
      "t": 96.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "آره دنیا ما ",
      "t": 99.0
     },
     {
      "chord": "A",
      "text": "نخواستیم دلو با",
      "t": 102.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "خودت ببین",
      "t": 105.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "این همه چرخیدی ",
      "t": 108.0
     },
     {
      "chord": "C#m",
      "text": "و چرخوندی آخرش چی شد",
      "t": 111.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "اون بلیط شانس دائم بگو ",
      "t": 114.0
     },
     {
      "chord": "A",
      "text": "قسمت کی شد",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "همه درویش، همه ",
      "t": 120.0
     },
     {
      "chord": "F#m",
      "text": "عارف، جای عاشق پس کجاست",
      "t": 123.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "این همه طلسم ",
      "t": 126.0
     },
     {
      "chord": "A",
      "text": "و ورد، جای خوش‌دعا",
      "t": 129.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "کجاست",
      "t": 132.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "meshki-rang-e-eshghe-reza-sadeghi",
 "title": "مشکی رنگ عشقه",
 "artist": "رضا صادقی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/meshki-rang-e-eshghe-reza-sadeghi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مشکی رنگ عشقه از رضا صادقی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "مشکی رنگ عشقه",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "مثل رنگ چشای مهربونه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "مشکی رنگ عشقه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مثل شبای قلب ",
      "t": 9.0
     },
     {
      "chord": "B7",
      "text": "آسمونه",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "کی می‌گه رنگ ",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "غم سیاهه، رنگ خوش سپیدی",
      "t": 18.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "کی می‌گه آبیه رنگ صداقت، ",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "مشکیه رنگ پلیدی",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "چرا یه عده‌ای مشکی رو ",
      "t": 27.0
     },
     {
      "chord": "D",
      "text": "رنگ غم می‌دونن",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "مگه رنگ پر پرستوی عشقو ",
      "t": 33.0
     },
     {
      "chord": "B7",
      "text": "ندیدن",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "ستاره با قشنگیاش ",
      "t": 39.0
     },
     {
      "chord": "Em",
      "text": "تو رنگ شب قشنگه",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تموم رنگای دنیا دو رنگن، ",
      "t": 45.0
     },
     {
      "chord": "Em",
      "text": "مشکی تا ابد یه رنگه",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "واسه نوشتن یه‌رنگی دفتر عاشق",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "خط یه‌رنگ و بی‌دغدغه‌ی ",
      "t": 54.0
     },
     {
      "chord": "Em",
      "text": "مشکی قشنگه",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "من تو رنگ ",
      "t": 60.0
     },
     {
      "chord": "Em",
      "text": "موهای سیاه نازنینم",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "چیزی به جز ",
      "t": 66.0
     },
     {
      "chord": "Am",
      "text": "یه‌رنگی و صفای دل",
      "t": 69.0,
      "carry": true
     },
     {
      "chord": "Em",
      "text": "ندیدم",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از زبون عاشقای بیدار شبونه",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "هیچ پلیدی از سیاهی شب ",
      "t": 78.0
     },
     {
      "chord": "B7",
      "text": "نشنیدم",
      "t": 81.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "mamnoonam-reza-sadeghi",
 "title": "ممنونم",
 "artist": "رضا صادقی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/mamnoonam-reza-sadeghi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ممنونم از رضا صادقی در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "بده دستاتو به ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "من تا باورم شه پیشمی",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "می‌دونم خوب می‌دونی ",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "تو تاروپود و",
      "t": 9.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "ریشمی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تو که از ",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "دنیا گذشتی واسه ",
      "t": 18.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "یک خنده‌ی من",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "چرا من نگذرم ",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "از یه پوست ",
      "t": 27.0,
      "carry": true
     },
     {
      "chord": "F",
      "text": "و خون به",
      "t": 30.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "اسم تن",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تو خیالمم نبود ",
      "t": 36.0
     },
     {
      "chord": "Dm",
      "text": "دوباره عاشقی کنم",
      "t": 39.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "ممنونم اجازه دادی با ",
      "t": 42.0
     },
     {
      "chord": "E",
      "text": "تو زندگی کنم",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "می‌دونی با تو ",
      "t": 48.0
     },
     {
      "chord": "Am",
      "text": "پرم از شعر و ستاره",
      "t": 51.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "می‌دونی بی‌تو لحظه ",
      "t": 54.0
     },
     {
      "chord": "E",
      "text": "حرمتی نداره",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "می‌دونی در تو ",
      "t": 60.0
     },
     {
      "chord": "F",
      "text": "این خدا بوده",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G",
      "text": "که تونسته گل عشقو ",
      "t": 66.0
     },
     {
      "chord": "Am",
      "text": "بکاره",
      "t": 69.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "وقتی حتی پیشمی ",
      "t": 72.0
     },
     {
      "chord": "Am",
      "text": "دلم برات تنگ می‌شه باز",
      "t": 75.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "عشق تو تو ",
      "t": 78.0
     },
     {
      "chord": "Dm",
      "text": "لحظه‌ها حادثه‌ساز و",
      "t": 81.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "قصه‌ساز",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "به جون خودت ",
      "t": 87.0
     },
     {
      "chord": "Am",
      "text": "که بی‌تو از ",
      "t": 90.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "نفس هم سیر می‌شم",
      "t": 93.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "نمی‌دونم چی می‌شه، بدجوری ",
      "t": 96.0
     },
     {
      "chord": "E",
      "text": "گوشه‌گیر می‌شم",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ممنونم که بچه‌بازی‌هامو طاقت می‌کنی",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "هرچقدر بد می‌شم اما تو ",
      "t": 105.0
     },
     {
      "chord": "E",
      "text": "نجابت می‌کنی",
      "t": 108.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "salam-e-akhar-ehsan-khajeh-amiri",
 "title": "سلام آخر",
 "artist": "احسان خواجه‌امیری",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "tempo": 68,
 "difficulty": "متوسط",
 "poster": "posters/salam-e-akhar-ehsan-khajeh-amiri.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ سلام آخر از احسان خواجه‌امیری در گام Fm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "سلام ای غروب ",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "غریبانه‌ی ",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "دل",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "سلام ای طلوع ",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "سحرگاه رفتن",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "سلام ای غم ",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "لحظه‌های جدایی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "خداحافظ ای ",
      "t": 21.0
     },
     {
      "chord": "Eb",
      "text": "شعر ",
      "t": 24.0
     },
     {
      "chord": "Bbm",
      "text": "شب‌های روشن",
      "t": 27.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (مصرع اول تکرار بند ۱)",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "خداحافظ ای ",
      "t": 30.0
     },
     {
      "chord": "Bbm",
      "text": "قصه‌ی عاشقانه",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "خداحافظ ای ",
      "t": 36.0
     },
     {
      "chord": "Ab",
      "text": "آبی روشن عشق",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "خداحافظ ای ",
      "t": 42.0
     },
     {
      "chord": "Eb",
      "text": "عطر ",
      "t": 45.0
     },
     {
      "chord": "Bbm",
      "text": "شعر شبانه",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "خداحافظ ای ",
      "t": 51.0
     },
     {
      "chord": "Db",
      "text": "همنشین همیشه",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "خداحافظ ای ",
      "t": 57.0
     },
     {
      "chord": "Eb",
      "text": "داغ بر دل نشسته",
      "t": 60.0
     }
    ]
   ]
  },
  {
   "label": "پل",
   "lines": [
    [
     {
      "chord": "Eb",
      "text": "تو تنها نمی‌مانی ",
      "t": 63.0
     },
     {
      "chord": "Eb",
      "text": "ای مانده بی‌من",
      "t": 66.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تو را می‌سپارم به ",
      "t": 69.0
     },
     {
      "chord": "Db",
      "text": "دل‌های خسته",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تو را می‌سپارم به ",
      "t": 75.0
     },
     {
      "chord": "Db",
      "text": "مینای مهتاب",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تو را می‌سپارم به ",
      "t": 81.0
     },
     {
      "chord": "Eb",
      "text": "دامان دریا",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "اگر شب‌نشینم، اگر شب‌شکسته",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تو را می‌سپارم به ",
      "t": 90.0
     },
     {
      "chord": "Eb",
      "text": "رؤیای فردا",
      "t": 93.0
     }
    ]
   ]
  },
  {
   "label": "بند پایانی",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "به شب می‌سپارم ",
      "t": 96.0
     },
     {
      "chord": "Bbm",
      "text": "تو را تا نسوزد",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "به دل می‌سپارم ",
      "t": 102.0
     },
     {
      "chord": "Bbm",
      "text": "تو را تا نمیرد",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "اگر چشمه‌ی واژه از ",
      "t": 108.0
     },
     {
      "chord": "Ab",
      "text": "غم نخشکد",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اگر روزگار ",
      "t": 114.0
     },
     {
      "chord": "Eb",
      "text": "این صدا را ",
      "t": 117.0
     },
     {
      "chord": "Bbm",
      "text": "نگیرد",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "خداحافظ ای ",
      "t": 123.0
     },
     {
      "chord": "Bbm",
      "text": "برگ و بار دل من",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "خداحافظ ای ",
      "t": 129.0
     },
     {
      "chord": "Bbm",
      "text": "سایه‌سار همیشه",
      "t": 132.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "اگر سبز رفتی، ",
      "t": 135.0
     },
     {
      "chord": "Ab",
      "text": "اگر زرد ماندم",
      "t": 138.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "خداحافظ ای ",
      "t": 141.0
     },
     {
      "chord": "Eb",
      "text": "نوبهار ",
      "t": 144.0
     },
     {
      "chord": "Bbm",
      "text": "همیشه",
      "t": 147.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "nabordeh-ranj-ehsan-khajeh-amiri",
 "title": "نابرده رنج",
 "artist": "احسان خواجه‌امیری",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/nabordeh-ranj-ehsan-khajeh-amiri.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نابرده رنج از احسان خواجه‌امیری در گام Fm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "برام هیچ حسی ",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "شبیه تو نیست",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "کنار تو درگیر ",
      "t": 6.0
     },
     {
      "chord": "Db",
      "text": "آرامشم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "همین از تمام ",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "جهان کافیه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "همین که کنارت ",
      "t": 18.0
     },
     {
      "chord": "Db",
      "text": "نفس ",
      "t": 21.0
     },
     {
      "chord": "Eb",
      "text": "می‌کشم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "برام هیچ حسی ",
      "t": 27.0
     },
     {
      "chord": "Fm",
      "text": "شبیه تو نیست",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "تو پایان هر ",
      "t": 33.0
     },
     {
      "chord": "Db",
      "text": "جستجوی منی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تماشای تو ",
      "t": 39.0
     },
     {
      "chord": "Cm",
      "text": "عین آرامشه",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو زیباترین ",
      "t": 45.0
     },
     {
      "chord": "Db",
      "text": "آرزوی ",
      "t": 48.0
     },
     {
      "chord": "Eb",
      "text": "منی",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "منو از ",
      "t": 54.0
     },
     {
      "chord": "Fm",
      "text": "این عذاب ",
      "t": 57.0
     },
     {
      "chord": "Bbm",
      "text": "رها ",
      "t": 60.0
     },
     {
      "chord": "Fm",
      "text": "نمی‌کنی",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "کنارمی، به ",
      "t": 66.0
     },
     {
      "chord": "Db",
      "text": "من",
      "t": 69.0
     },
     {
      "chord": "Fm",
      "text": "نگاه ",
      "t": 72.0
     },
     {
      "chord": "Bbm",
      "text": "نمی‌کنی",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "تمام قلب تو ",
      "t": 78.0
     },
     {
      "chord": "Db",
      "text": "به من نمی‌رسه",
      "t": 81.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "همین که فکرمی ",
      "t": 84.0
     },
     {
      "chord": "Bbm",
      "text": "برای من بسه",
      "t": 87.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "از این عادت ",
      "t": 90.0
     },
     {
      "chord": "Bbm",
      "text": "با تو بودن هنوز",
      "t": 93.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "ببین لحظه‌لحظه‌م کنارت خوشه",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "همین عادت با ",
      "t": 99.0
     },
     {
      "chord": "Eb",
      "text": "تو بودن یه",
      "t": 102.0,
      "carry": true
     },
     {
      "chord": "Bbm",
      "text": "روز",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اگه بی‌تو باشم ",
      "t": 108.0
     },
     {
      "chord": "Cm",
      "text": "منو می‌کشه",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "یه وقتایی انقدر حالم بده",
      "t": 114.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "که می‌پرسم از ",
      "t": 117.0
     },
     {
      "chord": "Bbm",
      "text": "هر کسی حالتو",
      "t": 120.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "یه روزایی حس ",
      "t": 123.0
     },
     {
      "chord": "Eb",
      "text": "می‌کنم پشت من",
      "t": 126.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "همه‌ی شهر می‌گرده ",
      "t": 129.0
     },
     {
      "chord": "Db",
      "text": "دنبال ",
      "t": 132.0
     },
     {
      "chord": "Eb",
      "text": "تو",
      "t": 135.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "bara-ye-akharin-bar-ehsan-khajeh-amiri",
 "title": "برای آخرین بار",
 "artist": "احسان خواجه‌امیری",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/bara-ye-akharin-bar-ehsan-khajeh-amiri.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ برای آخرین بار از احسان خواجه‌امیری در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "برای آخرین بار، ",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "خدا کنه بباره",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تو این شب کویری، یه ",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "قطره از ستاره",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "همیشه بودی و من ",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "تو رو ندیدم انگار",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "بگو، بگو که هستی، ",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "برای آخرین بار",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (در پایان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "وقتی دوری، ",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "تنهایی‌م نزدیکه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "قلبم بی‌تو ",
      "t": 30.0
     },
     {
      "chord": "G",
      "text": "می‌ترسه، ",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "تاریکه",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "چه لحظه‌ها که بی‌تو ",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "یکی‌یکی گذشتن",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "عمرمو بردن اما یه ",
      "t": 45.0
     },
     {
      "chord": "G",
      "text": "لحظه",
      "t": 48.0
     },
     {
      "chord": "Am",
      "text": "برنگشتن",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "تو چشم من نگاه کن، ",
      "t": 54.0
     },
     {
      "chord": "Am",
      "text": "منو به گریه نسپار",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "A7",
      "text": "حالا که با تو هستم، ",
      "t": 60.0
     },
     {
      "chord": "Dm",
      "text": "برای اولین بار",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "برای آخرین بار",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "madar-e-sefr-darajeh-alireza-ghorbani",
 "title": "مدار صفر درجه",
 "artist": "علیرضا قربانی",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Abm",
 "tempo": 66,
 "difficulty": "متوسط",
 "poster": "posters/madar-e-sefr-darajeh-alireza-ghorbani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مدار صفر درجه از علیرضا قربانی در گام Abm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Abm",
      "text": "وقتی گریبان عدم با ",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "دست خلقت می‌درید",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "وقتی ابد چشم تو را ",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "پیش از ازل می‌آفرید",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "وقتی زمین ناز ",
      "t": 12.0
     },
     {
      "chord": "Abm",
      "text": "تو را در",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "آسمان‌ها می‌کشید",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "وقتی عطش طعم ",
      "t": 21.0
     },
     {
      "chord": "Abm",
      "text": "تو را با",
      "t": 24.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "اشک‌هایم می‌چشید",
      "t": 27.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Abm",
      "text": "من عاشق چشمت شدم، ",
      "t": 30.0
     },
     {
      "chord": "Cm",
      "text": "نه عقل بود ",
      "t": 33.0
     },
     {
      "chord": "Cm",
      "text": "و نه دلی",
      "t": 36.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "چیزی نمی‌دانم از این ",
      "t": 39.0
     },
     {
      "chord": "Cm",
      "text": "دیوانگی و عاقلی",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "یک آن شد ",
      "t": 45.0
     },
     {
      "chord": "Abm",
      "text": "این عاشق شدن،",
      "t": 48.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "دنیا همان یک لحظه بود",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "آن دم که ",
      "t": 54.0
     },
     {
      "chord": "Abm",
      "text": "چشمانت مرا از",
      "t": 57.0,
      "carry": true
     },
     {
      "chord": "Cm",
      "text": "عمق چشمانم ربود",
      "t": 60.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Abm",
      "text": "وقتی که من عاشق شدم ",
      "t": 63.0
     },
     {
      "chord": "Cm",
      "text": "شیطان به نامم سجده کرد",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "آدم زمینی‌تر شد و ",
      "t": 69.0
     },
     {
      "chord": "Cm",
      "text": "عالم به آدم سجده کرد",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "من بودم و چشمان تو، ",
      "t": 75.0
     },
     {
      "chord": "Cm",
      "text": "نه آتشی و نه گلی",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "چیزی نمی‌دانم از این ",
      "t": 81.0
     },
     {
      "chord": "Cm",
      "text": "دیوانگی و عاقلی",
      "t": 84.0
     }
    ]
   ]
  },
  {
   "label": "پایان",
   "lines": [
    [
     {
      "chord": "Abm",
      "text": "من عاشق چشمت شدم، ",
      "t": 87.0
     },
     {
      "chord": "Cm",
      "text": "شاید کمی هم بیشتر",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "چیزی در آن سوی یقین، ",
      "t": 93.0
     },
     {
      "chord": "Cm",
      "text": "شاید کمی هم کیش‌تر",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "آغاز و ختم ماجرا ",
      "t": 99.0
     },
     {
      "chord": "Cm",
      "text": "لمس تماشای تو بود",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "Abm",
      "text": "دیگر فقط تصویر من در ",
      "t": 105.0
     },
     {
      "chord": "Cm",
      "text": "مردمک‌های تو بود",
      "t": 108.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "khial-e-khosh-alireza-ghorbani",
 "title": "خیال خوش",
 "artist": "علیرضا قربانی",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 74,
 "difficulty": "متوسط",
 "poster": "posters/khial-e-khosh-alireza-ghorbani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خیال خوش از علیرضا قربانی در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "تو آه منی، ",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "اشتباه منی",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "چگونه هنوز از ",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "تو",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "می‌گویم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تو همسفر ",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "نیمه‌راه منی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "چگونه هنوز از ",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "تو",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "می‌گویم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "پناه منی، ",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "تکیه‌گاه منی",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "که زمزمه‌ات ",
      "t": 36.0
     },
     {
      "chord": "C",
      "text": "مانده در ",
      "t": 39.0
     },
     {
      "chord": "Dm",
      "text": "گوشم",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "گناه منی، ",
      "t": 45.0
     },
     {
      "chord": "A",
      "text": "بی‌گناه منی",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "که بار غمت ",
      "t": 51.0
     },
     {
      "chord": "Bb",
      "text": "مانده بر ",
      "t": 54.0
     },
     {
      "chord": "A",
      "text": "دوشم",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "بهانه‌ی من، ",
      "t": 60.0
     },
     {
      "chord": "Dm",
      "text": "بغض خانه‌ی من",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "گرفته دلم، ",
      "t": 66.0
     },
     {
      "chord": "A",
      "text": "گریه می‌خواهم",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "خیال خوش ",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "عاشقانه‌ی من",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "همیشه تویی ",
      "t": 78.0
     },
     {
      "chord": "A",
      "text": "آخرین ",
      "t": 81.0
     },
     {
      "chord": "Dm",
      "text": "راهم",
      "t": 84.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "صدای توام، ",
      "t": 87.0
     },
     {
      "chord": "A",
      "text": "پا به پای توام",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "تو می‌بری‌ام رو ",
      "t": 93.0
     },
     {
      "chord": "Am",
      "text": "به",
      "t": 96.0
     },
     {
      "chord": "Dm",
      "text": "خاموشی",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "غریبه‌ترین ",
      "t": 102.0
     },
     {
      "chord": "A",
      "text": "آشنای توام",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "که می‌شکندم ",
      "t": 108.0
     },
     {
      "chord": "Am",
      "text": "این ",
      "t": 111.0
     },
     {
      "chord": "Dm",
      "text": "فراموشی",
      "t": 114.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تمام منی، ",
      "t": 117.0
     },
     {
      "chord": "A",
      "text": "ناتمام منی",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "چه بغض بدی در ",
      "t": 123.0
     },
     {
      "chord": "C",
      "text": "گلو",
      "t": 126.0
     },
     {
      "chord": "Dm",
      "text": "دارم",
      "t": 129.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا و بگو ",
      "t": 132.0
     },
     {
      "chord": "A",
      "text": "فکر حال منی",
      "t": 135.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ببین که هنوز ",
      "t": 138.0
     },
     {
      "chord": "Bb",
      "text": "آرزو ",
      "t": 141.0
     },
     {
      "chord": "A",
      "text": "دارم",
      "t": 144.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "shab-e-dahom-alireza-ghorbani",
 "title": "شب دهم",
 "artist": "علیرضا قربانی",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 70,
 "difficulty": "متوسط",
 "poster": "posters/shab-e-dahom-alireza-ghorbani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ شب دهم از علیرضا قربانی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "مرز در عقل و جنون ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "باریک است",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "کفر و ایمان ",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "چه به هم ",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "نزدیک است",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "عشق هم در دل ما ",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "سردرگم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "مثل ویرانی و ",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "بهت ",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "مردم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "گیسویت تعزیتی از ",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "رؤیا",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "شب طولانی خون تا ",
      "t": 36.0
     },
     {
      "chord": "G",
      "text": "فردا",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "خون چرا در رگ من ",
      "t": 42.0
     },
     {
      "chord": "Am",
      "text": "زنجیر است",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "زخم من تشنه‌تر از ",
      "t": 48.0
     },
     {
      "chord": "Em",
      "text": "شمشیر است",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (در پایان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "مستم از جام ",
      "t": 54.0
     },
     {
      "chord": "Em",
      "text": "تهی حیرانی",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "باده نوشیده شده ",
      "t": 60.0
     },
     {
      "chord": "F",
      "text": "پنهانی",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "عشق تو پشت جنون ",
      "t": 66.0
     },
     {
      "chord": "Am",
      "text": "محو شده",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "هوشیاری‌ست، ",
      "t": 72.0
     },
     {
      "chord": "F",
      "text": "مگو سهو ",
      "t": 75.0
     },
     {
      "chord": "G",
      "text": "شده",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "من و رسوایی و ",
      "t": 81.0
     },
     {
      "chord": "Am",
      "text": "این بار گناه",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تو و تنهایی و ",
      "t": 87.0
     },
     {
      "chord": "F",
      "text": "آن چشم ",
      "t": 90.0
     },
     {
      "chord": "Em",
      "text": "سیاه",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "از من تازه‌مسلمان ",
      "t": 96.0
     },
     {
      "chord": "Am",
      "text": "بگذر",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بگذر از سر ",
      "t": 102.0
     },
     {
      "chord": "F",
      "text": "پیمان ",
      "t": 105.0
     },
     {
      "chord": "G",
      "text": "بگذر",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "دین دیوانه به ",
      "t": 111.0
     },
     {
      "chord": "Am",
      "text": "دین عشق تو شد",
      "t": 114.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "جاده‌ی شک به ",
      "t": 117.0
     },
     {
      "chord": "F",
      "text": "یقین",
      "t": 120.0
     },
     {
      "chord": "Em",
      "text": "عشق تو شد",
      "t": 123.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "chera-rafti-homayoun-shajarian",
 "title": "چرا رفتی",
 "artist": "همایون شجریان",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/chera-rafti-homayoun-shajarian.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ چرا رفتی از همایون شجریان در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "چرا رفتی؟ ",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "چرا من بی‌قرارم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "به سر سودای ",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "آغوش تو ",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "دارم",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "نگفتی ماهتاب امشب ",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "چه زیباست",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ندیدی جانم از غم ",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "ناشکیباست",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "خیالت گرچه عمری ",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "یار من بود",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "امیدت گرچه در ",
      "t": 33.0
     },
     {
      "chord": "A",
      "text": "پندار من ",
      "t": 36.0
     },
     {
      "chord": "Dm",
      "text": "بود",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بیا امشب شرابی ",
      "t": 42.0
     },
     {
      "chord": "Gm",
      "text": "دیگرم ده",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ز مینای حقیقت ",
      "t": 48.0
     },
     {
      "chord": "A",
      "text": "ساغرم ",
      "t": 51.0
     },
     {
      "chord": "Dm",
      "text": "ده",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "دل دیوانه را ",
      "t": 57.0
     },
     {
      "chord": "Gm",
      "text": "دیوانه‌تر کن",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "مرا از هر دو عالم ",
      "t": 63.0
     },
     {
      "chord": "A",
      "text": "بی‌خبر ",
      "t": 66.0
     },
     {
      "chord": "Dm",
      "text": "کن",
      "t": 69.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "havaye-geryeh-homayoun-shajarian",
 "title": "هوای گریه",
 "artist": "همایون شجریان",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 80,
 "difficulty": "متوسط",
 "poster": "posters/havaye-geryeh-homayoun-shajarian.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ هوای گریه از همایون شجریان در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "نه بسته‌ام به کس دل، ",
      "t": 0.0
     },
     {
      "chord": "G#",
      "text": "نه بسته کس ",
      "t": 3.0
     },
     {
      "chord": "G#",
      "text": "به من دل",
      "t": 6.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "چو تخته‌پاره بر موج، ",
      "t": 9.0
     },
     {
      "chord": "G#",
      "text": "رها، رها، ",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "رها من",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "ز من هر ",
      "t": 18.0
     },
     {
      "chord": "C#m",
      "text": "آن که او دور،",
      "t": 21.0,
      "carry": true
     },
     {
      "chord": "G#",
      "text": "چو دل به سینه نزدیک",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "به من هر ",
      "t": 27.0
     },
     {
      "chord": "A",
      "text": "آن که نزدیک، از",
      "t": 30.0,
      "carry": true
     },
     {
      "chord": "G#",
      "text": "او جدا،",
      "t": 33.0
     },
     {
      "chord": "F#m",
      "text": "جدا من",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "G#",
      "text": "نه چشم دل به ",
      "t": 39.0
     },
     {
      "chord": "G#",
      "text": "سویی، نه باده در سبویی",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#",
      "text": "که تر کنم گلویی، به ",
      "t": 45.0
     },
     {
      "chord": "F#m",
      "text": "یاد",
      "t": 48.0
     },
     {
      "chord": "A",
      "text": "آشنا من",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "G#",
      "text": "ستاره‌ها نهفته در آسمان ابری",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "دلم گرفته ای دوست، ",
      "t": 57.0
     },
     {
      "chord": "F#m",
      "text": "هوای گریه با من",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "هوای گریه با ",
      "t": 63.0
     },
     {
      "chord": "A",
      "text": "من",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "iran-e-man-homayoun-shajarian",
 "title": "ایران من",
 "artist": "همایون شجریان",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/iran-e-man-homayoun-shajarian.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ایران من از همایون شجریان در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "آوازخوانی در شبم، ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "سرچشمه‌ی خورشید تو",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "یار و دیار ",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "و عشق تو،",
      "t": 9.0,
      "carry": true
     },
     {
      "chord": "B7",
      "text": "سرچشمه‌ی امید ",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "تو",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ای صبح فروردین من، ",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "ای تکیه‌گاه آخرین",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ای کهنه‌سرباز زمین، ",
      "t": 24.0
     },
     {
      "chord": "B7",
      "text": "جان جهان، ",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "ایران زمین",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "ای در رگانم خون وطن، ",
      "t": 33.0
     },
     {
      "chord": "Em",
      "text": "ای پرچمت ما را کفن",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "دور از تو بادا اهرمن، ",
      "t": 39.0
     },
     {
      "chord": "B7",
      "text": "ایران من، ",
      "t": 42.0
     },
     {
      "chord": "Em",
      "text": "ایران من",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "در ظلمت تاریک شب، ",
      "t": 48.0
     },
     {
      "chord": "Am",
      "text": "مرغ سحرخوان منی",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "آوازخوان شب‌شکن، ",
      "t": 54.0
     },
     {
      "chord": "B7",
      "text": "بار دگر ",
      "t": 57.0
     },
     {
      "chord": "Em",
      "text": "فریاد کن",
      "t": 60.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "morgh-e-sahar-mohammadreza-shajarian",
 "title": "مرغ سحر",
 "artist": "محمدرضا شجریان",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#",
 "tempo": 80,
 "difficulty": "متوسط",
 "poster": "posters/morgh-e-sahar-mohammad-reza-shajarian.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مرغ سحر از محمدرضا شجریان در گام F# — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "مرغ سحر ",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "ناله",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "سر کن",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "داغ مرا ",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "تازه‌تر",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "کن",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "ز آه شرربار این ",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "قفس را",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "برشکن و ",
      "t": 24.0
     },
     {
      "chord": "G#m",
      "text": "زیر و زبر",
      "t": 27.0
     },
     {
      "chord": "F#",
      "text": "کن",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "بلبل پربسته ز ",
      "t": 33.0
     },
     {
      "chord": "B",
      "text": "کنج قفس",
      "t": 36.0
     },
     {
      "chord": "F#",
      "text": "درآ",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "نغمه‌ی آزادی ",
      "t": 42.0
     },
     {
      "chord": "G#m",
      "text": "نوع بشر",
      "t": 45.0
     },
     {
      "chord": "F#",
      "text": "سرا",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "وز نفسی عرصه‌ی این ",
      "t": 51.0
     },
     {
      "chord": "F#",
      "text": "خاک توده را",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "پرشرر کن، ",
      "t": 57.0
     },
     {
      "chord": "F#",
      "text": "ناله سر کن",
      "t": 60.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "ظلم ظالم، ",
      "t": 63.0
     },
     {
      "chord": "C#",
      "text": "جور صیاد",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "آشیانم ",
      "t": 69.0
     },
     {
      "chord": "F#",
      "text": "داده بر باد",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ای خدا، ای فلک، ",
      "t": 75.0
     },
     {
      "chord": "F#",
      "text": "ای طبیعت",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "شام تاریک ما را ",
      "t": 81.0
     },
     {
      "chord": "F#",
      "text": "سحر کن",
      "t": 84.0
     }
    ]
   ]
  },
  {
   "label": "بند ۴",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "نوبه‌هار است، ",
      "t": 87.0
     },
     {
      "chord": "C#",
      "text": "گل به بار است",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "ابر چشمم ",
      "t": 93.0
     },
     {
      "chord": "F#",
      "text": "ژاله‌بار است",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "این قفس چون دلم ",
      "t": 99.0
     },
     {
      "chord": "F#",
      "text": "تنگ و تار است",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "شعله فکن در قفس، ",
      "t": 105.0
     },
     {
      "chord": "G#m",
      "text": "ای آه",
      "t": 108.0
     },
     {
      "chord": "F#",
      "text": "آتشین",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "دست طبیعت گل عمر مرا ",
      "t": 114.0
     },
     {
      "chord": "B",
      "text": "مچین",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "جانب عاشق نگه، ",
      "t": 120.0
     },
     {
      "chord": "G#m",
      "text": "ای تازه گل، از ",
      "t": 123.0
     },
     {
      "chord": "F#",
      "text": "این",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "بیشتر کن، ",
      "t": 129.0
     },
     {
      "chord": "F#",
      "text": "بیشتر کن، ",
      "t": 132.0,
      "carry": true
     },
     {
      "chord": "F#",
      "text": "بیشتر کن",
      "t": 135.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "مرغ بی‌دل شرح هجران ",
      "t": 138.0
     },
     {
      "chord": "C#",
      "text": "مختصر،",
      "t": 141.0
     },
     {
      "chord": "G#m",
      "text": "مختصر",
      "t": 144.0
     },
     {
      "chord": "F#",
      "text": "کن",
      "t": 147.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "bebaar-ey-baaroon-mohammadreza-shajarian",
 "title": "ببار ای بارون",
 "artist": "محمدرضا شجریان",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/bebaar-ey-baaroon-mohammad-reza-shajarian.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ببار ای بارون از محمدرضا شجریان در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ببار ای بارون ",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "ببار",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "با دلم گریه کن ",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "خون ببار",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "در شبای تیره چون ",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "زلف یار",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بهر لیلی چو مجنون ",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "ببار،",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "ای بارون",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "دلا خون شو، ",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "خون ببار",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بر کوه و دشت و ",
      "t": 33.0
     },
     {
      "chord": "A",
      "text": "هامون ببار",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "به سرخی لب‌های ",
      "t": 39.0
     },
     {
      "chord": "Dm",
      "text": "سرخ یار",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "به یاد عاشقای این ",
      "t": 45.0
     },
     {
      "chord": "A",
      "text": "دیار",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "به کام عاشقای ",
      "t": 51.0
     },
     {
      "chord": "Dm",
      "text": "بی‌مزار،",
      "t": 54.0
     },
     {
      "chord": "A",
      "text": "ای بارون",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ببار ای ابر ",
      "t": 60.0
     },
     {
      "chord": "Gm",
      "text": "بهار",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "با دلم به هوای ",
      "t": 66.0
     },
     {
      "chord": "A",
      "text": "زلف یار",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "داد و بیداد از این ",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "روزگار",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ماهو دادن به شب‌های ",
      "t": 78.0
     },
     {
      "chord": "A",
      "text": "تار،",
      "t": 81.0
     },
     {
      "chord": "Dm",
      "text": "ای بارون",
      "t": 84.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "iran-ey-saraye-omid-mohammadreza-shajarian",
 "title": "ایران ای سرای امید",
 "artist": "محمدرضا شجریان",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 96,
 "difficulty": "متوسط",
 "poster": "posters/iran-ey-saraye-omid-mohammad-reza-shajarian.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ایران ای سرای امید از محمدرضا شجریان در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ایران، ای ",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "سرای امید",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "بر بامت ",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "سپیده دمید",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بنگر کزین ",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "ره پرخون",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "خورشیدی ",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "خجسته",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "رسید",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "اگرچه دل‌ها ",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "پرخون است",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "شکوه شادی ",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "افزون است",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "سپیده‌ی ما ",
      "t": 39.0
     },
     {
      "chord": "Dm",
      "text": "گلگون است، وای گلگون است",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "که دست دشمن در ",
      "t": 45.0
     },
     {
      "chord": "A",
      "text": "خون",
      "t": 48.0
     },
     {
      "chord": "Dm",
      "text": "است",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ای ایران، ",
      "t": 54.0
     },
     {
      "chord": "Bb",
      "text": "غمت مرساد",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "جاویدان ",
      "t": 60.0
     },
     {
      "chord": "Dm",
      "text": "شکوه تو باد",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "راه ما، راه حق، ",
      "t": 66.0
     },
     {
      "chord": "Bb",
      "text": "راه بهروزی است",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "اتحاد، اتحاد، ",
      "t": 72.0
     },
     {
      "chord": "A",
      "text": "رمز پیروزی",
      "t": 75.0
     },
     {
      "chord": "Dm",
      "text": "است",
      "t": 78.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "صلح و آزادی ",
      "t": 81.0
     },
     {
      "chord": "Bb",
      "text": "جاودانه",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "در همه جهان ",
      "t": 87.0
     },
     {
      "chord": "Dm",
      "text": "خوش باد",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "یادگار خون عاشقان، ",
      "t": 93.0
     },
     {
      "chord": "Dm",
      "text": "ای بهار",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "ای بهار تازه جاودان ",
      "t": 99.0
     },
     {
      "chord": "C",
      "text": "در این",
      "t": 102.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "چمن شکفته",
      "t": 105.0
     },
     {
      "chord": "Dm",
      "text": "باد",
      "t": 108.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "ghors-e-ghamar-behnam-bani",
 "title": "قرص قمر",
 "artist": "بهنام بانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "tempo": 118,
 "difficulty": "متوسط",
 "poster": "posters/ghors-e-ghamar-behnam-bani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ قرص قمر از بهنام بانی در گام Bbm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "عاشق و دربه‌درم، ",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "تویی قرص قمرم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "زده امشب به سرم که ",
      "t": 6.0
     },
     {
      "chord": "G#",
      "text": "دلت رو ببرم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تویی طناز دلم، ",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "محرم راز دلم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "بس که دل بردی ازم، ",
      "t": 18.0
     },
     {
      "chord": "G#",
      "text": "دلبر و ناز دلم",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "F#",
      "text": "دل، دل شده ",
      "t": 24.0
     },
     {
      "chord": "C#",
      "text": "دیوونه و مست",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "عاشق‌تر از این دل ",
      "t": 30.0
     },
     {
      "chord": "G#",
      "text": "مگه هست",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تا تو نفس و ",
      "t": 36.0
     },
     {
      "chord": "Bbm",
      "text": "جان منی، تا",
      "t": 39.0,
      "carry": true
     },
     {
      "chord": "F#",
      "text": "تو سر و سامان منی",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "عشقو مدیون توام، ",
      "t": 45.0
     },
     {
      "chord": "F#",
      "text": "آره مجنون توام",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "من مجنونو ببین که ",
      "t": 51.0
     },
     {
      "chord": "G#",
      "text": "پریشون توام",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تو که ماه و صنمی، ",
      "t": 57.0
     },
     {
      "chord": "F#",
      "text": "عاشقم شو یکمی",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "تو که ماه و صنمی، ",
      "t": 63.0
     },
     {
      "chord": "G#",
      "text": "عاشقم شو یکمی",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "akhmato-va-kon-behnam-bani",
 "title": "اخماتو وا کن",
 "artist": "بهنام بانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 105,
 "difficulty": "متوسط",
 "poster": "posters/akhmato-va-kon-behnam-bani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ اخماتو وا کن از بهنام بانی در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "نه نمیشه از تو ",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "دست کشید و",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "بدون تو ",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "نفس کشید و",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "نمیشه بی‌تو ",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "زندگی کرد،",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "مگه کسی هست",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "با عشقشم بتونه ",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "بد شه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از این همه ",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "علاقه رد شه",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "نمیشه آخه ",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "بچگی کرد،",
      "t": 36.0
     },
     {
      "chord": "Dm",
      "text": "مگه دسته توئه",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "دیوونه دیگه ",
      "t": 42.0
     },
     {
      "chord": "Bb",
      "text": "اخماتو وا کن",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "منو عشقم صدا کن، ",
      "t": 48.0
     },
     {
      "chord": "Dm",
      "text": "توی چشمام نگاه کن",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دیوونه دیگه ",
      "t": 54.0
     },
     {
      "chord": "Am",
      "text": "دارم هواتو",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "دلم آرومه با تو، ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "نبینم",
      "t": 63.0
     },
     {
      "chord": "C",
      "text": "گریه‌هاتو",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "hame-ye-donyam-behnam-bani",
 "title": "همه دنیام",
 "artist": "بهنام بانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 103,
 "difficulty": "متوسط",
 "poster": "posters/hame-ye-donyam-behnam-bani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ همه دنیام از بهنام بانی در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "همه چیم واسه تو، ",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "ولی دل تو برام",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "چیزی به غیر تو ",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "نمی‌خوام، نه نمی‌خوام",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "اونی که نفسم بنده به ",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "نفساش تویی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "فقط که می‌مونه پاش، ",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "بدونی کاش",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "دنیام، اومدی تو دنیام، ",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "دل بده بمون باهام",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "عاشق توام",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تو شدی همه دنیام، ",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "هر جا بری اونجام",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "دست تو توو دستام، ",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "عاشق توام",
      "t": 42.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "cheraghooni-ali-yasini",
 "title": "چراغونی",
 "artist": "علی یاسینی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/cheraghooni-ali-yasini.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ چراغونی از علی یاسینی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "گفته بودم بری ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "زندگی نمی‌کنم یه ",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "روزم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "گفته بودم بعد تو ",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "می‌میرم و",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "زندم",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "هنوزم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ولی یه زخمایی هست ",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "بدتر از مرگه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بد شدی، بد نبودم ",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "باهات یه",
      "t": 30.0,
      "carry": true
     },
     {
      "chord": "F",
      "text": "دفعه‌م که",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو کجایی الان",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "ببین دنبال تو ",
      "t": 39.0
     },
     {
      "chord": "F",
      "text": "چجوری می‌گردم",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بودی شهرو ",
      "t": 45.0
     },
     {
      "chord": "G",
      "text": "چراغونی می‌کردم",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "من تو رو ",
      "t": 51.0
     },
     {
      "chord": "Am",
      "text": "زندونی می‌کردم که ",
      "t": 54.0
     },
     {
      "chord": "F",
      "text": "نری فقط",
      "t": 57.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "har-ja-ye-shahr-ali-yasini",
 "title": "هر جای شهر",
 "artist": "علی یاسینی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "tempo": 86,
 "difficulty": "متوسط",
 "poster": "posters/har-ja-ye-shahr-ali-yasini.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ هر جای شهر از علی یاسینی در گام Gm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "هر جای شهرو ",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "می‌گردم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "ما با هم ",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "خاطره داریم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "آخر عمرمه اون ",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "روز",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "که ازم ",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "چشم برداری",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "الان تو همون ",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "خیابونم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "که با هم ",
      "t": 30.0
     },
     {
      "chord": "Dm",
      "text": "راه می‌رفتیم",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "منو هیشکی نمی‌فهمه ",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "جز تو یه نفر",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دلو بردار هر جایی ببر، ",
      "t": 42.0
     },
     {
      "chord": "Dm",
      "text": "نگهش دار پیش خودت",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "می‌دونی من فقط ",
      "t": 48.0
     },
     {
      "chord": "Bb",
      "text": "دلم می‌خواست خودتو",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نبینم هیچ‌کسیو ",
      "t": 54.0
     },
     {
      "chord": "Dm",
      "text": "دورت",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "نباشی خوابم ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "نمی‌بره شب",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "چشم باز بیا تو ",
      "t": 66.0
     },
     {
      "chord": "Dm",
      "text": "دستات بچه شم باز",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "همه بهم می‌گن ",
      "t": 72.0
     },
     {
      "chord": "Bb",
      "text": "دستت انداخت",
      "t": 75.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "jang-ali-yasini",
 "title": "جنگ",
 "artist": "علی یاسینی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/jang-ali-yasini.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ جنگ از علی یاسینی در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "کاش بشه وقتی که داری ",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "ور میری با گوشیت",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دستت بره رو ",
      "t": 6.0
     },
     {
      "chord": "E",
      "text": "اسمم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "کاش بشه آخر قصه ",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "برسم یه جایی که",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "بگم دیدی ",
      "t": 18.0
     },
     {
      "chord": "E",
      "text": "تونستم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "کاش بشه راهت بخوره ",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "رد شی از این ",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "دور و ورا",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "یه سری ",
      "t": 33.0
     },
     {
      "chord": "E",
      "text": "بهم بزنی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "با اینکه خورد شدم ",
      "t": 39.0
     },
     {
      "chord": "F#m",
      "text": "دوست ندارم بشکنی تو",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "می‌دونی گرده ",
      "t": 45.0
     },
     {
      "chord": "E",
      "text": "زمین",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "نذار زندگی برام ",
      "t": 51.0
     },
     {
      "chord": "F#m",
      "text": "بیشتر از این سخت بشه",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "یکم به خودت بیا، ",
      "t": 57.0
     },
     {
      "chord": "E",
      "text": "فکر کنم وقتشه",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "از آسمون سنگ بیاد، ",
      "t": 63.0
     },
     {
      "chord": "F#m",
      "text": "حتی اگه جنگ بشه",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دل من تو رو می‌خواد، ",
      "t": 69.0
     },
     {
      "chord": "E",
      "text": "می‌دونی حقشه",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "نمی‌دونی از دست ",
      "t": 75.0
     },
     {
      "chord": "F#m",
      "text": "خیابونا چی می‌کشم",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "اگه نیای کل این ",
      "t": 81.0
     },
     {
      "chord": "Bm",
      "text": "شهرو به",
      "t": 84.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "آتیش می‌کشم",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو کل این دنیا ",
      "t": 90.0
     },
     {
      "chord": "F#m",
      "text": "زورت به من رسید فقط",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "اگه نیای به خدا ",
      "t": 96.0
     },
     {
      "chord": "Bm",
      "text": "می‌گم که",
      "t": 99.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "نگذره ازت",
      "t": 102.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "janam-bash-aron-afshar",
 "title": "جانم باش",
 "artist": "آرون افشار",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 110,
 "difficulty": "متوسط",
 "poster": "posters/janam-bash-aron-afshar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ جانم باش از آرون افشار در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "جانم باش، ",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "نوش‌دارو بعد مرگ",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "فایده نداره، ",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "جانم باش",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "رخ نمایان کن و ",
      "t": 12.0
     },
     {
      "chord": "E",
      "text": "این ماه شب",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "تابانم باش، ",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "جانم باش",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "A",
      "text": "داد از دل، ",
      "t": 24.0
     },
     {
      "chord": "C#m",
      "text": "بی‌قرارت شدم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ای فریاد از دل",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "صبر من رفته دگر ",
      "t": 33.0
     },
     {
      "chord": "C#m",
      "text": "بر باد از دل",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "داد از دل، ",
      "t": 39.0
     },
     {
      "chord": "F#m",
      "text": "داد از دل",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "دیوانه و دیوانه و ",
      "t": 45.0
     },
     {
      "chord": "F#m",
      "text": "دیوانه و مستم",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "غیر از تو و ",
      "t": 51.0
     },
     {
      "chord": "B",
      "text": "غیر از تو",
      "t": 54.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "کسی را نپرستم",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "دل دست تو و ",
      "t": 60.0
     },
     {
      "chord": "A",
      "text": "مست تو و",
      "t": 63.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "بسته به جانم",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "از عشقت ",
      "t": 69.0
     },
     {
      "chord": "F#m",
      "text": "حیرانم",
      "t": 72.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "shab-e-royayi-aron-afshar",
 "title": "شب رویایی",
 "artist": "آرون افشار",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 118,
 "difficulty": "متوسط",
 "poster": "posters/shab-e-royayi-aron-afshar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ شب رویایی از آرون افشار در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "من در تب و ",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "تاب توام",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "خانه‌خراب توام",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "من منه دیوانه‌ی ",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "عاشق",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ای تو سر و ",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "سامان من",
      "t": 18.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "نیمه‌ی پنهان من",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "جان تو و ",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "جان یه",
      "t": 27.0
     },
     {
      "chord": "E",
      "text": "عاشق",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "من عاشقتم تا ابد",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "دور شود چشم بد",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "از تو و ",
      "t": 39.0
     },
     {
      "chord": "A",
      "text": "دنیای من و تو",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ای ماه الهی فقط",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "کم نشود سایه‌ات",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "از شب و ",
      "t": 51.0
     },
     {
      "chord": "F#m",
      "text": "روزای من و",
      "t": 54.0
     },
     {
      "chord": "E",
      "text": "تو",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "سوگند به لبخند تو، ",
      "t": 60.0
     },
     {
      "chord": "F#m",
      "text": "دل من بند تو",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "ای مهر و ماه، ",
      "t": 66.0
     },
     {
      "chord": "B",
      "text": "تو جان بخواه",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "ای تو همه‌ی خواهشم، ",
      "t": 72.0
     },
     {
      "chord": "G#m",
      "text": "تویی آرامشم",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "من با تو پر ",
      "t": 78.0
     },
     {
      "chord": "C#m",
      "text": "از شوقم و در",
      "t": 81.0,
      "carry": true
     },
     {
      "chord": "F#m",
      "text": "حیرتم",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "از این شب رویایی، ",
      "t": 87.0
     },
     {
      "chord": "E",
      "text": "رویایی",
      "t": 90.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "tabib-e-maher-aron-afshar",
 "title": "طبیب ماهر",
 "artist": "آرون افشار",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 116,
 "difficulty": "متوسط",
 "poster": "posters/tabib-e-maher-aron-afshar.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ طبیب ماهر از آرون افشار در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "لحظه‌ای کاش کمی ",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "صبر کنی به خاطر من",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "مرهم حال دلم باش، ",
      "t": 6.0
     },
     {
      "chord": "C#m",
      "text": "طبیب ماهر من",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "من به قربان تو و ",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "حالت جذاب نگاهت",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "مبتلای توام و ",
      "t": 18.0
     },
     {
      "chord": "C#m",
      "text": "باخته‌ام دل به نگاهت",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "ای وای، هوایی شده ",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "این دل، چه حالی شده",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "از حال دلت ",
      "t": 30.0
     },
     {
      "chord": "C#m",
      "text": "باخبرم کن",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "ای وای، هوایی شده ",
      "t": 36.0
     },
     {
      "chord": "F#m",
      "text": "این دل، چه حالی شده",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "تو مرا ",
      "t": 42.0
     },
     {
      "chord": "C#m",
      "text": "عاشق‌ترم کن",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "A",
      "text": "ای وای، به چشمان ",
      "t": 48.0
     },
     {
      "chord": "A",
      "text": "تو سوگند، که",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "F#m",
      "text": "نقاشی لبخند تو",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ایمان مرا ",
      "t": 57.0
     },
     {
      "chord": "C#m",
      "text": "برد",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "ای وای، ببین برق نگاهت، ",
      "t": 63.0
     },
     {
      "chord": "F#m",
      "text": "آن صورت ماهت",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "چه بلایی ",
      "t": 69.0
     },
     {
      "chord": "C#m",
      "text": "سرم آورد",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "دل به دریا زده‌ام ",
      "t": 75.0
     },
     {
      "chord": "F#m",
      "text": "سمت نگاه تو عزیزم",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "دل من یوسف افتاده به ",
      "t": 81.0
     },
     {
      "chord": "C#m",
      "text": "چاه تو عزیزم",
      "t": 84.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "asheghaneh-farzad-farzin",
 "title": "عاشقانه",
 "artist": "فرزاد فرزین",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 88,
 "difficulty": "متوسط",
 "poster": "posters/asheghaneh-farzad-farzin.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عاشقانه از فرزاد فرزین در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "وقتی یاد تو میفتم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بایدم تو هر نفس ",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "بغضم بگیره",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "من فراموشی بگیرم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "اون همه خاطره رو ",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "یادم",
      "t": 15.0
     },
     {
      "chord": "D",
      "text": "نمیره، نمیره",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "همه جا با توام عشقم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "همه جا کنارمی ",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "واسه همیشه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "هر جای دنیا که باشیم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "ما که حسمون بهم ",
      "t": 33.0
     },
     {
      "chord": "G",
      "text": "عوض",
      "t": 36.0
     },
     {
      "chord": "D",
      "text": "نمیشه، نمیشه",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "G",
      "text": "میدونی دوست دارم هر ",
      "t": 42.0
     },
     {
      "chord": "G",
      "text": "جا باشی",
      "t": 45.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "حتی از من اگه ",
      "t": 48.0
     },
     {
      "chord": "Em",
      "text": "جدا شی",
      "t": 51.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "بازم بغضت تو صدامه و",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "عشقت تنها تکیه‌گاهمه",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "دوست دارم آرزومی",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "هر جا میرم روبه‌رومی",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "حسم با تو عاشقونه‌ست و",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "این حال من یه ",
      "t": 69.0
     },
     {
      "chord": "F#",
      "text": "نشونه‌ست",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "من که زندگی ندارم",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "واسه من درد نبودن تو ",
      "t": 78.0
     },
     {
      "chord": "G",
      "text": "کم نیست",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "آره زنده موندم اما",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "زندگی نکردنم ",
      "t": 87.0
     },
     {
      "chord": "D",
      "text": "دست خودم نیست",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "شاید از خودت بپرسی",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "عشق دیوونم چرا ",
      "t": 96.0
     },
     {
      "chord": "G",
      "text": "آدم نمیشه",
      "t": 99.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "چرا بعد این همه سال",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "حتی یک شب به ",
      "t": 105.0
     },
     {
      "chord": "D",
      "text": "تو حسم",
      "t": 108.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "کم",
      "t": 111.0
     },
     {
      "chord": "F#",
      "text": "نمیشه، نمیشه",
      "t": 114.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "mankan-farzad-farzin",
 "title": "مانکن",
 "artist": "فرزاد فرزین",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 100,
 "difficulty": "متوسط",
 "poster": "posters/mankan-farzad-farzin.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مانکن از فرزاد فرزین در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "اون مثل مانکن بود",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "همش تو زاویه با ",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "من بود",
      "t": 6.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "حالتاش تغییر نمیکرد",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تکلیف عشقمون روشن بود",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "هر قدر طلبکار ",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "عشقش شدم دورتر میشد",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "انگار واسه مرگ این عشق",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "همه چی جورتر میشد",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "همیشه نمیشه جنگید با ",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "این همه سردی",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نمیشه بری و هر ",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "وقت بخوای برگردی",
      "t": 36.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "یه روزی میفهمی ",
      "t": 39.0
     },
     {
      "chord": "Gm",
      "text": "چقدر به من بد کردی",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "میدونم، ",
      "t": 45.0
     },
     {
      "chord": "Am",
      "text": "میدونم",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نمیخوام بباره بارونی که دلگیره",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از روزی که رفتی ",
      "t": 54.0
     },
     {
      "chord": "Am",
      "text": "بهونتو میگیره",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "این قلب وامونده هنوز رو ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "عشق تو گیره",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "میدونم، ",
      "t": 66.0
     },
     {
      "chord": "Am",
      "text": "میدونم",
      "t": 69.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "مگه بهت نگفته بودم ",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "پای تو میمونم",
      "t": 75.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "غمت تمام زندگیمه ",
      "t": 78.0
     },
     {
      "chord": "C",
      "text": "آره من دیوونم",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عشقت باهامه تو ",
      "t": 84.0
     },
     {
      "chord": "Gm",
      "text": "همه خاطره‌هامه",
      "t": 87.0
     },
     {
      "chord": "Bb",
      "text": "عزیزم",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "با من که کل ",
      "t": 93.0
     },
     {
      "chord": "Dm",
      "text": "زندگیمی واسه چی بی‌رحمی",
      "t": 96.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "هیشکی برات شبیه من ",
      "t": 99.0
     },
     {
      "chord": "Am",
      "text": "نیست",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "یه روزی میفهمی",
      "t": 105.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "روزی که دیره تو ",
      "t": 108.0
     },
     {
      "chord": "Am",
      "text": "منو",
      "t": 111.0
     },
     {
      "chord": "Gm",
      "text": "یادت نمیره",
      "t": 114.0
     },
     {
      "chord": "Bb",
      "text": "عزیزم",
      "t": 117.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "dooriet-farzad-farzin",
 "title": "دوریت",
 "artist": "فرزاد فرزین",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "tempo": 90,
 "difficulty": "متوسط",
 "poster": "posters/dooriet-farzad-farzin.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دوریت از فرزاد فرزین در گام F#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "غصه نخور دل ساده‌ی من",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "نمیذارم دیگه بازیچه شی",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تویی که همیشه با دلمی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تنهاش گذاشتی به قیمت چی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "میدونی از تو نمیشه گذشت",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "تو لحظه لحظه‌ی بی‌کسی‌هام",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "جز تو کی پناه ",
      "t": 18.0
     },
     {
      "chord": "D",
      "text": "قلب منه",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "E",
      "text": "تنهام نذار با دلواپسی‌هام",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "دوریت این خونه رو ",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "ویرونه‌تر کرد",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تنهام نذار منو دیوونه برگرد",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "چطور دلت میاد یادم نباشی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "بی من کی قدرتو میدونه ",
      "t": 39.0
     },
     {
      "chord": "F#m",
      "text": "برگرد",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "باورم کن که به ",
      "t": 45.0
     },
     {
      "chord": "Bm",
      "text": "یاد توام",
      "t": 48.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "هر کجا باشی تو ",
      "t": 51.0
     },
     {
      "chord": "F#m",
      "text": "قلب منی",
      "t": 54.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "از توی تموم خاطره‌هام",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "چه جوری تونستی دل بکنی",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "بی تو برام یه ",
      "t": 63.0
     },
     {
      "chord": "Bm",
      "text": "دنیا قفسه",
      "t": 66.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "پیشم که باشی همینا بسه",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "زنده‌ام با عطر نفسات",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "جز تو کی رفیق ",
      "t": 75.0
     },
     {
      "chord": "E",
      "text": "و هم‌نفسه",
      "t": 78.0,
      "carry": true
     }
    ]
   ]
  }
 ]
},
{
 slug: "man-o-baroon-babak-jahanbakhsh",
 "title": "من و بارون",
 "artist": "بابک جهانبخش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 78,
 "difficulty": "متوسط",
 "poster": "posters/man-o-baroon-babak-jahanbakhsh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ من و بارون از بابک جهانبخش در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "سراغی از ما نگیری ",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "نپرسی که چه حالیم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عیبی نداره میدونم ",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "باعث این جدایی‌ام",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "رفتم شاید که رفتنم ",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "فکرتو کمتر بکنه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نبودنم کنار تو ",
      "t": 18.0
     },
     {
      "chord": "D",
      "text": "حالتو بهتر بکنه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "لج کردم با خودم آخه ",
      "t": 24.0
     },
     {
      "chord": "C",
      "text": "حست به من عالی نبود",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "احساس من فرق داشت ",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "با تو",
      "t": 33.0,
      "carry": true
     },
     {
      "chord": "D",
      "text": "دوست داشتن خالی نبود",
      "t": 36.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "بازم دلم گرفته تو ",
      "t": 39.0
     },
     {
      "chord": "C",
      "text": "این نم‌نم بارون",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "چشام خیره به نور ",
      "t": 45.0
     },
     {
      "chord": "D",
      "text": "چراغ تو خیابون",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "خاطرات گذشته ",
      "t": 51.0
     },
     {
      "chord": "C",
      "text": "منو میکشه آروم",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "چه حالی دارم امشب به ",
      "t": 57.0
     },
     {
      "chord": "D",
      "text": "یاد تو",
      "t": 60.0
     },
     {
      "chord": "E",
      "text": "زیر بارون",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "باختن تو این بازی ",
      "t": 66.0
     },
     {
      "chord": "Em",
      "text": "واسم از",
      "t": 69.0,
      "carry": true
     },
     {
      "chord": "C",
      "text": "قبل مسلم شده بود",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "سخت شده بود تحملش ",
      "t": 75.0
     },
     {
      "chord": "D",
      "text": "عشقت به من کم ",
      "t": 78.0
     },
     {
      "chord": "D",
      "text": "شده بود",
      "t": 81.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "رفتم ولی قلبم هنوز ",
      "t": 84.0
     },
     {
      "chord": "C",
      "text": "هواتو داره شب و روز",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "من هنوزم عاشقتم به ",
      "t": 90.0
     },
     {
      "chord": "D",
      "text": "دل میگم بساز بسوز",
      "t": 93.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "eghrar-babak-jahanbakhsh",
 "title": "اقرار",
 "artist": "بابک جهانبخش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/eghrar-babak-jahanbakhsh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ اقرار از بابک جهانبخش در گام Gm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "دلم میخواست بفهمی که ",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "نباشی تلخ و سردم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "شاید دیره ولی حالا ",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "میفهمم اشتباه کردم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "از اون روزی که ",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "بهت گفتم به",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "F",
      "text": "چشمای تو دل دادم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "نمیدونم چه جوری شد ",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "که از",
      "t": 24.0,
      "carry": true
     },
     {
      "chord": "C",
      "text": "چشم تو",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "افتادم",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Bb",
      "text": "واست اصلا مهم نیست که ",
      "t": 33.0
     },
     {
      "chord": "C",
      "text": "چقدر بی تو آشفتم",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "از این حسی که ",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "بهت دارم",
      "t": 42.0,
      "carry": true
     },
     {
      "chord": "Gm",
      "text": "نباید چیزی میگفتم",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "منو اصلا نمیبینی با ",
      "t": 48.0
     },
     {
      "chord": "C",
      "text": "اینکه روبه‌روت هستم",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "دارم پاک میرم از یادت ",
      "t": 54.0
     },
     {
      "chord": "Gm",
      "text": "داری پاک میری از دستم",
      "t": 57.0
     }
    ]
   ]
  },
  {
   "label": "پل (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "نباید رو میشد دستم ",
      "t": 60.0
     },
     {
      "chord": "F",
      "text": "نباید وا میشد مشتم",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "با اقرارم به عشق تو ",
      "t": 66.0
     },
     {
      "chord": "C",
      "text": "خودم رو تو دلت کشتم",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "به جرم اینکه میدونی به ",
      "t": 72.0
     },
     {
      "chord": "F",
      "text": "جرم اینکه بهت گفتم",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "منو نادیده میگیری ",
      "t": 78.0
     },
     {
      "chord": "C",
      "text": "ازم رو",
      "t": 81.0
     },
     {
      "chord": "Gm",
      "text": "برمیگردونی",
      "t": 84.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "dooset-daram-babak-jahanbakhsh",
 "title": "دوست دارم",
 "artist": "بابک جهانبخش",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 100,
 "difficulty": "متوسط",
 "poster": "posters/dooset-daram-babak-jahanbakhsh.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دوست دارم از بابک جهانبخش در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "خیلی وقته دلم میخواد ",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "بگم دوست دارم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بگم دوست دارم ",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "بگم دوست دارم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "از تو چشمای من ",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "بخون که",
      "t": 15.0,
      "carry": true
     },
     {
      "chord": "Em",
      "text": "من تو رو دارم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "فقط تو رو دارم بی ",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "تو کم میارم",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "D",
      "text": "نبینم غم و اشکو ",
      "t": 27.0
     },
     {
      "chord": "D",
      "text": "تو چشمات",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "نبینم داره میلرزه دستات",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نبینم ترسو توی نفس‌هات",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "ببین دوست دارم",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "منم مثل تو با ",
      "t": 42.0
     },
     {
      "chord": "D",
      "text": "خودم تنهام",
      "t": 45.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "منم خسته از تموم دنیام",
      "t": 48.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "منم سخت میگذره همه شب‌هام",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ببین دوست دارم ",
      "t": 54.0
     },
     {
      "chord": "C",
      "text": "ببین",
      "t": 57.0
     },
     {
      "chord": "Em",
      "text": "دوست دارم",
      "t": 60.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C",
      "text": "دوست دارم ",
      "t": 63.0
     },
     {
      "chord": "D",
      "text": "وقتی که چشماتو",
      "t": 66.0
     },
     {
      "chord": "G",
      "text": "میبندی",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "با من به ",
      "t": 72.0
     },
     {
      "chord": "C",
      "text": "دردای این دنیا",
      "t": 75.0
     },
     {
      "chord": "D",
      "text": "میخندی",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "آروم میشم بگی از ",
      "t": 81.0
     },
     {
      "chord": "C",
      "text": "غمات دل کندی",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بیا به هم بگیم ",
      "t": 87.0
     },
     {
      "chord": "C",
      "text": "دوست",
      "t": 90.0
     },
     {
      "chord": "Bm",
      "text": "دارم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "دوست دارم ",
      "t": 96.0
     },
     {
      "chord": "D",
      "text": "من اون چشمای",
      "t": 99.0
     },
     {
      "chord": "G",
      "text": "قشنگتو",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "دارم واست میخونم ",
      "t": 105.0
     },
     {
      "chord": "C",
      "text": "این",
      "t": 108.0
     },
     {
      "chord": "D",
      "text": "آهنگتو",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "هر چی میخوای بگو از ",
      "t": 114.0
     },
     {
      "chord": "C",
      "text": "دل تنگتو",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بیا به هم بگیم ",
      "t": 120.0
     },
     {
      "chord": "C",
      "text": "دوست",
      "t": 123.0
     },
     {
      "chord": "Bm",
      "text": "دارم",
      "t": 126.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "emperatoor-mehdi-yarrahi",
 "title": "امپراطور",
 "artist": "مهدی یراحی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 86,
 "difficulty": "متوسط",
 "poster": "posters/emperatoor-mehdi-yarrahi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ امپراطور از مهدی یراحی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "ناراحتت کردم دم رفتن",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "خواستم که ناامید بشی ",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "از من",
      "t": 6.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "این عادلانه نیست میدونم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "ازم نپرس چطور میتونم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "یکم واست لازمه بی‌رحمی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "دلیلشو حالا نمیفهمی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "به بغض وادارم نکن انقدر",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "این گریه‌ها باشه برای بعد",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو قلب من یه امپراطوره",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تسلیم میشه چون که مجبوره",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "برو نباید مال من باشی",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "خواهش نکردم، این یه ",
      "t": 36.0
     },
     {
      "chord": "Em",
      "text": "دستوره",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "نفرین به این وجدان بیهودم",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "ای کاش من خودخواه‌تر بودم",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "غرور من این بار ",
      "t": 48.0
     },
     {
      "chord": "C",
      "text": "حق داره",
      "t": 51.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دنیا به من خیلی بدهکاره",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "سکوت یعنی مرده فریادم",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "باید تو رو از ",
      "t": 60.0
     },
     {
      "chord": "Am",
      "text": "دست میدادم",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C",
      "text": "از من به تو ",
      "t": 66.0
     },
     {
      "chord": "C",
      "text": "پنجره‌ای وا نیست",
      "t": 69.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "وقتی که خوشبختیت اینجا نیست",
      "t": 72.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "mesl-e-mojasameh-mehdi-yarrahi",
 "title": "مثل مجسمه",
 "artist": "مهدی یراحی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "tempo": 82,
 "difficulty": "متوسط",
 "poster": "posters/mesl-e-mojasameh-mehdi-yarrahi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مثل مجسمه از مهدی یراحی در گام Dm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "وقتی که لبخندت فقط ",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "یه تصویره",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "چیزی نمیبینی چیزی نمیفهمی ",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "گریت نمیگیره",
      "t": 9.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دیگه نمیشناسی هوای بیرونو",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "خیس میشی اما اصلا نمیفهمی ",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "معنی بارونو",
      "t": 18.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "جنس نگاه تو غریب ",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "و مبهمه",
      "t": 24.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "ترس جدا شدن میون ",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "ما کمه",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "کنارمی ولی دوری یه عالمه",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "بی‌حرکت شدی، مثل ",
      "t": 36.0
     },
     {
      "chord": "Dm",
      "text": "مجسمه",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲ (سپس همخوان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "F",
      "text": "خودتو یه لحظه هم ",
      "t": 42.0
     },
     {
      "chord": "F",
      "text": "بذار جای من",
      "t": 45.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بشین گوش کن یکم ",
      "t": 48.0
     },
     {
      "chord": "Bb",
      "text": "به حرفای من",
      "t": 51.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "همین کافیه که بفهمی اینو",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "عمق تنهایی من غمگینو",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "خودتو یه لحظه هم ",
      "t": 60.0
     },
     {
      "chord": "F",
      "text": "بذار جای من",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "ببین چی اومده سر ",
      "t": 66.0
     },
     {
      "chord": "Bb",
      "text": "رویاهای من",
      "t": 69.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "از این زندگی مونده ",
      "t": 72.0
     },
     {
      "chord": "Gm",
      "text": "یه نقاشی",
      "t": 75.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Am",
      "text": "سخته با یه مجسمه ",
      "t": 78.0
     },
     {
      "chord": "Dm",
      "text": "تنها شی",
      "t": 81.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "ashoob-mehdi-yarrahi",
 "title": "آشوب",
 "artist": "مهدی یراحی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "tempo": 104,
 "difficulty": "متوسط",
 "poster": "posters/ashoob-mehdi-yarrahi.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ آشوب از مهدی یراحی در گام Cm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "هوای تو همجنس آرامشه",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو لبخند بزن تا ",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "دلم وا بشه",
      "t": 6.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تو تنهایی‌های خودم با خودم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "یه چیزی منو سمت ",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "تو میکشه",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "فاصله از تو منو ",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "داغون میکنه",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "دلم آشوب میشه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تا خبری از تو ",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "به گوشم میرسه",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G",
      "text": "همه چی خوب میشه",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (بین بندها تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "خیالتم میتونه حالمو بهتر کنه",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "فقط چشات میتونه حرفمو ",
      "t": 39.0
     },
     {
      "chord": "Gm",
      "text": "باور کنه",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "خیالتم میتونه حالمو بهتر کنه",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "کاش حرفمو باور کنه چشمات",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند پایانی",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "خیالتم راحت تا آخرش واست",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو زندگیم جا هست عزیزم",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تو از نگاه من ",
      "t": 57.0
     },
     {
      "chord": "Ab",
      "text": "یه عشقی نه عادت",
      "t": 60.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G",
      "text": "نمیدمت از دست ",
      "t": 63.0
     },
     {
      "chord": "Cm",
      "text": "عزیزم، عزیزم",
      "t": 66.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "esmet-ke-miad-roozbeh-bemani",
 "title": "اسمت که میاد",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/esmet-ke-miad-roozbeh-bemani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ اسمت که میاد از روزبه بمانی در گام Am — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "اسمت که میاد حالم ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "بد میشه",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "یه تریلی غم از روم ",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "رد میشه",
      "t": 9.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G",
      "text": "مادرم میگه چته ",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "بیخودی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "باز اسمش اومد ",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "دیوونه",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "شدی",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "میگه چیه باز این ",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "حالت شده",
      "t": 30.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "خجالت بکش چهل ",
      "t": 33.0
     },
     {
      "chord": "Em",
      "text": "سالت شده",
      "t": 36.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "میگه با خودش باز شد ",
      "t": 39.0
     },
     {
      "chord": "G",
      "text": "عین",
      "t": 42.0
     },
     {
      "chord": "Dm",
      "text": "روح",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "زیر لب میگه این شب ",
      "t": 48.0
     },
     {
      "chord": "Am",
      "text": "میره کوه",
      "t": 51.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "G",
      "text": "رفیقام میگن بسه ",
      "t": 54.0
     },
     {
      "chord": "F",
      "text": "بیچاره",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بعد پشتم میگن طفلی ",
      "t": 60.0
     },
     {
      "chord": "Em",
      "text": "حق داره",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "پشتم از تو تو مهمونی ",
      "t": 66.0
     },
     {
      "chord": "G",
      "text": "میگن",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "برمیگردم از ",
      "t": 72.0
     },
     {
      "chord": "Dm",
      "text": "گرونی میگن",
      "t": 75.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (در پایان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "G",
      "text": "اسمت که میاد همه ",
      "t": 78.0
     },
     {
      "chord": "Em",
      "text": "باهام بدن",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "انگار سر صف ",
      "t": 84.0
     },
     {
      "chord": "Dm",
      "text": "کتکم زدن",
      "t": 87.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Em",
      "text": "انگار نه انگار دیگه ",
      "t": 90.0
     },
     {
      "chord": "F",
      "text": "بزرگم",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "میرم بغل ",
      "t": 96.0
     },
     {
      "chord": "F",
      "text": "مادر",
      "t": 99.0
     },
     {
      "chord": "Dm",
      "text": "بزرگم",
      "t": 102.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "میرم بغلش میلرزه ",
      "t": 105.0
     },
     {
      "chord": "Em",
      "text": "چونم",
      "t": 108.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "میگه گریه کن دردت به ",
      "t": 111.0
     },
     {
      "chord": "F",
      "text": "جونم",
      "t": 114.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F",
      "text": "گریه کن اگه غرق ",
      "t": 117.0
     },
     {
      "chord": "G",
      "text": "آتیشی",
      "t": 120.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "اما با گریه‌ام خالی ",
      "t": 123.0
     },
     {
      "chord": "Dm",
      "text": "نمیشی",
      "t": 126.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "میدونم اونم دلش رو ",
      "t": 129.0
     },
     {
      "chord": "Dm",
      "text": "هواست",
      "t": 132.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "اونم جوونیش یکیو ",
      "t": 135.0
     },
     {
      "chord": "G",
      "text": "میخواست",
      "t": 138.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "یکی که اسمش اونقدر ",
      "t": 141.0
     },
     {
      "chord": "Em",
      "text": "بزرگ نیست",
      "t": 144.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "یکی که قطعاً ",
      "t": 147.0
     },
     {
      "chord": "Am",
      "text": "بابابزرگ نیست",
      "t": 150.0,
      "carry": true
     }
    ]
   ]
  }
 ]
},
{
 slug: "bi-to-boodan-roozbeh-bemani",
 "title": "بی تو بودن",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "tempo": 76,
 "difficulty": "متوسط",
 "poster": "posters/bi-to-boodan-roozbeh-bemani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بی تو بودن از روزبه بمانی در گام Cm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "مثل ابر بهار ",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "می‌بارم",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "حال روزم شبیه ",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "پاییزه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اونی که با تو بوده ",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "می‌فهمه",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "بی تو بودن چقدر ",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "غم‌انگیزه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "ای همه دارو ندارم ",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "کم نشو از",
      "t": 27.0,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "روزگارم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "جون اینکه بی تو باشمو ",
      "t": 33.0
     },
     {
      "chord": "Gm",
      "text": "ندارم",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "بعد تو حالم عوض ",
      "t": 39.0
     },
     {
      "chord": "Ab",
      "text": "شد تازه قلبمو",
      "t": 42.0,
      "carry": true
     },
     {
      "chord": "Fm",
      "text": "شناختم",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "همه زندگیمو با فکر تو ",
      "t": 48.0
     },
     {
      "chord": "Gm",
      "text": "ساختم",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "با من باش تو تمام ",
      "t": 54.0
     },
     {
      "chord": "Ab",
      "text": "آرزومی",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دلتنگم حتی وقتی رو به ",
      "t": 60.0
     },
     {
      "chord": "Bb",
      "text": "رومی",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "می‌جنگم واسه بوسیدن ",
      "t": 66.0
     },
     {
      "chord": "Ab",
      "text": "رویات",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "می‌میرم هر جا دورم از ",
      "t": 72.0
     },
     {
      "chord": "Bb",
      "text": "نفس‌هات",
      "t": 75.0
     }
    ]
   ]
  },
  {
   "label": "پل",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "چشم تو فرصت ",
      "t": 78.0
     },
     {
      "chord": "Fm",
      "text": "کشفه",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "بهترین منظره ",
      "t": 84.0
     },
     {
      "chord": "Bb",
      "text": "هامه",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "چشم تو پنجره‌ای رو به ",
      "t": 90.0
     },
     {
      "chord": "Fm",
      "text": "تماشای",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "خدامه، رو به ",
      "t": 96.0
     },
     {
      "chord": "Gm",
      "text": "خدامه",
      "t": 99.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "mikham-bebakhsham-khodamo-roozbeh-bemani",
 "title": "می‌خوام ببخشم خودمو",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/mikham-bebakhsham-khodamo-roozbeh-bemani.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ می‌خوام ببخشم خودمو از روزبه بمانی در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "می‌خوام ببخشم خودمو ",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "واسه تمام خوبیام",
      "t": 3.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "برای ترک خودمو ",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "برای وابستگیام",
      "t": 9.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "می‌خوام ببخشم خودمو ",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "واسه تحمل زیاد",
      "t": 15.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "واسه چیزایی که اداشم ",
      "t": 18.0
     },
     {
      "chord": "G#m",
      "text": "به غرورم نمیاد",
      "t": 21.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "می‌خوام ببخشم خودمو ",
      "t": 24.0
     },
     {
      "chord": "C#m",
      "text": "برای هر چی نشدم",
      "t": 27.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "برای هر چی که ",
      "t": 30.0
     },
     {
      "chord": "G#m",
      "text": "یه عمر",
      "t": 33.0,
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "گردن گرفتم تو خودم",
      "t": 36.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "می‌خوام واسه هر چی شدم ",
      "t": 39.0
     },
     {
      "chord": "F#m",
      "text": "بالا بگیرم سرمو",
      "t": 42.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "می‌خوام ببخشم یه دفعه ",
      "t": 45.0
     },
     {
      "chord": "G#m",
      "text": "نسل پدر مادرمو",
      "t": 48.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "می‌خوام هر چی که ندارمو ",
      "t": 51.0
     },
     {
      "chord": "C#m",
      "text": "ببخشم به خودم",
      "t": 54.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "من از این همه ",
      "t": 57.0
     },
     {
      "chord": "G#m",
      "text": "نبخشیده شدن",
      "t": 60.0,
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "خسته شدم",
      "t": 63.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "من دلم می‌خواد یکم ",
      "t": 66.0
     },
     {
      "chord": "F#m",
      "text": "دوباره بچگی کنم",
      "t": 69.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "شاید اینجوری بشه یه ذره ",
      "t": 72.0
     },
     {
      "chord": "G#m",
      "text": "زندگی کنم",
      "t": 75.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "می‌خوام برم یه جایی که ",
      "t": 78.0
     },
     {
      "chord": "C#m",
      "text": "تا حد مرگ بازی کنم",
      "t": 81.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "واسه رفیقای قدیمم یه جوری ",
      "t": 84.0
     },
     {
      "chord": "G#m",
      "text": "طنازی کنم",
      "t": 87.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "که تازه بشناسن منو، ",
      "t": 90.0
     },
     {
      "chord": "F#m",
      "text": "منو که",
      "t": 93.0,
      "carry": true
     },
     {
      "chord": "F#m",
      "text": "معروفم تو غم",
      "t": 96.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "یه جوری که تو ",
      "t": 99.0
     },
     {
      "chord": "G#m",
      "text": "این جنون",
      "t": 102.0,
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "یکم بخندیم دور هم",
      "t": 105.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "می‌خوام ببخشم خودمو ",
      "t": 108.0
     },
     {
      "chord": "C#m",
      "text": "واسه هر انتخاب بد",
      "t": 111.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "برای درسایی که خوندمو ",
      "t": 114.0
     },
     {
      "chord": "G#m",
      "text": "به کارم نیومد",
      "t": 117.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "می‌خوام ببخشم خودمو ",
      "t": 120.0
     },
     {
      "chord": "F#m",
      "text": "واسه یه دنیا خستگیم",
      "t": 123.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "برای هر کی نباید ",
      "t": 126.0
     },
     {
      "chord": "G#m",
      "text": "راه می‌دادم",
      "t": 129.0,
      "carry": true
     },
     {
      "chord": "G#m",
      "text": "تو زندگیم",
      "t": 132.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "آسمونو یاد من نیار، از ",
      "t": 135.0
     },
     {
      "chord": "F#m",
      "text": "زمین به آسمون ببار",
      "t": 138.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "lalaei-ali-zand-vakili",
 "title": "لالایی",
 "artist": "علی زند وکیلی",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 72,
 "difficulty": "متوسط",
 "poster": "posters/lalaei-ali-zand-vakili.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ لالایی از علی زند وکیلی در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "لالا کن دختر زیبای ",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "شبنم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "لالا کن روی زانوی ",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "شقایق",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "بخواب تا رنگ بی‌مهری ",
      "t": 12.0
     },
     {
      "chord": "E",
      "text": "نبینی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو بیداریه که تلخه ",
      "t": 18.0
     },
     {
      "chord": "Bm",
      "text": "حقایق",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (در پایان تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "تو مثل التماس من ",
      "t": 24.0
     },
     {
      "chord": "D",
      "text": "می‌مونی",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "که یک شب روی شونه‌هاش ",
      "t": 30.0
     },
     {
      "chord": "E",
      "text": "چکیدم",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "سرم گرم نوازش‌های ",
      "t": 36.0
     },
     {
      "chord": "Bm",
      "text": "اون بود",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "که خوابم برد و ",
      "t": 42.0
     },
     {
      "chord": "C#m",
      "text": "کوچش رو",
      "t": 45.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "ندیدم",
      "t": 48.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "A",
      "text": "حالا من موندم و ",
      "t": 51.0
     },
     {
      "chord": "A",
      "text": "یه کنج",
      "t": 54.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "خلوت",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "که از سقفش غریبی چکه ",
      "t": 60.0
     },
     {
      "chord": "Bm",
      "text": "کرده",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "تلاطم‌های امواج ",
      "t": 66.0
     },
     {
      "chord": "E",
      "text": "جدایی",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "زده کاشونمو صد تکه ",
      "t": 72.0
     },
     {
      "chord": "Bm",
      "text": "کرده",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "دلم می‌خواست پس از ",
      "t": 78.0
     },
     {
      "chord": "C#m",
      "text": "اون خواب",
      "t": 81.0,
      "carry": true
     },
     {
      "chord": "D",
      "text": "شیرین",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دیگه چشمم به دنیا وا ",
      "t": 87.0
     },
     {
      "chord": "E",
      "text": "نمی‌شد",
      "t": 90.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "میون قلب متروکم ",
      "t": 93.0
     },
     {
      "chord": "Bm",
      "text": "نشونی",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "دیگه از خاطره پیدا ",
      "t": 99.0
     },
     {
      "chord": "Bm",
      "text": "نمی‌شد",
      "t": 102.0
     }
    ]
   ]
  },
  {
   "label": "بند ۳",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "صدام غمگینه از بس گریه ",
      "t": 105.0
     },
     {
      "chord": "D",
      "text": "کردم",
      "t": 108.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "ازم هیچ اسم و ",
      "t": 111.0
     },
     {
      "chord": "Bm",
      "text": "هیچ آوازه‌ای",
      "t": 114.0,
      "carry": true
     },
     {
      "chord": "E",
      "text": "نیست",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "نمی‌پرسه کسی هی در چه ",
      "t": 120.0
     },
     {
      "chord": "Bm",
      "text": "حالی",
      "t": 123.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "خبر از آشنای تازه‌ای ",
      "t": 126.0
     },
     {
      "chord": "D",
      "text": "نیست",
      "t": 129.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "به پروانه‌صفت‌ها گفته ",
      "t": 132.0
     },
     {
      "chord": "D",
      "text": "بودم",
      "t": 135.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "که شمعم میل خاموشی من ",
      "t": 138.0
     },
     {
      "chord": "E",
      "text": "نیست",
      "t": 141.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "پرنده رو درختم آشیون ",
      "t": 144.0
     },
     {
      "chord": "Bm",
      "text": "کن",
      "t": 147.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "حالا وقت فراموشی من ",
      "t": 150.0
     },
     {
      "chord": "D",
      "text": "نیست",
      "t": 153.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "be-sooye-to-ali-zand-vakili",
 "title": "به سوی تو",
 "artist": "علی زند وکیلی",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "tempo": 80,
 "difficulty": "متوسط",
 "poster": "posters/be-sooye-to-ali-zand-vakili.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ به سوی تو از علی زند وکیلی در گام Em — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "به سوی تو به شوق ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "روی تو به طرف",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "کوی تو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "سپیده‌دم آیم مگر تو را ",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "جویم، بگو کجایی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نشان تو گه از ",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "زمین گاهی ز",
      "t": 18.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "آسمان جویم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "ببین چه بی‌پروا ره تو ",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "می‌پویم، بگو کجایی",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "کی رود رخ ماهت از ",
      "t": 30.0
     },
     {
      "chord": "Em",
      "text": "نظرم، نظرم",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "به غیر نامت کی ",
      "t": 36.0
     },
     {
      "chord": "F",
      "text": "نام دگر",
      "t": 39.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "ببرم",
      "t": 42.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "اگر تو را جویم ",
      "t": 45.0
     },
     {
      "chord": "Em",
      "text": "حدیث دل",
      "t": 48.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "گویم، بگو کجایی",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "به دست تو دادم دل ",
      "t": 54.0
     },
     {
      "chord": "Em",
      "text": "پریشانم، دگر چه خواهی",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "فتاده‌ام از پا بگو ",
      "t": 60.0
     },
     {
      "chord": "F",
      "text": "که از",
      "t": 63.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "جانم، دگر چه خواهی",
      "t": 66.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "یک دم از خیال ",
      "t": 69.0
     },
     {
      "chord": "Em",
      "text": "من نمی‌روی",
      "t": 72.0,
      "carry": true
     },
     {
      "chord": "Am",
      "text": "ای غزال من",
      "t": 75.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "دگر چه پرسی ز ",
      "t": 78.0
     },
     {
      "chord": "G",
      "text": "حال من",
      "t": 81.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تا هستم من اسیر ",
      "t": 84.0
     },
     {
      "chord": "Em",
      "text": "کوی توام",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "به آرزوی ",
      "t": 90.0
     },
     {
      "chord": "G",
      "text": "توام",
      "t": 93.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "daman-keshan-ali-zand-vakili",
 "title": "دامن‌کشان",
 "artist": "علی زند وکیلی",
 "genre": "فولک",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "tempo": 92,
 "difficulty": "متوسط",
 "poster": "posters/daman-keshan-ali-zand-vakili.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دامن‌کشان از علی زند وکیلی در گام Bm — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "دامن‌کشان ساقی ",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "می‌خواران",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "از کنار یاران مست ",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "و گیسوافشان",
      "t": 9.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "می‌گریزد",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "بر جام می از ",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "شرنگ دوری وز غم",
      "t": 18.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "مهجوری",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "چون شرابی جوشان ",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "می‌بریزد",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دارم قلبی لرزان به ",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "رهش، دیده شد نگران",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ساقی می‌خواران از کنار یاران ",
      "t": 36.0
     },
     {
      "chord": "Bm",
      "text": "می‌گریزد",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "دارم چشمی گریان به ",
      "t": 42.0
     },
     {
      "chord": "A",
      "text": "رهش",
      "t": 45.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "روز و شب بشمارم تا ",
      "t": 48.0
     },
     {
      "chord": "Bm",
      "text": "بیاید",
      "t": 51.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "آزرده‌دل از جفای یاری بی‌وفا ",
      "t": 54.0
     },
     {
      "chord": "A",
      "text": "دلداری",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ماه افسون‌کاری شب ",
      "t": 60.0
     },
     {
      "chord": "Bm",
      "text": "نخفتم",
      "t": 63.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "با یادش تا دامن ",
      "t": 66.0
     },
     {
      "chord": "Bm",
      "text": "از کف دادم شد جهان از",
      "t": 69.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "یادم",
      "t": 72.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "راز عشقش را بر دل ",
      "t": 75.0
     },
     {
      "chord": "Bm",
      "text": "نهفتم",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "از چشمانش ریزد به ",
      "t": 81.0
     },
     {
      "chord": "Bm",
      "text": "دلم شور عشق و",
      "t": 84.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "امید",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "دامن از کف دادم ",
      "t": 90.0
     },
     {
      "chord": "Em",
      "text": "شد جهان از",
      "t": 93.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "یادم",
      "t": 96.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "yar-e-ghadimi-sina-sarlak",
 "title": "یار قدیمی",
 "artist": "سینا سرلک",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "tempo": 78,
 "difficulty": "متوسط",
 "poster": "posters/yar-e-ghadimi-sina-sarlak.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یار قدیمی از سینا سرلک در گام C#m — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "از آن کوچه که ",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "نگذشتیم با",
      "t": 3.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "هم",
      "t": 6.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "از آن باران نم‌نم که ",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "نبارید",
      "t": 12.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "از آن چتر دوتایی که ",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "نداریم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "از آن مهتاب که ",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "بر ما",
      "t": 24.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "نتابید",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "گذشتم بی تو ای یار ",
      "t": 30.0
     },
     {
      "chord": "G#m",
      "text": "قدیمی",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "از آن کافه‌ی دنج ",
      "t": 36.0
     },
     {
      "chord": "C#m",
      "text": "عاشقانه",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "که هرگز روبه‌رویم ",
      "t": 42.0
     },
     {
      "chord": "F#m",
      "text": "ننشستی",
      "t": 45.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "از آن قهوه‌ی یخ‌کرده‌ی ",
      "t": 48.0
     },
     {
      "chord": "A",
      "text": "چشمم",
      "t": 51.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "که با نوشیدنش بیگانه ",
      "t": 54.0
     },
     {
      "chord": "B",
      "text": "هستی",
      "t": 57.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "گذشتم بی تو ای یار ",
      "t": 60.0
     },
     {
      "chord": "G#m",
      "text": "قدیمی",
      "t": 63.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "کجایی گندمی‌روی ",
      "t": 66.0
     },
     {
      "chord": "C#m",
      "text": "قشنگم",
      "t": 69.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "کجایی موی من جوگندمی ",
      "t": 72.0
     },
     {
      "chord": "G#m",
      "text": "شد",
      "t": 75.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "اگر بودی تو سهم ",
      "t": 78.0
     },
     {
      "chord": "B",
      "text": "من از این",
      "t": 81.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "عشق",
      "t": 84.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "چروک و خط پیشانی ",
      "t": 87.0
     },
     {
      "chord": "A",
      "text": "نمی‌شد",
      "t": 90.0,
      "carry": true
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "گذشتم از تو من بی‌",
      "t": 93.0
     },
     {
      "chord": "C#m",
      "text": "اعتراضی",
      "t": 96.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "شکستم داد این معشوقه‌",
      "t": 99.0
     },
     {
      "chord": "G#m",
      "text": "بازی",
      "t": 102.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "B",
      "text": "گذشتم از تمام ",
      "t": 105.0
     },
     {
      "chord": "B",
      "text": "خاطراتی",
      "t": 108.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "A",
      "text": "که راضی نیستی با من ",
      "t": 111.0
     },
     {
      "chord": "A",
      "text": "بسازی",
      "t": 114.0,
      "carry": true
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "با من ",
      "t": 117.0
     },
     {
      "chord": "C#m",
      "text": "بسازی",
      "t": 120.0,
      "carry": true
     }
    ]
   ]
  }
 ]
},
{
 slug: "khaneh-sina-sarlak",
 "title": "خانه",
 "artist": "سینا سرلک",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "D",
 "tempo": 84,
 "difficulty": "متوسط",
 "poster": "posters/khaneh-sina-sarlak.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خانه از سینا سرلک در گام D — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "D",
      "text": "هر عبورت مثل یک ",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "پایان شد",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "هر قدم که دور شدی ",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "طوفان شد",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "عاقبت بین من و ",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "احساسم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "قصه‌ی این گوی و این ",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "میدان شد",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "هر مسیری با تو بود ",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "ویران شد",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "قطره‌های اشک این ",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "چشمان شد",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "آن فرشته که همه ",
      "t": 36.0
     },
     {
      "chord": "Bm",
      "text": "دنیام بود",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "عاقبت در قالب ",
      "t": 42.0
     },
     {
      "chord": "A",
      "text": "انسان شد",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "پیش‌همخوان",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "در دلت چه‌ها نبود ",
      "t": 48.0
     },
     {
      "chord": "Bm",
      "text": "که بر",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "زبانت رسید",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "چه کرده بودمت به ",
      "t": 57.0
     },
     {
      "chord": "A",
      "text": "جانت رسید",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "که از من عاشق ",
      "t": 63.0
     },
     {
      "chord": "Bm",
      "text": "بی‌قید و",
      "t": 66.0,
      "carry": true
     },
     {
      "chord": "G",
      "text": "شرط",
      "t": 69.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "به تو فقط یه بغض ",
      "t": 72.0
     },
     {
      "chord": "A",
      "text": "امانت رسید",
      "t": 75.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "D",
      "text": "هنوزم مو به موی ",
      "t": 78.0
     },
     {
      "chord": "D",
      "text": "من فدای تار",
      "t": 81.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "موی تو",
      "t": 84.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "فرشته یا که آدمی ",
      "t": 87.0
     },
     {
      "chord": "G",
      "text": "عزیز است هر دو",
      "t": 90.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "روی تو",
      "t": 93.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "گرفته کل خانه را ",
      "t": 96.0
     },
     {
      "chord": "D",
      "text": "هوای عطر و",
      "t": 99.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "بوی تو",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "من هر چه از ",
      "t": 105.0
     },
     {
      "chord": "G",
      "text": "تو دور شدم رسیدم باز به",
      "t": 108.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "سوی تو",
      "t": 111.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "D",
      "text": "هر مسیر زندگی رد پای ",
      "t": 114.0
     },
     {
      "chord": "Bm",
      "text": "تو بود",
      "t": 117.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "هر صدای قلب من هم‌صدای ",
      "t": 120.0
     },
     {
      "chord": "A",
      "text": "تو بود",
      "t": 123.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "هر قدم به تو ",
      "t": 126.0
     },
     {
      "chord": "D",
      "text": "رسید هر تپش ز تو",
      "t": 129.0,
      "carry": true
     },
     {
      "chord": "Bm",
      "text": "تپید",
      "t": 132.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "هر ادامه‌ای که بود ",
      "t": 135.0
     },
     {
      "chord": "G",
      "text": "بهر راه",
      "t": 138.0,
      "carry": true
     },
     {
      "chord": "A",
      "text": "تو بود",
      "t": 141.0
     }
    ]
   ]
  }
 ]
},
{
 slug: "bekhand-refigh-sina-sarlak",
 "title": "بخند رفیق",
 "artist": "سینا سرلک",
 "genre": "پاپ",
 "dateFa": "۲۶ آذر ۱۴۰۵",
 "isNew": false,
 "key": "E",
 "tempo": 88,
 "difficulty": "متوسط",
 "poster": "posters/bekhand-refigh-sina-sarlak.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بخند رفیق از سینا سرلک در گام E — متن و آکورد بازبینی‌شده گیتارکینگ.",
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "E",
      "text": "تو کوچه بارونه بمون ",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "من جای تو میرم از",
      "t": 3.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "اینجا",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "پاییزو می‌شناسم یه عمره ",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "می‌شکنم تنهای",
      "t": 12.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "تنها",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "این خونه بی تو دیوونه‌",
      "t": 18.0
     },
     {
      "chord": "C#m",
      "text": "خونه‌ست",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "گناه یه دنیا رو ",
      "t": 24.0
     },
     {
      "chord": "A",
      "text": "بنداز گردنم بگو",
      "t": 27.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "نموندش",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "نگو که خودخواهی تو ",
      "t": 33.0
     },
     {
      "chord": "E",
      "text": "قصه رو به اینجا",
      "t": 36.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "رسوندش",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "بگو خودش خواست، بگو ",
      "t": 42.0
     },
     {
      "chord": "B",
      "text": "دیوونه‌ست",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "همخوان (تکرار می‌شود)",
   "lines": [
    [
     {
      "chord": "E",
      "text": "غم جای تو منو ",
      "t": 48.0
     },
     {
      "chord": "E",
      "text": "بغل کرد",
      "t": 51.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "بخند رفیق",
      "t": 54.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "اشکای من شهرو خبر کرد ",
      "t": 57.0
     },
     {
      "chord": "B",
      "text": "بخند رفیق",
      "t": 60.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "چرا هنوز نرفته من ",
      "t": 63.0
     },
     {
      "chord": "C#m",
      "text": "دلتنگتم",
      "t": 66.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "چرا هنوز من عاشق ",
      "t": 69.0
     },
     {
      "chord": "B",
      "text": "لبخندتم",
      "t": 72.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "E",
      "text": "چقدر واسه تو راحته، چقدر ",
      "t": 75.0
     },
     {
      "chord": "C#m",
      "text": "بی‌خیالی",
      "t": 78.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "نه می‌بینی منو اصلاً ",
      "t": 81.0
     },
     {
      "chord": "A",
      "text": "نه حتی یه",
      "t": 84.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "سوالی",
      "t": 87.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "نمی‌دونی دارم دل می‌کنم، ",
      "t": 90.0
     },
     {
      "chord": "E",
      "text": "من با چه",
      "t": 93.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "حالی",
      "t": 96.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "نمی‌دونی چقدر سخته نباشی تو ",
      "t": 99.0
     },
     {
      "chord": "B",
      "text": "پیشم",
      "t": 102.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "اگه بگذره صد سال ",
      "t": 105.0
     },
     {
      "chord": "E",
      "text": "هم دیگه آروم",
      "t": 108.0,
      "carry": true
     },
     {
      "chord": "C#m",
      "text": "نمی‌شم",
      "t": 111.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "هنوز دور نشده ازت ",
      "t": 114.0
     },
     {
      "chord": "A",
      "text": "دارم دیوونه",
      "t": 117.0,
      "carry": true
     },
     {
      "chord": "B",
      "text": "می‌شم",
      "t": 120.0
     }
    ]
   ]
  }
 ]
},
];

SONGS.push(...TELEGRAM_SONGS, ...GUITAREMAN_SONGS);

export const FEATURED_SLUG = "koo-beheshtemoon-amin-ghobad";

export function getSong(slug: string): SongEntry | undefined {
  const resolved = resolveSlug(slug);
  return SONGS.find((s) => s.slug === resolved);
}

/** unique chords of a song, in order of appearance (cap 12) */
export function songChords(song: SongEntry): string[] {
  const out: string[] = [];
  for (const sec of song.sections)
    for (const line of sec.lines)
      for (const seg of line)
        if (!out.includes(seg.chord)) out.push(seg.chord);
  return out.slice(0, 12);
}
