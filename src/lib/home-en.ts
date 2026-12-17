/* TEST (Mohammad 2026-12-17): English song/artist names on the HOMEPAGE
   only, in a magazine serif. Other pages keep Persian names.
   Revert: remove the enNames/homeEn usages in page.tsx + song-card.tsx
   and delete this file. Telegram titles had no English name yet, so
   their Finglish titles live here (homepage test scope only). */
import { EN_NAMES, type SongEntry } from "./songs";
import { artistProfile } from "./artists";

const TG_TITLES: Record<string, string> = {
  tg0: "Oghianous", tg1: "Age Donya Dast-e Man Bood", tg2: "Behtarini",
  tg3: "Daram Divoone Misham", tg4: "Fereshte-ye Nejat", tg5: "Mantegh Nadaram",
  tg6: "Mal-e To", tg7: "Dire", tg8: "Donyaye Ba'd-e To", tg9: "Havasam Be Toe",
  tg10: "Azat Moteshakeram", tg11: "Miresam Be To", tg12: "Del-e Divoonam Az To",
  tg13: "Delam Tange", tg14: "Havaset Be Mane", tg15: "Nefrin Be To",
  tg16: "Bist Hezar Arezoo", tg17: "Fandak-e Tab Dar", tg18: "Zendan",
  tg19: "Har Chi To Bekhay", tg20: "Man", tg22: "Pa Be Paye To",
  tg23: "Vabastegi", tg24: "Ba'd-e To", tg25: "Oboor", tg26: "Eshtebah",
  tg27: "Havato Kardam", tg28: "Mishe Negam Koni", tg29: "Mah-e Asal",
  tg30: "Gahi Bekhand", tg31: "40 Daraje", tg32: "Adam-e Digei",
  tg33: "Bi Marefat", tg34: "Bimaram", tg35: "Eshgham In Rooza",
  tg36: "Eshgh-e Man", tg37: "Khastam", tg38: "Khodanegahdar",
  tg39: "Tasmimeto Begir", tg40: "Shahr-e Baran", tg41: "Zakhm",
  tg42: "Delam Shekast", tg43: "La'nati", tg44: "Baroon", tg45: "Boghz",
  tg46: "Gerye Kon", tg47: "Ghalbam Ro Tekrare", tg48: "Gheyr-e Momken",
  tg49: "Hamnafas", tg50: "Kojayi", tg51: "Seshanbe-ye Sard",
  tg52: "Saret Ro Barnagardondi", tg53: "Akhar-e Shab", tg54: "Nime-ye Gomshode",
  tg55: "Raft", tg56: "Havas Baz", tg57: "Hich", tg58: "Bargard Dobare",
  tg59: "Do Ta Chatr", tg60: "Halam Bade", tg61: "Na Nagoo", tg62: "Sa'at-e 7",
  tg63: "Del Nashkan", tg64: "Eshgh-e Avval", tg65: "Khoone-ye Ghoroor",
  tg66: "Boghz", tg67: "Age Baroon Bebare", tg68: "Chejoori Mitooni",
  tg69: "Deltangi", tg70: "Adat Kardam", tg71: "Ashegh Shodam", tg72: "Delkhor",
  tg73: "Ey Joonam", tg74: "Ghorboonet Beram Elahi", tg75: "Kooh-e Dard",
  tg76: "Zibatar Az To", tg77: "Nafas", tg78: "Ayene-ye Ghadi",
  tg79: "Bi Sarzamin", tg80: "Hamin Sa'at", tg81: "Sarma Nazdike",
  tg82: "Shal Gardan", tg83: "To Ke Mirafti", tg84: "Ashegh Naboodi",
  tg85: "Asheghetam Shayad", tg86: "Hess-e To", tg87: "Bi Ensaf",
  tg88: "Donyaye Bi Rahm", tg89: "Gham", tg90: "Yadete", tg91: "Nabz",
  tg92: "Ey Vay", tg93: "Cheshmanat Arezoost", tg94: "Khab-e Khoob",
  tg95: "Saf o Sade", tg96: "Sayyare", tg97: "Adam-e Sangi", tg98: "Ba Man Beman",
  tg99: "Bi Ghararam", tg100: "Ravan Parish", tg101: "Ghamar Dar Aghrab",
  tg102: "Vay Vay", tg103: "Alaghe", tg104: "Fekr-e To", tg105: "Divar",
  tg106: "Hasrat", tg107: "Oon Manam", tg108: "Pir Shodam",
  tg109: "Be Ki Poz Midi", tg110: "Yad-e To Mioftam", tg111: "Deltangi",
  tg112: "Zakhmaye Asheghi", tg113: "Ay Mehraboonam", tg114: "Name",
  tg115: "Talqin", tg116: "Narafiq", tg117: "Ghalb-e To", tg118: "Man Delam Tange",
  tg119: "Esmesho Chi Bezaram", tg120: "Forsat", tg121: "Zibayi",
  tg122: "Aks-e Yadegari", tg123: "Hess-e Nab", tg124: "Si Salegi",
  tg126: "Kojayi", tg127: "Tamoum-e Ghalb-e Man", tg128: "Tavan",
  tg129: "Hesset Mikonam", tg130: "Kenaretam", tg131: "Khoshbakhti",
  tg132: "Man Adam-e Royaye To Nistam", tg133: "Sham'haro Roshan Kon",
  tg134: "Tanha Shodam", tg135: "Shabet Bekheyr", tg136: "Nemiri Az Zehnam Biroon",
  tg137: "Arbab", tg138: "Ezdevaj", tg139: "Tavassol", tg140: "Delfarib",
  tg141: "Banoo Jan", tg142: "Goone", tg143: "Bahar-e Khakestari",
  tg144: "Khatere", tg145: "Mah-e Asal", tg146: "Deltangam", tg147: "Booy-e Eydi",
  tg148: "Roozaye Abri", tg149: "Be Saram Zade", tg150: "Darya",
  tg151: "Donyamia", tg152: "Hagham Ine", tg153: "Khoda Be Hamrat",
  tg154: "Nagham Barat", tg155: "Yadam Narafte", tg156: "Az Khodet Baram Begoo",
  tg157: "Ba To", tg158: "Alo", tg159: "Gir Kardam Roo To", tg160: "Mesl-e Shir",
  tg161: "Navazesh", tg162: "Timar", tg163: "Divoonegi", tg164: "Dobare Eshgh",
  tg165: "Ghesmat", tg166: "Hakem-e Ehsas", tg167: "Miravam", tg168: "Chatr-e Khis",
  tg169: "Majnoon", tg170: "Sheydayi", tg171: "Eshgh-e To",
  tg172: "Age Be To Nemiresam", tg173: "Bezan Baroon",
  tg174: "Ahangi Ke Doost Dashti", tg175: "Akhe To Aziz-e Ghesse Hami",
  tg176: "Faz-e Faramooshi", tg177: "Ghomar", tg179: "Khoone Khoobe",
  tg180: "Ideal", tg181: "Vay Az Eshgh", tg182: "Avaz-e Pariha", tg183: "Chakavak",
  tg184: "Del-e Man", tg185: "Sellool-e Bi Marz", tg186: "Taghat",
  tg187: "Ya'ni Dard", tg188: "Sadetar Az Ooni Ke Fekr Mikardam",
  tg189: "Cheshmaye Royayi", tg190: "Hess-e Kamyab", tg191: "Hey To",
  tg192: "Man Nemikham Avaz Besham", tg193: "To Nabashi", tg194: "Age Mimoondi",
  tg195: "Hasoodim Mishe", tg196: "Ahang-e Ghamgin", tg197: "Be Khodam Bad Kardam",
  tg198: "Begoo Na", tg199: "Nafas-e Ki Boodi To", tg200: "Zakhmaye Man",
  tg201: "Delgiram", tg202: "Rad Dade Boodi", tg203: "Delam Pish-e Toone",
  tg204: "Hame Dardamo Midoone", tg205: "Delam Roshane", tg207: "Pisham Bekhand",
  tg208: "Vabaste", tg209: "Tasvir", tg210: "Forsat", tg211: "Ye Ghafas",
  tg212: "Noghte Za'f", tg213: "Sadam Bezan", tg214: "E'teraf",
  tg216: "Khoone Kharab",
};

const isLatin = (v?: string) => !!v && !/[\u0600-\u06FF]/.test(v);

/** English display names for the homepage test; falls back to Persian. */
export function homeEn(song: SongEntry): { title: string; artist: string } {
  const en = EN_NAMES[song.slug];
  return {
    title: TG_TITLES[song.slug] ?? (isLatin(en?.title) ? en!.title : song.title),
    artist: isLatin(en?.artist)
      ? en!.artist
      : (artistProfile(song.artist)?.en ?? song.artist),
  };
}

/* Only genuinely recent releases carry the new tag (Mohammad:
   older bank/Telegram songs are not new). Add slugs here on release. */
export const isReallyNew = (slug: string) => slug === "vali-man";

export const homeArtistEn = (name: string): string =>
  artistProfile(name)?.en ?? name;
