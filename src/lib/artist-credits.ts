/* Multi-artist credits (Mohammad 2026-12-23).
   A song's `artist` string is its display credit («بابک جهانبخش و رضا
   صادقی»); its CATEGORIES are the individual singers. A collaboration
   song belongs to EACH singer's category and appears on every singer's
   artist page — there is no combined «X و Y» category.
   Exceptions: permanent duos stay one category, by Mohammad's order:
   «کامران و هومن» and «مسیح و آرش» (the stray «مسیح و آرش Ap» credit
   is the same duo and normalises into it). */

export const PERMANENT_DUOS = ["کامران و هومن", "مسیح و آرش"] as const;

/** display credit -> the individual singer categories it belongs to */
export const COMBINED_CREDITS: Record<string, string[]> = {
  "کسری زاهدی و فرهاد": ["کسری زاهدی", "فرهاد"],
  "بابک جهانبخش و رضا صادقی": ["بابک جهانبخش", "رضا صادقی"],
  "رامین بی باک و کاروئل": ["رامین بی باک", "کاروئل"],
  "محمد اسماعیلی و حسین تقی زاده": ["محمد اسماعیلی", "حسین تقی زاده"],
  "Mustafa Ceceli, Cinare Melikzade": ["Mustafa Ceceli", "Cinare Melikzade"],
  "Erol Evgin ft Sıla": ["Erol Evgin", "Sıla"],
  "امین و امید": ["امین", "امید"],
  "محسن چاوشی و سینا سرلک": ["محسن چاوشی", "سینا سرلک"],
  "علیشمس و میلاد کیانی": ["علیشمس", "میلاد کیانی"],
  "مهرزاد امیرخانی و شهاب مظفری و آرمان امامی": [
    "مهرزاد امیرخانی",
    "شهاب مظفری",
    "آرمان امامی",
  ],
  "محمدرضا مقدم و مهدی بابلوست": ["محمدرضا مقدم", "مهدی بابلوست"],
  "امیرعباس گلاب و سیامک عباسی": ["امیرعباس گلاب", "سیامک عباسی"],
  "امیرعباس گلاب و امین قباد": ["امیرعباس گلاب", "امین قباد"],
  "علیشمس و مهدی جهانی": ["علیشمس", "مهدی جهانی"],
  "فریدون آسرایی و فرزاد فرزین": ["فریدون آسرایی", "فرزاد فرزین"],
  /* same permanent duo, stray credit spelling */
  "مسیح و آرش Ap": ["مسیح و آرش"],
};

/** the singer categories a credit belongs to (itself, unless combined) */
export function artistsOfCredit(credit: string): string[] {
  return COMBINED_CREDITS[credit] ?? [credit];
}

/** the singer categories a song belongs to */
export function artistsOfSong(song: {
  artist: string;
  artists?: string[];
}): string[] {
  return song.artists?.length ? song.artists : artistsOfCredit(song.artist);
}

/** first singer category — where a combined credit link lands */
export function primaryArtist(credit: string): string {
  return artistsOfCredit(credit)[0];
}

export const isCombinedCredit = (credit: string): boolean =>
  credit in COMBINED_CREDITS && artistsOfCredit(credit).length > 1;

/** Old combined artist-page slugs (static SEO URLs that were live before
    the split) -> the first singer's category. The SEO generator emits an
    alias page at each old slug canonicalising/redirecting to that
    singer, so no old combined URL 404s. «مسیح و آرش Ap» aliases to the
    duo itself. */
export const LEGACY_COMBINED_ARTIST_SLUGS: Record<string, string> = {
  "babak-jahanbakhsh-reza-sadeghi": "بابک جهانبخش",
  "ramin-bibak-karoel": "رامین بی باک",
  "mohammad-esmaeili-hossein-taghizadeh": "محمد اسماعیلی",
  "mustafa-ceceli-cinare-melikzade": "Mustafa Ceceli",
  "erol-evgin-sila": "Erol Evgin",
  "amin-va-omid": "امین",
  "mohsen-chavoshi-sina-sarlak": "محسن چاوشی",
  "alishams-milad-kiani": "علیشمس",
  "mehrzad-amirkhani-shahab-mozaffari-arman-emami": "مهرزاد امیرخانی",
  "mohammadreza-moghaddam-mehdi-babloust": "محمدرضا مقدم",
  "amirabbas-golab-siamak-abbasi": "امیرعباس گلاب",
  "amirabbas-golab-amin-ghobad": "امیرعباس گلاب",
  "alishams-mehdi-jahani": "علیشمس",
  "fereydoun-asraei-farzad-farzin": "فریدون آسرایی",
  "masih-arash-ap": "مسیح و آرش",
};
