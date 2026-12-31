/* TEST (Mohammad 2026-12-17): English song/artist names on the HOMEPAGE
   only, in a magazine serif. Other pages keep Persian names.
   Revert: remove the enNames/homeEn usages in page.tsx + song-card.tsx
   and delete this file. Telegram titles had no English name yet, so
   their Finglish titles live here (homepage test scope only). */
import type { SongMeta } from "./songs-meta";
import { HOME_EN } from "./home-meta";
/* gk-v168: full EN_NAMES arrive with the lazy catalogue chunk */
let EN_NAMES: Record<string, { title: string; artist: string }> = HOME_EN;
export function setFullEnNames(full: Record<string, { title: string; artist: string }>) { EN_NAMES = full; }
import { artistProfile } from "./artists";
import { artistsOfCredit } from "./artist-credits";

const TG_TITLES: Record<string, string> = {
  "oghianous-farzad-farzin": "Oghianous", "age-donya-dast-e-man-bood-kamran-hooman": "Age Donya Dast-e Man Bood", "behtarini-kamran-hooman": "Behtarini",
  "daram-divoone-misham-kamran-hooman": "Daram Divoone Misham", "fereshte-ye-nejat-kamran-hooman": "Fereshte-ye Nejat", "mantegh-nadaram-kamran-hooman": "Mantegh Nadaram",
  "mal-e-to-kamran-hooman": "Mal-e To", "dire-seven-band": "Dire", "donyaye-bad-e-to-seven-band": "Donyaye Ba'd-e To", "havasam-be-toe-seven-band": "Havasam Be Toe",
  "azat-moteshakeram-maziar-fallahi": "Azat Moteshakeram", "miresam-be-to-maziar-fallahi": "Miresam Be To", "del-e-divoonam-az-to-maziar-fallahi": "Del-e Divoonam Az To",
  "delam-tange-maziar-fallahi": "Delam Tange", "havaset-be-mane-maziar-fallahi": "Havaset Be Mane", "nefrin-be-to-maziar-fallahi": "Nefrin Be To",
  "bist-hezar-arezoo-mohsen-chavoshi": "Bist Hezar Arezoo", "fandak-e-tab-dar-mohsen-chavoshi": "Fandak-e Tab Dar", "zendan-mohsen-chavoshi": "Zendan",
  "har-chi-to-bekhay-mohsen-yeganeh": "Har Chi To Bekhay", "man-mohsen-yeganeh": "Man", "pa-be-paye-to-mohsen-yeganeh": "Pa Be Paye To",
  "vabastegi-mohsen-yeganeh": "Vabastegi", "bad-e-to-mohsen-yeganeh": "Ba'd-e To", "oboor-mohsen-yeganeh": "Oboor", "eshtebah-mohammad-alizadeh": "Eshtebah",
  "havato-kardam-mohammad-alizadeh": "Havato Kardam", "mishe-negam-koni-mohammad-alizadeh": "Mishe Negam Koni", "mah-e-asal-mohammad-alizadeh": "Mah-e Asal",
  "gahi-bekhand-mohammad-alizadeh": "Gahi Bekhand", "40-daraje-mohammad-alizadeh": "40 Daraje", "adam-e-digei-mohammad-alizadeh": "Adam-e Digei",
  "bi-marefat-mohammad-alizadeh": "Bi Marefat", "bimaram-mohammad-alizadeh": "Bimaram", "eshgham-in-rooza-mohammad-alizadeh": "Eshgham In Rooza",
  "eshgh-e-man-mohammad-alizadeh": "Eshgh-e Man", "khastam-mohammad-alizadeh": "Khastam", "khodanegahdar-mohammad-alizadeh": "Khodanegahdar",
  "tasmimeto-begir-mohammad-alizadeh": "Tasmimeto Begir", "shahr-e-baran-mohammad-alizadeh": "Shahr-e Baran", "zakhm-mohammad-alizadeh": "Zakhm",
  "delam-shekast-mohammadreza-golzar": "Delam Shekast", "lanati-mohammadreza-golzar": "La'nati", "baroon-morteza-pashaei": "Baroon", "boghz-morteza-pashaei": "Boghz",
  "gerye-kon-morteza-pashaei": "Gerye Kon", "ghalbam-ro-tekrare-morteza-pashaei": "Ghalbam Ro Tekrare", "gheyr-e-momken-morteza-pashaei": "Gheyr-e Momken",
  "hamnafas-morteza-pashaei": "Hamnafas", "kojayi-morteza-pashaei": "Kojayi", "seshanbe-ye-sard-morteza-pashaei": "Seshanbe-ye Sard",
  "saret-ro-barnagardondi-morteza-pashaei": "Saret Ro Barnagardondi", "akhar-e-shab-mehdi-hosseini": "Akhar-e Shab", "nime-ye-gomshode-masoud-sadeghloo": "Nime-ye Gomshode",
  "raft-masoud-sadeghloo": "Raft", "havas-baz-masoud-sadeghloo": "Havas Baz", "hich-masoud-sadeghloo": "Hich", "bargard-dobare-masoud-sadeghloo": "Bargard Dobare",
  "do-ta-chatr-mehdi-ahmadvand": "Do Ta Chatr", "halam-bade-mehdi-ahmadvand": "Halam Bade", "na-nagoo-mehdi-ahmadvand": "Na Nagoo", "saat-e-7-mehdi-ahmadvand": "Sa'at-e 7",
  "del-nashkan-mehdi-ahmadvand": "Del Nashkan", "eshgh-e-avval-mehdi-ahmadvand": "Eshgh-e Avval", "khoone-ye-ghoroor-mehdi-ahmadvand": "Khoone-ye Ghoroor",
  "boghz-mehdi-ahmadvand": "Boghz", "age-baroon-bebare-mehdi-ahmadvand": "Age Baroon Bebare", "chejoori-mitooni-mehdi-ahmadvand": "Chejoori Mitooni",
  "deltangi-mehdi-ahmadvand": "Deltangi", "adat-kardam-mehdi-jahani": "Adat Kardam", "ashegh-shodam-mehdi-jahani": "Ashegh Shodam", "delkhor-mehdi-jahani": "Delkhor",
  "ey-joonam-mehdi-jahani": "Ey Joonam", "ghorboonet-beram-elahi-mehdi-jahani": "Ghorboonet Beram Elahi", "kooh-e-dard-mehdi-jahani": "Kooh-e Dard",
  "zibatar-az-to-mehdi-jahani": "Zibatar Az To", "nafas-mehdi-yarrahi": "Nafas", "ayene-ye-ghadi-mehdi-yarrahi": "Ayene-ye Ghadi",
  "bi-sarzamin-mehdi-yarrahi": "Bi Sarzamin", "hamin-saat-mehdi-yarrahi": "Hamin Sa'at", "sarma-nazdike-mehdi-yarrahi": "Sarma Nazdike",
  "shal-gardan-mehdi-yarrahi": "Shal Gardan", "to-ke-mirafti-mehdi-yarrahi": "To Ke Mirafti", "ashegh-naboodi-mehdi-yaghmaei": "Ashegh Naboodi",
  "asheghetam-shayad-meysam-ebrahimi": "Asheghetam Shayad", "hess-e-to-meysam-ebrahimi": "Hess-e To", "bi-ensaf-meysam-ebrahimi": "Bi Ensaf",
  "donyaye-bi-rahm-meysam-ebrahimi": "Donyaye Bi Rahm", "gham-meysam-ebrahimi": "Gham", "yadete-meysam-ebrahimi": "Yadete", "nabz-meysam-ebrahimi": "Nabz",
  "ey-vay-babak-jahanbakhsh": "Ey Vay", "cheshmanat-arezoost-ehaam": "Cheshmanat Arezoost", "khab-e-khoob-masih-arash": "Khab-e Khoob",
  "saf-o-sade-puzzle-band": "Saf o Sade", "sayyare-hamid-askari": "Sayyare", "adam-e-sangi-amin-ghobad": "Adam-e Sangi", "ba-man-beman-ahmad-saeedi": "Ba Man Beman",
  "bi-ghararam-meysam-ebrahimi": "Bi Ghararam", "ravan-parish-mahan-bahramkhan": "Ravan Parish", "ghamar-dar-aghrab-shayan-shayegan": "Ghamar Dar Aghrab",
  "vay-vay-ali-yasini": "Vay Vay", "alaghe-meysam-ebrahimi": "Alaghe", "fekr-e-to-mohsen-yeganeh": "Fekr-e To", "divar-mehdi-ahmadvand": "Divar",
  "hasrat-morteza-pashaei": "Hasrat", "oon-manam-milad-babaei": "Oon Manam", "pir-shodam-milad-babaei": "Pir Shodam",
  "be-ki-poz-midi-hoorosh-band": "Be Ki Poz Midi", "yad-e-to-mioftam-hoorosh-band": "Yad-e To Mioftam", "deltangi-yousef-zamani": "Deltangi",
  "zakhmaye-asheghi-yousef-zamani": "Zakhmaye Asheghi", "ay-mehraboonam-yousef-zamani": "Ay Mehraboonam", "name-yousef-zamani": "Name",
  "talqin-mehdi-yarrahi": "Talqin", "narafiq-mohammad-lotfi": "Narafiq", "ghalb-e-to-saman-jalili": "Ghalb-e To", "man-delam-tange-mehdi-jahani": "Man Delam Tange",
  "esmesho-chi-bezaram-yousef-zamani": "Esmesho Chi Bezaram", "forsat-yousef-behrad": "Forsat", "zibayi-rastak": "Zibayi",
  "aks-e-yadegari-hamed-miran": "Aks-e Yadegari", "hess-e-nab-ahmad-safaei": "Hess-e Nab", "si-salegi-ehsan-khajeh-amiri": "Si Salegi",
  "kojayi-ehsan-khajeh-amiri": "Kojayi", "tamoum-e-ghalb-e-man-ehsan-khajeh-amiri": "Tamoum-e Ghalb-e Man", "tavan-ehsan-khajeh-amiri": "Tavan",
  "hesset-mikonam-ahmad-saeedi": "Hesset Mikonam", "kenaretam-ahmad-saeedi": "Kenaretam", "khoshbakhti-ahmad-saeedi": "Khoshbakhti",
  "man-adam-e-royaye-to-nistam-ashvan": "Man Adam-e Royaye To Nistam", "shamharo-roshan-kon-ashvan": "Sham'haro Roshan Kon",
  "tanha-shodam-ashvan": "Tanha Shodam", "shabet-bekheyr-emo-band": "Shabet Bekheyr", "nemiri-az-zehnam-biroon-emo-band": "Nemiri Az Zehnam Biroon",
  "arbab-amirabbas-golab": "Arbab", "ezdevaj-amirabbas-golab": "Ezdevaj", "tavassol-amirabbas-golab": "Tavassol", "delfarib-amirabbas-golab": "Delfarib",
  "banoo-jan-amirabbas-golab": "Banoo Jan", "goone-amirabbas-golab": "Goone", "bahar-e-khakestari-amirali-bahadori": "Bahar-e Khakestari",
  "khatere-amirali-bahadori": "Khatere", "mah-e-asal-amirali-bahadori": "Mah-e Asal", "deltangam-amin-rostami": "Deltangam", "booy-e-eydi-babak-jahanbakhsh": "Booy-e Eydi",
  "roozaye-abri-babak-jahanbakhsh": "Roozaye Abri", "be-saram-zade-puzzle-band": "Be Saram Zade", "darya-puzzle-band": "Darya",
  "donyamia-puzzle-band": "Donyamia", "hagham-ine-puzzle-band": "Hagham Ine", "khoda-be-hamrat-puzzle-band": "Khoda Be Hamrat",
  "nagham-barat-puzzle-band": "Nagham Barat", "yadam-narafte-puzzle-band": "Yadam Narafte", "az-khodet-baram-begoo-puzzle-band": "Az Khodet Baram Begoo",
  "ba-to-amir-tataloo": "Ba To", "alo-amir-tataloo": "Alo", "gir-kardam-roo-to-amir-tataloo": "Gir Kardam Roo To", "mesl-e-shir-amir-tataloo": "Mesl-e Shir",
  "navazesh-amir-tataloo": "Navazesh", "timar-amir-tataloo": "Timar", "divoonegi-hamed-homayoun": "Divoonegi", "dobare-eshgh-hamed-homayoun": "Dobare Eshgh",
  "ghesmat-hamed-homayoun": "Ghesmat", "hakem-e-ehsas-hamed-homayoun": "Hakem-e Ehsas", "miravam-hamed-homayoun": "Miravam", "chatr-e-khis-hamed-homayoun": "Chatr-e Khis",
  "majnoon-hamed-homayoun": "Majnoon", "sheydayi-hamed-homayoun": "Sheydayi", "eshgh-e-to-hamid-askari": "Eshgh-e To",
  "age-be-to-nemiresam-hamid-askari": "Age Be To Nemiresam", "bezan-baroon-hamid-askari": "Bezan Baroon",
  "ahangi-ke-doost-dashti-hamid-askari": "Ahangi Ke Doost Dashti", "akhe-to-aziz-e-ghesse-hami-hamid-askari": "Akhe To Aziz-e Ghesse Hami",
  "faz-e-faramooshi-hamid-askari": "Faz-e Faramooshi", "ghomar-hamid-askari": "Ghomar", "khoone-khoobe-hamid-askari": "Khoone Khoobe",
  "ideal-hamid-askari": "Ideal", "vay-az-eshgh-hamid-askari": "Vay Az Eshgh", "avaz-e-pariha-dariush": "Avaz-e Pariha", "chakavak-dariush": "Chakavak",
  "del-e-man-dariush": "Del-e Man", "sellool-e-bi-marz-dariush": "Sellool-e Bi Marz", "taghat-dariush": "Taghat",
  "yani-dard-reza-sadeghi": "Ya'ni Dard", "sadetar-az-ooni-ke-fekr-mikardam-reza-sadeghi": "Sadetar Az Ooni Ke Fekr Mikardam",
  "cheshmaye-royayi-zaniar": "Cheshmaye Royayi", "hess-e-kamyab-zaniar": "Hess-e Kamyab", "hey-to-zaniar": "Hey To",
  "man-nemikham-avaz-besham-zaniar": "Man Nemikham Avaz Besham", "to-nabashi-zaniar": "To Nabashi", "age-mimoondi-zaniar": "Age Mimoondi",
  "hasoodim-mishe-zaniar": "Hasoodim Mishe", "ahang-e-ghamgin-alireza-talischi": "Ahang-e Ghamgin", "be-khodam-bad-kardam-alireza-talischi": "Be Khodam Bad Kardam",
  "begoo-na-alireza-talischi": "Begoo Na", "nafas-e-ki-boodi-to-alireza-talischi": "Nafas-e Ki Boodi To", "zakhmaye-man-alireza-talischi": "Zakhmaye Man",
  "delgiram-alireza-talischi": "Delgiram", "rad-dade-boodi-alireza-talischi": "Rad Dade Boodi", "delam-pish-e-toone-alireza-talischi": "Delam Pish-e Toone",
  "hame-dardamo-midoone-fatemeh": "Hame Dardamo Midoone", "delam-roshane-fatemeh": "Delam Roshane", "pisham-bekhand-macan-band": "Pisham Bekhand",
  "vabaste-mehdi-ahmadvand": "Vabaste", "tasvir-shadmehr-aghili": "Tasvir", "forsat-shadmehr-aghili": "Forsat", "ye-ghafas-shadmehr-aghili": "Ye Ghafas",
  "noghte-zaf-shadmehr-aghili": "Noghte Za'f", "sadam-bezan-shadmehr-aghili": "Sadam Bezan", "eteraf-shadmehr-aghili": "E'teraf",
  "khoone-kharab-amirali": "Khoone Kharab",
};

const isLatin = (v?: string) => !!v && !/[\u0600-\u06FF]/.test(v);

/** English display names for the homepage test; falls back to Persian. */
export function homeEn(song: Pick<SongMeta, "slug" | "title" | "artist">): { title: string; artist: string } {
  const en = EN_NAMES[song.slug];
  return {
    title: TG_TITLES[song.slug] ?? (isLatin(en?.title) ? en!.title : song.title),
    artist: isLatin(en?.artist)
      ? en!.artist
      : (artistProfile(song.artist)?.en ??
        artistsOfCredit(song.artist)
          .map((a) => artistProfile(a)?.en ?? a)
          .join(" & ")),
  };
}

/* The new tag reads song.isNew in the data (only genuinely recent
   releases; older bank/Telegram songs are not new). */

export const homeArtistEn = (name: string): string =>
  artistProfile(name)?.en ?? name;
