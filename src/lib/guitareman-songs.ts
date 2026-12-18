/* GuitareMan archive import (Mohammad, 2026-12-18).
   Source: https://guitareman.rzb.ir/ — chord sheets credited «گیتارمن»
   under every sheet, with a tribute profile at #/post/guitareman.
   Batches land here as gm<postId> slugs after OCR + editorial review
   (docs/EDITORIAL.md), deduped against the existing catalogue.
   Manifest: ~/workspace/guitarking-guitareman/MANIFEST.md
   Batch 1 (2026-12-18): 46 songs. Excluded: gm40/gm48 (missing sheet
   image), gm-idx-11 گنجشکک اشی مشی (already in catalogue), and
   gm-hasrat-sarlak-pashaei حسرت (same song as tg106 مرتضی پاشایی).
   Songs without a verified real cover use poster "emblem.svg", which
   songPoster() replaces with the artist avatar. */
import type { SongEntry } from "./songs";

export const GUITAREMAN_EN: Record<string, { title: string; artist: string }> = {
 "gm1318": {
  "title": "Rad-e Pa",
  "artist": "Reza Sadeghi"
 },
 "gm1317": {
  "title": "Jegar Goosheh",
  "artist": "Farshid Adhami"
 },
 "gm1309": {
  "title": "Taskin",
  "artist": "Farshid Adhami"
 },
 "gm1316": {
  "title": "Eshgheh",
  "artist": "Ali Lohrasbi"
 },
 "gm1315": {
  "title": "Negar",
  "artist": "Reza Bahram"
 },
 "gm1314": {
  "title": "Ki Mese Maneh",
  "artist": "Meysam Ebrahimi"
 },
 "gm1313": {
  "title": "Soorat",
  "artist": "Ali Lohrasbi"
 },
 "gm1312": {
  "title": "Tamoom-e Donyam",
  "artist": "Reza Shiri"
 },
 "gm1311": {
  "title": "Del Nadaram",
  "artist": "Garsha Rezaei"
 },
 "gm1310": {
  "title": "Yeki Haleto Bad Koneh",
  "artist": "Yousef Zamani"
 },
 "gm-idx-10": {
  "title": "Moo be Moo",
  "artist": "Reza Bahram"
 },
 "gm-idx-12": {
  "title": "Royaye Man",
  "artist": "Farzad Farrokh"
 },
 "gm-idx-13": {
  "title": "In Rooza",
  "artist": "Ali Yasini"
 },
 "gm-idx-14": {
  "title": "Roo Rast",
  "artist": "Mehrzad Amirkhani"
 },
 "gm-idx-15": {
  "title": "Hatta Age Pir-am Beshi",
  "artist": "Maziar Fallahi"
 },
 "gm-idx-16": {
  "title": "Are Ya Na",
  "artist": "Reza Sadeghi"
 },
 "gm-idx-17": {
  "title": "Shayad Oonam",
  "artist": "Babak Mafi"
 },
 "gm-idx-18": {
  "title": "Sheydaei",
  "artist": "Babak Jahanbakhsh"
 },
 "gm-idx-19": {
  "title": "Yek Eshgh-o Nesf",
  "artist": "Masih"
 },
 "gm-che-shod-chavoshi": {
  "title": "Che Shod",
  "artist": "Mohsen Chavoshi"
 },
 "gm-yalda-alizadeh": {
  "title": "Yalda",
  "artist": "Aref Alizadeh"
 },
 "gm-padshah-ghalbam-lohrasbi": {
  "title": "Padshah-e Ghalbam",
  "artist": "Ali Lohrasbi"
 },
 "gm-aroosak-ebrahimi": {
  "title": "Aroosak",
  "artist": "Meysam Ebrahimi"
 },
 "gm-bilmece-yalcintas": {
  "title": "Bilmece",
  "artist": "İlyas Yalçıntaş"
 },
 "gm-khooneh-arezoo-moein": {
  "title": "Khoone-ye Arezoo",
  "artist": "Moein"
 },
 "gm-kooh-shadmehr": {
  "title": "Kooh",
  "artist": "Shadmehr Aghili"
 },
 "gm-che-begooyam-salar": {
  "title": "Che Begooyam",
  "artist": "Salar Aghili"
 },
 "gm-negar-ehaam": {
  "title": "Negar",
  "artist": "Ehaam"
 },
 "gm30": {
  "title": "Janjal",
  "artist": "Hamid Hirad"
 },
 "gm31": {
  "title": "Bazandeh",
  "artist": "Saren"
 },
 "gm32": {
  "title": "Bebar be Nam-e Khodavandat",
  "artist": "Mohsen Chavoshi"
 },
 "gm33": {
  "title": "Historia De Un Amor",
  "artist": "Faramarz Aslani"
 },
 "gm34": {
  "title": "Deltangi",
  "artist": "Hani Mojtahedi"
 },
 "gm35": {
  "title": "Divoone-ye Doost Dashtani",
  "artist": "Alireza Talischi"
 },
 "gm36": {
  "title": "Khatereh",
  "artist": "Masoud Sadeghloo"
 },
 "gm37": {
  "title": "Roo To Hassasam",
  "artist": "Maziar Fallahi"
 },
 "gm38": {
  "title": "Ye Khooneh",
  "artist": "Omid Afkham"
 },
 "gm39": {
  "title": "Ta Oomadi",
  "artist": "Emo Band"
 },
 "gm41": {
  "title": "Asheghiyat",
  "artist": "Reza Sadeghi"
 },
 "gm42": {
  "title": "Etefaghi Nist",
  "artist": "Fereydoun Asraei"
 },
 "gm43": {
  "title": "Donya Ba To",
  "artist": "Nima Masiha"
 },
 "gm44": {
  "title": "Delbar Jan",
  "artist": "Shahab Mozaffari"
 },
 "gm45": {
  "title": "Baz Dareh Baroon Migireh",
  "artist": "Ali Hyper"
 },
 "gm46": {
  "title": "Gol-e Ghermez",
  "artist": "Farzad Farrokh"
 },
 "gm47": {
  "title": "Daram Ashegh Misham",
  "artist": "Ashvan"
 },
 "gm49": {
  "title": "Ta Key",
  "artist": "Farshid Adhami"
 }
};

