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
export interface SongEntry {
  slug: string;
  title: string;
  artist: string;
  genre: "پاپ" | "راک" | "فولک";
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
  slug: 'vali-man',
 "title": "ولی من",
 "artist": "شروین حاجی‌پور",
 "genre": "پاپ",
 "dateFa": "امروز",
 "isNew": true,
 "key": "G#m",
 "tempo": 99,
 "difficulty": "متوسط",
 "poster": "data:image/jpeg;base64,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",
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
  slug: 'bazi',
  title: 'بازی',
  artist: 'والایار',
  genre: 'پاپ',
  dateFa: 'امروز',
  isNew: true,
  key: 'Em',
  tempo: 118,
  difficulty: 'آسان',
  poster: 'posters/bazi.jpg',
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
  slug: 'taghas',
  title: 'تقاص',
  artist: 'حمید عسکری',
  genre: 'پاپ',
  dateFa: 'امروز',
  isNew: true,
  key: 'Am',
  tempo: 96,
  difficulty: 'متوسط',
  poster: 'posters/taghas.jpg',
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
    slug: "sad-gozashtam",
    title: "صد گذاشتم",
    artist: "رامین بی باک",
    genre: "پاپ",
    dateFa: "امروز",
    isNew: true,
    key: "Fm",
    tempo: 123,
    difficulty: "متوسط",
    poster: "posters/sad-gozashtam.jpg",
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
            t: 16.21,
            ct: 16.985,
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
    slug: "koo-beheshtemoon",
    title: "کو بهشتمون",
    artist: "امین قباد",
    genre: "پاپ",
    dateFa: "امروز",
    isNew: true,
    key: "Am",
    tempo: 112,
    difficulty: "متوسط",
    poster: "posters/koo-beheshtemoon.jpg",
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
            { chord: "Em", text: "—", t: 23.51, ct: 22.965 },
            { chord: "Fmaj7", text: "تو موهاتو من خاطره هاتو وای", t: 25.55, ct: 25.147, w: [26.77, 28.05, 28.97, 29.43, 31.13, 32.15] },
          ],
          [
            { chord: "G", text: "چه تفاهمی دوتایی داریم", t: 33.32, ct: 33.878, w: [35.43, 35.43, 36.49, 36.49] },
            { chord: "Fmaj7", text: "چشم میبندیم", t: 37.53, ct: 36.061, w: [37.79, 41.05] },
            { chord: "Em", text: "—", t: 41.28, ct: 40.426 },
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
            { chord: "G", text: "—", t: 117.89, ct: 117.864 },
            { chord: "Em", text: "من به خودم", t: 121.7, ct: 122.230, w: [121.97, 121.97, 122.67] },
            { chord: "Em", text: "تو به دوتاییمون", t: 123.88, ct: 123.878, w: [123.89, 125.33, 127.08] },
          ],
          [
            { chord: "F", text: "چه تفاهمی هنوز که عاشقیم", t: 127.13, ct: 126.618, w: [127.13, 127.13, 127.13, 127.13, 127.13] },
            { chord: "Am", text: "دوتاییمون", t: 130.4, ct: 130.961, w: [131.42] },
            { chord: "Am", text: "—", t: 133.14, ct: 133.143 },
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
];

export const FEATURED_SLUG = "koo-beheshtemoon";

export function getSong(slug: string): SongEntry | undefined {
  return SONGS.find((s) => s.slug === slug);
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