export const GUITAREMAN_SONGS: SongEntry[] = [
 {
  "slug": "gm1318",
  "title": "رد پا",
  "artist": "رضا صادقی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1318.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ رد پا از رضا صادقی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1318"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1318",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "کجای دلم بذارم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "این خاطره",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "هاتو چجوری میشه",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "پاک بکنم رد پاهاتو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "بگو به کجا برم",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "که رو به روم نباشی",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "کی آرزوم",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "کنم که",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "آرزوم",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "نباشی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "کجای دلم بذارمت",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "دلم",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "آتیشه این دل",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "دیوونه بی چشات",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "آدم نمیشه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "بگو به کجا برم",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "کجای",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "این خیابون",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "که بی قراری نکنم",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "واسه دوتامون",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "سلامتیت که غمت",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "قشنگه سلامتی",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "دلت که",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "تیکه سنگه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "خرابتم قشنگ",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "ترین گناهم",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "سلامتیت",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "رفیق",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "نیمه راهم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "سلامتی دردی که",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "از تو یادگاره",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "درختی که",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "شکسته تبر زدن نداره",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "همیشه یکی میره",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "یکی میمونه",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "تا تهش",
       "t": 21.0
      },
      {
       "chord": "F",
       "text": "این عشق و عاشقی رو",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "سخته بگیری",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "سادش",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «سلامتیت که»",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "سلامتیت که …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1317",
  "title": "جگر گوشه",
  "artist": "فرشید ادهمی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "A#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1317.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ جگر گوشه از فرشید ادهمی در گام A#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1317"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1317",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "A#m",
       "text": "آهای جگر گوشه ی من آرامشم تا پای",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "جون دست و دلم",
       "t": 0.0
      },
      {
       "chord": "G#",
       "text": "بی تو به هیچ",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "کاری نمیره مهربون",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "نمیره جز اسم تو هیچ اسمی تو گوش قلب",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "من مثل یه خواب",
       "t": 3.0
      },
      {
       "chord": "G#",
       "text": "بعد ظهر فکر تو",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "میچسبه به من",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "تو یه شبه رفتی ره صد ساله رو تو دلبری شدی جگر گوشه ی",
       "t": 6.0
      },
      {
       "chord": "G#",
       "text": "من که از همه عالم سری",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "سال به دوازده ماه دلم تنگ نمیشد واسه کسی تا نشست",
       "t": 9.0
      },
      {
       "chord": "G#",
       "text": "مهرت به دلم گفتی برام دلواپسی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "عشقم دوست دارمت رو",
       "t": 12.0
      },
      {
       "chord": "G#",
       "text": "چشم میذارمت واسه",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "یه عمر",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "میخوامت",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "عشقم نور چشمم با تو",
       "t": 15.0
      },
      {
       "chord": "G#",
       "text": "تو بهشتم اسمتو",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "روی قلبم",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "نوشتم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "آهای جگر گوشه ی من همه کسم هم نفسم",
       "t": 18.0
      },
      {
       "chord": "F#",
       "text": "مخاطب شعرام تویی",
       "t": 18.0
      },
      {
       "chord": "G#",
       "text": "جز تو کی",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "میشه مونسم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "تو حرفم هر جایی میرم اسم تورو هی میبرم",
       "t": 21.0
      },
      {
       "chord": "F#",
       "text": "ندارم آروم و قرار",
       "t": 21.0
      },
      {
       "chord": "G#",
       "text": "وقتی ازت بی",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "خبرم",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "تنده آتیش قلبی که با دیدنت تند میزنه اما بدون",
       "t": 24.0
      },
      {
       "chord": "G#",
       "text": "وقتی ازم یه لحظه دور شی میشکنه",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "کی میرسه به گرد پات تو فوت و فن دلبری تا نشم باب میل تو",
       "t": 27.0
      },
      {
       "chord": "G#",
       "text": "هی میزنم به هر دری",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1309",
  "title": "تسکین",
  "artist": "فرشید ادهمی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "متوسط",
  "poster": "posters/gm1309.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تسکین از فرشید ادهمی در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1309"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1309",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "باید عشقو ببازی",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "تا بفهمی",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "بدونه عشق",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "نمیشه زندگی",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "کرد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "چشامو رو دلم میبستم اما",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "نمیتونستم از",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "فکرت جدا",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "شم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "چرا درد",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "منو",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "تسکین نمیدی",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "مگه تو",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "مثه من تنها",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "نبودی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "هواک تو",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "منو از",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "پا در آورد",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "چرا از فکر من",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "بیرون",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "نمیری",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "دارم تاوان اون روزا رو میدم",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "تمومه گریه",
       "t": 12.0
      },
      {
       "chord": "D#m",
       "text": "هاتو مونده",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "یادم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "چقدر دیر باورم شد زندگیمی",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "چقدر از بی تو",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "بودن ضربه",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "خوردم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "من اونقدر بعد تو",
       "t": 18.0
      },
      {
       "chord": "F#",
       "text": "داغون شدم که",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "کسی به",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "عمق دردم",
       "t": 18.0
      },
      {
       "chord": "D#m",
       "text": "شک",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "نمیکرد",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "یه جایی از کنارم",
       "t": 21.0
      },
      {
       "chord": "F#",
       "text": "رد شدی که",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "تمومه عمر تو",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "فکر",
       "t": 21.0
      },
      {
       "chord": "D#m",
       "text": "تو",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "باشم",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "چرا تنها نشستم",
       "t": 24.0
      },
      {
       "chord": "D#m",
       "text": "رو به دریا",
       "t": 24.0
      },
      {
       "chord": "Bbm",
       "text": "مگه تو عاشقه",
       "t": 24.0
      },
      {
       "chord": "F#",
       "text": "دریا نبودی",
       "t": 24.0
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "بیا برگرد من ترسی ندارم",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "تو باید حقتو",
       "t": 27.0
      },
      {
       "chord": "Fm",
       "text": "از من",
       "t": 27.0
      },
      {
       "chord": "D#m",
       "text": "بگیری",
       "t": 27.0
      },
      {
       "chord": "C#",
       "text": "—",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "تا وقتی حالمو بی تو",
       "t": 30.0
      },
      {
       "chord": "Ab",
       "text": "ندیدم نفهمیدم",
       "t": 30.0
      },
      {
       "chord": "Fm",
       "text": "کیو از",
       "t": 30.0
      },
      {
       "chord": "C#",
       "text": "دست",
       "t": 30.0
      },
      {
       "chord": "D#m",
       "text": "دادم",
       "t": 30.0
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "من انگار از تو و اون",
       "t": 33.0
      },
      {
       "chord": "Ab",
       "text": "خونه و عشق به",
       "t": 33.0
      },
      {
       "chord": "Fm",
       "text": "جز حسرت",
       "t": 33.0
      },
      {
       "chord": "F#",
       "text": "دیگه چیزی",
       "t": 33.0
      },
      {
       "chord": "D#m",
       "text": "نبردم",
       "t": 33.0
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1316",
  "title": "عشقه",
  "artist": "علی لهراسبی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1316.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عشقه از علی لهراسبی در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1316"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1316",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "این احساس که سر به هوایی و گیج اینکه میمیری به تدریج",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "اینکه در می افتی با یه دنیا این جنگ",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "عشقه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "این احساس که خوبی و خرابی باید با گریه بخوابی",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "اینکه گاهی میلرزه دلت با یه آهنگ",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "عشقه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "عشقه این دلشوره خالی مثه ابرای شمالی",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "که میباره تو هر فصلی از سالم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "عشقه این حرفای نصفه و نیمه میگی اونی که نیست همه چیمه",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "باز مثل همیشه وخیمه",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "حالم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "عشق عشق",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "عشق",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "خراب و خسته ی تو",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "شدم از",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "روزی که دار و",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "دسته ی",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "تو",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "شدم",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "می بینی",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "چه تو",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "شکسته ی تو شدم",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "تو با دلم چه کردی",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "عشق",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "عشق عشق",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "عشق",
       "t": 18.0
      },
      {
       "chord": "C#m",
       "text": "چه دنباله داره غم",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "تو",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "سیل میشه همین",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "بارون",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "نم نم",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "تو",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "من ساده ام",
       "t": 21.0
      },
      {
       "chord": "G#m",
       "text": "شدم یه عمری",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "آدم تو بری که",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "برنگردی",
       "t": 21.0
      },
      {
       "chord": "C#m",
       "text": "عشق",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "همه چی رو هواست همیشه این حالا باورش نمیشه",
       "t": 24.0
      },
      {
       "chord": "B",
       "text": "مثه هوا تو بهاره که",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "بهت میچسبه",
       "t": 24.0
      },
      {
       "chord": "G#m",
       "text": "اما",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "بی اعتباره",
       "t": 24.0
      },
      {
       "chord": "E",
       "text": "—",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1315",
  "title": "نگار",
  "artist": "رضا بهرام",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "سخت",
  "poster": "posters/gm1315.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نگار از رضا بهرام در گام G#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1315"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1315",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "رخ مستش به خدا دلارو داغون میکنه",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "نگاش",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "چیکارا میکنه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "یه قشون پشت سرش جنگ میکنه جون دلم",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "نگاش چی",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "کارا میکنه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#",
       "text": "نگار",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "دردت نبینم",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "نگارم",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "مه جبینم",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "نگار",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "جون دلم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "محرم بشی",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "دستت",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "بگیرم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "این یار",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "دل نداره",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "همش سر",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "به سرم",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "میذاره با اون",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "ناز و اداهاش",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "صدای پاهاش چی",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "بر سرم",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "میاره",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "دلتنگ",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "یارم ولی",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "یار نمیاد",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "سراغم هر",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "شب به یادشم و",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "یار نمیاد",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "سراغم",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "—",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "با تاب",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "مژگونش",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "دل شده",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "حیرونش",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "منو میکشه دلبر",
       "t": 15.0
      },
      {
       "chord": "G#",
       "text": "میرم به",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "دیدارش با",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "ناز اطوارش",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "دلو میکنه",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "پرپر",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «نگار دردت نبینم»",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "نگار دردت نبینم …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1314",
  "title": "کی مثه منه",
  "artist": "میثم ابراهیمی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1314.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کی مثه منه از میثم ابراهیمی در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1314"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1314",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "کی مثه منه دلش برات پر بکشه جلو چشات",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "بچه بشم نیادش اصلا به چشت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "کی مثه تو ته بی معرف میشه که از رو همه چی",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "رد میشه که دوستیمون این شکلی",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "بشه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "شدم بال و پر تو من بگیری بالا سر تو من",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "کیف کنم به همه بگم من برا توام",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "گفتی بذار صدتو حله نباشه غم تو",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "هر کاری کردم که فقط",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "بره بالا",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "پرچمتو",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «کی مثه منه»",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "کی مثه منه …",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "من هرچی که بوده رو از",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "وقتی که تو درو بستی",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "بخشیدم من توئه",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دیوونه رو انقد دوست",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "دارمو تازه",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "فهمیدم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "کاشکی یادت بمونه این",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "آدرس و نشونه خواستی",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "برگردی به هیشکی",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "نمیگم که رفتی و",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "رابطتو با من",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "قطع",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "کردی",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «کی مثه منه»",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "کی مثه منه …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1313",
  "title": "صورت",
  "artist": "علی لهراسبی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1313.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ صورت از علی لهراسبی در گام Bbm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1313"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1313",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "چقد این صورت",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "عزیزه",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "عزیزه برام",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "من میمیرم",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "تو میخندی",
       "t": 0.0
      },
      {
       "chord": "Ebm",
       "text": "یه ریزه",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "برام من",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "نمیخوام از",
       "t": 0.0
      },
      {
       "chord": "Ebm",
       "text": "این حالت با",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "هیچی درام",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "منو اینجوری",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "ندیده",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "ندیده کسی",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "تو دقیقا",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "تو همونجا",
       "t": 3.0
      },
      {
       "chord": "Ebm",
       "text": "که باید",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "میرسی فرقش",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "این میشه که",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "میکشیم تو",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "دلواپسی",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "—",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "اگه دستم بهت برسه",
       "t": 6.0
      },
      {
       "chord": "Gb",
       "text": "دیگه واسم هیشکی",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "مث تو قشنگ نیست",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "عشق منی",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "دیوونه",
       "t": 6.0
      },
      {
       "chord": "Gb",
       "text": "—",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "چقد این چشمات عسله",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "دیوونم کردن یه سره",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "کسی از تو قلب تو",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "چی می",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "دوونه",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "—",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "ای وای چه چشمایى",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "اسمم رو نوشت",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "جایی",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "جایی که",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "توی قلبت",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "همیشه",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "آرزوم",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "بود",
       "t": 12.0
      },
      {
       "chord": "Gb",
       "text": "—",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "ای وای دلم خواستش",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "دیوونه شدم",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "راستش",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "دیوونه ی",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "آدمی که",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "اون شب رو",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "به روم",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "بود",
       "t": 15.0
      },
      {
       "chord": "Gb",
       "text": "—",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "من که آدمش",
       "t": 18.0
      },
      {
       "chord": "Ebm",
       "text": "نبودم این عشق",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "دیگه چی بود چشم بهم زدم",
       "t": 18.0
      },
      {
       "chord": "Ebm",
       "text": "دلم باهاش",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "خیلی یکی",
       "t": 18.0
      },
      {
       "chord": "Ebm",
       "text": "بود من دیگه",
       "t": 18.0
      },
      {
       "chord": "Gb",
       "text": "دیوونم",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "بی تو",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "نمیتونم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "دیگه نمیشد بدون",
       "t": 21.0
      },
      {
       "chord": "Ebm",
       "text": "چشمای تو سر کرد",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "من خیلی دوست دارم دیوونه آخه",
       "t": 21.0
      },
      {
       "chord": "Ebm",
       "text": "برگرد من",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "دیگه",
       "t": 21.0
      },
      {
       "chord": "Ebm",
       "text": "دیوونم",
       "t": 21.0
      },
      {
       "chord": "Gb",
       "text": "بی",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "تو",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "نمیتونم",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «ای وای چه چشمایى»",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "ای وای چه چشمایى …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1312",
  "title": "تموم دنیام",
  "artist": "رضا شیری",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1312.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تموم دنیام از رضا شیری در گام Gm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1312"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1312",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "کیه که ببینتت دلش نره برات",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "تو که با خنده هات",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "میبری هوش و حواس",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "هرکیو دلت بخواد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "نداریم نه عزیزم رو دست چشمات با اون",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "دلبریات کاری کردی",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "به چشم هیچ کس",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "دیگه ای نیاد",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دیوونه برق نگات منو گرفت آره",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "بدجوری قلبم بهت گرفتاره فکر تو",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "یه لحظه راحتم",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "نمیذاره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دیوونه تو تمومه دنیای منی نبینم یه",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "روزی تو ازم دل بکنی",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "یا یه جایی بی هوا تو",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "حرف رفتن بزنی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "فرق داره این دفعه با هر دفعه حسم",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "زدم هر دری که آخر بهت من برسم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "نمیخوام هیچکسی باشه نه دورت اصلا",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "گیرته این دل وامونده عاشق رسما",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دیوونه برق نگات»",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "دیوونه برق نگات …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1311",
  "title": "دل ندارم",
  "artist": "گرشا رضایی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1311.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دل ندارم از گرشا رضایی در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1311"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1311",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "دل ندارم که",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "بمونی دل ندارم",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "که بری دل ندادم",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "که ببینم واسه",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "رفتن",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "حاضری",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "چی عوض شد تو وجودم",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "این نبودم قبل تو",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "مطمئن باش هرچی",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "بودم این نبودم",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "قبل",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "تو",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "اینم از من اینم از",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "تو اینم از",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "این زندگی",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "گاهی رازاتو نمیشه",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "حتی به",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "خودت",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "بگی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "اون دوتاییا تموم شد",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "اما باز دوست",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "دارم دوست دارم",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "گوشه ی قلبت خودمو",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "جا",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "بزارم",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "من بهونت کرده",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "بودم تا نفس",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "باشی برام میرم و",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "میری و میدونی",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "چقدر تورو",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "میخوام",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "برمیگردم به گذشته",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "از همیشه خسته تر",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "چیزی از دلم نمونده",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "که بگم",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "منم",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "ببر",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "—",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «اینم از من»",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "اینم از من …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1310",
  "title": "یکی حالتو بد کنه",
  "artist": "یوسف زمانی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1310.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یکی حالتو بد کنه از یوسف زمانی در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1310"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1310",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "شده بخوای گریه کنی نتونی غرورت نذاره",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "شده زندگی بخواد بزنه کفرتو در بیاره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "هی پشت هم سیگارو یه حال بدو بیمارو",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "قید همه چیو بزنی از همه چی",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "دل بکنی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "یکی حالتو بد کنه یهو بزنه گوشیشو قطع کنه",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "حتی دلش نخواد بشینه یکمی با تو صحبت کنه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "دیگه تموم شه همه چی کو اون همه عشق دلی",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "تو اوج ناراحتی نمیدونی کجا",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "بری",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "شده یه شب خیره به شهر همینجوری زل بزنی",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "از همه ی آرزوهات یه شبه بخوای دل بکنی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "عاشق میمیره تنها باشه یه دل",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "پر یه بغض رفیق",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "تنهاییاشه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "حال بدم این گریه ها نمیرسه به گوشش",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "خدا کنه اونجوری که دوست دارم لباس بپوشه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "دیگه نایی واسه چشمای خیس من نیست",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "ولی خدا کنه اون چشماش هیچ موقع نشن",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "خیس",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «یکی حالتو بد کنه»",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "یکی حالتو بد کنه …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-10",
  "title": "مو به مو",
  "artist": "رضا بهرام",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-10.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ مو به مو از رضا بهرام در گام Em، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "مو به مو قدم قدم به",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "زلفه تو قسم قسم",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "رسیده عشقه تو به",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "جان",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "به یاد تو نفس نفس",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "بریده‌ام از این قفس",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "زندان است",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "جهان",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "عشقت چرا",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "تاوان من شد",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "رفیق",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "غمت",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "پایان من شد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "از هر گناهی توبه کردم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "چشمان",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "تو ایمان",
       "t": 0.0
      },
      {
       "chord": "B7",
       "text": "من شد",
       "t": 0.0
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
       "text": "تو را چون جان خود میدانمت تو را",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "چون سایه میپندارمت",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "هر چه تو دوری من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "صبورم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "مرا از غم جدا نمیکنی مرا",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "یک دم صدا نمیکنی",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "من که گذشتم از",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "غرورم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "قبل از تو من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "عاشق نبودم",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "تو آمدی با هر نگاه مرا",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "گرفتارم کنی این",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "قرارمان نبود از عشق",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "بیزارم کنی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "به یاد تو من",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "بیقرارم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "ای وای",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "هنوز",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "چشم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "انتظارم",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "همخوان (تکرار در برگه)",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "تو را چون جان خود میدانمت تو را",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "چون سایه میپندارمت",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "هر چه تو دوری من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "صبورم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "مرا از غم جدا نمیکنی مرا",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "یک دم صدا نمیکنی",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "من که گذشتم از",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "غرورم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "قبل از تو من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "عاشق نبودم",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-12",
  "title": "رویای من",
  "artist": "فرزاد فرخ",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-12.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ رویای من از فرزاد فرخ در گام Em، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "من به تو فکر میکنم هر روز هفته رو از تو خواهش میکنم از پیش من نرو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "دلم همش واسه تو داره هی چنگ میزنه این صدای قلبمه که داره",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "آهنگ",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "میزنه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "وای اون خندیدنت یهو رنجیدنت بوی عطر پیرهنت هر روز تو رو دیدنت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "دیوونه‌تر میکنه منو وابسته‌تر میکنه منو",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "رویای من",
       "t": 0.0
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
       "text": "تو ماله منی قلبمو میبری بگو تا کی کجا دلو",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "میخوای",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "ببری",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "تو ماله منی قلبمو میبری بگو تا کی کجا دلو",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "میخوای",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "ببری",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "تو با این چرب زبونی هوش از سرم میبرونی هی منو میترسونی قلبمو میلرزونی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "دل فقط با توئه حرف من با توئه",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "رویای من، رویای من، رویای من",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "همخوان (×۴ در برگه)",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "تو ماله منی قلبمو میبری بگو تا کی کجا دلو",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "میخوای",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "ببری",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-13",
  "title": "این روزا",
  "artist": "علی یاسینی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-13.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ این روزا از علی یاسینی در گام Gm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "این روزا وقتی یادت میوفتم میگیره این قلبم ...",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "توی خاطره‌هام دنبال",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "تو میگردم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "خودت بگو نباشی میمونه چی از من با همه میجنگم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "آخ نمیدونی چقدر درد میکنه این جای خالیت ...",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "دست بردار بیخیال دل کندن از تو",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "کار ما نیست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "همش رد میشی از سرم مث سایه باهامی",
       "t": 0.0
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
       "text": "اینجوری نکن با من تو که میدونی من چقدر دوست دارم ...",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "نامرد بیا بسازیم",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "این دیوونه رو",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "با هم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "دوباره با هم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "هرچیکه اومدم جلو تو دور شدی از من ...",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "نمیدونم کجای راهو اشتباه رفتم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "از اینکه از دستت بدم از اینکه",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "تنهام کنی میترسم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "اینجوری نکن با من ...",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-14",
  "title": "رو راست",
  "artist": "مهرزاد امیرخانی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-14.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ رو راست از مهرزاد امیرخانی در گام Bbm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "دل منو بردی باز که دلم همینو میخواد که هی یادم میره بمیرم برات نمیذاری تو حواس که",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "جون منی درمون منی آخه تو",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "دین و",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "ایمون منی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "آدمی که صبر نداره آسمونش ابر نداره تو باید باشی راه بیای باهام که یهو بارون بباره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "جون منی درمون منی آره تو",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "دین و",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "ایمون منی",
       "t": 0.0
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
       "text": "رو راست بی شیله پیله",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "تورو",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "میخوام",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "عاشقتم",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "حتما ...",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "باهام راه بیا",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "ببین چه حالی میده",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "دیوونگی با من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "قدم میزنی باهام سر به رام",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "کنار",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "تو حتما",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "... از این",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "بهترم میشه",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "قول میدم بهت",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "اونش دیگه",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "با من",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "یه شبایی مثل دیشب یه موقع که نیستی پیشم واسه دیدنت بو کشیدنت میمیرم و زنده میشم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "درد منی درمون منی آخه تو",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "دین و",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "ایمون منی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "چرا تو نمیشه حالیت تو بغلمه جای خالیت یکی دو تا عکس به عالمه فیلم منی که شدم روانیت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "درد منی درمون منی آخه تو",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "وصله‌ی",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "جون منی",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-15",
  "title": "حتی اگه پیرم بشی",
  "artist": "مازیار فلاحی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-15.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ حتی اگه پیرم بشی از مازیار فلاحی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "هر موقع که میبینمت دست",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "روی قلبم میذارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "دست خودم نیست به خدا که",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "اینجوری",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "دوست دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "سر به سرم بذاریم هرچی سرم بیاریم بگی",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "دوستم نداری؟",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "نداریم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "دوست دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "پشت سرت هرچی بگن به دنیا دشمنم بشن یکم",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دروغ بگی به من",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "دوست دارم",
       "t": 0.0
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
       "text": "حتی اگه پیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "از دیدنم سیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "من فدات شم وقتی آروم نمیشی",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "با من تو درگیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "حتی اگه پیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم از دیدنم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "سیرم بشی دوست",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "من فدات شم وقتی آروم نمیشی",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "با من تو درگیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "دلم میخواد به پای تو پیر شم به پات بمونم تا",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "زمین گیر شم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "یه قلب تو همیشه زنجیر شم محاله از دست تو",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "دلگیر شم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "دلم میخواد به پای تو پیر شم به پات بمونم تا",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "زمین گیر شم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "یه قلب تو همیشه زنجیر شم محاله از دست تو",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "دلگیر شم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "همخوان (تکرار در برگه)",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "حتی اگه پیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "از دیدنم سیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "من فدات شم وقتی آروم نمیشی",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "با من تو درگیرم بشی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "دوست دارم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-16",
  "title": "آره یا نه",
  "artist": "رضا صادقی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-16.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ آره یا نه از رضا صادقی در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "این انار دونه دونه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "رنگ دل",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "خون منه ...",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "حرم دستای تو",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "آتیشه",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "زمستون منه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "واسه یکبارم شده خودت رو جای من بذار ... تا ببینی که دلم واسه تو",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "آتیشه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "یا نه",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "میخوام امشب تو برام فال حافظ بگیری ... تا ببینی که دلت قسمت من",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "میشه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "یا نه",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "آره یا نه",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "آره یا نه",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "وقتی که تو نیستی کنارم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "پشت پلکام تورو دارم",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "بی قرارم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "حتی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "خوابم",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "قشنگه",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "لحظه لحظه انتظارم",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "گوشه‌ی دلم میذارم",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "خنده‌هاتو",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "دل من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "بدجوری",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "تنگه",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 3",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "واسه من شبای یلدا حال خوش رنگ چشانه ... گوشه‌ی دلم بشینی دلی که",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "سر به هواته",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "شب یلدا بوی بارون رو موهانه نفسانه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "شب یلدا بگو هستی پای حرفات آره یا نه آره یا نه آره یا نه",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-17",
  "title": "شاید اونم",
  "artist": "بابک مافی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-17.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ شاید اونم از بابک مافی در گام F#m، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "بگو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "میدونی",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "چه حسی",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دارم ...",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "چجوری",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "میشه",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "به روت",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "نیارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "چرا از",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "عشقت من",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "خسته",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "نمیشم ...",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "به هیچکی",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "جز تو",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "دلبسته",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "نمیشم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "نمیشم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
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
       "text": "شاید اونم که",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "برات عاشق",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "ترینه که",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "برا تو",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "بهترینه",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "کی میدونه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "شاید اونم که",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "براش تو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "بهترینی که",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "براش مهم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "ترینی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "کی میدونه",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "حالا که",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "عشق تو",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "رفته توی",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "جونم مثل",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "ریشه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "مینویسم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "با نفس هام",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "روی شیشه",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "من همونم که",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "کنار تو میمونم",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "تا همیشه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "شاید اونم که برات ...",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-18",
  "title": "شیدایی",
  "artist": "بابک جهانبخش",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-18.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ شیدایی از بابک جهانبخش در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "در رهت جان بدهم یا به خطرها بنهم از سر و سامان برهم",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "لب تر کن",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "به همان شیوه که با ناز رساندی تو بیا و آتش قلب مرا",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "بیشتر کن",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em7",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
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
       "text": "عاشقت هستم و این عشق گرفت عالم را ... از تو دارم همه خوشبختی و",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "اقبالم را",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "به کدام شیوه به تو شرح دهم حالم را ... تو که هر ثانیه تحویل کنی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "سالم را",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "آنقدر عاشقت هستم که حواسم پرت است ... به تو جان میدهم این قید بدون",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "شرط است",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "غیر تو هیچکسی پیله‌ی من را نشکست",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "غیر تو هیچ کسی دور من انگاری نیست ... غیر تو در تن من حس دگر",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "جاری نیست",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "تو خودت خوبی وگرنه به تو اصراری نیست",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "—",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "من که بیمار توام عاشق و شیدای توام از منه خسته پرستاری کن",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "هر دعایی بکنم حاجت دلخواه تویی ای همه کاره‌ی قلبم آمدم کاری کن",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "Em7",
       "text": "—",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "—",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "عاشقت هستم و ...",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-idx-19",
  "title": "یک عشق و نصف",
  "artist": "مسیح",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "متوسط",
  "poster": "posters/gm-idx-19.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یک عشق و نصف از مسیح در گام Cm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "Verse",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "Tonight can't come",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "too soon,",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "tomorrow",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "can't be late",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "Just because",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "lately I've been high on you,",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "and it'll never",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "fade cause",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "every",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "time",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "Chorus",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "You're comin', comin',",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "comin' in that door",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "I'm fallin' fallin' fallin'",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "like never before",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "So deep and deep and deeper than",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "I've ever been",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "And they you leave and make me",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "fall in deeper",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "again",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "again again",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "again",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "again",
       "t": 0.0
      }
     ]
    ]
   },
   {
    "label": "Verse 2",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "And ooh baby you strike my heart coming in,",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "and you leave",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "with a",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "parting",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "shot",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "I love you just like that,",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "what we have is",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "a love",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "and a",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "half",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "You're comin' ...",
       "t": 0.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-che-shod-chavoshi",
  "title": "چه شد",
  "artist": "محسن چاوشی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Ab",
  "difficulty": "متوسط",
  "poster": "posters/gm-che-shod-chavoshi.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ چه شد از محسن چاوشی در گام Ab، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Ab",
       "text": "چه شد که بار دگر"
      },
      {
       "chord": "Fm",
       "text": "یاد آشنا کردی ..."
      },
      {
       "chord": "Ab",
       "text": "چه شد که"
      },
      {
       "chord": "Fm",
       "text": "شیوه ی بیگانگی"
      },
      {
       "chord": "Ab",
       "text": "رها کردی"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "به قهر رفتن و جور و جفا"
      },
      {
       "chord": "Db",
       "text": "شعار تو بود ..."
      },
      {
       "chord": "Ab",
       "text": "چه شد که بر سر مهر آمدی"
      },
      {
       "chord": "Ebm",
       "text": "وفا کردی"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "منم که جور و جفا دیدم و"
      },
      {
       "chord": "Fm",
       "text": "وفا کردم ..."
      },
      {
       "chord": "Ab",
       "text": "تویی که مهر و"
      },
      {
       "chord": "Bb",
       "text": "وفا دیدی و"
      },
      {
       "chord": "Ebm",
       "text": "جفا کردی"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "بیا که چشم تو تا شرم و"
      },
      {
       "chord": "Fm",
       "text": "ناز دارد کس ..."
      },
      {
       "chord": "Ab",
       "text": "نپرسد از تو که این"
      },
      {
       "chord": "Ebm",
       "text": "ماجرا چرا کردی"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "بیا که با همه"
      },
      {
       "chord": "Fm",
       "text": "نامهربانیت ای ماه ..."
      },
      {
       "chord": "Ab",
       "text": "خوش آمدی و"
      },
      {
       "chord": "Fm",
       "text": "گل آوردی و"
      },
      {
       "chord": "Ab",
       "text": "صفا کردی"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "اگرچه کار جهان بر"
      },
      {
       "chord": "Fm",
       "text": "مراد ما نشود ..."
      },
      {
       "chord": "Ab",
       "text": "بیا که کار جهان بر"
      },
      {
       "chord": "Bb",
       "text": "مراد ما"
      },
      {
       "chord": "Ebm",
       "text": "کردی"
      }
     ],
     [
      {
       "chord": "",
       "text": "بیا که چشم تو ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-yalda-alizadeh",
  "title": "یلدا",
  "artist": "عارف علیزاده",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm-yalda-alizadeh.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یلدا از عارف علیزاده در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "امشب بازم دور همیم"
      },
      {
       "chord": "D",
       "text": "گل میگیم و گل میشنویم"
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "سرده بیرون و گرم خونه"
      },
      {
       "chord": "D",
       "text": "چمدون دی رو ایوونه"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "قرمزه انار دونه دونه"
      },
      {
       "chord": "Gm",
       "text": "عشقمون"
      },
      {
       "chord": "Cm",
       "text": "مثه یلدا"
      },
      {
       "chord": "Gm",
       "text": "میمونه"
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "لبخندت ی قاچ"
      },
      {
       "chord": "Cm",
       "text": "هندوونه"
      },
      {
       "chord": "D",
       "text": "شیرینه سر"
      },
      {
       "chord": "Gm",
       "text": "سفرمونه"
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "یلدا"
      },
      {
       "chord": "Cm",
       "text": "توی نگاته"
      },
      {
       "chord": "Gm",
       "text": "توو چشمای سیاته ..."
      },
      {
       "chord": "Eb",
       "text": "توو خنده ی"
      },
      {
       "chord": "D",
       "text": "لباته"
      },
      {
       "chord": "Cm",
       "text": "توو مشکی"
      },
      {
       "chord": "Gm",
       "text": "موهاته"
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "وای که دل از خداشه"
      },
      {
       "chord": "Cm",
       "text": "یلدا پیش تو باشه ..."
      },
      {
       "chord": "Gm",
       "text": "وقتیکه نیستی"
      },
      {
       "chord": "Eb",
       "text": "پیشش"
      },
      {
       "chord": "D",
       "text": "بهونه"
      },
      {
       "chord": "Cm",
       "text": "میتراشه"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-padshah-ghalbam-lohrasbi",
  "title": "پادشاه قلبم",
  "artist": "علی لهراسبی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm-padshah-ghalbam-lohrasbi.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ پادشاه قلبم از علی لهراسبی در گام Em، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "من نمیخواستم که واست"
      },
      {
       "chord": "F",
       "text": "عادی شم ..."
      },
      {
       "chord": "G",
       "text": "شاید عاشق شی"
      },
      {
       "chord": "F",
       "text": "بمونی"
      },
      {
       "chord": "Dm",
       "text": "پیشم"
      },
      {
       "chord": "Em",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "هی مگه میتونم"
      },
      {
       "chord": "G",
       "text": "بی خیالت شم ..."
      },
      {
       "chord": "F",
       "text": "یه قدم دور"
      },
      {
       "chord": "Dm",
       "text": "شی نگرانت"
      },
      {
       "chord": "Em",
       "text": "شم"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "نه بگو به همه"
      },
      {
       "chord": "F",
       "text": "بگو یکی"
      },
      {
       "chord": "G",
       "text": "عاشقمه ..."
      },
      {
       "chord": "F",
       "text": "تا ته دنیا"
      },
      {
       "chord": "G",
       "text": "با منه اون"
      },
      {
       "chord": "Em",
       "text": "پادشاه قلبمه"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "نه بگو به همه"
      },
      {
       "chord": "F",
       "text": "بگو یکی"
      },
      {
       "chord": "G",
       "text": "عاشقمه ..."
      },
      {
       "chord": "F",
       "text": "تا ته دنیا"
      },
      {
       "chord": "G",
       "text": "با منه اون"
      },
      {
       "chord": "Em",
       "text": "پادشاه قلبمه"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "من نمیخواستم که بلرزه"
      },
      {
       "chord": "F",
       "text": "قلبت ... یه"
      },
      {
       "chord": "Dm",
       "text": "حرفایی و هر"
      },
      {
       "chord": "G",
       "text": "دفعه نشد بگم بهت"
      }
     ],
     [
      {
       "chord": "C",
       "text": "دلت اگه که رنجید"
      },
      {
       "chord": "F",
       "text": "ببخش عزیزم ..."
      },
      {
       "chord": "Dm",
       "text": "ازم یروزی بد"
      },
      {
       "chord": "Em",
       "text": "دید ببخش عزیزم"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "دیگه میمونم کنارت"
      },
      {
       "chord": "F",
       "text": "هر عشقم ..."
      },
      {
       "chord": "Dm",
       "text": "خودم فدای قلب"
      },
      {
       "chord": "G",
       "text": "بی قرارت عشقم"
      }
     ],
     [
      {
       "chord": "C",
       "text": "دلم به تو خوشه فقط"
      },
      {
       "chord": "A",
       "text": "بمون کنارم ..."
      },
      {
       "chord": "Dm",
       "text": "بمون غمت نباشه"
      },
      {
       "chord": "Em",
       "text": "من هواتو دارم"
      }
     ],
     [
      {
       "chord": "",
       "text": "نه بگو به همه ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-aroosak-ebrahimi",
  "title": "عروسک",
  "artist": "میثم ابراهیمی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "D#m",
  "difficulty": "سخت",
  "poster": "posters/gm-aroosak-ebrahimi.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عروسک از میثم ابراهیمی در گام D#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "دست و دلم میلرزه نبینمت یه لحظه ..."
      },
      {
       "chord": "G#m",
       "text": "لبات اگه بخنده به گریه هام می ارزه"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "شب شد و گیج و خستم در خونتون نشستم ..."
      },
      {
       "chord": "G#m",
       "text": "سوگولی نگاه کن من به ساز تو برقصم"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "نگو دیره نه نگو دیره"
      },
      {
       "chord": "B",
       "text": "دل من آروم نمیگیره ..."
      },
      {
       "chord": "G#m",
       "text": "آخه بگو توی دل من کی"
      },
      {
       "chord": "D#m",
       "text": "میتونه جتو بگیره"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "تو چشمات"
      },
      {
       "chord": "B",
       "text": "یه عشقه"
      },
      {
       "chord": "Bbm",
       "text": "میباره چیکه چیکه ..."
      },
      {
       "chord": "G#m",
       "text": "بغل کن"
      },
      {
       "chord": "C#",
       "text": "تو دستات"
      },
      {
       "chord": "Bbm",
       "text": "بشم من"
      },
      {
       "chord": "G#m",
       "text": "تیکه تیکه"
      },
      {
       "chord": "D#m",
       "text": "—"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "تو چشمات"
      },
      {
       "chord": "B",
       "text": "یه عشقه"
      },
      {
       "chord": "Bbm",
       "text": "میباره چیکه چیکه ..."
      },
      {
       "chord": "G#m",
       "text": "بغل کن"
      },
      {
       "chord": "C#",
       "text": "تو دستات"
      },
      {
       "chord": "Bbm",
       "text": "بشم من"
      },
      {
       "chord": "G#m",
       "text": "تیکه تیکه"
      },
      {
       "chord": "D#m",
       "text": "—"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "آهای عروسک جون واسه منه سرگردون ..."
      },
      {
       "chord": "G#m",
       "text": "ناز نکن شب من و"
      },
      {
       "chord": "C#",
       "text": "توئه خوبه حال"
      },
      {
       "chord": "D#m",
       "text": "دوتامون (2)"
      }
     ],
     [
      {
       "chord": "",
       "text": "تو چشمات یه عشقه"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-bilmece-yalcintas",
  "title": "Bilmece",
  "artist": "İlyas Yalçıntaş",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "posters/gm-bilmece-yalcintas.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ Bilmece از İlyas Yalçıntaş در گام F#m، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "Gel aşka çare bulunmuş"
      },
      {
       "chord": "Em",
       "text": "bize"
      }
     ],
     [
      {
       "chord": "A",
       "text": "Bitti o bilmece"
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "Son şarkı bu küskün"
      },
      {
       "chord": "Em",
       "text": "hallere"
      }
     ],
     [
      {
       "chord": "A",
       "text": "Ayrı kalma"
      },
      {
       "chord": "Bm",
       "text": "öylece"
      },
      {
       "chord": "A",
       "text": "içimde mevsim"
      },
      {
       "chord": "G",
       "text": "hep ılık"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "Gönüllere gün"
      },
      {
       "chord": "F#m",
       "text": "doğmalık Dön"
      },
      {
       "chord": "Bm",
       "text": "Artık"
      }
     ],
     [
      {
       "chord": "A",
       "text": "Yüzümden oldu"
      },
      {
       "chord": "G",
       "text": "ayrılık"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "Bağışla kalbi"
      },
      {
       "chord": "A",
       "text": "tertemiz"
      },
      {
       "chord": "G",
       "text": "saflık"
      },
      {
       "chord": "F#m",
       "text": "—"
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "Ben Ağlarım Seninle Ağlarım"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "Yazarız derdi tüm şehirlere"
      },
      {
       "chord": "G",
       "text": "Cennet"
      },
      {
       "chord": "Bm",
       "text": "Yanım"
      }
     ],
     [
      {
       "chord": "G",
       "text": "Yolunla bağlıyım"
      },
      {
       "chord": "A",
       "text": "Gideriz belki"
      },
      {
       "chord": "G",
       "text": "tüm"
      },
      {
       "chord": "F#m",
       "text": "şehirlere"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-khooneh-arezoo-moein",
  "title": "خونه ی آرزو",
  "artist": "معین",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm-khooneh-arezoo-moein.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خونه ی آرزو از معین در گام Bbm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "داری میری از خونه ی"
      },
      {
       "chord": "Bb7",
       "text": "آرزو جدا میشم از"
      },
      {
       "chord": "D#m",
       "text": "تو چه آواره"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "کنارت نمیزارم از"
      },
      {
       "chord": "F#",
       "text": "زندگیم برو"
      },
      {
       "chord": "Ab",
       "text": "زندگی کن"
      },
      {
       "chord": "Fm",
       "text": "بزارم کنار"
      }
     ],
     [
      {
       "chord": "F#",
       "text": "پی آرزوهای بد از"
      },
      {
       "chord": "Bbm",
       "text": "منی منم"
      },
      {
       "chord": "Bb7",
       "text": "غصه هام رو به"
      },
      {
       "chord": "D#m",
       "text": "دوش میکشم"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "میتونیم از عشقت"
      },
      {
       "chord": "D#m",
       "text": "بمیرم ولی"
      },
      {
       "chord": "F#",
       "text": "نمیتونم عشق"
      },
      {
       "chord": "Fm",
       "text": "یکی دیگه شم"
      }
     ],
     [
      {
       "chord": "F#",
       "text": "واست بهترین ها"
      },
      {
       "chord": "D#m",
       "text": "میخوام جون واسه"
      },
      {
       "chord": "Ab",
       "text": "اولین بار"
      },
      {
       "chord": "Fm",
       "text": "فهمیدمت"
      }
     ],
     [
      {
       "chord": "F#",
       "text": "واسه آخرین بار"
      },
      {
       "chord": "D#m",
       "text": "عاشق شدم واسه"
      },
      {
       "chord": "Ab",
       "text": "اولین بار"
      },
      {
       "chord": "Fm",
       "text": "بخشیدمت"
      }
     ],
     [
      {
       "chord": "F#",
       "text": "به امید رویای"
      },
      {
       "chord": "D#m",
       "text": "بوسیدنت به عشق"
      },
      {
       "chord": "Ab",
       "text": "تو چشمام رو"
      },
      {
       "chord": "Fm",
       "text": "خواب میکنم"
      }
     ],
     [
      {
       "chord": "F#",
       "text": "اگه صد دفعه باز به"
      },
      {
       "chord": "D#m",
       "text": "دنیا بیام میدونم"
      },
      {
       "chord": "Ab",
       "text": "تو رو انتخاب"
      },
      {
       "chord": "Fm",
       "text": "میکنم"
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "اگه بعضی وقتا دلت"
      },
      {
       "chord": "Bbm",
       "text": "تنگ شد یه گوشه مثل من فقط گریه کن"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "رو اون نامه که"
      },
      {
       "chord": "Ab",
       "text": "تشنه ی حرفته به"
      },
      {
       "chord": "F#",
       "text": "جای نوشتن فقط"
      },
      {
       "chord": "Fm",
       "text": "گریه کن"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "همین که دلم با"
      },
      {
       "chord": "F#",
       "text": "توئه"
      },
      {
       "chord": "Fm",
       "text": "کافیه"
      },
      {
       "chord": "Ab",
       "text": "نمیخوام بدونم"
      },
      {
       "chord": "F#",
       "text": "دلت با"
      },
      {
       "chord": "Fm",
       "text": "کیه"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "من آلودم اما"
      },
      {
       "chord": "Bbm",
       "text": "نجاتم نده که"
      },
      {
       "chord": "F#",
       "text": "آلوده بودن به"
      },
      {
       "chord": "Fm",
       "text": "تو باکیه"
      }
     ],
     [
      {
       "chord": "",
       "text": "واست بهترین ها میخوام جون ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-kooh-shadmehr",
  "title": "کوه",
  "artist": "شادمهر عقیلی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm-kooh-shadmehr.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کوه از شادمهر عقیلی در گام Gm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "آروم آروم مرد میشد"
      },
      {
       "chord": "Fm",
       "text": "رنگ چهره ش زرد میشد"
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "... از بلندی پرت میشد"
      },
      {
       "chord": "Cm",
       "text": "قصه این بود"
      },
      {
       "chord": "Gm",
       "text": "قصه این بود"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "با یه مشت حرفای تازه"
      },
      {
       "chord": "Cm",
       "text": "بعد یه عمر روبرو شد"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "این تموم ماجرا بود"
      },
      {
       "chord": "Fm",
       "text": "قصه اینجوری شروع شد"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "اون کی بود اون که دوست داشت ؟"
      },
      {
       "chord": "Cm",
       "text": "بگو واقعا کی بود کی ؟"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "حالش مثل قبل نشد از"
      },
      {
       "chord": "Ab",
       "text": "وقتی با تو"
      },
      {
       "chord": "Gm",
       "text": "روبرو شد"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "من بودم اون کوهی که"
      },
      {
       "chord": "Fm",
       "text": "به چشمای تو"
      },
      {
       "chord": "Bb",
       "text": "کوچیکه"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "منم من همون آغوشی که"
      },
      {
       "chord": "Fm",
       "text": "یه روزی"
      },
      {
       "chord": "Bb",
       "text": "خونه ت"
      },
      {
       "chord": "Ab",
       "text": "بود"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "من بودم آی دیوونه"
      },
      {
       "chord": "Fm",
       "text": "حیف یادت"
      },
      {
       "chord": "Bb",
       "text": "نمی مونه"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "یادت رفته این آدم"
      },
      {
       "chord": "Fm",
       "text": "یه روز"
      },
      {
       "chord": "Bb",
       "text": "دیوونه ت"
      },
      {
       "chord": "Ab",
       "text": "بود"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "آروم آروم مرد میشد با"
      },
      {
       "chord": "Fm",
       "text": "خودش همدرد میشد"
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "... یخ میزد خونسرد میشد"
      },
      {
       "chord": "Cm",
       "text": "قصه این بود"
      },
      {
       "chord": "Gm",
       "text": "قصه این بود"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "با یه مشت حرفای تازه"
      },
      {
       "chord": "Cm",
       "text": "بعد یه عمر روبرو شد"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "این تموم ماجرا بود"
      },
      {
       "chord": "Fm",
       "text": "قصه اینجوری شروع شد"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "اون کی بود اون که دوست داشت ؟"
      },
      {
       "chord": "Cm",
       "text": "بگو واقعا کی بود کی ؟"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "حالش مثل قبل نشد از"
      },
      {
       "chord": "Ab",
       "text": "وقتی با تو"
      },
      {
       "chord": "Gm",
       "text": "روبرو شد"
      }
     ],
     [
      {
       "chord": "",
       "text": "من بودم اون کوهی که ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-che-begooyam-salar",
  "title": "چه بگویم",
  "artist": "سالار عقیلی",
  "genre": "فولک",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "متوسط",
  "poster": "posters/gm-che-begooyam-salar.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ چه بگویم از سالار عقیلی در گام Cm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "چه بگویم ، نگفته هم"
      },
      {
       "chord": "Gm",
       "text": "پیداست غم این دل"
      },
      {
       "chord": "Bb",
       "text": "مگر یکی و"
      },
      {
       "chord": "Fm",
       "text": "دوتاست"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "به هم ریخته است"
      },
      {
       "chord": "Gm",
       "text": "گیسوی به هم ریخته"
      },
      {
       "chord": "Eb",
       "text": "است مدت"
      },
      {
       "chord": "Fm",
       "text": "هاست"
      },
      {
       "chord": "Cm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "چه بگویم نگفته هم"
      },
      {
       "chord": "Gm",
       "text": "پیداست غم این دل"
      },
      {
       "chord": "Bb",
       "text": "مگر یکی و"
      },
      {
       "chord": "Fm",
       "text": "دوتاست"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "به هم ریخته است"
      },
      {
       "chord": "Gm",
       "text": "گیسوی به هم ریخته"
      },
      {
       "chord": "Eb",
       "text": "است مدت"
      },
      {
       "chord": "Fm",
       "text": "هاست"
      },
      {
       "chord": "Cm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "یا برگرد ، یا آن دل را"
      },
      {
       "chord": "Gm",
       "text": "برگردان یا"
      },
      {
       "chord": "Bb",
       "text": "بنشین یا این"
      },
      {
       "chord": "Fm",
       "text": "آتش را بنشان"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "آه ای جان ، آخر تا"
      },
      {
       "chord": "Gm",
       "text": "کی سرگردان ای"
      },
      {
       "chord": "Fm",
       "text": "زیبا ای"
      },
      {
       "chord": "Cm",
       "text": "رویا"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "یا برگرد ، یا آن دل را"
      },
      {
       "chord": "Gm",
       "text": "برگردان یا"
      },
      {
       "chord": "Bb",
       "text": "بنشین یا این"
      },
      {
       "chord": "Fm",
       "text": "آتش را بنشان"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "آه ای جان ، آخر تا"
      },
      {
       "chord": "Gm",
       "text": "کی سرگردان ای"
      },
      {
       "chord": "Fm",
       "text": "زیبا ای"
      },
      {
       "chord": "Cm",
       "text": "رویا"
      },
      {
       "chord": "Gm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "یا برگرد ، یا آن دل را"
      },
      {
       "chord": "Gm",
       "text": "برگردان یا"
      },
      {
       "chord": "Bb",
       "text": "بنشین یا این"
      },
      {
       "chord": "Fm",
       "text": "آتش را بنشان"
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "آه ای جان ، آخر تا"
      },
      {
       "chord": "Gm",
       "text": "کی سرگردان ای"
      },
      {
       "chord": "Fm",
       "text": "آغاز ای"
      },
      {
       "chord": "Gm",
       "text": "پایان"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm-negar-ehaam",
  "title": "نگار",
  "artist": "ایهام",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm-negar-ehaam.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نگار از ایهام در گام Bbm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده از روی برگه‌ی اصلی.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "برگه",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "هی تو پروانه من"
      },
      {
       "chord": "C#",
       "text": "همچو شمعم که هست"
      },
      {
       "chord": "B",
       "text": "رفتن"
      },
      {
       "chord": "D#m",
       "text": "تو بسوزم"
      },
      {
       "chord": "Bbm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "رفته ای بی من ای بی"
      },
      {
       "chord": "C#",
       "text": "وفا تو چه آورده"
      },
      {
       "chord": "B",
       "text": "ای به"
      },
      {
       "chord": "D#m",
       "text": "روزم"
      },
      {
       "chord": "Bbm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "بی خبر رفته ای و"
      },
      {
       "chord": "C#",
       "text": "خبر از دل بی"
      },
      {
       "chord": "B",
       "text": "قرارم"
      },
      {
       "chord": "Bbm",
       "text": "نداری"
      }
     ],
     [
      {
       "chord": "C#",
       "text": "آتشم میزند این"
      },
      {
       "chord": "B",
       "text": "تب عاشقی این"
      },
      {
       "chord": "F#",
       "text": "غم بی"
      },
      {
       "chord": "Bbm",
       "text": "قراری"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "بی قرارم"
      },
      {
       "chord": "Bbm",
       "text": "نگارم"
      },
      {
       "chord": "D#m",
       "text": "تیره شد"
      },
      {
       "chord": "Bbm",
       "text": "روزگارم"
      },
      {
       "chord": "D#m",
       "text": "ابریم"
      },
      {
       "chord": "F#",
       "text": "همچون باران"
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "کجایی ای جان که"
      },
      {
       "chord": "Bbm",
       "text": "طاقت ندارم"
      }
     ],
     [
      {
       "chord": "",
       "text": "بی قرارم نگارم ..."
      }
     ],
     [
      {
       "chord": "C#",
       "text": "در قفس مانده ام بی"
      },
      {
       "chord": "B",
       "text": "نفس مانده ام ای"
      },
      {
       "chord": "Bbm",
       "text": "امان از"
      },
      {
       "chord": "D#m",
       "text": "جدایی"
      }
     ],
     [
      {
       "chord": "B",
       "text": "همچو لالایی خواب"
      },
      {
       "chord": "G#m",
       "text": "شیرین تو را"
      },
      {
       "chord": "B",
       "text": "خواهم ای دوست"
      },
      {
       "chord": "Bbm",
       "text": "کجایی"
      }
     ],
     [
      {
       "chord": "C#",
       "text": "همچو ماهی که در"
      },
      {
       "chord": "B",
       "text": "برکه قلب من"
      },
      {
       "chord": "Bbm",
       "text": "عکس رویت"
      },
      {
       "chord": "D#m",
       "text": "نباشد"
      }
     ],
     [
      {
       "chord": "B",
       "text": "رفته ای تا دگر شوق"
      },
      {
       "chord": "G#m",
       "text": "دیدار من آرزویت"
      },
      {
       "chord": "B",
       "text": "نباشد آرزویت"
      },
      {
       "chord": "Bbm",
       "text": "نباشد"
      }
     ],
     [
      {
       "chord": "F#",
       "text": "آرزویت"
      },
      {
       "chord": "G#m",
       "text": "نباشد"
      },
      {
       "chord": "Bbm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "",
       "text": "بی قرارم نگارم ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm30",
  "title": "جنجال",
  "artist": "حمید هیراد",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "متوسط",
  "poster": "posters/gm30.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ جنجال از حمید هیراد در گام Cm با ریتم 4/4 — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "ترک ما کردی برو هم صحبت اغیار باش یار ما"
      },
      {
       "chord": "Fm",
       "text": "چون نیستی با هر که خواهی یار باش"
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "ای دل غم دیده ی من تا سحر بیدار باش"
      },
      {
       "chord": "Fm",
       "text": "تا ابد تکرار در تکرار در"
      },
      {
       "chord": "Gm",
       "text": "تکرار باش"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "عمر مرا گرفت ،"
      },
      {
       "chord": "Ab",
       "text": "گیسوی کافرش"
      },
      {
       "chord": "Bb",
       "text": "وقتی جوون بودم ،"
      },
      {
       "chord": "Gm",
       "text": "مُردم به خاطرش"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "حسم شبیه اون ،"
      },
      {
       "chord": "Ab",
       "text": "راه آهنیه که عاشق شده ولی ،"
      },
      {
       "chord": "Bb",
       "text": "رفته"
      },
      {
       "chord": "Gm",
       "text": "مسافرش"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "جنجال رویش را تمام شهر میبینند اما"
      },
      {
       "chord": "Gm",
       "text": "کنار من"
      },
      {
       "chord": "Bb",
       "text": "نقاب دیگری"
      },
      {
       "chord": "Cm",
       "text": "دارد"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "من عاشق او میشوم او عاشق"
      },
      {
       "chord": "Gm",
       "text": "عشقش عاشق"
      },
      {
       "chord": "Bb",
       "text": "همیشه قصه ی"
      },
      {
       "chord": "Gm",
       "text": "زجر آوری"
      },
      {
       "chord": "Cm",
       "text": "دارد"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "یادت نره شکستن دل تاوان داره"
      },
      {
       "chord": "Gm",
       "text": "یادت نره عمر و جوونیت پایان داره"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "هر آنکس که مرا از تو جدا کرد"
      },
      {
       "chord": "Ab",
       "text": "مرا با درد دوری آشنا کرد"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "نپرس از من چه ها دید و چه ها کرد"
      },
      {
       "chord": "Gm",
       "text": "مرا تنها ترین تنها صدا کرد"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "جنجال رویش را تمام شهر میبینند اما"
      },
      {
       "chord": "Gm",
       "text": "کنار من"
      },
      {
       "chord": "Bb",
       "text": "نقاب دیگری"
      },
      {
       "chord": "Cm",
       "text": "دارد"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "من عاشق او میشوم او عاشق"
      },
      {
       "chord": "Gm",
       "text": "عشقش عاشق"
      },
      {
       "chord": "Bb",
       "text": "همیشه قصه ی"
      },
      {
       "chord": "Gm",
       "text": "زجر آوری"
      },
      {
       "chord": "Cm",
       "text": "دارد"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm31",
  "title": "بازنده",
  "artist": "سارن",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm31.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بازنده از سارن در گام Dm با ریتم 4/4 — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "بینمون اون که باید بره منم"
      },
      {
       "chord": "Dm",
       "text": "متاسفم که"
      },
      {
       "chord": "Bb",
       "text": "فکر کردی با تو"
      },
      {
       "chord": "Am",
       "text": "دشمنم"
      },
      {
       "chord": "Bb",
       "text": "اااا"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "تو از قصد یه کاری کردی که من بشکنم"
      },
      {
       "chord": "C",
       "text": "منم"
      },
      {
       "chord": "Bb",
       "text": "بهتره که"
      },
      {
       "chord": "C",
       "text": "این"
      },
      {
       "chord": "Bb",
       "text": "حرفارو"
      },
      {
       "chord": "Am",
       "text": "کش ندم"
      }
     ],
     [
      {
       "chord": "C",
       "text": "منم بهتره که"
      },
      {
       "chord": "Bb",
       "text": "این حرفارو"
      },
      {
       "chord": "Am",
       "text": "کش ندم"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بازنده ی این رابطه کیه"
      },
      {
       "chord": "Am",
       "text": "تو که داری میری یا چته چیه"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "اون کیه که میمونه با یه زخم عمیق"
      },
      {
       "chord": "Dm",
       "text": "تقصیر کیه که دوس دارمت"
      }
     ],
     [
      {
       "chord": "Am",
       "text": "که نمیتونم به فراموشی بسپارمت"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "منم و روزای سخت جدید"
      },
      {
       "chord": "Am",
       "text": "منم و روزای سخت جدید"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "چجوری میتونی آروم شی بری"
      },
      {
       "chord": "Am",
       "text": "بی خیال"
      },
      {
       "chord": "Dm",
       "text": "دوتامون"
      },
      {
       "chord": "Am",
       "text": "شی"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بیخیال خاطره هامون شی"
      },
      {
       "chord": "Am",
       "text": "بیخیال"
      },
      {
       "chord": "Dm",
       "text": "خاطره هامون"
      },
      {
       "chord": "Am",
       "text": "شی"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "چجوری میتونی دیوونه"
      },
      {
       "chord": "Am",
       "text": "چطور منو"
      },
      {
       "chord": "Dm",
       "text": "یادت"
      },
      {
       "chord": "Am",
       "text": "نمیمونه"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "آخه چطور دل تو میتونه"
      },
      {
       "chord": "Am",
       "text": "آخه"
      },
      {
       "chord": "Dm",
       "text": "چطور دل تو"
      },
      {
       "chord": "Am",
       "text": "می تونه"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بازنده ی این رابطه کیه"
      },
      {
       "chord": "Am",
       "text": "تو که داری میری یا چته چیه"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "اون کیه که میمونه با یه زخم عمیق"
      },
      {
       "chord": "Dm",
       "text": "تقصیر کیه که دوس دارمت"
      }
     ],
     [
      {
       "chord": "Am",
       "text": "که نمیتونم به فراموشی بسپارمت"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "منم و روزای سخت جدید"
      },
      {
       "chord": "Am",
       "text": "منم و روزای سخت جدید"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm32",
  "title": "ببر به نام خداوندت",
  "artist": "محسن چاوشی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "D#m",
  "difficulty": "متوسط",
  "poster": "posters/gm32.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ ببر به نام خداوندت از محسن چاوشی در گام D#m با ریتم 6/8 سنگین — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "",
       "text": "چه حکمتیست در این مردن در عاشقانه ترین مردن و مغز را به فضا بردن و گریه را به خلأ بردن"
      }
     ],
     [
      {
       "chord": "",
       "text": "چه حکمتیست که در آغاز نگاه من به سرانجام است"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "ببر به نام خداوندت که"
      },
      {
       "chord": "B",
       "text": "لطف خنجر ابراهیم به"
      },
      {
       "chord": "Bb",
       "text": "تیز بودن احکام است"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "نبخش مرتکبانت را تو"
      },
      {
       "chord": "B",
       "text": "حکم واجب‌الاجرایی و"
      },
      {
       "chord": "Bb",
       "text": "عشق چوبه اعدام است"
      }
     ],
     [
      {
       "chord": "B",
       "text": "به دست آه بسوزانم که شعله ور شدنم دود از کفن به سرفه بپوشانم که سر به سر بدنم"
      },
      {
       "chord": "Bb",
       "text": "دود"
      },
      {
       "chord": "C#",
       "text": "است"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "و نخ به نخ دهنم"
      },
      {
       "chord": "B",
       "text": "دود است غمت غلیظ ترین"
      },
      {
       "chord": "Bb",
       "text": "کام است هی ــــ (۲ بار)"
      }
     ],
     [
      {
       "chord": "",
       "text": "نگاه من به سرانجام است"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "سرنگ ها همگان قرمز و"
      },
      {
       "chord": "B",
       "text": "رنگ ها همگان قرمز"
      },
      {
       "chord": "Bb",
       "text": "سماع مولویان قرمز"
      },
      {
       "chord": "D#m",
       "text": "جهان کران به کران قرمز"
      }
     ],
     [
      {
       "chord": "B",
       "text": "که نقشی از رژ گلگونت هنوز بر لب این جام است"
      },
      {
       "chord": "Bb",
       "text": "بگو ستاره دردانه در انزوای"
      },
      {
       "chord": "B",
       "text": "رصدخانه"
      }
     ],
     [
      {
       "chord": "C#",
       "text": "کدام کوزه شکست آن روز که با گذشتن نه صد سال هنوز"
      },
      {
       "chord": "Bb",
       "text": "حلقه دستانش به"
      },
      {
       "chord": "D#m",
       "text": "دور گردن"
      },
      {
       "chord": "B",
       "text": "خیام است"
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "هی ــــ (۲ بار)"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "ببین چقدر اسیرم من"
      },
      {
       "chord": "B",
       "text": "چنان بکش که پس از مردن"
      },
      {
       "chord": "Bb",
       "text": "هزار بار بمیرم من"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "دسیسه های تو میبینی"
      },
      {
       "chord": "B",
       "text": "ولید پاک امیرم من"
      },
      {
       "chord": "Bb",
       "text": "که در تدارک حمام است"
      }
     ],
     [
      {
       "chord": "B",
       "text": "چه حکمتیست در این مردن در عاشقانه ترین مردن"
      }
     ],
     [
      {
       "chord": "C#",
       "text": "و مغز را به فضا بردن"
      },
      {
       "chord": "Bb",
       "text": "و گریه را به خلأ بردن"
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "چه حکمتیست که در آغاز"
      },
      {
       "chord": "B",
       "text": "نگاه من به"
      },
      {
       "chord": "Bb",
       "text": "سرانجام است (۲ بار)"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm33",
  "title": "Historia De Un Amor",
  "artist": "فرامرز اصلانی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm33.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ Historia De Un Amor از فرامرز اصلانی در گام Em — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "Ya no estas mas a mi lado"
      },
      {
       "chord": "Am",
       "text": "corazón"
      },
      {
       "chord": "B7",
       "text": "en el alma sólo tengo"
      },
      {
       "chord": "Em",
       "text": "soledad"
      }
     ],
     [
      {
       "chord": "",
       "text": "y si ya no puedo verte"
      },
      {
       "chord": "D",
       "text": "por qué Dios me"
      },
      {
       "chord": "C",
       "text": "hizo quererte"
      }
     ],
     [
      {
       "chord": "B7",
       "text": "para hacerme sufrir mas."
      }
     ],
     [
      {
       "chord": "Em",
       "text": "Siempre fuiste la razón de"
      },
      {
       "chord": "Am",
       "text": "mi existir"
      },
      {
       "chord": "B7",
       "text": "adorarte para mi fue"
      },
      {
       "chord": "Em",
       "text": "religión"
      }
     ],
     [
      {
       "chord": "",
       "text": "en tus besos yo encontraba"
      },
      {
       "chord": "D",
       "text": "el calor que me"
      },
      {
       "chord": "C",
       "text": "brindaba"
      }
     ],
     [
      {
       "chord": "B7",
       "text": "el amor y la"
      },
      {
       "chord": "Em",
       "text": "pasión."
      }
     ],
     [
      {
       "chord": "",
       "text": "Es la historia de un"
      },
      {
       "chord": "Am",
       "text": "amor como no hay"
      },
      {
       "chord": "B7",
       "text": "otro igual"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "que me hizo comprender"
      },
      {
       "chord": "A7",
       "text": "todo el bien, todo el mal"
      }
     ],
     [
      {
       "chord": "D",
       "text": "que le dio"
      },
      {
       "chord": "Am",
       "text": "luz a mi"
      },
      {
       "chord": "B7",
       "text": "vida apagándola"
      },
      {
       "chord": "Em",
       "text": "después"
      }
     ],
     [
      {
       "chord": "",
       "text": "hay que vida tan"
      },
      {
       "chord": "Am",
       "text": "obscura"
      },
      {
       "chord": "B7",
       "text": "sin tu amor no"
      },
      {
       "chord": "Em",
       "text": "viviré."
      }
     ],
     [
      {
       "chord": "Em",
       "text": "آرزو دارم چون باد بهاری"
      },
      {
       "chord": "Am",
       "text": "پر کشم از گلستان ها"
      },
      {
       "chord": "B7",
       "text": "به"
      },
      {
       "chord": "Em",
       "text": "سویت"
      }
     ],
     [
      {
       "chord": "D",
       "text": "عطر خواب آور گلها"
      },
      {
       "chord": "Am",
       "text": "نسترن های زیبا را"
      },
      {
       "chord": "C",
       "text": "سازم افشان"
      },
      {
       "chord": "B7",
       "text": "به رویت"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "تورا میجویم ای زیبای گلها"
      },
      {
       "chord": "B7",
       "text": "که پنهانی ز چشمانم"
      },
      {
       "chord": "Em",
       "text": "همه جا"
      }
     ],
     [
      {
       "chord": "Am",
       "text": "ولی بیهوده میجویم"
      },
      {
       "chord": "D",
       "text": "دریغا از جست و جویم"
      },
      {
       "chord": "Am",
       "text": "دریغا از"
      },
      {
       "chord": "C",
       "text": "روز"
      },
      {
       "chord": "Em",
       "text": "دیدار"
      }
     ],
     [
      {
       "chord": "B7",
       "text": "تو ای بخت گریزان کجایی"
      },
      {
       "chord": "Em",
       "text": "کجایی که چون رویا به"
      },
      {
       "chord": "Am",
       "text": "چشمم نیایی"
      },
      {
       "chord": "B7",
       "text": "نیایی"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "به راهت در انتظارم که باز آیی به سویم"
      },
      {
       "chord": "D",
       "text": "با لبخند شیرینت"
      },
      {
       "chord": "Em",
       "text": "گشایی در به"
      },
      {
       "chord": "B7",
       "text": "رویم"
      }
     ],
     [
      {
       "chord": "Em",
       "text": "c'est l'histoire"
      },
      {
       "chord": "B7",
       "text": "d'un amour"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm34",
  "title": "دلتنگی",
  "artist": "هانی مجتهدی",
  "genre": "فولک",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "متوسط",
  "poster": "emblem.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دلتنگی از هانی مجتهدی در گام Cm با ریتم 6/8 سنگین — برگه‌ی گیتارمن، بازبینی‌شده. متن کردی با آوانویسی لاتین برگه.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "Deşt û kêwî girtş temî henasem"
      },
      {
       "chord": "Fm",
       "text": "Girrî"
      },
      {
       "chord": "Cm",
       "text": "têy berbûş"
      },
      {
       "chord": "Bb",
       "text": "dilî"
      },
      {
       "chord": "G",
       "text": "pirr"
      },
      {
       "chord": "Cm",
       "text": "tasem"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "Sewdaserî tumş bo tu"
      },
      {
       "chord": "Fm",
       "text": "exwênim"
      },
      {
       "chord": "Cm",
       "text": "Bo tu"
      },
      {
       "chord": "Bb",
       "text": "enalêş"
      },
      {
       "chord": "G",
       "text": "dilî pirr"
      },
      {
       "chord": "Cm",
       "text": "xwênim"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "لو لو لو"
      },
      {
       "chord": "Fm",
       "text": "لو لو لو"
      },
      {
       "chord": "Cm",
       "text": "لولولوی"
      },
      {
       "chord": "Fm",
       "text": "لولولوی"
      },
      {
       "chord": "Bb",
       "text": "—"
      },
      {
       "chord": "G",
       "text": "—"
      },
      {
       "chord": "Cm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "Ger çi asmanî xurbetim tare"
      },
      {
       "chord": "Fm",
       "text": "Mat û"
      },
      {
       "chord": "G",
       "text": "Berngeş weku êware"
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "Melî ciwan peristş çûn"
      },
      {
       "chord": "Cm",
       "text": "malî debê"
      },
      {
       "chord": "Bb",
       "text": "Be jorî tarikş çûn razî"
      },
      {
       "chord": "Cm",
       "text": "debê"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "لو لو لو"
      },
      {
       "chord": "Fm",
       "text": "لو لو لو"
      },
      {
       "chord": "Cm",
       "text": "لولولوی"
      },
      {
       "chord": "Fm",
       "text": "لولولوی"
      },
      {
       "chord": "Bb",
       "text": "—"
      },
      {
       "chord": "G",
       "text": "—"
      },
      {
       "chord": "Cm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "Min bo ewînîş azadî"
      },
      {
       "chord": "Fm",
       "text": "efirim"
      },
      {
       "chord": "G",
       "text": "Rêgay jiyanîş"
      },
      {
       "chord": "Ab",
       "text": "tazetir"
      },
      {
       "chord": "G",
       "text": "ebirrim"
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "لو لو لو"
      },
      {
       "chord": "Cm",
       "text": "لو لو لو"
      },
      {
       "chord": "Fm",
       "text": "لولولوی"
      },
      {
       "chord": "Cm",
       "text": "لولولوی"
      },
      {
       "chord": "Fm",
       "text": "—"
      },
      {
       "chord": "Bb",
       "text": "—"
      },
      {
       "chord": "Cm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "Melêkim aşiqş efirrim"
      },
      {
       "chord": "Ab",
       "text": "şar û şar"
      },
      {
       "chord": "G",
       "text": "Heta wilatîş"
      },
      {
       "chord": "Cm",
       "text": "hemîşe"
      },
      {
       "chord": "G",
       "text": "behar"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm35",
  "title": "دیوونه ی دوست داشتنی",
  "artist": "علیرضا طلیسچی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm35.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دیوونه ی دوست داشتنی از علیرضا طلیسچی در گام Bm با ریتم 6/8 — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "رفت قلبم"
      },
      {
       "chord": "G",
       "text": "ضعف کردم"
      },
      {
       "chord": "F#m",
       "text": "واسه خندت"
      },
      {
       "chord": "G",
       "text": "عشقم"
      },
      {
       "chord": "Bm",
       "text": "بس که"
      },
      {
       "chord": "A",
       "text": "شیرینی"
      },
      {
       "chord": "G",
       "text": "میخندم"
      },
      {
       "chord": "F#m",
       "text": "دل کندم"
      },
      {
       "chord": "G",
       "text": "از همه"
      },
      {
       "chord": "F#m",
       "text": "از قلبم"
      },
      {
       "chord": "G",
       "text": "کاشکی"
      },
      {
       "chord": "Bm",
       "text": "ببینی"
      },
      {
       "chord": "A",
       "text": "—"
      },
      {
       "chord": "G",
       "text": "—"
      },
      {
       "chord": "F#m",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "آخه چشمات دیوونه خونس"
      },
      {
       "chord": "F#m",
       "text": "آخه دیوونه دور از تو"
      },
      {
       "chord": "G",
       "text": "که نداریم"
      },
      {
       "chord": "F#m",
       "text": "اصلا نمیشه"
      }
     ],
     [
      {
       "chord": "G",
       "text": "تو نمیخوای جدا شی"
      },
      {
       "chord": "F#m",
       "text": "تو که یه دونه باشی"
      },
      {
       "chord": "G",
       "text": "بمونی واسه"
      },
      {
       "chord": "A",
       "text": "قلبم"
      },
      {
       "chord": "Bm",
       "text": "همیشه"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دیوونه ی دوست داشتنی"
      },
      {
       "chord": "G",
       "text": "از دلم کاش نری"
      },
      {
       "chord": "Em",
       "text": "خواستی کم باش"
      },
      {
       "chord": "F#m",
       "text": "ولی باش"
      }
     ],
     [
      {
       "chord": "A",
       "text": "دیوونه میخوادت دلم"
      },
      {
       "chord": "F#m",
       "text": "میوفته کارت به من"
      },
      {
       "chord": "D",
       "text": "راضی نشی"
      },
      {
       "chord": "Em",
       "text": "کاش برم کاش"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "از دنیا برام عشق تو"
      },
      {
       "chord": "F#m",
       "text": "بسه بس هر چیش"
      },
      {
       "chord": "G",
       "text": "موند دیگه مال تو"
      },
      {
       "chord": "F#m",
       "text": "شه نفس"
      }
     ],
     [
      {
       "chord": "G",
       "text": "میمیرم که تو دیوونگی"
      },
      {
       "chord": "F#m",
       "text": "کنی آخر این دلو"
      },
      {
       "chord": "G",
       "text": "دیوووونه"
      },
      {
       "chord": "F#m",
       "text": "میکنی"
      },
      {
       "chord": "Bm",
       "text": "—"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm36",
  "title": "خاطره",
  "artist": "مسعود صادقلو",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm36.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خاطره از مسعود صادقلو در گام Am با ریتم 6/8 سنگین — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "دوباره خنده هات بی رنگ و رو شدن"
      },
      {
       "chord": "F",
       "text": "کی حالتو بد کرد ..."
      },
      {
       "chord": "Em",
       "text": "برو ولی اگه دلت"
      },
      {
       "chord": "Am",
       "text": "هوایی شد"
      },
      {
       "chord": "F",
       "text": "بدون فکر"
      },
      {
       "chord": "Em",
       "text": "برگرد"
      }
     ],
     [
      {
       "chord": "Am",
       "text": "برو ولی هیچوقت یادت نره که من"
      },
      {
       "chord": "F",
       "text": "چشم انتظارتم ... دیوونه"
      },
      {
       "chord": "Em",
       "text": "حالیت نیست"
      },
      {
       "chord": "Am",
       "text": "دلت باهام نیست"
      },
      {
       "chord": "F",
       "text": "اما"
      },
      {
       "chord": "Em",
       "text": "بیمارتم"
      }
     ],
     [
      {
       "chord": "Am",
       "text": "(من که میدونم باز برمیگردی"
      },
      {
       "chord": "F",
       "text": "چه کاریه این همه نارو و نامردی"
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "من که میدونم تو دووم نمیاری"
      },
      {
       "chord": "G",
       "text": "تو با من یه دنیا"
      },
      {
       "chord": "Em",
       "text": "خاطره"
      },
      {
       "chord": "Am",
       "text": "داری) ۲"
      }
     ],
     [
      {
       "chord": "Am",
       "text": "میگن که اشتباهمی"
      },
      {
       "chord": "F",
       "text": "قشنگ ترین گناهمی"
      },
      {
       "chord": "Em",
       "text": "چرا باهام سردی"
      }
     ],
     [
      {
       "chord": "G",
       "text": "دلیل اشک و آهمی"
      },
      {
       "chord": "Em",
       "text": "تو بغض هر نگاهمی"
      },
      {
       "chord": "G",
       "text": "ولی"
      },
      {
       "chord": "Em",
       "text": "کاش"
      },
      {
       "chord": "F",
       "text": "زود"
      },
      {
       "chord": "Am",
       "text": "برگردی"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm37",
  "title": "رو تو حساسم",
  "artist": "مازیار فلاحی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm37.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ رو تو حساسم از مازیار فلاحی در گام Bbm با ریتم 6/8 — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "مگه دیوونم از تو جدا شم مگه میتونم"
      },
      {
       "chord": "Ab",
       "text": "که بی تو باشم ... یه کاری کردی"
      },
      {
       "chord": "Gb",
       "text": "که نمیتونم بی تو و"
      },
      {
       "chord": "Fm",
       "text": "عشقت زنده بمونم"
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "دلمو بردی کارتو کردی به خاطر من"
      },
      {
       "chord": "Ab",
       "text": "با همه سردی ... بذار تو دستات"
      },
      {
       "chord": "Gb",
       "text": "بمونه دستم حالا که"
      },
      {
       "chord": "F",
       "text": "هستی با تو من هستم"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "هرچی دارم واسه تو تو بمون واسم ..."
      },
      {
       "chord": "Ebm",
       "text": "همه احساسم"
      },
      {
       "chord": "Ab",
       "text": "تو بمونی"
      },
      {
       "chord": "Ebm",
       "text": "بهترین"
      },
      {
       "chord": "Gb",
       "text": "روزاتو"
      },
      {
       "chord": "Ebm",
       "text": "میسازم"
      },
      {
       "chord": "F",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "هرچی دارم واسه تو تو بمون واسم ..."
      },
      {
       "chord": "Ebm",
       "text": "رو تو حساسم"
      },
      {
       "chord": "Ab",
       "text": "مث تو این"
      },
      {
       "chord": "Ebm",
       "text": "همه خوب من"
      },
      {
       "chord": "Gb",
       "text": "که نمیشناسم"
      },
      {
       "chord": "Ebm",
       "text": "—"
      },
      {
       "chord": "F",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "جای تو توی قلبمه بذار که بدونن"
      },
      {
       "chord": "Ebm",
       "text": "همه جات اینجاست ..."
      },
      {
       "chord": "Fm",
       "text": "یکی یدونه خودم"
      },
      {
       "chord": "Ab",
       "text": "بدجوری"
      },
      {
       "chord": "Fm",
       "text": "عاشقت شدم"
      },
      {
       "chord": "Ebm",
       "text": "جات اینجاست"
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "بذار که راحتت کنم تورو به دنیا"
      },
      {
       "chord": "Ebm",
       "text": "نمیدم دیوونه ..."
      },
      {
       "chord": "Fm",
       "text": "تو که خودت خوب"
      },
      {
       "chord": "Ab",
       "text": "میدونی"
      },
      {
       "chord": "Fm",
       "text": "همیشه عشقت"
      },
      {
       "chord": "Ebm",
       "text": "تو دلم میمونه"
      }
     ],
     [
      {
       "chord": "",
       "text": "هرچی دارم واسه تو ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm38",
  "title": "یه خونه",
  "artist": "امید افخم",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm38.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یه خونه از امید افخم در گام Bbm با ریتم 6/8 — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "یه خونه یه مرد دیوونه"
      },
      {
       "chord": "Ab",
       "text": "اونی که تو دنیات"
      },
      {
       "chord": "Bbm",
       "text": "میمونه ..."
      },
      {
       "chord": "Fm",
       "text": "خونمون"
      },
      {
       "chord": "Ab",
       "text": "سقفش"
      },
      {
       "chord": "C#",
       "text": "آسمونه"
      },
      {
       "chord": "Bb",
       "text": "عشق تو"
      },
      {
       "chord": "D#m",
       "text": "تو دلم"
      },
      {
       "chord": "F#",
       "text": "میمونه"
      },
      {
       "chord": "Ab",
       "text": "—"
      },
      {
       "chord": "Bbm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "میدونم که تو خوب میدونی"
      },
      {
       "chord": "Ab",
       "text": "واسه من نفسی"
      },
      {
       "chord": "Bbm",
       "text": "همونی ..."
      },
      {
       "chord": "Fm",
       "text": "همونی که"
      },
      {
       "chord": "Ab",
       "text": "با مهربونی"
      },
      {
       "chord": "C#",
       "text": "همیشه"
      },
      {
       "chord": "Bb",
       "text": "تو دلم"
      },
      {
       "chord": "D#m",
       "text": "میمونی"
      },
      {
       "chord": "F#",
       "text": "—"
      },
      {
       "chord": "F",
       "text": "—"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "گذشتن از عشقت کار من نیست"
      },
      {
       "chord": "Fm",
       "text": "که مراقب حال"
      },
      {
       "chord": "D#m",
       "text": "دلم باش ..."
      },
      {
       "chord": "Fm",
       "text": "ببین کنار تو"
      },
      {
       "chord": "Bbm",
       "text": "حال من خوبه"
      },
      {
       "chord": "Fm",
       "text": "تا آخرش"
      },
      {
       "chord": "F#",
       "text": "مال دلم"
      },
      {
       "chord": "Fm",
       "text": "باش"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "کنار تو حالم حال"
      },
      {
       "chord": "Ab",
       "text": "مجنونه ..."
      },
      {
       "chord": "Fm",
       "text": "مجنون منم"
      },
      {
       "chord": "D#m",
       "text": "عشقم"
      },
      {
       "chord": "F#",
       "text": "منه دیوونه"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "دل به تو دادن عشقم"
      },
      {
       "chord": "Fm",
       "text": "خیلی آسونه ..."
      },
      {
       "chord": "C#",
       "text": "تو نفسات"
      },
      {
       "chord": "Bb",
       "text": "مثل نم"
      },
      {
       "chord": "F#",
       "text": "بارونه،"
      },
      {
       "chord": "Fm",
       "text": "نم بارونه،"
      },
      {
       "chord": "Bbm",
       "text": "نم بارونه"
      },
      {
       "chord": "Fm",
       "text": "—"
      },
      {
       "chord": "Bbm",
       "text": "—"
      }
     ],
     [
      {
       "chord": "",
       "text": "گذشتن از عشقت ..."
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm39",
  "title": "تا اومدی",
  "artist": "امو بند",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm39.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تا اومدی از امو بند در گام Bm با ریتم 6/8 — برگه‌ی گیتارمن، بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "تا اومدی تو زندگیم همه چی عوض شد انگار ..."
      },
      {
       "chord": "F#m",
       "text": "واسم عشق معنی نداشت تا عاشق شدم اینبار"
      }
     ],
     [
      {
       "chord": "G",
       "text": "تا تو رو دیدمت"
      },
      {
       "chord": "Em",
       "text": "انگار به تو"
      },
      {
       "chord": "F#m",
       "text": "شدم گرفتار"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "تا اومدی تو زندگیم وقتی چشاتو دیدم ..."
      },
      {
       "chord": "F#m",
       "text": "جز تو از دنیا و همه آدما دست کشیدم"
      }
     ],
     [
      {
       "chord": "G",
       "text": "تو رو از روزی که"
      },
      {
       "chord": "Em",
       "text": "دیدم دیگه"
      },
      {
       "chord": "F#m",
       "text": "یه آدم دیگم"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دارم هواتو نمیگیره هیشکی جاتو ..."
      },
      {
       "chord": "F#m",
       "text": "چی بگم از علاقم بیا دلو جونم برا تو"
      }
     ],
     [
      {
       "chord": "G",
       "text": "شاید اینو ندونی که"
      },
      {
       "chord": "Em",
       "text": "تو دلیله زندگیمی ..."
      },
      {
       "chord": "F#m",
       "text": "بذار اینو بگم بهت"
      },
      {
       "chord": "Em",
       "text": "یا هیچکسه"
      },
      {
       "chord": "F#m",
       "text": "دیگه یا تو"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "به تو حس دارمو حسم به تو ته نداره ..."
      },
      {
       "chord": "F#m",
       "text": "عشقه تو دار و نداره منه بیقراره"
      }
     ],
     [
      {
       "chord": "G",
       "text": "تو که جام نیستی بفهمی من چه حالی دارم ..."
      },
      {
       "chord": "Em",
       "text": "فکر تو نمیشه"
      },
      {
       "chord": "F#m",
       "text": "یه لحظه از"
      },
      {
       "chord": "A",
       "text": "سرم درآرم"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "غیر تو از همه دنیا دیگه سیره قلبم ..."
      },
      {
       "chord": "F#m",
       "text": "واسه تو داره میره هر ثانیه دیگه قلبم"
      }
     ],
     [
      {
       "chord": "G",
       "text": "دست من نیست اگه میزنه"
      },
      {
       "chord": "Em",
       "text": "به سرم هی هواتو ..."
      },
      {
       "chord": "F#m",
       "text": "نمیدونی که چه"
      },
      {
       "chord": "A",
       "text": "خوابایی دیدم براتو"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm41",
  "title": "عاشقیت",
  "artist": "رضا صادقی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "متوسط",
  "poster": "posters/gm41.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عاشقیت از رضا صادقی در گام Fm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1277"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1277",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "میشه برگردی؟"
      },
      {
       "chord": "Cm",
       "text": "خواهش نیست، این دستوره"
      },
      {
       "chord": "Fm",
       "text": "حالم از وقتی"
      },
      {
       "chord": "Cm",
       "text": "تو رفتی بد"
      },
      {
       "chord": "Fm",
       "text": "ناجوره"
      }
     ],
     [
      {
       "chord": "Db",
       "text": "اصلاً زوره باید برگردی"
      },
      {
       "chord": "Eb",
       "text": "چه جوری بی من سر کردی؟"
      },
      {
       "chord": "Db",
       "text": "بپرس از این و اون"
      },
      {
       "chord": "Cm",
       "text": "حال من بی تو"
      }
     ],
     [
      {
       "chord": "Db",
       "text": "اگه نباشی یه آشوبگر"
      },
      {
       "chord": "Eb",
       "text": "دیوونه میشم کولیه"
      },
      {
       "chord": "Db",
       "text": "بی خونه میشم"
      },
      {
       "chord": "Bbm",
       "text": "بسه تموم کن"
      },
      {
       "chord": "C",
       "text": "بچه بازیتو"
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
       "text": "آخه دلبر با عشق من"
      },
      {
       "chord": "Fm",
       "text": "ای قاتل جونم، دلیل خنده و گلایه و اخم و جنونم"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "با ما بد تا نکن"
      },
      {
       "chord": "Fm",
       "text": "دوسم داری، من که می‌دونم"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "تو که می‌دونی ندارم"
      },
      {
       "chord": "Fm",
       "text": "دلشو پیشم نباشی، ما که خرابتیم دلت میاد با ما نباشی"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "تصدق چشات"
      },
      {
       "chord": "Fm",
       "text": "نذار که بغض این صدا شی"
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "ای دل، دل دل نکن"
      },
      {
       "chord": "Eb",
       "text": "کار خودتو مشکل نکن"
      },
      {
       "chord": "Db",
       "text": "خطر دلو باطل نکن"
      },
      {
       "chord": "Cm",
       "text": "ای بی‌مروّت"
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "حکماً حالیت بده"
      },
      {
       "chord": "Db",
       "text": "مارم عادت نده"
      },
      {
       "chord": "Cm",
       "text": "گل گل کنیم"
      },
      {
       "chord": "Db",
       "text": "با روزگار"
      },
      {
       "chord": "Bbm",
       "text": "عاشقیت"
      },
      {
       "chord": "Fm",
       "text": ""
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «اصلاً زوره باید...»"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm42",
  "title": "اتفاقی نیست",
  "artist": "فریدون آسرایی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm42.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ اتفاقی نیست از فریدون آسرایی در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1276"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1276",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "رومو زمین نذار"
      },
      {
       "chord": "F#m",
       "text": "آینده‌ی من به این رابطه بنده"
      },
      {
       "chord": "Em",
       "text": "رومو زمین ننداز"
      },
      {
       "chord": "A",
       "text": "دنیا رو"
      },
      {
       "chord": "G",
       "text": "احساسم"
      },
      {
       "chord": "Bm",
       "text": "شرط میبنده"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "رو کن به این احساس"
      },
      {
       "chord": "F#m",
       "text": "خواب و خیال من از عشق لبریزه"
      },
      {
       "chord": "Em",
       "text": "ثابت شده واسم"
      },
      {
       "chord": "A",
       "text": "چشمای تو یعنی"
      },
      {
       "chord": "G",
       "text": "یه کوه"
      },
      {
       "chord": "Bm",
       "text": "انگیزه"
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
       "text": "عکساتو میبوسم"
      },
      {
       "chord": "F#m",
       "text": "هوش از سرم میره"
      },
      {
       "chord": "Bm",
       "text": "این اتفاقی نیست"
      },
      {
       "chord": "F#m",
       "text": "بی تو تموم شب"
      },
      {
       "chord": "Em",
       "text": "دلگیره"
      },
      {
       "chord": "A",
       "text": "این اتفاقی"
      },
      {
       "chord": "G",
       "text": "نیست"
      },
      {
       "chord": "Bm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "عکساتو میبوسم"
      },
      {
       "chord": "F#m",
       "text": "هوش از سرم میره"
      },
      {
       "chord": "Bm",
       "text": "این اتفاقی نیست"
      },
      {
       "chord": "F#m",
       "text": "بی تو تموم شب"
      },
      {
       "chord": "Em",
       "text": "دلگیره"
      },
      {
       "chord": "A",
       "text": "این اتفاقی"
      },
      {
       "chord": "G",
       "text": "نیست"
      },
      {
       "chord": "Bm",
       "text": ""
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "باید علاقم رو ثابت کنم"
      },
      {
       "chord": "Em",
       "text": "تا باز عشق تو برگرده"
      },
      {
       "chord": "Bm",
       "text": "رومو زمین ننداز"
      },
      {
       "chord": "F#m",
       "text": "کابوس بی‌وقفه"
      },
      {
       "chord": "Em",
       "text": "تنهاترم کرده"
      },
      {
       "chord": "F#m",
       "text": ""
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "چی شد که این روزا"
      },
      {
       "chord": "Em",
       "text": "بین من و دستات فاصله افتاده"
      },
      {
       "chord": "Bm",
       "text": "رومو زمین ننداز"
      },
      {
       "chord": "F#m",
       "text": "بغضای بعد از تو"
      },
      {
       "chord": "Em",
       "text": "منو شکست داده"
      },
      {
       "chord": "F#m",
       "text": ""
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «عکساتو میبوسم...»"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm43",
  "title": "دنیا با تو",
  "artist": "نیما مسیحا",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm43.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دنیا با تو از نیما مسیحا در گام Gm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1275"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1275",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "دریا غرق چشماته"
      },
      {
       "chord": "Cm",
       "text": "چشمام مات رویاته"
      },
      {
       "chord": "Dm",
       "text": "اومدی تا تن من"
      },
      {
       "chord": "Eb",
       "text": "بی تن تو"
      },
      {
       "chord": "Dm",
       "text": "خسته نشه"
      },
      {
       "chord": "Gm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "حرفام مونده تو سینم"
      },
      {
       "chord": "Cm",
       "text": "وقتی تورو میبینم"
      },
      {
       "chord": "Dm",
       "text": "تو بگو تا لب من"
      },
      {
       "chord": "Eb",
       "text": "بی لب تو"
      },
      {
       "chord": "Dm",
       "text": "بسته نشه"
      },
      {
       "chord": "Cm",
       "text": ""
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
       "text": "تو آرومی من آرومم"
      },
      {
       "chord": "Cm",
       "text": "انگار حالت حال منه"
      },
      {
       "chord": "Eb",
       "text": "دنیای من تو"
      },
      {
       "chord": "F",
       "text": "چشماته"
      },
      {
       "chord": "Eb",
       "text": "چشمای تو"
      },
      {
       "chord": "D",
       "text": "فال منه"
      },
      {
       "chord": "Gm",
       "text": "(۲ بار)"
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "دیروز موجت از رویای دلم میگذشت"
      },
      {
       "chord": "F",
       "text": "امروز دل به اقیانوس"
      },
      {
       "chord": "Bb",
       "text": "چشمات برگشت"
      },
      {
       "chord": "Cm",
       "text": "غرقم کن"
      },
      {
       "chord": "Eb",
       "text": "تو عمق نگات"
      },
      {
       "chord": "D",
       "text": ""
      },
      {
       "chord": "Gm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "تا من زندم نبضت تو قلبم همراهه"
      },
      {
       "chord": "F",
       "text": "دنیا با تو همون چیزی"
      },
      {
       "chord": "Bb",
       "text": "که میخوامه"
      },
      {
       "chord": "Cm",
       "text": "وقتی هستم"
      },
      {
       "chord": "Eb",
       "text": "با نفسات"
      },
      {
       "chord": "D",
       "text": ""
      },
      {
       "chord": "Gm",
       "text": ""
      },
      {
       "chord": "D",
       "text": ""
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
       "text": "تو آرومی من آرومم"
      },
      {
       "chord": "Cm",
       "text": "انگار حالت حال منه"
      },
      {
       "chord": "Eb",
       "text": "دنیای من تو"
      },
      {
       "chord": "F",
       "text": "چشماته"
      },
      {
       "chord": "Eb",
       "text": "چشمای تو"
      },
      {
       "chord": "D",
       "text": "فال منه"
      },
      {
       "chord": "Gm",
       "text": "(۲ بار)"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm44",
  "title": "دلبر جان",
  "artist": "شهاب مظفری",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "posters/gm44.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دلبر جان از شهاب مظفری در گام C#m، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1274"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1274",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "به تو دلم خوشه دلبر"
      },
      {
       "chord": "G#m",
       "text": "جان چشات منو میکشه"
      },
      {
       "chord": "C#m",
       "text": "دلبر جان"
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "یه کاری کن منو آروم"
      },
      {
       "chord": "F#m",
       "text": "شم آره همین حالا وقتشه"
      },
      {
       "chord": "C#m",
       "text": "دلبر جان"
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "مت به قصه شیرینی"
      },
      {
       "chord": "G#m",
       "text": "که داری نه نه دل من می‌شینی"
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "نگاتو برندار از چشمام"
      },
      {
       "chord": "F#m",
       "text": "آخه تو داری حالمو می‌بینی"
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
       "text": "ای دل تو مال خودم هی"
      },
      {
       "chord": "A",
       "text": "ای من میام فقط بگو کی"
      },
      {
       "chord": "C#m",
       "text": "دوس دارم ببینمت هی"
      },
      {
       "chord": "A",
       "text": "دلبر جان"
      },
      {
       "chord": "B",
       "text": ""
      },
      {
       "chord": "C#m",
       "text": ""
      },
      {
       "chord": "G#m",
       "text": ""
      },
      {
       "chord": "C#m",
       "text": ""
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "لاقل بهتر از دو نفر آخری"
      },
      {
       "chord": "G#m",
       "text": "تو نفر آخری دلبر جان"
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "آروم جونمی تو یکی"
      },
      {
       "chord": "G#m",
       "text": "به دونمی اونی که میدونمی دلبر جان"
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «ای دل تو مال خودم هی...»"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm45",
  "title": "باز داره بارون میگیره",
  "artist": "علی هایپر",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "emblem.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ باز داره بارون میگیره از علی هایپر در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1273"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1273",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "جدیداً یکی اومده تو قلبم"
      },
      {
       "chord": "F",
       "text": "عاشقم کرده شدیداً"
      },
      {
       "chord": "Eb",
       "text": "نگم از اون دو تا چشاش که پیدن"
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "آخ نمیدونی که"
      },
      {
       "chord": "F",
       "text": "چه حالی داره"
      },
      {
       "chord": "Dm",
       "text": "به تو رسیدن"
      },
      {
       "chord": "Gm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "وای چه حالی داره یکی هوامو داره"
      },
      {
       "chord": "Eb",
       "text": "فکر نمیکردم یه روز"
      },
      {
       "chord": "F",
       "text": "عاشق بشم دوباره"
      }
     ],
     [
      {
       "chord": "F",
       "text": "وای چه حسی داره بدونی"
      },
      {
       "chord": "Eb",
       "text": "یکی دیوونه‌وار"
      },
      {
       "chord": "Dm",
       "text": "دوست داره"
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
       "text": "باز داره بارون میگیره"
      },
      {
       "chord": "Eb",
       "text": "دلم آروم میگیره"
      },
      {
       "chord": "F",
       "text": "تو که باشی باز کنارت دل من جون میگیره"
      }
     ],
     [
      {
       "chord": "F",
       "text": "سختیای زندگیم"
      },
      {
       "chord": "Eb",
       "text": "تو که باشی داره آسون میگیره"
      },
      {
       "chord": "Dm",
       "text": "(۲ بار)"
      },
      {
       "chord": "Gm",
       "text": ""
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "منو وابسته کردی تو ببین با من چه کردی"
      },
      {
       "chord": "Bb",
       "text": "دلم میخواد تو این روزا"
      },
      {
       "chord": "Eb",
       "text": "فقط با من بگردی"
      },
      {
       "chord": "F",
       "text": ""
      }
     ],
     [
      {
       "chord": "F",
       "text": "چقدر خوبه که"
      },
      {
       "chord": "Gm",
       "text": "با من خوبی و با همه سردی"
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "جدیداً شدم دیوونه‌ی با تو پریدن"
      },
      {
       "chord": "F",
       "text": "حتی یه روز ازت بدی ندیدم"
      },
      {
       "chord": "Eb",
       "text": "تویی عشق جدیدم"
      },
      {
       "chord": "Dm",
       "text": ""
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «باز داره بارون میگیره...»"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm46",
  "title": "گل قرمز",
  "artist": "فرزاد فرخ",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm46.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ گل قرمز از فرزاد فرخ در گام Bbm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1272"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1272",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "چشمان مستت منو دیوانه کرد"
      },
      {
       "chord": "Ab",
       "text": "این دل عاشق شد منو ویرانه کرد"
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "آغوش گرمت بوی عطرت"
      },
      {
       "chord": "Fm",
       "text": "با قلب خستم دل به تو بستم"
      },
      {
       "chord": "F",
       "text": ""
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
       "text": "نم نم باران به دل آرام"
      },
      {
       "chord": "Ab",
       "text": "این قلب من با تو می‌شود آرام"
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "موهاتو وا کن منو صدا کن"
      },
      {
       "chord": "F",
       "text": "این ترس دوریتو از من جدا کن (۲ بار)"
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "دست مرا تو بگیر و به من قول بده"
      },
      {
       "chord": "Ab",
       "text": "دیوانه و مجنون توام به همه یز بده"
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "من تورو خواهم هر طور به هر حالتی"
      },
      {
       "chord": "Fm",
       "text": "به من عاشق سرمست گل قرمز بده"
      },
      {
       "chord": "F",
       "text": ""
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «نم نم باران...»"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm47",
  "title": "دارم عاشق میشم",
  "artist": "اشوان",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm47.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دارم عاشق میشم از اشوان در گام Bm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1271"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1271",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "قبل اون این زندگی برای من"
      },
      {
       "chord": "F#m",
       "text": "هیچ حرف تازه‌ای نداشت"
      },
      {
       "chord": "Bm",
       "text": "وقتی عاشقی محال هیچکسی"
      },
      {
       "chord": "F#m",
       "text": "بیاد تو قلب تو بشینه جاش"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "اون حرف زدناش طرز نگاش"
      },
      {
       "chord": "F#m",
       "text": "پشت در صدای پاش"
      },
      {
       "chord": "Bm",
       "text": "ما رازمون هیچوقت نمیشه"
      },
      {
       "chord": "F#m",
       "text": "فاش تا تهش بمونه کاش"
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
       "text": "ای وای دارم عاشق میشم"
      },
      {
       "chord": "A",
       "text": "انگار چشات چه کاری دستم داد"
      },
      {
       "chord": "G",
       "text": "که بردم همه رو از یاد"
      },
      {
       "chord": "F#m",
       "text": "ای داد بیداد"
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "تقصیر من نیست اگه"
      },
      {
       "chord": "F#m",
       "text": "یه وقتایی زیادی روت حساسم"
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "اگه باعث شدی که هیچ کسو"
      },
      {
       "chord": "A",
       "text": "به غیر چشمای تو که تموم دنیای منه"
      },
      {
       "chord": "G",
       "text": "نشناسم"
      }
     ],
     [
      {
       "chord": "G",
       "text": "بیماره دلم نمیذاره برم"
      },
      {
       "chord": "Em",
       "text": "بیخیال غم همیشه پشتمم"
      }
     ],
     [
      {
       "chord": "A",
       "text": "تو هم جایی نرو ببینمون"
      },
      {
       "chord": "G",
       "text": "دوری بیاد دلو دادم دست باد ای داد بیداد"
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «اون حرف زدناش...»"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm49",
  "title": "تا کی",
  "artist": "فرشید ادهمی",
  "genre": "پاپ",
  "dateFa": "۲۷ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm49.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تا کی از فرشید ادهمی در گام Bbm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی‌شده با ذکر منبع.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1269"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1269",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "تا کی نباشی این باشه حالم"
      },
      {
       "chord": "Bbm",
       "text": "بی تو یه روزم طاقت ندارم"
      },
      {
       "chord": "Fm",
       "text": ""
      },
      {
       "chord": "Bbm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "تا کی بسازم تا کی بسوزم"
      },
      {
       "chord": "Fm",
       "text": "با درد عشقی که تو قلبمه هنوزم"
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "تا کی نبینم تورو دیوونه‌تر شم"
      },
      {
       "chord": "Fm",
       "text": "خیره به عکس تو و دیوار و در شم"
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
       "text": "تا کی دوری تا کی صبوری"
      },
      {
       "chord": "Eb",
       "text": "آروم باشم بی تو چجوری"
      },
      {
       "chord": "Db",
       "text": "تا کی انقد مغروری"
      },
      {
       "chord": "Bbm",
       "text": ""
      },
      {
       "chord": "Fm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "تا کی حرف این آدماشم"
      },
      {
       "chord": "Db",
       "text": "از خواب هرشب با گریه پاشم"
      },
      {
       "chord": "Eb",
       "text": "انقد دیوونت باشم"
      },
      {
       "chord": "Db",
       "text": ""
      },
      {
       "chord": "Bbm",
       "text": ""
      },
      {
       "chord": "Fm",
       "text": ""
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "دل من جوری گرفته"
      },
      {
       "chord": "Eb",
       "text": "که بگم آروم آروم"
      },
      {
       "chord": "Db",
       "text": "بارون می‌باره"
      },
      {
       "chord": "Cm",
       "text": ""
      },
      {
       "chord": "Bbm",
       "text": ""
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "دل من چی شده چرا هر کی"
      },
      {
       "chord": "Eb",
       "text": "که دوسش داری میره تنهات میذاره"
      },
      {
       "chord": "Cm",
       "text": ""
      },
      {
       "chord": "Db",
       "text": ""
      },
      {
       "chord": "Bbm",
       "text": ""
      },
      {
       "chord": "Fm",
       "text": ""
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «تا کی دوری...»"
      }
     ]
    ]
   }
  ]
 }
];
