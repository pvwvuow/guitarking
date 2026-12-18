/* GuitareMan archive import (Mohammad, 2026-12-18).
   Source: https://guitareman.rzb.ir/ — chord sheets credited «گیتارمن»
   under every sheet, with a tribute profile at #/post/guitareman.
   Batches land here as gm<postId> slugs after OCR + editorial review
   (docs/EDITORIAL.md), deduped against the existing catalogue.
   Manifest: ~/workspace/guitarking-guitareman/MANIFEST.md
   Batch 1 (2026-12-18): 46 songs. Batch 2 (2026-12-18): 40 songs (posts 1268-1219). Batch 3 (2026-12-18): 38 songs (posts 1218-1169). Batch 4 (2026-12-18): 41 songs (posts 1168-1119); excluded duplicate gm1139 اخماتو وا کن (already akhmato-va-kon-behnam-bani), melody/paid/shop 1168/1155/1153/1142/1141/1136/1131/1129; gm1150/gm1138/gm1128 no verified cover (emblem/avatar fallback); excluded duplicates گونه/پنجره/بعد تو یگانه, 5 melody/tablature and 4 paid posts; gm1176 no verified cover (emblem/avatar fallback). Excluded: gm40/gm48 (missing sheet
   image), gm-idx-11 گنجشکک اشی مشی (already in catalogue), and
   gm-hasrat-sarlak-pashaei حسرت (same song as tg106 مرتضی پاشایی).
   Channel batch 1 (2026-12-18): 40 songs (gmc slugs, Telegram @Guitareman01);
   gmc31/gmc60/gmc69 no verified cover (emblem/avatar fallback).
   Channel batch 2 (2026-12-18): 40 songs (gmc85-gmc129, Telegram @Guitareman01);
   gmc86/gmc118/gmc120/gmc126 no verified cover (emblem/avatar fallback).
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
,
 "gm1268": {"title": "Mishi Fadaash", "artist": "Mohsen Ebrahimzadeh"},
 "gm1266": {"title": "Koja Donbalet Begardam", "artist": "Farzad Farzin"},
 "gm1265": {"title": "Man Be Jahannam", "artist": "Farzad Farzin"},
 "gm1264": {"title": "Roozegar Badiyeh", "artist": "Amir Azimi"},
 "gm1263": {"title": "Del-e Man", "artist": "Farzad Farzin"},
 "gm1262": {"title": "Shomal", "artist": "Farzad Farzin"},
 "gm1261": {"title": "Khandehaye To", "artist": "Farzad Farzin"},
 "gm1260": {"title": "Zendegi", "artist": "Mohammad Alizadeh"},
 "gm1259": {"title": "Delet Nakhad", "artist": "Garsha Rezaei"},
 "gm1256": {"title": "Ye Khahesh", "artist": "Farzad Farzin"},
 "gm1255": {"title": "Behtarin Vaght", "artist": "Siamak Abbasi"},
 "gm1254": {"title": "Pianist", "artist": "Reza Yazdani"},
 "gm1253": {"title": "Eshgh-e Bachegi", "artist": "Ahmad Safaei"},
 "gm1252": {"title": "Nafas", "artist": "Reza Sadeghi"},
 "gm1251": {"title": "Miram Pey-e Karam", "artist": "Alireza Talischi"},
 "gm1249": {"title": "Halam Kharabeh", "artist": "Seven Band"},
 "gm1248": {"title": "Naro", "artist": "Garsha Rezaei"},
 "gm1243": {"title": "Rah Bia", "artist": "Ali Yasini"},
 "gm1242": {"title": "Depress", "artist": "Morteza Ashrafi"},
 "gm1241": {"title": "Kheyli Mamnoon", "artist": "Afshin Azari"},
 "gm1240": {"title": "Enferadi", "artist": "Hamid Hiraad"},
 "gm1239": {"title": "Doroughe", "artist": "Mehdi Ahmadvand"},
 "gm1238": {"title": "Gerdab", "artist": "Ehsan Khajeh Amiri"},
 "gm1237": {"title": "Kook-e Halam", "artist": "Sina Derakhshandeh"},
 "gm1235": {"title": "Divoone Man", "artist": "Macan Band"},
 "gm1234": {"title": "Molaghati", "artist": "Rastaak"},
 "gm1233": {"title": "Kooch", "artist": "Hamid Hami"},
 "gm1232": {"title": "Divar", "artist": "Farzad Farrokh"},
 "gm1231": {"title": "Leyli Bi Eshgh", "artist": "Hoorosh Band"},
 "gm1230": {"title": "Lanati", "artist": "Farzad Farzin"},
 "gm1229": {"title": "Kooh", "artist": "Siamak Abbasi"},
 "gm1228": {"title": "Zadi Par", "artist": "Masih & Arash"},
 "gm1227": {"title": "Tavalod", "artist": "Ashvan"},
 "gm1226": {"title": "Amoo Zanjir Baf", "artist": "Mohsen Chavoshi"},
 "gm1224": {"title": "Banooye Moo Boland", "artist": "Valayar"},
 "gm1223": {"title": "Oomadi Pisham", "artist": "Milad Babaei"},
 "gm1222": {"title": "Nasihat", "artist": "Aref"},
 "gm1221": {"title": "Khastam", "artist": "Sahar"},
 "gm1220": {"title": "Begoo Ke Yadete", "artist": "Pouya Bayati"},
 "gm1219": {"title": "Khandehamo Doost Dasht", "artist": "Ali Yasini"},
 "gm1218": {"title": "Doorit Adat Mishe", "artist": "Mehdi Jahani"},
 "gm1216": {"title": "Dard-e Del", "artist": "Mohsen Ebrahimzadeh"},
 "gm1215": {"title": "Paryzad", "artist": "Babak Jahanbakhsh"},
 "gm1214": {"title": "Nime Jan", "artist": "Hamid Hiraad"},
 "gm1213": {"title": "To Bi Man", "artist": "Shadmehr Aghili"},
 "gm1211": {"title": "Delbarito Kamtaresh Kon", "artist": "Shahab Mozaffari"},
 "gm1210": {"title": "Havvaye Man", "artist": "Babak Jahanbakhsh"},
 "gm1208": {"title": "Sedaye Baroon", "artist": "Amirabbas Golab"},
 "gm1207": {"title": "Baad Az To", "artist": "Masih & Arash"},
 "gm1204": {"title": "Ghol", "artist": "Siavash Ghomayshi"},
 "gm1203": {"title": "Nazdikaye Paeez", "artist": "Sina Shabankhani"},
 "gm1202": {"title": "Monzavi", "artist": "Rastaak"},
 "gm1200": {"title": "Ravani", "artist": "Amin Ghobad"},
 "gm1199": {"title": "Eshgh", "artist": "Siamak Abbasi"},
 "gm1198": {"title": "Ye Lahze Negam Kon", "artist": "Macan Band"},
 "gm1197": {"title": "Daram Vasat", "artist": "Morteza Ashrafi"},
 "gm1195": {"title": "Namoond o Raft", "artist": "Emo Band"},
 "gm1194": {"title": "Baad-e To", "artist": "Ali Yasini"},
 "gm1193": {"title": "Shookhiye Mage", "artist": "Hamid Hiraad"},
 "gm1192": {"title": "Sarnevesht", "artist": "Shadmehr Aghili"},
 "gm1191": {"title": "Etefaghi Didamet", "artist": "Alireza Talischi"},
 "gm1190": {"title": "Aroome Del", "artist": "Masih & Arash"},
 "gm1189": {"title": "Ay Eshgham", "artist": "Mansour"},
 "gm1188": {"title": "Khalie Jaye To", "artist": "Hoorosh Band"},
 "gm1187": {"title": "Agha Komak Kon", "artist": "Amir Tataloo"},
 "gm1186": {"title": "In Khiaboona", "artist": "Macan Band"},
 "gm1184": {"title": "Ye Fekri Kon Baram", "artist": "Hossein Tavakoli"},
 "gm1183": {"title": "Nazar Beram", "artist": "Ali Abdolmaleki"},
 "gm1182": {"title": "Chamedoon", "artist": "Rastaak"},
 "gm1181": {"title": "Nago Barmigardi", "artist": "Edi Attar"},
 "gm1179": {"title": "Cheshme To", "artist": "Mehdi Yarrahi"},
 "gm1177": {"title": "Sadas", "artist": "Amirabbas Golab"},
 "gm1176": {"title": "Behtarin Etefagh", "artist": "Emo Band"},
 "gm1175": {"title": "Ghose Nakhor", "artist": "Moein Rahbar"},
 "gm1174": {"title": "Shomal", "artist": "Amin Rostami"},
 "gm1172": {"title": "Mazerat", "artist": "Shahab Mozaffari"},
 "gm1171": {"title": "Vay Dele Bighararam", "artist": "Behnam Bani"},
 "gm1169": {"title": "Paeez", "artist": "Amin Bani"},
 "gm1167": {"title": "Kar Dadi Dastam", "artist": "Puzzle Band"},
 "gm1166": {"title": "Ghalb-e Man", "artist": "Shadmehr Aghili"},
 "gm1165": {"title": "Baziche", "artist": "Macan Band"},
 "gm1164": {"title": "Ba To Aroomam", "artist": "Macan Band"},
 "gm1163": {"title": "Divoone Bazi", "artist": "Macan Band"},
 "gm1162": {"title": "Deli", "artist": "Alireza Talischi"},
 "gm1161": {"title": "Shik", "artist": "Macan Band"},
 "gm1160": {"title": "Asheghane", "artist": "Hamed Homayoun"},
 "gm1159": {"title": "Negah-e To", "artist": "Meysam Ebrahimi"},
 "gm1158": {"title": "Divoone", "artist": "Farzad Farzin"},
 "gm1157": {"title": "Leylaye Man Koo", "artist": "Hamid Hami"},
 "gm1156": {"title": "Akharin Baroon", "artist": "Mehdi Babadoost"},
 "gm1154": {"title": "Gerye Nakon", "artist": "Hamed Mahzarnia"},
 "gm1152": {"title": "To Ke Hassasi", "artist": "Babak Jahanbakhsh & Reza Sadeghi"},
 "gm1151": {"title": "Bist o Yek Rooz Baad", "artist": "Mehdi Yarrahi"},
 "gm1150": {"title": "Ye Guitar", "artist": "Arash Ardfroushan"},
 "gm1149": {"title": "Midoonestam Miri", "artist": "Xaniar Khosravi"},
 "gm1148": {"title": "Jodaei", "artist": "Shahab Mozaffari"},
 "gm1147": {"title": "Del-e Divoone", "artist": "Farshid Adhami"},
 "gm1146": {"title": "Gisoo", "artist": "Fereydoun Asraei"},
 "gm1145": {"title": "Yeho Mizare Mire", "artist": "Ramin Bibak & Karoel"},
 "gm1144": {"title": "Noosh Daroo", "artist": "Ehsan Khajeh Amiri"},
 "gm1143": {"title": "Khoob Ya Bad", "artist": "Sina Shabankhani"},
 "gm1140": {"title": "Bi To", "artist": "Amir Azimi"},
 "gm1138": {"title": "Dobare Be Saram Zade", "artist": "Hamid Amini"},
 "gm1137": {"title": "Berim Darya", "artist": "Amirabbas Golab"},
 "gm1135": {"title": "Khoda Mano Bebin", "artist": "Farzad Farzin"},
 "gm1134": {"title": "To Fekretem Baz", "artist": "Alireza Mahdavi"},
 "gm1133": {"title": "To Divoone Boodi", "artist": "Ali Yasini"},
 "gm1132": {"title": "Delgiri", "artist": "Macan Band"},
 "gm1130": {"title": "Eshgh-e To Sedam", "artist": "Maziar Fallahi"},
 "gm1128": {"title": "Hamkhoone", "artist": "Hamid Amini"},
 "gm1127": {"title": "Bardasht Raft", "artist": "Mohsen Ebrahimzadeh"},
 "gm1126": {"title": "Har Ja Ke Bashi", "artist": "Emo Band"},
 "gm1125": {"title": "Ye Adam-e Jadid", "artist": "Reza Shiri"},
 "gm1124": {"title": "Mah-e Delam", "artist": "Hoorosh Band"},
 "gm1123": {"title": "Divoone Jan", "artist": "Babak Jahanbakhsh"},
 "gm1122": {"title": "Heyf 2", "artist": "Saman Jalili"},
 "gm1121": {"title": "Harfaye Tekrari", "artist": "Saman Jalili"},
 "gm1120": {"title": "Hemaghat", "artist": "Saman Jalili"},
 "gm1119": {"title": "Basame", "artist": "Behnam Bani"},
 "gmc0": {"title": "Ghatar", "artist": "Sina Parsian"},
 "gmc2": {"title": "Setareh", "artist": "Ramin Bibak"},
 "gmc11": {"title": "Azadi", "artist": "Saman Jalili"},
 "gmc14": {"title": "Baroon Nam Nam", "artist": "Mohammad Alizadeh"},
 "gmc15": {"title": "Tanhaterin", "artist": "Reza Sadeghi"},
 "gmc16": {"title": "Mah", "artist": "Sina Parsian"},
 "gmc17": {"title": "Adelaneh Nist", "artist": "Reza Bahram"},
 "gmc18": {"title": "Hamsayeh", "artist": "Sina Parsian"},
 "gmc19": {"title": "Navazesh", "artist": "Meysam Ebrahimi"},
 "gmc20": {"title": "Zibaye Cheshm Sefid", "artist": "Shahab Mozaffari"},
 "gmc21": {"title": "Baz Amadam", "artist": "Mohsen Chavoshi"},
 "gmc24": {"title": "Divoonegi", "artist": "Ramin Bibak"},
 "gmc26": {"title": "Holam Nakon", "artist": "Sina Shabankhani"},
 "gmc27": {"title": "Yar-e Roozaye Roshan", "artist": "Sara Naeini"},
 "gmc29": {"title": "Nafasam", "artist": "Babak Mafi"},
 "gmc31": {"title": "Khodahafez", "artist": "Mohammad Setayesh"},
 "gmc43": {"title": "Khat-e Khamoosh", "artist": "Reza Adeli"},
 "gmc46": {"title": "Khodam Khastam", "artist": "Roozbeh Bemani"},
 "gmc47": {"title": "Tamrin-e Tanhaei", "artist": "Roozbeh Bemani"},
 "gmc48": {"title": "Havaset Nist", "artist": "Sajjad Fallahi"},
 "gmc49": {"title": "Hagh Midam", "artist": "Ali Montazeri"},
 "gmc50": {"title": "Do Barabar", "artist": "Shahab Mozaffari"},
 "gmc52": {"title": "Mara Divaneh Kardi", "artist": "Hoorosh Band"},
 "gmc53": {"title": "Shelik", "artist": "Roozbeh Bemani"},
 "gmc56": {"title": "Khak", "artist": "Mehdi Yarrahi"},
 "gmc58": {"title": "Amir-e Kaenat", "artist": "Reza Sadeghi"},
 "gmc59": {"title": "Delkhoon", "artist": "Mohsen Chavoshi"},
 "gmc60": {"title": "Bavar-e Man", "artist": "Mohammad Esmaeili & Hossein Taghizadeh"},
 "gmc61": {"title": "Koor Boodam", "artist": "Ali Abdolmaleki"},
 "gmc66": {"title": "Maslakh", "artist": "Mohsen Chavoshi"},
 "gmc69": {"title": "Labkhandat", "artist": "Alireza Adib"},
 "gmc70": {"title": "Parvaz", "artist": "Farhan Sadeghi"},
 "gmc74": {"title": "Az Eshgh Begoo", "artist": "Reza Bahram"},
 "gmc75": {"title": "Man Divane Nistam", "artist": "Siamak Abbasi"},
 "gmc76": {"title": "Ashegh Shodan", "artist": "Mohsen Ebrahimzadeh"},
 "gmc78": {"title": "Atre Lanati", "artist": "Reza Adeli"},
 "gmc81": {"title": "Belalım", "artist": "Mahsun Kırmızıgül"},
 "gmc82": {"title": "Be To Hedie Mikonam", "artist": "Aref"},
 "gmc83": {"title": "Delpasand", "artist": "Farhan Sadeghi"},
 "gmc84": {"title": "Rabete", "artist": "Afshin Azari"},
 "gmc85": {"title": "Divoone", "artist": "Saman Jalili"},
 "gmc86": {"title": "Rasme Majnooni", "artist": "Farhan Sadeghi"},
 "gmc87": {"title": "Khuzestan", "artist": "Mohsen Chavoshi"},
 "gmc88": {"title": "Avaz Kardi", "artist": "Hoorosh Band"},
 "gmc89": {"title": "Ajab Jayi", "artist": "Googoosh"},
 "gmc90": {"title": "Senin İçin Değer", "artist": "Koray Avcı"},
 "gmc91": {"title": "Bache Ke Nistam", "artist": "Macan Band"},
 "gmc93": {"title": "Havasam Nist", "artist": "Babak Mafi"},
 "gmc97": {"title": "Nashod", "artist": "Amin Bani"},
 "gmc98": {"title": "Che Kardi", "artist": "Amin Bani"},
 "gmc99": {"title": "Vurulmusum", "artist": "Mustafa Ceceli, Cinare Melikzade"},
 "gmc100": {"title": "Atesle Oynama", "artist": "Erol Evgin ft Sila"},
 "gmc101": {"title": "Gul Bence", "artist": "Ilyas Yalcintas"},
 "gmc102": {"title": "Sehrin Yolu", "artist": "Ilyas Yalcintas"},
 "gmc103": {"title": "Gheysar", "artist": "Dariush"},
 "gmc104": {"title": "Yade To", "artist": "Mani Rahnama"},
 "gmc105": {"title": "Ye Eshtebah", "artist": "Hoorosh Band"},
 "gmc106": {"title": "Hesse Man", "artist": "Sina Shabankhani"},
 "gmc107": {"title": "Joon o Delam", "artist": "Meysam Ebrahimi"},
 "gmc108": {"title": "Man Ye Divonam", "artist": "Behnam Bani"},
 "gmc109": {"title": "Del-e Divooneh", "artist": "Ahmad Saeedi"},
 "gmc110": {"title": "Bebin Cheghadr Doost Daram", "artist": "Siamak Abbasi"},
 "gmc111": {"title": "Ahay Khabardar", "artist": "Homayoun Shajarian"},
 "gmc112": {"title": "Abr Mibarad", "artist": "Homayoun Shajarian"},
 "gmc113": {"title": "Khergheh", "artist": "Roozbeh Bemani"},
 "gmc114": {"title": "Gamoonam", "artist": "Reza Sadeghi"},
 "gmc115": {"title": "Mah-e Asal", "artist": "Masih & Arash"},
 "gmc116": {"title": "Mah-e Asal", "artist": "Behnam Bani"},
 "gmc117": {"title": "Baroon", "artist": "Saman Jalili"},
 "gmc118": {"title": "Mahi-ye Tang-e Delam", "artist": "Masoud Ebrahimkhani"},
 "gmc119": {"title": "Ghorour", "artist": "Payam Shiari"},
 "gmc120": {"title": "Asheghoune", "artist": "Payam Shiari"},
 "gmc121": {"title": "Sad Sal", "artist": "Behnam Bani"},
 "gmc122": {"title": "Akharin Roya", "artist": "Ali Zand Vakili"},
 "gmc123": {"title": "Yar-e Shirin", "artist": "Leila Forouhar"},
 "gmc124": {"title": "Minay-e Del", "artist": "Hayedeh"},
 "gmc126": {"title": "Sarnevesht", "artist": "Saheb Esmaeili"},
 "gmc127": {"title": "In Ghararemoun Naboud", "artist": "Hoorosh"},
 "gmc128": {"title": "Delshoureh", "artist": "Saheb Esmaeili"},
 "gmc129": {"title": "Narenj o Toranj", "artist": "Hamid Hami"},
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
,

 {
  "slug": "gm1268",
  "title": "میشی فداش",
  "artist": "محسن ابراهیم‌زاده",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "سخت",
  "poster": "posters/gm1268.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ میشی فداش از محسن ابراهیم‌زاده در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1268"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1268",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "کار دنیا رو باش تا که میشی فداش",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "چجوری آخه انقدر راحت",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "میذاره میره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "چی میخواستی چی شد همه بختا بیخود",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "تو میمونی تو خلسه‌ی نبود",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "حسشو حال و هواش",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "کار دنیارو باش تا که میشی فداش …",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "به این فکر میکنی که تو چی کم",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "گذاشتی براش",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "کار دنیارو باش میدونم که یواش …",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "یواش دلت براش داره تنگ میشه",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "حتی واسه صداش",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "دارو ندارم و دل بیچارم و … همه چیم وقف چشمای گیرات شد و",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "همه‌ی عمرم و کل وجودمو … همه‌ی خوبیام به چشمت ایراد شد و",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "کاشکی همه اتفاقای دنیا همه باب دل آدم بود …",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "کاشکی حداقل خدا بخواد اونکه رفته",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "برگرده زود",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دارو ندارم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دارو ندارم …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1266",
  "title": "کجا دنبالت بگردم",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1266.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کجا دنبالت بگردم از فرزاد فرزین در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1266"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1266",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "بیا از این به بعد با من مثه همیشه",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "تا کن … یکم",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "اخماتو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "وا کن منو",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "عشقت",
       "t": 0.0
      },
      {
       "chord": "G#",
       "text": "صدا کن",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "بیا ببین چجوری قلبمو آماده کردم …",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "گم بشی توی",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "نگاهم بیام",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "دنبالت",
       "t": 3.0
      },
      {
       "chord": "G#",
       "text": "بگردم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "کجا دنبالت بگردم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "دلم میخواد که",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "عاشقم شی کم کم",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "تورو ببینمو",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "دیوونه‌تر",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "شم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "کجا دنبالت بگردم من عاشقت شدم",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "همینه حرفم میبینمت",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "تورو تند و تند میزنه",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "قلبم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تا که میبینمت بند میاد همش زبونم …",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "من هنوز همونم",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "همون که عاشقت",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "میمونم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "یه روز میاد که خنده‌هات برام لالایی میشه …",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "چه شبایی که",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "این روزا برام",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "تداعی",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "میشه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "میبینمت دستو پامو گم میکنم انگار …",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "فقط یه بار",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "مال من شو بی",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "خواهش و اصرار",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "بیا بزار همین روزا بشه خاطره واسم …",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "کنار تو تو هر ثانیه",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "من خاطره",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "سازم",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «کجا دنبالت بگردم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "کجا دنبالت بگردم …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1265",
  "title": "من به جهنم",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1265.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ من به جهنم از فرزاد فرزین در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1265"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1265",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "این قلب از عشق تو",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "نابود من",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "این نفسای",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "بغض‌آلود من",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "دلتنگیای زود به",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "زود من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "سرگیجه‌های گیج هر روزم تو",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "خاطره‌های تلخ دیروزم تو",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "آتیشی که",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "توش میسوزم",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "تو",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "اصلا من به جهنم ولی این بارون نم نم …",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "دلش تنگ میشه مارو توی",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "این کوچه",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "نبینه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "اصلا من به جهنم ولی این بارون نم نم …",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "دلش میگیره",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "تورو با کسی",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "دیگه ببینه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "این زندگی بی‌اسم تو هی درده",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "هی فکر تو هی دوش آب سرده",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "عشقت منو دیدی",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "روانی",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "کرده",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چشم من از عشق تو حلق آویزه",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "بارون اشکام بعد تو میریزه",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "پاییز هی",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "پاییزه",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «اصلا من به جهنم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "اصلا من به جهنم …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1264",
  "title": "روزگار بدیه",
  "artist": "امیر عظیمی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1264.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ روزگار بدیه از امیر عظیمی در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1264"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1264",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "روزگار بدیه پشت",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "روزگار من …",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "روز روشنم",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "کجاس شب گریه‌دار",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "روزگار بدیه تو خودم غمگینم …",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "هر کجا",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "میگردم",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "خودمو",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "میبینم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "زندگی کن عشق من غصه",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "نخور روزا با",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "خوب و بدش",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "میگذره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "خونمون هر چی که باشه",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "آخرش از بیابون",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "خدا که",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "بهتره",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "که این جاده کجاست غصه کی تموم میشه …",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "روزا اینجوری بده",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "عمرمون حروم",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "میشه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "من به فکر بودنم تو فکر رفتنی …",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "من تورو میسازم",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "تو منو",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "میشکنی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "حالم خوش نیست زندگیم آشوبه …",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "سایه‌تو میبینم",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "باز همینم",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "خوبه",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «زندگی کن عشق من»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "زندگی کن عشق من …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1263",
  "title": "دل من",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1263.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دل من از فرزاد فرزین در گام Gm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1263"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1263",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "تو تو بگو از چیه که دل تو دلگیره …",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "که تورو داره از منه",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "عاشق میگیره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "تو برو اگه دلت منو نمیخوادو",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "ازم سیره",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "چی میدونی از شهری که بدون تو زندونه …",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "یا از این روزایی که بدون تو",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "داغونه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "دل من اگه نباشی میشه یه",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "ویرونه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دلم آروم نمیشه آخه چجوری میشه …",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "یکی رد شه از اونکه",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "همه‌ی",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "زندگیشه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دلم آروم نمیشه آخه بی من کجایی …",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "وای از غم دوری",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "وای از این",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "تنهایی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دل دله من دل بیچاره‌ی من تنهایی …",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "هنوزم تو انتظار روزیه که",
       "t": 18.0
      },
      {
       "chord": "Eb",
       "text": "بیایی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "منو ما تویی عشق ساده‌ی",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "رویایی",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "رفتی تو تا دنیامو بگیره دلتنگی …",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "میدونم تو هم داری با فاصله",
       "t": 24.0
      },
      {
       "chord": "Eb",
       "text": "میجنگی",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "مثل من تو هم دلت میگیره و هماهنگی با هر",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "آهنگی",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1262",
  "title": "شمال",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1262.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ شمال از فرزاد فرزین در گام Bbm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1262"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1262",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "بازم بارونه و این وقت سال هواشو کرده …",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "بازم یه عالمه",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "فکرو خیال",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "هواشو کردم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "دلم یجوری تنگشه نمیتونی بفهمی …",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "باید همین روزا برم",
       "t": 3.0
      },
      {
       "chord": "Ebm",
       "text": "شمال",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "هواشو کردم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "به من نگو تمام دنیام از این دقیقه درده",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "محاله من خودم ندونم",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "قراره",
       "t": 6.0
      },
      {
       "chord": "Gb",
       "text": "برنگرده",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "تمام آدما تو این شهر دلتنگیامو دیدن …",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "مگه میشه خودش ندونه",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "دلم هواشو",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "کرده",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "دلم هواشو",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "کرده",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نزدیک تو که میشم حسم پر از غروره …",
       "t": 15.0
      },
      {
       "chord": "Ebm",
       "text": "حالم یجوریه که",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "هرچی که باشه",
       "t": 15.0
      },
      {
       "chord": "Db",
       "text": "خوبه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "جوری که لحظه لحظه درگیرتم همیشه …",
       "t": 18.0
      },
      {
       "chord": "Ebm",
       "text": "صد سال دیگم این حس",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "بی تو باز",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "نمیشه",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «به من نگو تمام دنیام»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "به من نگو تمام دنیام …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1261",
  "title": "خنده‌های تو",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "سخت",
  "poster": "posters/gm1261.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خنده‌های تو از فرزاد فرزین در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1261"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1261",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "من همونی‌ام که تو هیچکسو جز اون یادت نیست …",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "اونی که تو این",
       "t": 0.0
      },
      {
       "chord": "Ebm",
       "text": "خیابونای خیس",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "پیشت",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "نیست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Db",
       "text": "من همونی‌ام که دوریش فکرتو درگیر کرده …",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "اونی که نیست ها کنه",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "دستاتو الان که",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "یخ",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "کرده",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "اونی که روز تولدت منتظری",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "برگرده",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "هر جایی بری باز تنهایی آخه",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "خنده‌های تو",
       "t": 9.0
      },
      {
       "chord": "Ebm",
       "text": "برای من",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "بود",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "با حسرت نگرانم واست کاش هنوز",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "دستای تو تو",
       "t": 12.0
      },
      {
       "chord": "Db",
       "text": "دست من",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "بود",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "میاد اون روزی که عکست از تو چشام میریزه …",
       "t": 15.0
      },
      {
       "chord": "Gb",
       "text": "به خودم میام و",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "میبینم نیستی و",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "پاییزه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "میاد اون روزی که همو چندساله ندیدیم …",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "خودمونو واسه ندیدن هم",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "نبخشیدیم",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «هر جایی بری باز تنهایی»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "هر جایی بری باز تنهایی …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1260",
  "title": "زندگی",
  "artist": "محمد علیزاده",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "سخت",
  "poster": "posters/gm1260.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ زندگی از محمد علیزاده در گام Fm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1260"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1260",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "زندگی زندگی منی تو …",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "زندگی زندگی",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "چرا نمیشه",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "بی تو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "جون و دل کی بودی بگو آخه چی بودی …",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "دل منو به این زودی بگو",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "چرا ازم ربودی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "دل بیچاره گیر افتاد عاشق تو شدم ای داد …",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "همیشه هواتو میخواد",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "اون دلی که",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "دادی به باد",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "آرامش من",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "باید بشه من",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "کاری بکنم بشه",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "تو بشی",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "دنیای",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "من",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "رویای منی دنیای منی اینقدر خواستنی",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "عشقم من تو شدم",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "یا تو",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "منی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نمیبینم هیشکیو آخه تورو دیگه دارمت …",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "معمولی نه ها تورو طور دیگه دارمت",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "آره جور دیگه",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "دارمت",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «آرامش من»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "آرامش من …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1259",
  "title": "دلت نخواد",
  "artist": "گرشا رضایی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1259.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دلت نخواد از گرشا رضایی در گام G#m، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1259"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1259",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "دلت نخواد الان",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "همون جای",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "همیشگیمونم …",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "میخوام برم",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "میخوام که",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "گریم نگیره",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "نمی‌تونم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "دلت نخواد بارون",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "خوبی داره",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "میباره برام …",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "نه اینکه من",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "دلم بخواد اما",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "مث",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "دیوونه‌هام",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "جونم دیوونتم به جون دوتامون",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "تو نیستی و بارونه و",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "بارون بگو",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "فراموشم",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "نکردی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "ای جون خستم از این روزای ناآروم الان توام دلتنگی و",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "آروم من که",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "میمیرم",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "برنگردی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "دلم میخواد دلامونو بازم به دریا بزنیم …",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "بدون دلواپسی از",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "این آدما دل",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "بکنیم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "با کلی آهنگ قدیمی باز بریم یه سفرو …",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "هزار بار بهت بگم که",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "هرگز از پیشم",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "نرو",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «جونم دیوونتم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "جونم دیوونتم …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1256",
  "title": "یه خواهش",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1256.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یه خواهش از فرزاد فرزین در گام Em، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1256"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1256",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "با چشایی که تو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "داری کل",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "زیبایی دنیا رو نمیخوای",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "با موهایی که",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "تو داری موج",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "خوش رقصی",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "دریارو نمیخوای",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "باد",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "مست تو",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "موهات غرق",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "رویات",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "یه خواهش",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "دیگه موهاتو نبافش",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "دلم لک زده",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "واسه پیچ و تابش",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "یه دریا پس",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "موهای رهاته",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "یه خرمن تو مسیر",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "شونه هاته",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "یه خواهش",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "دیگه موهاتو نبافش",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دلم لک زده",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "واسه پیچ و تابش",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "یه دریا",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "پس موهای",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "رهاته",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "یه خرمن تو",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "مسیر شونه هاته",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "میترسم از خودم از بس",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "عاشق شدم",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "دور تو گشتن",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "من برام",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "طوافه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "دریای خالیه این",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "چشما عالیه",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "پیش چشمای تو",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "کارم",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "اعترافه",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «یه خواهش»",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "یه خواهش …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1255",
  "title": "بهترین وقت",
  "artist": "سیامک عباسی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1255.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بهترین وقت از سیامک عباسی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1255"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1255",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "تنهام و از همه",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "دلسرد صدامو",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "بشنو و برگرد فاصله",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "دیوونه ترم کرد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "آخه تو خود",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "بهاری بیا تا",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "عشقو بیاری واسه تو",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "که نداره کاری",
       "t": 3.0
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
       "text": "حالا",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "بهترین",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "وقته واسه",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "اینکه دوباره",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "برگردی",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "هرگز",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "یادم نمیره",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "لحظه ای رو",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "که عاشقم",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "کردی",
       "t": 6.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار همخوان",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "حالا بهترین وقته …",
       "t": 9.0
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
       "text": "خسته",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "نشو از",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "دست دلی",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "که دل به تو",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "و عشق تو",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "بسته",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "بازم با تو",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "می سازم همه",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "پل هایی که بینمون",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "شکسته",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "وقتی",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "وسط",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "سختی دستمو",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "گرفتی راهمون",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "یکی شه",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "این غم",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "دوری مون از هم",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "نمیمونه",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "میگذره خاطره",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "میشه",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «حالا بهترین وقته»",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "حالا بهترین وقته …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1254",
  "title": "پیانیست",
  "artist": "رضا یزدانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "سخت",
  "poster": "posters/gm1254.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ پیانیست از رضا یزدانی در گام Dm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1254"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1254",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "رویا به رویا",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "زندگی کردم",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "تو خوابهای بی",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "سرانجامت",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "تا هر کجا بهم بگی",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "همراتم تا",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "هرکجا که بگی",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "میخوامت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "دنیا به غیر از",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "خنده های تو",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "حرفی نداره واسه ی",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "گفتن",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "سر به هوا که",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "میشی میفهمم",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "چرا هواپیماها",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "میوفتن",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "روزای سختی",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "پیش رومونه من",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "با تو اما",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "مرد این راهم",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "تو قاب",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "دوربینم بمون",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "امشب من عاشق",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "فیلم های",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "کوتاهم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "از پشت سر",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "چشم هاتو",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "میگیرم تا گرمی",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "دستامو بشناسی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "جز قلبی که",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "دور از تو",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "وایمیسته چی",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "مونده از این",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "مرد احساسی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "من بغضی ام",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "که با غم و",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "غصش تو موج",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "لبخند تو گم میشه",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "تو پشت",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "میز من نمیشینی",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "من کافه ایم که",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "پلمپ میشه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "تو شاید",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "آسون بگذری",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "اما من",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "ول کن این",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "ماجرا نیستم",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "با اینکه",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "موسیقی نمیدونم",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "با لمس",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "انگشتات",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "پیانیستم",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «رویا به رویا»",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "رویا به رویا زندگی کردم …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1253",
  "title": "عشق بچگی",
  "artist": "احمد صفایی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "D#m",
  "difficulty": "سخت",
  "poster": "posters/gm1253.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عشق بچگی از احمد صفایی در گام D#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1253"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1253",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "عاشق میشی تو",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "بچگی یه سنیه که",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "دل میدی",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "تموم دنیات میشه اون اولین عشق زندگیت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "یه طوری بی",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "تابش میشی که هرکی",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "هرچی بهش بگه",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "پشتش درای شاکی بشی واسه اینکه عاشقشی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "عاشق میشی تو بچگی یه حسی پر",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "از سادگی",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "حسی که دوست داری",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "همش هرجا",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "میری از اون بگی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "عاشق میشی تو بچگی عشقی که",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "تکرار نمیشه",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "حک میشه",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "کنج ذهن تو",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "هیچ موقع",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "انکار نمیشه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "وقتی که دست تو",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "دست با هم راه میرید",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "توی کوچه ها",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "تو فکر هردوتون اینه که ما سریم تو عاشقا",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "حضور اون برای تو",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "آرامش میده به شبات",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "اونم یه روز",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "نبینتت میگه که دلتنگه برات",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «عاشق میشی تو بچگی»",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "عاشق میشی تو بچگی …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1252",
  "title": "نفس",
  "artist": "رضا صادقی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1252.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نفس از رضا صادقی در گام Am، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1252"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1252",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "نفس نفسای",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "تو میدونه",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "بری عاشق",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "و دیوونه",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "میشم جون",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "نگات که",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "همه ی جهان",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "توشه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "نذار گم",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "بشم این گوشه",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "بگیر دستای",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "سردی که دستای",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "گرم تو دوباره",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "میپوشه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "من عاشقت شدم",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "ببین دوست دارم",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "همین کسی نمیاد دیگه",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "مثل تو روی زمین",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "من عاشقت شدم",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "چه زود دست خودم",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "نبود هر کاری کرده بودم",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "واسه عشق تو بود",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "مثل دیوونگیه",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "اسمش زندگیه",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "خوبه کنار",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "خودت",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "اونی که آسون",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "دل منو برده",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "عشقم نگاه",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "توئه",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «مثل دیوونگیه» (×۲ در برگه)",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "مثل دیوونگیه …",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «من عاشقت شدم»",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "من عاشقت شدم …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1251",
  "title": "میرم پی کارم",
  "artist": "علیرضا طلیسچی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1251.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ میرم پی کارم از علیرضا طلیسچی در گام Bm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1251"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1251",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "دروغات همه با من منه دیوونه",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "دیوونم واقعا که",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "پای توئه نامرد",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "میشینمو",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "میبارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "بعد تو دیگه شاید کسی نتونه جاتو",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "بگیره ولی اون",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "موقعی که باید",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "نبودی که",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "کنارم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "مهم نی بعدش اصلا نه نباشی بازم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "هستم ولی منه",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "دیوونه هنوز",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "واسه تو",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "دلواپسم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "یه دونه خدا دارم یه دل که موندم",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "کوش یه دونه تو که",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "این موقع ها حساب نمیکنم",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "روش",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "یه دونه دل تنها یه سایه که",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دیگه ندارم خودم",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "درستش میکنم میرم",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "پی کارم",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "میرم پی",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "کارم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "میرم پی اون حسی که توو تو گیر",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "نیاوردم تا تو بهم برسی",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "ندیدم اون روزو مردم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "دردم",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "اینه از",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "خودی خوردم",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "از خودی",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "خوردم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "از من بهتر زیاده تو که نمیدیشون از دست",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "ولی اون که هواتو داره",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "مراقب دل منم هست",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اون که درای قلبتو",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "رو من بست",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "مراقب",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "منم هست",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "مراقب منم",
       "t": 24.0
      },
      {
       "chord": "Bm",
       "text": "هست",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1249",
  "title": "حالم خرابه",
  "artist": "سون بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1249.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ حالم خرابه از گروه سون در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1249"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1249",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "یه کاری کن دلم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "آروم بگیره باز",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "طاقت بیار بمون",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دنیامون و بساز",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "فکرت داره من و",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "دیوونه",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "میکنه",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "ترس",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "نبودنت ولم",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "نمیکنه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "به این جدایی من",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "عادت نمیکنم",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "ازم نخواه برم",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "جرات نمیکنم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "خواستم ازت یه روز",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "دل بکنم",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "نشد",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "از عشقت تو",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "دلم یه ذره",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "کم نشد",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "عشق با تو",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "شده یه",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "دلخوشی تو",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "زندگیم من",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "بی تو حالم",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "خرابه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "حرفات و با گریه هات به من",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "میفهمونی این اشکات واسم",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "عذابه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "یه کاری کن",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "نزار همه",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "بگن دیوونه ام",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "دلتنگم",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "حالم",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "خرابه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "تا وقتی دلی نخوای",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "کنار من باشی",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "این خونه",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "انگار رو آبه",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "انگار رو",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "آبه",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "مگه دلم میاد بگم",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "دوست ندارم",
       "t": 24.0
      },
      {
       "chord": "D",
       "text": "ببینمت داری",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "میری به روت نیارم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اگه بهونه گیر",
       "t": 27.0
      },
      {
       "chord": "A",
       "text": "شدم دست خودم",
       "t": 27.0
      },
      {
       "chord": "G",
       "text": "نیست این همه",
       "t": 27.0
      },
      {
       "chord": "Em",
       "text": "من عاشقتم",
       "t": 27.0
      },
      {
       "chord": "A",
       "text": "این همه",
       "t": 27.0
      },
      {
       "chord": "G",
       "text": "کم",
       "t": 27.0
      },
      {
       "chord": "A",
       "text": "نیست",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دنیام عوض میشه",
       "t": 30.0
      },
      {
       "chord": "G",
       "text": "همه خوبیا",
       "t": 30.0
      },
      {
       "chord": "Em",
       "text": "بد میشه هر بار که ما",
       "t": 30.0
      },
      {
       "chord": "A",
       "text": "فاصله میگیریم",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "دیدی که نتونستم",
       "t": 33.0
      },
      {
       "chord": "F#m",
       "text": "دیدی که نمیتونی",
       "t": 33.0
      },
      {
       "chord": "Em",
       "text": "ما هر دو از این",
       "t": 33.0
      },
      {
       "chord": "F#",
       "text": "فاصله می",
       "t": 33.0
      },
      {
       "chord": "G",
       "text": "میریم",
       "t": 33.0
      },
      {
       "chord": "F#m",
       "text": "میمیریم",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1248",
  "title": "نرو",
  "artist": "گرشا رضایی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm1248.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نرو از گرشا رضایی در گام Bbm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1248"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1248",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "من از هوای بی تو",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "بیزارم به بودنت",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "یه عمر بیمارم ... بالاتر",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "از جونم عزیزه من",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "دوست دارم",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "دوست دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "بدونه تو میدونی",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "میمیرم من به هوای",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "تو گرفتارم ... تمومه",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "دنیای من این حرفه",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "دوست دارم",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "دوست دارم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نرو نرو دوباره",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "نشکن این شکسته رو",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "نذار",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "بگیر جاتو",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "غم نرو که عاشقت",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "بباره کم نرو",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "بمون بمون به",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "حرمت روزایه رفتمون",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "نذار بیفتم",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "از نفس",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "بمون منو نذار تو",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "این قفس بمون",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "نرو نرو",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نذار دلم بمیره بشکنه",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "بسوزه باز نذار که غم",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "بیاد دوباره باز بشینه جات",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "بشه واسم دلیله",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "گریه یاد",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "خنده هات یاد",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "خنده هات خنده هات",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «نرو نرو»",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "نرو نرو …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1243",
  "title": "راه بیا",
  "artist": "علی یاسینی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1243.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ راه بیا از علی یاسینی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1243"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1243",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "شدم مث خودت دیگه همه چی",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "تموم شد دیگه ...",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "نمیخوریم به هم دیگه مهم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "نیست دلم چی میگه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "میخواستی برم کی بیاد حیف",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "همه ی خوبام ...",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "هی میگفتی کوتاه بیا هی",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "میگفتی کوتاه بیا",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "از این دل ما چی میخوای",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "ببین میری و نمیای ...",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "یکمی با ما راه بیا",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "یکمی با ما راه بیا",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "خودتم نمیدونی ولی با",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "دل ما بد کردی ...",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "عکسامو مچاله نکن شاید",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "یه روزی برگردی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "روی حرفات پا گذاشتی",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "حواست نبود و منو جا",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "گذاشتی ... اصلا اومدی چرا",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "وقتی که فکر موندن نداشتی",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «از این دل ما چی میخوای»",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "از این دل ما چی میخوای …",
       "t": 15.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1242",
  "title": "دپرس",
  "artist": "مرتضی اشرفی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1242.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دپرس از مرتضی اشرفی در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1242"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1242",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "حیفه دلم دلت حاله دل",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "منو بد میکنه نمیفهمی چمه",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "قلبه مریضم این روزای بد لعنتی رو",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "داره رد میکنه، داره رد میکنه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "چم شده باز چرا هیچ جوری",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "نمیتونم من از فکرت درام",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "بدجوری رفت یه جوری که یادم رفته",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "الانم کجام بده حالو هوام",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "خوش باش عزیزم ولی",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "من اینجا دلتنگم ...",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "تنها نشستم دارم",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "با دردا میجنگم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "عیبی نداره روزای",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "خوب منم میرسه ...",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "هر کی میرسه میگه",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "این آدمه چقدر دپرسه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "چرا اینجوری شده دنیا شبا",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "تا صبح",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "خواب تو چشمام نمیاد",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "خوابه بی تو",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "واسه من کابوسه دله من",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "جز تو کسی رو نمیخواد",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "مثه ولگرد خیابونا راه",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "میرم تو",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "این خیابونا",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "ولی مقصدم",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "مشخص نیست خاطراتت",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "تک تکه میدونا",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «خوش باش عزیزم»",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "خوش باش عزیزم …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1241",
  "title": "خیلی ممنون",
  "artist": "افشین آذری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Eb",
  "difficulty": "متوسط",
  "poster": "posters/gm1241.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خیلی ممنون از افشین آذری در گام Eb، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1241"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1241",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Eb",
       "text": "تو که",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "تقصیری",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "نداری",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "من یکم",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "سادگی",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "کردم ... که",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "کنارت عاشقونه",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "موندم و",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "زندگی کردم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "من مقصرم که",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "با تو بی ریا",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "و ساده بودم ...",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "که تموم",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "زندگیمو به دروغات",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "داده بودم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "تو که تقصیری نداری",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "من خودم",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "پای تو موندم ...",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "کاش منم دل میشکستم کاش منم",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "دل میسوزوندم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "من بلد نبودم",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "عشقو این تقاص",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "سادگییمه ...",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "زخمی که زدی",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "به قلبم یادگار",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "عاشقیمه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "خیلی ممنون",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "واسه هر چی",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "که سر",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "دلم",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "آوردی ...",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "بازیمون دیگه",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "تموم شد من",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "شکست خوردم",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "تو بردی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "خیلی لطف کردی",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "عزیزم به تو",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "مدیونم همیشه ...",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "تو یادم دادی",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "به آدم نقطه ضعفش",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "سادگییشه",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «تو که تقصیری نداری»",
    "lines": [
     [
      {
       "chord": "Eb",
       "text": "تو که تقصیری نداری …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1240",
  "title": "انفرادی",
  "artist": "حمید هیراد",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1240.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ انفرادی از حمید هیراد در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1240"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1240",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "گر با دگران",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "سحر کنی وای",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "بر من ... از کوی",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دگر گذر کنی وای",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "بر من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "چه آشوبی",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "شوم هر دم",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "که دل میبری",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "از هر کس ...",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "چه جنجالی",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "به پا کردی تو در",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "این قلب",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "دلواپس",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "چه جنجالی به پا",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "کردی تو در این",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "قلب دلواپس",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "انفرادی شده سلول",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "به سلول",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "تنم ...",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "خود من در",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "خود من در",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "خود",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "من",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "زندانیست",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "انفرادی همه شب",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "من به",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "خیابون میزنم ...",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "خسته از",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "حال و هوایی",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "که به این",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "ویرانیست",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "از تو بگذشتم و",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "بگذاشتمت با دگران ...",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "رفتم از کوی تو اما عقب",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "سر نگران",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "ما گذشتیم",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "و گذشت",
       "t": 18.0
      },
      {
       "chord": "C#m",
       "text": "آنچه تو",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "با ما کردی ...",
       "t": 18.0
      },
      {
       "chord": "C#m",
       "text": "تو بمان",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "با دگران",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "وای به حال",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "دگران",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «انفرادی شده»",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "انفرادی شده …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1239",
  "title": "دروغه",
  "artist": "مهدی احمدوند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "متوسط",
  "poster": "posters/gm1239.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دروغه از مهدی احمدوند در گام Fm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1239"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1239",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "تو تو رودرواسی قول",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "دادی پشتم واستی",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "تو منو نمیخواستی",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "این یعنی اهانت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "من به تو دل بستم",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "چشم رو رفیقام",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "بستم چی دادی",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "آخر دستم این بارم خیانت",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "آره آره اینا",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "دروغه دست کی",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "تو موته حق من",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "این نبود جوابش چرا سکوته",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "دروغه عشقت",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "دروغه دستت",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "دیگه رو شد رفتنت",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "از قلبم از امشب شروع شد",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "میرسه آمارش",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "قهره با من",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "آرامش از شبی که",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "آرایش کردی برا اون",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "تو یهو دل کندی",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "اصلا با خودت",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "چندی آرزوی",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "خوشبختی دارم براتون",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «آره آره اینا دروغه»",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "آره آره اینا دروغه …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1238",
  "title": "گرداب",
  "artist": "احسان خواجه‌امیری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1238.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ گرداب از احسان خواجه امیری در گام Cm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1238"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1238",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "تو آمده‌ای",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "جان به لب من",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "برسانی",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "من پای تو",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "یک عمر",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "بمانم تو",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "نمانی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "من عشق به تو دادم",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "و عمری تو به من",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "درد",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "این عشق چرا",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "این همه بی‌رحم ترت",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "کرد",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "من خوب شدم عشق تو",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "پروانگی‌ام",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "بود",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "این خوب شدن",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "هدیه‌ی دیوانگی‌ام",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "بود",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "از آن نفسی که به دلم",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "عشق تو",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "کم شد",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "چرخیدن من",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "دور تو گرداب",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "خودم شد",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "با اینکه همه عمر مرا",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "کشت",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "خیالت",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "هر آنچه",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "گرفتی ز من و عشق",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "حلالت",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "سلو",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "—",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "—",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "—",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "—",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "—",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "—",
       "t": 15.0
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
       "text": "تو دورترین",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "ساحل قلب من",
       "t": 18.0
      },
      {
       "chord": "Eb",
       "text": "بی‌دل در",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "غربت پارو",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "زدن کشتی",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "در گل",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "از داغ بزرگی",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "که نگاهت",
       "t": 21.0
      },
      {
       "chord": "Eb",
       "text": "به دلم دوخت",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "یک شهر به",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "حال من دیوانه",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "دلش سوخت (×۲)",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «از آن نفسی که»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «از آن نفسی که...»",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1237",
  "title": "کوک حالم",
  "artist": "سینا درخشنده",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1237.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کوک حالم از سینا درخشنده در گام Bbm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1237"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1237",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "اینجوری که من آخه دلمو دادم برا تو",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "اینجوری دلم داره هی میکنه هواتو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "عاشقت شدم کسی ام نمیاد به جا تو",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "توی دل من آخه حک شد اون",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "چشاتو",
       "t": 3.0
      }
     ]
    ]
   },
   {
    "label": "همخوان (×۲ در برگه)",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "کوک کوکه حالم آخه عشقه تو دست و بالم",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "دل تو رو میخواد میگن شده خوش به حالم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "شوخی که ندارم عشق شوخی سرش نمیشه",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "جوری تورو میخوام هیشکی باورش",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "نمیشه",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "—",
       "t": 9.0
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
       "text": "بگه هر کی هر چی تو فقط دلبر منی",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "دستی دستی دیدی اومدی دلو ببری",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "خاصی واسم آخه میدونم",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "از همه سری",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «کوک کوکه حالم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «کوک کوکه حالم...»",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1235",
  "title": "دیوونه من",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1235.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دیوونه من از ماکان بند در گام Am، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1235"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1235",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "نمیبینی چجوری موندم تو تنهایی",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "نمیدونی دلم میگیره یه وقتایی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "یه وقتایی این بغضم بدجوری میگیره",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "همون وقتا که معلوم نیست تو",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "کجایی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "نمیتونی انکار کنی خوب بودنمو",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "باشه قبوله اصلا گوش بده به حرفم با تونمو",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "برو تو گوشت بدهکار نیست هیچوقت به حرفام",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "باشی نباشی دیگه فرقی نداره همون آدم",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "تنهام",
       "t": 9.0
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
       "text": "دیوونه من که عاشق شدم عاشق شدم دوباره",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "این بغض من کاری کرد شب و روز بارون بباره",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "دیوونه من که باعث شدم عشق بره از این خونه",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "اینجا فقط یه سلوله که یه دیوونه توش",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "زندونه",
       "t": 15.0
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
       "text": "دستم واست یه ذره نمک نداشت",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "بی‌معرفت شدی مث بچه رفتی بی من",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "چقدر تو این عشق کوتاه فقط شدی",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "واسه من یه سد",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "—",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دیوونه من که عاشق شدم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «دیوونه من که عاشق شدم...»",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1234",
  "title": "ملاقاتی",
  "artist": "رستاک",
  "genre": "فولک",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1234.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ ملاقاتی از رستاک در گام Bm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1234"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1234",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "اومدی سر بزنی بهم چی آوردی برام",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "بگو خنده‌هاتو آوردی که از غصه درام",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "رنگ موتو که عوض کردی غریبی میکنم",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "گم شدن اما بهم میگن همین دور و",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "ورام",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "بعد عمری اومدی بازم ملاقاتی من",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "تازه میشه زخمای قلب خیالاتی من",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اینو میگفتن بهم رفتی سفر یه جای دور",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "حالا اشکاتو آوردی واسه",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "سوغاتی من",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "همخوان (×۲ در برگه)",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "اومدی چی بگی با حال من چیکار داری",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "روسریت آبیه حتما با اون قرار داری",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "زندگیمو ازم گرفتی انتظار داری",
       "t": 24.0
      },
      {
       "chord": "D",
       "text": "چی رو یادم بره باشه یه نخ",
       "t": 24.0
      },
      {
       "chord": "F#",
       "text": "سیگار داری",
       "t": 24.0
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
       "text": "چرا گریه میکنی خوب چیه این کارا بگو",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "اینجا دلگیره به این تختا و دیوارا بگو",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "اینا حرف من دیوونه رو باور ندارن",
       "t": 33.0
      },
      {
       "chord": "D",
       "text": "عاشقم بود یه روزی به",
       "t": 33.0
      },
      {
       "chord": "F#",
       "text": "پرستارا بگو",
       "t": 33.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «اومدی چی بگی»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «اومدی چی بگی...»",
       "t": 36.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1233",
  "title": "کوچ",
  "artist": "حمید حامی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1233.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کوچ از حمید حامی در گام Em — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1233"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1233",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "تا کوچ",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "من به",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "تو چیزی",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "نمونده بود",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "وقتی",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "نگاه تو",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "از گریه",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "می‌سرود",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "با تو",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "چه ساده بود",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "هم‌آسمون",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "شدن وقتی که",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "آینه‌ها",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "شعله به",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "شب",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "زدند",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چیزی نمونده",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "بود تا خواب",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "رازقی تا",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "ناز نسترن",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "تا فصل",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "عاشقی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چیزی نمونده",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "بود با تو",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "یکی بشم",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "با تو رها از",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "این آواره",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "گریه شم",
       "t": 9.0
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
       "text": "من",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "مثل تو",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "هنوز باور",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "نمیکنم",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "روزی از",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "این قفس",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "هجرت",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "کنیم",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "بهم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "باید",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "سفر کنم",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "از پشت",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "پنجره",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "شاید نگاه",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "تو از",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "یاد من",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "بره",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "حرفی",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "نزن به من",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "از موج",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "و از نسیم",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "چیزی نمونده",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "بود تا",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "هم‌نفس",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "بشیم",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "—",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "چیزی نمونده",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "بود تا هم‌نفس",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "بشیم",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «من مثل تو هنوز»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «من مثل تو هنوز...»",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1232",
  "title": "دیوار",
  "artist": "فرزاد فرخ",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "سخت",
  "poster": "posters/gm1232.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دیوار از فرزاد فرخ در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1232"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1232",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "عاقبت تقدیر بین ما دو تا دیوار ساخت",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "از من آزرده‌دل دیوانه‌ی بیمار ساخت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "عاقبت عشقت مرا رسوای این دنیا کرد",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "دور شدم از چشم تو من ماندم و یک کوه",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "درد",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "خاطراتت میزند آتش به قلب و جان من",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "روح من را میبرد پیش تو ای مهربان من",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "من هنوزم میپرستم چشم زیبای تو را",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "عشق تو بر من جفا کرد بی‌وفا با من",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "چرا",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "من غرورم را شکستم تا من و تو ما شویم",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "از خودم هر بار گذشتم تا ز هم شیدا شویم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «من هنوزم میپرستم...»",
       "t": 15.0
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
       "text": "حال که از چشم تو و عشق تو من دور شدم",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "آنقدر محو تو بودم دگر کور شدم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "آن زمانی که نگاهت را به قلبم کاشتم",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "کاش میفهمیدی عاشقانه دوستت",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "داشتم",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "کاش میشد خاطراتت را فراموش کنم",
       "t": 24.0
      },
      {
       "chord": "Fm",
       "text": "آتش عشق تو را هر لحظه خاموش کنم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "آنقدر دیوانه‌وار دور تو میچرخیدم",
       "t": 27.0
      },
      {
       "chord": "Bbm",
       "text": "تازه فهمیدم چقدر بیهوده",
       "t": 27.0
      },
      {
       "chord": "Fm",
       "text": "میچرخیدم",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "بیهوده میچرخیدم بیهوده",
       "t": 30.0
      },
      {
       "chord": "Fm",
       "text": "میچرخیدم",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1231",
  "title": "لیلی بی عشق",
  "artist": "هوروش بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1231.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ لیلی بی عشق از هوروش بند در گام Em، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1231"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1231",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "باز امشب تنهام یاد اون خاطره‌ها افتادم",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "و اشکام بند نمیشه جای اون",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "خالیه تو دستام",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "پشت این دیوار شهر من با خودم",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "تنهام",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "امشب به جای من دست کی تو دستشه من",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "هر دفعه صد بار با خودم میگم که باز",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "شاید بشه تکرار بازم اون روزا بیان",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "اشکی نشن",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "چشمام",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "C",
       "text": "لیلی",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "بی‌عشق کجایی",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "تنهام آخه",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "به جونت وصله",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "نفس‌هام دنیای",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "بی‌تو یعنی که مریض و",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "تنهام",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "امشب دیوونم",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "بی‌تاب بی‌تاب",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "تو آسمونم",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "نمونده مهتاب",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "کجای قصه",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "گم شدی",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "افتادی از پا",
       "t": 15.0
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
       "text": "سر میکنم هر شب گلم با جای خالیت",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "ببین بوسه زدم به جای پات گلای قالی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "میخوام بگیری پر بیای بازم",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "کنارم از دار",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "دنیا مگه",
       "t": 21.0
      },
      {
       "chord": "C",
       "text": "جز تو کیو",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "دارم",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «لیلی بی‌عشق»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «لیلی بی‌عشق...»",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1230",
  "title": "لعنتی",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1230.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ لعنتی از فرزاد فرزین در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1230"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1230",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "بدون تو کجا",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "برم وقتی",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "با هم این",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "کوچه رو قدم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "زدیم دیگه",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "باید باور",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "کنم رفتنتو",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "تو نیستی و به هم زدیم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "مگه میشه یادم بره عشق از ذهن آدم بره",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "مگه میشه بدون تو تو این شبا",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "خوابم",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "بره",
       "t": 3.0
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
       "text": "لعنتی مگه",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "بهت بد کرده",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "بودم لعنتی من که",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "بهت وابسته بودم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "لعنتی الان کجایی لعنتی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "لعنتی مگه بهت بد کرده بودم لعنتی من",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "که بهت وابسته بودم لعنتی الان",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "چجوری راحتی",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Bb",
       "text": "هر کجا",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "نشستم از تو",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "میگفتم تو که",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "دنیامو بهم",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "ریختی",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "غریبه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "یه روز",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "سردی میاد",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "که مث من",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "میشکنه",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "دلت رو یه",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "آدم دیگه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "تو که احساس",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "منو باور",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "نکردی منی",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "که یه عمری",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "عاشق تو",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "بودم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "اون روزی",
       "t": 21.0
      },
      {
       "chord": "Bb",
       "text": "میفهمی از",
       "t": 21.0
      },
      {
       "chord": "C",
       "text": "مردم این",
       "t": 21.0
      },
      {
       "chord": "Bb",
       "text": "شهر من تو",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "زندگیت یه",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "اشتباه نبودم",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «لعنتی مگه بهت بد کرده»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «لعنتی مگه بهت بد کرده...»",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1229",
  "title": "کوه",
  "artist": "سیامک عباسی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1229.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کوه از سیامک عباسی در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1229"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1229",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "نگاه کن",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "برف جای تو",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "نشسته از اون",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "بیرون ببین",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "از پشت شیشه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "هوا انقدر سرده",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "توی خونه",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "درو که وا",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "بذاری گرم",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "میشه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "تو از رفتن",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "به من چیزی",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "نگفتی",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "نمی‌دونم",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "چرا محرم",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "نبودم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "بریدی",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "دوختی اما",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "عزیزم",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "عزیزم من",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "مگه آدم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "نبودم",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "—",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "—",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "—",
       "t": 9.0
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
       "text": "حالا من با چهار تا دیوار",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "و شب‌های",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "بیدار و پاکت",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "سیگار و",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "گریه تنها موندم",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "یه شب که",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "سردم بود",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "عکساتو سوزوندم",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "از همه جا موندم",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "وقتی رفتی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "دیگه از",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "آبروم چیزی",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "نمونده",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "همین ته",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "موندشم",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "باید",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "بریزی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "آهای کوهی",
       "t": 21.0
      },
      {
       "chord": "Bb",
       "text": "که پشت من",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "نموندی",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "تو روی",
       "t": 21.0
      },
      {
       "chord": "C",
       "text": "دوشم باشی",
       "t": 21.0
      },
      {
       "chord": "F",
       "text": "عزیزی",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "—",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "—",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "C",
       "text": "ببین توو",
       "t": 24.0
      },
      {
       "chord": "Am",
       "text": "زندگیم انقد",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "دویدم دیگه",
       "t": 24.0
      },
      {
       "chord": "C",
       "text": "جون زمین",
       "t": 24.0
      },
      {
       "chord": "Am",
       "text": "خوردن",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "ندارم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "نه اینکه",
       "t": 27.0
      },
      {
       "chord": "Gm",
       "text": "زندگی جذاب",
       "t": 27.0
      },
      {
       "chord": "C",
       "text": "باشه فقط",
       "t": 27.0
      },
      {
       "chord": "Am",
       "text": "حوصله‌ی",
       "t": 27.0
      },
      {
       "chord": "Bb",
       "text": "مردن",
       "t": 27.0
      },
      {
       "chord": "C",
       "text": "ندارم",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "—",
       "t": 27.0
      },
      {
       "chord": "C",
       "text": "—",
       "t": 27.0
      },
      {
       "chord": "Bb",
       "text": "—",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1228",
  "title": "زدی پر",
  "artist": "مسیح و آرش",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "آسان",
  "poster": "posters/gm1228.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ زدی پر از مسیح و آرش در گام Am، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1228"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1228",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "زدی پر فکر میکردم با منه واقعا دلت ...",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "تو خواستی خاطرت راحت از یادم بره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "من هنوز قلبم نمیشه باورش ...",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "یادگاریاتو از دم دارمش",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "بد اومد پشت هم خونه برام زندون شدش ...",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "من اونم اونکه پشت گریه‌هاش پنهون شده",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "من تموم خنده‌هامو جا گذاشتم ...",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "پس چرا دستات منو تنها گذاشت رفت",
       "t": 9.0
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
       "text": "رفتن تو این آدمو راحت عوض کرد ...",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "تو بین راه یهو دلت چیو هوس کرد",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "لبخند توام بعد تو با من طرف شد ...",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "این آخرا رفتارتو واقعا",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "عوض شد",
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
       "chord": "Am",
       "text": "چی مونده بود روی دلت که نگفتی میخواستی",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "نیش بد بزنی بهم رو عکسات هشتگ بزنی عشق دیگه از سرت",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "پریده",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "دیدی بازم آخر شدی غریبه",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "عوض شدم راحت تویی دلیلش",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "چی مونده بود ثابت کنم بهت که",
       "t": 24.0
      },
      {
       "chord": "Em",
       "text": "تورو عاشق کنمت",
       "t": 24.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «رفتن تو»",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "رفتن تو …",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1227",
  "title": "تولد",
  "artist": "اشوان",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "سخت",
  "poster": "posters/gm1227.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تولد از اشوان در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1227"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1227",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "B",
       "text": "شب تولد توئه همه‌ی آدما",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "دورت ... امشب خوشحالی مثله",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "قبل امشب",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "منو دیوونه",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "کرد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "شب تولد توئه تو که",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "همیشه زیبایی ...",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "من امشب جشن میگیرم",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "بدون تو",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "تنها",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "یی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "امشب تمومه دلخوشیم ازت",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "یه مشت خاطره‌ست ...",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "اونجا صدای سوت و دست",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "چقدر بین ما",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "فاصله",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "ست",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "E",
       "text": "تولدت مبارک با اینکه من نیستم ...",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "کنار عشق جدیدت",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "خوشحالیو نیست غم",
       "t": 9.0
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
       "text": "موقع فوت",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "کردن شمع",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دستشو",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "محکم بگیر ...",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "منم تا",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "صبح",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "گریه",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "میکنم یه",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "دل سیر",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "هنوز کیکت",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "روی میز",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "روشنه ...",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "هنوز",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "کادوت",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "همینجا",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "پیش",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "مه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "حالا شمعارو",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "فوت کن تا که",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "با هم خوش باشید ...",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "به فکر مردی",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "نباش که یک",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "شبه از هم",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "پاشید",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "قسم میدم خدارو که تورو",
       "t": 21.0
      },
      {
       "chord": "G#m",
       "text": "برگردونه ...",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "نمیدونی چه سرده",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "هوای این خونه",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "چقدر دورشم از اینجا تا",
       "t": 24.0
      },
      {
       "chord": "B",
       "text": "بخوره باد به سرم ...",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "چقدر دیوونه شم",
       "t": 24.0
      },
      {
       "chord": "B",
       "text": "گریه کنم داد",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "بزنم",
       "t": 24.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «تولدت مبارک»",
    "lines": [
     [
      {
       "chord": "E",
       "text": "تولدت مبارک …",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1226",
  "title": "عمو زنجیر باف",
  "artist": "محسن چاوشی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "D#m",
  "difficulty": "سخت",
  "poster": "posters/gm1226.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عمو زنجیر باف از محسن چاوشی در گام D#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1226"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1226",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "B",
       "text": "دیوونه کیه عاقل کیه",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "جونور کامل",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "کیه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "واسطه نیار به عزتت",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "خمارم ... حوصله‌ی",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "هیچ کسی رو ندارم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "کفر نمیگم سوال دارم",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "یک تریلی محال دارم ...",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "تازه داره حالیم",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "میشه چیکارم",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "میچرخم و",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "میچرخونم",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "سیارم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "تازه دیدم حرف حسابت",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "منم طلای",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "نابت منم ...",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "تازه دیدم که",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "دل دارم بستمش",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "راه دیدم",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "نرفته بود",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "رفتمش",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "جواب زنده بودنم مرگ نبود ...",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "مردن من مردن",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "یک برگ نبود",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "C#",
       "text": "اون همه افسانه و",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "افسون ولش ...",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "این دل پر",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "خون ولش",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "دلهره‌ی گم کردن گدار",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "مارون ولش تماشای",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "پرنده‌ها بالای کارون ولش",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "خیابونا سوت زدنا شب",
       "t": 18.0
      },
      {
       "chord": "D#m",
       "text": "بارون ولش",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دیوونه کیه»",
    "lines": [
     [
      {
       "chord": "B",
       "text": "دیوونه کیه عاقل کیه جونور کامل کیه …",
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
       "chord": "D#m",
       "text": "آوردی حیرونم",
       "t": 24.0
      },
      {
       "chord": "F#",
       "text": "کنی که چی",
       "t": 24.0
      },
      {
       "chord": "G#",
       "text": "بشه نه",
       "t": 24.0
      },
      {
       "chord": "G#m",
       "text": "والله ...",
       "t": 24.0
      },
      {
       "chord": "D#m",
       "text": "مات و پریشونم",
       "t": 24.0
      },
      {
       "chord": "F#",
       "text": "کنی که چی",
       "t": 24.0
      },
      {
       "chord": "G#",
       "text": "بشه نه",
       "t": 24.0
      },
      {
       "chord": "G#m",
       "text": "بالله",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "پریشونت نبودم من",
       "t": 27.0
      },
      {
       "chord": "C#",
       "text": "حیرونت",
       "t": 27.0
      },
      {
       "chord": "D#m",
       "text": "نبودم",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1224",
  "title": "بانوی مو بلند",
  "artist": "والایار",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1224.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بانوی مو بلند از والایار در گام Gm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1224"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1224",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "موهاتو وا نکن",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "بانوی مو بلند",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "باد عاشقت میشه",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "آهسته‌تر بخند",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "شهر من این شبا",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "تو فکر سرقت",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "واسه گرفتنت دنبال",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "فرصت",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "سهم من از هوات",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "چند قطره بارونه",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "چیزی مثه یه",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "دست دست دوتا",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "مونه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "از خاطراتمون من رو",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "جدا نکن کنار",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "پنجره موهاتو",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "وا",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "نکن",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "…",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "…",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «موهاتو وا نکن»",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "موهاتو وا نکن …",
       "t": 12.0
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
       "text": "پاییز من تویی",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "پاییز تو منم",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "باشی من از",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "خودم حرفی",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "نمیزنم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "تو کوچه‌های من",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "آروم قدم بزن",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "بارون و برگ و",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "عشق با تو شروع",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "شدن",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "…",
       "t": 18.0
      },
      {
       "chord": "Eb",
       "text": "…",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «موهاتو وا نکن»",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "موهاتو وا نکن …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1223",
  "title": "اومدی پیشم",
  "artist": "میلاد بابایی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1223.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ اومدی پیشم از میلاد بابایی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1223"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1223",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "اومدی پیشم محو",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "تو میشم حالا",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "با دستای من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "آرومی ... منو",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "بی‌خوابی خیلی",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "جذابی من بمیرم",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "تو انقدر",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "خانومی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "حس تو چشام",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "بهت بیماره",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "یه جوری که از",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "همه بیزاره ...",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "انقده مهم",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "شدی واسم",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "که همه چی",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "بهت بستگی",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "داره",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "…",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "همه میگن تو",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "زیادشی نمیشه",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "که واسه من",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "تو عادی شی ...",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "اگه دستات",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "برای من",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "باشه همین",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "روزا عاشق",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "من میشی",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "…",
       "t": 6.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «اومدی پیشم»",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "اومدی پیشم …",
       "t": 9.0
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
       "text": "دیگه با تو",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "خوشبختی نزدیکه",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "با خودم بدم",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "نباشی که ...",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "اما میدونی",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "واسه من اینجا",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "تو باشی همه",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "چی رومانتیکه",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "…",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "…",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «همه میگن تو زیادشی»",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "همه میگن تو زیادشی …",
       "t": 15.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1222",
  "title": "نصیحت",
  "artist": "عارف",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "متوسط",
  "poster": "posters/gm1222.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نصیحت از عارف در گام Fm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1222"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1222",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "C",
       "text": "بزار تنها باشم",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "تنها بمیرم ...",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "دیگه از درد و",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "غم آروم",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "بگیرم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "برم پیدا کنم یه",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "جای خلوت ... بشینم",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "اشک بریزم تا",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "قیامت",
       "t": 3.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "Eb",
       "text": "برو ای دل",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "بخواب که وقت",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "خوابه ... سلام تو",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "همیشه",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "بی",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "جوابه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "به تو بی دست و",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "پا از من",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "نصیحت ... اگه",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "عاشق بشی",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "خونت",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "خرابه",
       "t": 9.0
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
       "text": "چرا ای دل تو",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "اینقدر سر به",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "زیری ... به دام",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "این و اون هر",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "دم",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "اسیری",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "چرا گول",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "میخوری با یک",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "اشاره ... سحر",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "شد تو هنوز",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "چشمات",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "بیداره",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "…",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «برو ای دل بخواب»",
    "lines": [
     [
      {
       "chord": "Eb",
       "text": "برو ای دل بخواب …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1221",
  "title": "خستم",
  "artist": "سحر",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1221.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خستم از سحر در گام Gm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1221"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1221",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "بازم توی تاریکیه",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "شب توی این",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "خونه تنهام مثل",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "شب‌های قبل",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "واسم دیگه بیخوده حرفات",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "مثل تک تک",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "دردام ریختمشون ته",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "قبر",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "چقد این روزا دلت شلوغه",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "چقد سخته که ببینی",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "دروغه اونی که یه روز",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "بهت میگفت عشقم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "واسه من دیگه معنی نداره",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "عشقی که تهش غصه",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "بیاره بهتره دیگه",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "بیوفته از چشمم",
       "t": 9.0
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
       "text": "خستم من دیگه از",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "همه خستم من در",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "قلبمو بستم از",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "این به بعد تنهام",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "میرم یه جای دیگه که",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "شاید بتونم اونجا",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "راحت",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "کم کنم از",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "دردام",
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
       "chord": "Gm",
       "text": "بردار چمدونتو",
       "t": 18.0
      },
      {
       "chord": "Eb",
       "text": "بردار مثل هر",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "روز و هر بار",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "دل خسته برو",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "اونی که میگفت",
       "t": 21.0
      },
      {
       "chord": "Eb",
       "text": "تورو میخواد روی",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "همه‌ی دردات درو",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "بسته برو",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "انگاری این قانون دنیاست",
       "t": 24.0
      },
      {
       "chord": "F",
       "text": "اون که عاشقه همیشه",
       "t": 24.0
      },
      {
       "chord": "Eb",
       "text": "تنهاست عشق واقعی فقط",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "توی رویاست",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دل من با تو فاصله داره",
       "t": 27.0
      },
      {
       "chord": "F",
       "text": "دل تو با کی خاطره",
       "t": 27.0
      },
      {
       "chord": "Eb",
       "text": "داره میدونم دیگه تلخه",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "واست حرفام",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1220",
  "title": "بگو که یادته",
  "artist": "پویا بیاتی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1220.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بگو که یادته از پویا بیاتی در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1220"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1220",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "منو بگیر از این روزای در به در از این روزا از",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "این شبای بی‌ثمر",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "منو ببر به خاطرات",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "رفتمون روزایی که",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "تو جا گذاشتی",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "پشت سر",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "…",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "تو کوچه‌ها نمیشه بی تو پرسه زد خیابونا غریب و",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "غم گرفته‌ان",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "کجا برم چرا نمیرسم به تو",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "کجایی پس چرا",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "نمیرسی به",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "من",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "…",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "حالا که نیستم اشکاتو کی پاک کنه",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "کی عاشقونه مینویسه اسمتو",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "بدون من هزار سال دیگه‌ام",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "بدون کسی",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "نمیشکنه",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "طلسمتو",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "…",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چقدر حرف مونده و نمیشنوی چقدر راه مونده و",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "نمیکشم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "ببین کجای قصه پس زدی منو",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "محاله بی‌پناه",
       "t": 21.0
      },
      {
       "chord": "C",
       "text": "تر از این",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "بشم",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "…",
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
       "text": "غریبگی نکن دلم غریبه نیست همونه که برات ستاره",
       "t": 24.0
      },
      {
       "chord": "Bm",
       "text": "چیده بود",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "بگو که یادته بگو که یادته",
       "t": 27.0
      },
      {
       "chord": "Bm",
       "text": "همون که",
       "t": 27.0
      },
      {
       "chord": "C",
       "text": "گفتی از خدا",
       "t": 27.0
      },
      {
       "chord": "D",
       "text": "رسیده بود",
       "t": 27.0
      },
      {
       "chord": "Bm",
       "text": "…",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "تو شونه‌تو نمیسپری به هق‌هقم نه میگی عاشقی نه میگم",
       "t": 30.0
      },
      {
       "chord": "Bm",
       "text": "عاشقم",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "نه تو دیگه برام",
       "t": 33.0
      },
      {
       "chord": "Bm",
       "text": "اون عشق سابقی نه",
       "t": 33.0
      },
      {
       "chord": "C",
       "text": "من دیگه برات",
       "t": 33.0
      },
      {
       "chord": "D",
       "text": "گل شقایقم",
       "t": 33.0
      },
      {
       "chord": "Bm",
       "text": "…",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1219",
  "title": "خنده هامو دوست داشت",
  "artist": "علی یاسینی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "متوسط",
  "poster": "posters/gm1219.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خنده هامو دوست داشت از علی یاسینی در گام Bbm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1219"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1219",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "از وقتی نیست اینجا تاریکه روزاش ...",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "یه مشت یادگاری ازش موند جاش",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "میرم تو فکرشو و میخندم بی‌دلیل ...",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "یادش بخیر خنده‌هامو دوست داشت",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "یکی بگه اشتباه رفتم کجاشو ...",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "خودشو خواستم همیشه از خداشو",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "کی گفته رد نمیشه دیگه از اینورا ...",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "مگه میشه من که میشنوم",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "صداشو",
       "t": 9.0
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
       "text": "همیشه رفتی و به جات برگشتم",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "هی منو نذار تو امید برگشتنت",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "بعد تو دل بریدم از همه",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "هی نرو بیا پیر شم از",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "رفتنت",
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
       "chord": "Bbm",
       "text": "فکر نکن تو رو توبه این دلم کشتمو ...",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "این دیوونه که صد بار بهت میگفت نرو",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "بیخیال شو فراموش کردنت کار من نیست ...",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "تو که خوب میشناسی منه بی‌عرضه رو",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "ببخش منو اگه دیگه مال من نیستی ...",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "ببخش اگه منو یاد تو میندازه هر چیزی",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "میدونی آرزوم شده حتی تو رو از دور دیدنت ...",
       "t": 27.0
      },
      {
       "chord": "Fm",
       "text": "ببخش منو اگه هیچ وقت دیگه",
       "t": 27.0
      },
      {
       "chord": "F",
       "text": "نبخشیدمت",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1218",
  "title": "دوریت عادت میشه",
  "artist": "مهدی جهانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "سخت",
  "poster": "posters/gm1218.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دوریت عادت میشه از مهدی جهانی در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1218"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1218",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "یه روزی عشق من بودی",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "یه روزی زندگیت بودم ...",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "آخرین آرزوم این بود",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "تو فقط بم بگی خوبم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "تو فقط بم بگی خوبم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "الان تو این اتاق تنها",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "دل من تنگ تر از قبیله یاد قولایی که دادی",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "بدتر و بدترم کرده",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "دل من تنگ تر از قبیله",
       "t": 6.0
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
       "text": "دوریت عادت میشه برو",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "واقعا دیگه ... برو تا فراموش کنیم",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "همو با هم دیگه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "دوریت عادت میشه برو",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "واقعا دیگه (×۲)",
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
       "text": "با اینکه دوری از چشمات",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "واسه من آخر دنیاست ... تو که جدا بشی",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "قلبم قد یه آسمون تنهاست",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "واسه من آخر دنیاست",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "نمیدونم چرا الان اینجوری",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "بینمون دعواست ... دل من این طرف تنگه",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "دل تو اونطرف تنهاست",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "واسه من آخر دنیاست",
       "t": 24.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دوریت عادت میشه»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دوریت عادت میشه …",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1216",
  "title": "درد دل",
  "artist": "محسن ابراهیم‌زاده",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1216.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ درد دل از محسن ابراهیم‌زاده در گام G#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1216"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1216",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "یکی بیاد منو آروم کنه",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "به این دلم مفهوم کنه ...",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "تکلیف بی قراریمو",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "واسه من معلوم کنه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "دلم میخواد جار بزنم",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "اشکامو کنار بزنم ...",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "آخه دیوونم کرده",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "دله اینا درد دله",
       "t": 3.0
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
       "text": "هرکی تو دلم اومد",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "فرداش با دلم بد شد ...",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "از این دل بی قرار من",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "راحت رد شد (×۲)",
       "t": 6.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "به خیالت شرایط عادی دارم",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "نمیدونی چه حالت حادی دارم",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "توی دلم یه داد",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "بی دادی دارم",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دلم میخواد جار بزنم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دلم میخواد جار بزنم …",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1215",
  "title": "پریزاد",
  "artist": "بابک جهانبخش",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "سخت",
  "poster": "posters/gm1215.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ پریزاد از بابک جهانبخش در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1215"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1215",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "یک آن ای جان",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "کم نشدی در یادم ...",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "شادم زآن دم که",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "بی هوا دل دادم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "جان جانان",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "آه ای پریزاد من ...",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "عشقت عمریست رسیده",
       "t": 3.0
      },
      {
       "chord": "G#",
       "text": "به داد من",
       "t": 3.0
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
       "text": "زیبای دلخواه",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "ای خوب",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "همراه غرق",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "توست بود و",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "نبود من ...",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "جان به قربان",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "آن دو چشمان",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "مهربانت ای",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "وجود",
       "t": 6.0
      },
      {
       "chord": "G#",
       "text": "من",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تو پریزادی و",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "انگاری که",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "رویایی و چشمات",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "مینیاتوری ترین",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "تصویر",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "دنیای منه",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "تو مثل",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "خوابی و",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "ای کاش منو",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "دریابی",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "ودریابی بسازی",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "از شب",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "و روزی که",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "رویای منه",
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
       "chord": "C#m",
       "text": "یک آن در جان",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "غیر تورا ندیده ام",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "افتان خیزان به",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "دام تو رسیده ام",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "جان جانان",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "غرور خود شکسته ام",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "هر روز هر شب به",
       "t": 18.0
      },
      {
       "chord": "G#",
       "text": "پای تو نشسته ام",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «زیبای دلخواه»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "زیبای دلخواه …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1214",
  "title": "نیمه جان",
  "artist": "حمید هیراد",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "سخت",
  "poster": "posters/gm1214.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نیمه جان از حمید هیراد در گام Fm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1214"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1214",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "می نشینم با تو و دورت حصار میکشم /",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "ناز چشمان تو را بی اختیار میکشم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Db",
       "text": "مینشینی پیش مهتاب و",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "تو ناز میکنی /",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "کام این دیوانه را هر شب تو باز میکنی",
       "t": 3.0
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
       "text": "نیمه ی جانم ای نیمه ی جانم / چه حالی دارم امشب",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "روح و روانم آرام",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "جهانم / هواتو دارم",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "امشب",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "یارم ای یار یار",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "",
       "text": "یارم یار ای یار یار",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "جانم ای جان جان ای",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "یارم یار",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "ای یار یار",
       "t": 21.0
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
       "text": "از عشقت بند بند این دل",
       "t": 24.0
      },
      {
       "chord": "Db",
       "text": "دیوانه میلرزد /",
       "t": 24.0
      },
      {
       "chord": "Eb",
       "text": "خرابم میکنی",
       "t": 24.0
      },
      {
       "chord": "Cm",
       "text": "هر دم خرابی",
       "t": 24.0
      },
      {
       "chord": "Fm",
       "text": "با تو می ارزد",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "ندارم طاقت دل کندن",
       "t": 27.0
      },
      {
       "chord": "Db",
       "text": "از تو /",
       "t": 27.0
      },
      {
       "chord": "Eb",
       "text": "که هم جان",
       "t": 27.0
      },
      {
       "chord": "Cm",
       "text": "از تو دارم",
       "t": 27.0
      },
      {
       "chord": "Fm",
       "text": "هم تن از تو",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "آخه عاشق شده",
       "t": 30.0
      },
      {
       "chord": "Fm",
       "text": "این دل /",
       "t": 30.0
      },
      {
       "chord": "Bbm",
       "text": "پریشون شده",
       "t": 30.0
      },
      {
       "chord": "Fm",
       "text": "این دل",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "عاشق شده این دل /",
       "t": 33.0
      },
      {
       "chord": "Db",
       "text": "مست و",
       "t": 33.0
      },
      {
       "chord": "Eb",
       "text": "مجنون شده",
       "t": 33.0
      },
      {
       "chord": "Bbm",
       "text": "این دل",
       "t": 33.0
      },
      {
       "chord": "Cm",
       "text": "",
       "t": 33.0
      },
      {
       "chord": "Db",
       "text": "",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1213",
  "title": "تو بی من",
  "artist": "شادمهر عقیلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "سخت",
  "poster": "posters/gm1213.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تو بی من از شادمهر عقیلی در گام Am، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1213"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1213",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "من از آینده ی بی تو من از هر ثانیه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "بی تو میترسم ...",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "هنوز خیلی دوست دارم از اینکه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "اینو ندونی میترسم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "داری بی من کجا میری از اینکه تنها بمونی میترسم ...",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "میترسم",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "میترسم",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "میترسم",
       "t": 3.0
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
       "text": "برگرد عشقم تو بی من نمیتونی بمونی ...",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "هنوز اونقد تو رو میخوام",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "که ندارم دور",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "بمونی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "برگرد عشقم تو بی من نمیتونی بمونی ...",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "هنوز اونقد تو رو میخوام",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "که ندارم دور",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "بمونی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "برگرد عشقم ...",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "برگرد",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "عشقم",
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
       "chord": "Am",
       "text": "من از فردای این خونه از هرچی که",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "بینمونه میترسم ...",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "یه نشونه ست جای خالیت",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "از این نشونه میترسم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "من از این جای خالی که نباشی خالی میمونه میترسم ...",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "میترسم",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "میترسم",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "میترسم",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «برگرد عشقم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "برگرد عشقم …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1211",
  "title": "دلبریتو کمترش کن",
  "artist": "شهاب مظفری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1211.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دلبریتو کمترش کن از شهاب مظفری در گام G#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1211"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1211",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "چیکار میکنی اینجوری که",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "دیوونه میشم بیا",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "دلبریتو یکم کمترش",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "کن",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "دلم عاشقه بیشتر از این نذار",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "عاشقت شم داره میره قلبم",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "بیا باورش",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "کن",
       "t": 3.0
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
       "text": "حدی داره دل بردن واسه تو",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "مردن همه ی",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "عالم ای وای",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "چه بده",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "حالم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "دلم دیگه طاقت نداره",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "دلم بی قراره",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "داره کم میاره ...",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "دیگه خستم از",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "حالت چشم تو و",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "حالای باحال",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "نصف کاره (×۲)",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "میلرزونه این زلزله",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "قلبمو دین و",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "ایمونمو زندگیمو بهم",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "ریخته چشات",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "یه آدم توی زندگی",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "غیر اینکه کسی",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "مثل تو داشته باشه",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "مگه چیزی میخواد",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «حدی داره دل بردن»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "حدی داره دل بردن …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1210",
  "title": "حوای من",
  "artist": "بابک جهانبخش",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "A#m",
  "difficulty": "سخت",
  "poster": "posters/gm1210.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ حوای من از بابک جهانبخش در گام A#m — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1210"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1210",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "از عطر",
       "t": 0.0
      },
      {
       "chord": "A#m",
       "text": "تو",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "حوای من",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "تموم زندگیم",
       "t": 0.0
      },
      {
       "chord": "A#m",
       "text": "بره /",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "حسم",
       "t": 0.0
      },
      {
       "chord": "A#m",
       "text": "بهت",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "فراتر از",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "تصوره",
       "t": 0.0
      },
      {
       "chord": "A#m",
       "text": "تصوره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "جنگیدم با دنیا",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "جنگیدم سر کسی که",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "حقمه",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "که",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "حقمه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "حقمه به عشق تو",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "به عشق تو",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "بریدم از",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "بریدم از",
       "t": 6.0
      },
      {
       "chord": "A#m",
       "text": "همه",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "دنیا",
       "t": 9.0
      },
      {
       "chord": "A#m",
       "text": "",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "عوض شده برام",
       "t": 9.0
      },
      {
       "chord": "A#m",
       "text": "از",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "اون",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "شبی که دیدمت",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "بی خستگی یه عمره که",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "دارم",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "با عشق",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "ادامه",
       "t": 12.0
      },
      {
       "chord": "A#m",
       "text": "میدمت",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "تنها",
       "t": 15.0
      },
      {
       "chord": "A#m",
       "text": "",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "برای تو بسم",
       "t": 15.0
      },
      {
       "chord": "A#m",
       "text": "با عشق",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "شدی",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "همه کسم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "خوبم با تو خوبم به",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "خنده های",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "تو",
       "t": 18.0
      },
      {
       "chord": "A#m",
       "text": "قسم",
       "t": 18.0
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
       "text": "برای هم شدیم دنیا چیکاره بوده که",
       "t": 21.0
      },
      {
       "chord": "D#m",
       "text": "دلش نخواد",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "دلش نخواد",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "خدا کنه تا جون دارم اون روزی که تو",
       "t": 24.0
      },
      {
       "chord": "D#m",
       "text": "نیستی نیاد",
       "t": 24.0
      },
      {
       "chord": "B",
       "text": "نیستی نیاد",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "چه حال خوبیه حال هردومون /",
       "t": 27.0
      },
      {
       "chord": "B",
       "text": "فقط تا آخرش",
       "t": 27.0
      },
      {
       "chord": "D#m",
       "text": "همینجوری",
       "t": 27.0
      },
      {
       "chord": "B",
       "text": "بمون",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "چه حال خوبیه این که کنارمی /",
       "t": 30.0
      },
      {
       "chord": "B",
       "text": "دار و ندارتم",
       "t": 30.0
      },
      {
       "chord": "C#",
       "text": "دار و",
       "t": 30.0
      },
      {
       "chord": "G#m",
       "text": "ندارمی",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1208",
  "title": "صدای بارون",
  "artist": "امیرعباس گلاب",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1208.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ صدای بارون از امیرعباس گلاب در گام Em — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1208"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1208",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "صدای بارون",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "سرگردون",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "هنوز",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "تو",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "فکرم تو",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "فکرت",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "خانوم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "صدای بارون",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "من",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "سرگردون",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "(دارم",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "میمیرم",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "ولی",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "آروم",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "آروم) (×۲)",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "هوا سرده",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "جلو",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "سرابه",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "نرو تنها",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "نرو",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "نفس بی تو",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "برام عذابه نرو تنها نرو",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "خانوم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "در این دنیا",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "تک و",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "تنها شدم",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "گیاهی",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "در دل صحرا",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "دل صحرا",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "شدم",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "من",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چو مجنونی که از مردم",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "گریزد",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "شتابان",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "در پی",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "لیلا شدم",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "من",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1207",
  "title": "بعد از تو",
  "artist": "مسیح و آرش",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1207.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بعد از تو از مسیح و آرش در گام Bbm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1207"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1207",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "کنار هرکی میشینم تورو میبینم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "به کجای آسمون تو پر کشیدی من رو زمینم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "تو چه رنگی رو دلم زدی که",
       "t": 6.0
      },
      {
       "chord": "Ebm",
       "text": "هرجا میرم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "یه گوشه کز میکنم",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "زل میزنم رو درو دیوار",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "عکس تو",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "میبینم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "بعد",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "از",
       "t": 12.0
      },
      {
       "chord": "Bbm",
       "text": "تو",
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
       "chord": "Bbm",
       "text": "هرکی اومد دو سه روزی",
       "t": 15.0
      },
      {
       "chord": "Gb",
       "text": "تو دلم مهمون شد و",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "رفت",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "هوس برد",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "تورو",
       "t": 18.0
      },
      {
       "chord": "Gb",
       "text": "آخرم",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "منو دوباره",
       "t": 18.0
      },
      {
       "chord": "Gb",
       "text": "باز از پا",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "در آورد",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "بعد تو این دلم نشد دیگه مثل قبلنا",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "رفتن تو خیلی ساده کرده",
       "t": 24.0
      },
      {
       "chord": "Gb",
       "text": "بد عوض منو",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "آخه مگه این دل من این حرفا حالیشه",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "بعد از تو دیگه نتونست با",
       "t": 30.0
      },
      {
       "chord": "Gb",
       "text": "هیشکی قاطی شه",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1204",
  "title": "قول",
  "artist": "سیاوش قمیشی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1204.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ قول از سیاوش قمیشی در گام Bbm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1204"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1204",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "بهت قول میدم نبینی منو،",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "بهت قول میدم",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "سراغت نیام",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "بهت قول میدم عزیز دلم،",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "که چشمت نیوفته",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "دیگه توو چشام",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "که انقد اشکام عذابت نده،",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "دیگه قسمت",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "روزگارت نشم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "بهت قول میدم نمونم برم،",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "که یک لحظه هم",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "بی‌قرارت نشم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "یه بارم نیارم دیگه اسمتو،",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "با این بغضی که",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "توی گلوی منه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "قراره که خوشبخت باشی برو،",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "بهت قول میدم",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "دلم نشکنه",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F",
       "text": "بذار نامه هاتو",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "بهت پس بدم که",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "فکرت نمونه",
       "t": 18.0
      },
      {
       "chord": "Bbm",
       "text": "دیگه پیش من",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "که با نامه هات",
       "t": 21.0
      },
      {
       "chord": "F",
       "text": "خاطراتت رو هم بسوزونیشون",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "توی آتیش من",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "به چشمای من اعتنایی نکن،",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "به آهی که",
       "t": 24.0
      },
      {
       "chord": "F#",
       "text": "توی صدای منه",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F#",
       "text": "خداحافظی کن خداحافظی،",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "بهت قول میدم",
       "t": 27.0
      },
      {
       "chord": "Bbm",
       "text": "دلم نشکنه",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1203",
  "title": "نزدیکای پاییز",
  "artist": "سینا شعبانخانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1203.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نزدیکای پاییز از سینا شعبانخانی در گام Gm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1203"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1203",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "هیچ وقت با جای خالیت",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "سر نکردم ...",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "باور کن من هرگز",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "باور نکردم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "ای وای از این",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "عشقای طولانی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "تو گفتی رفتی اما من",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "ندیدم ... من هیچ",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "نشونی از رفتن",
       "t": 6.0
      },
      {
       "chord": "Eb",
       "text": "ندیدم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "تو هستی اصلا",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "این حرفا نیست",
       "t": 9.0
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
       "text": "وابستگی یه درد بی",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "درمونه ... من",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "درد دارم غیر از",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "تو کی میدونه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "درمونم کن آخه",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "فقط تو",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "میتونی",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "عزیز",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "دلم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "دل دل نکن دل دادم",
       "t": 18.0
      },
      {
       "chord": "Eb",
       "text": "به احساست ...",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "قربون اون قلب",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "پاک حساست",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "یک کلمه",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "بگو با من",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "میمونی",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "عزیز دلم",
       "t": 21.0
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
       "text": "هوای تو که",
       "t": 24.0
      },
      {
       "chord": "Eb",
       "text": "ابریه",
       "t": 24.0
      },
      {
       "chord": "F",
       "text": "میفهمم نزدیکای",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "پاییزه ...",
       "t": 24.0
      },
      {
       "chord": "Bb",
       "text": "کنارمی",
       "t": 24.0
      },
      {
       "chord": "Gm",
       "text": "کنارتم",
       "t": 24.0
      },
      {
       "chord": "Eb",
       "text": "دست خودم",
       "t": 24.0
      },
      {
       "chord": "F",
       "text": "نیست",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "قلبم",
       "t": 24.0
      },
      {
       "chord": "Bb",
       "text": "میریزه",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "تو تنهایی",
       "t": 27.0
      },
      {
       "chord": "Gm",
       "text": "منم تنها",
       "t": 27.0
      },
      {
       "chord": "Cm",
       "text": "یه فکری کن",
       "t": 27.0
      },
      {
       "chord": "Gm",
       "text": "به حال ما",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "فقط تو موندی",
       "t": 27.0
      },
      {
       "chord": "Gm",
       "text": "واسم از همه دنیا",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1202",
  "title": "منزوی",
  "artist": "رستاک",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1202.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ منزوی از رستاک در گام Am — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1202"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1202",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "خودمو دور کردم از چشمات",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "که بیوفته تبت از آغوشم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "از همون شب موهام سفید شد",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "و از همون شب سیاه می پوشم",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "از همون شب",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "ترک کردم هوای دختریو",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "که هواییم کرده بود چشاش",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "توی تب سوختم نفهمیدی",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "تب واگیر من مراقب باش",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "مراقب باش",
       "t": 9.0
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
       "text": "فک",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "کردی تمام",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "مشکل",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "تو توی",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "آغوش گرم حل",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "کردی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "نه عزیزم کدوم",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "آرامش منه",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "دیوونه رو بغل کردی",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "C",
       "text": "همه میگن که مردا",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "معمولا",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "زیر آواره غم",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "قوی میشن",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "بعضی از مردا",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "اما میشکنن",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "شکل شعرای",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "منزوی میشن",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "تو دل خونه نه",
       "t": 24.0
      },
      {
       "chord": "D",
       "text": "عزیز دلم",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "مردا تو راه",
       "t": 24.0
      },
      {
       "chord": "C",
       "text": "خونه میبارن",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "مثل ابرای سرد و",
       "t": 27.0
      },
      {
       "chord": "B",
       "text": "سنگینن که",
       "t": 27.0
      },
      {
       "chord": "Am",
       "text": "همیشه شبونه",
       "t": 27.0
      },
      {
       "chord": "B",
       "text": "میبارن",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1200",
  "title": "روانی",
  "artist": "امین قباد",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1200.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ روانی از امین قباد در گام Bbm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1200"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1200",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "یه شب خواب دیدم",
       "t": 0.0
      },
      {
       "chord": "Ebm",
       "text": "کنارم نبودی",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "...",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "تا از خواب پریدم",
       "t": 0.0
      },
      {
       "chord": "Bbm",
       "text": "کنارم",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "نبودی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "میگفتی تا آخر",
       "t": 3.0
      },
      {
       "chord": "Ebm",
       "text": "با همدیگه",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "باشیم ...",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "به آخر رسیدم",
       "t": 3.0
      },
      {
       "chord": "Bbm",
       "text": "کنارم",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "نبودی",
       "t": 3.0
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
       "text": "به",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "تو فکر",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "کردن",
       "t": 6.0
      },
      {
       "chord": "Gb",
       "text": "به کار کشنده",
       "t": 6.0
      },
      {
       "chord": "Gb",
       "text": "ست ...",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "به تو",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "فکر کردن",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "روانی کننده ست",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "به تو",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "فکر کردن",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "به کار",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "کشنده",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "ست",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "روانی",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "به تو فکر",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "کردن روانی",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "کننده ست",
       "t": 9.0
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
       "text": "دیگه زیر",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "بارون",
       "t": 12.0
      },
      {
       "chord": "Gb",
       "text": "به یادم",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "نیا ...",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "توی هر",
       "t": 12.0
      },
      {
       "chord": "Gb",
       "text": "خیابون",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "به یادم",
       "t": 12.0
      },
      {
       "chord": "Gb",
       "text": "نیا",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "حالم",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "خوب نیست",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "قسم",
       "t": 15.0
      },
      {
       "chord": "Gb",
       "text": "میدمت ...",
       "t": 15.0
      },
      {
       "chord": "Gb",
       "text": "واسه",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "خوبیامون به یادم",
       "t": 15.0
      },
      {
       "chord": "Bbm",
       "text": "نیا",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "به تو فکر",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "کردم که",
       "t": 18.0
      },
      {
       "chord": "Gb",
       "text": "پاییز",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "شد ...",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "چشام با",
       "t": 18.0
      },
      {
       "chord": "Gb",
       "text": "یه دریا",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "گلاویز",
       "t": 18.0
      },
      {
       "chord": "Gb",
       "text": "شد",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "به تو فکر",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "کردم که",
       "t": 21.0
      },
      {
       "chord": "D#m",
       "text": "بارون",
       "t": 21.0
      },
      {
       "chord": "Gb",
       "text": "گرفت ...",
       "t": 21.0
      },
      {
       "chord": "Gb",
       "text": "ازت پر",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "شدم گریه سر ریز",
       "t": 21.0
      },
      {
       "chord": "Bbm",
       "text": "شد",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1199",
  "title": "عشق",
  "artist": "سیامک عباسی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Fm",
  "difficulty": "سخت",
  "poster": "posters/gm1199.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عشق از سیامک عباسی در گام Fm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1199"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1199",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "با تو از تمومه جاده ها",
       "t": 0.0
      },
      {
       "chord": "A#m",
       "text": "میگذرم ...",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "با خودم",
       "t": 0.0
      },
      {
       "chord": "D#",
       "text": "تو رو به قصه ها",
       "t": 0.0
      },
      {
       "chord": "G#",
       "text": "میبرم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#",
       "text": "زندگیه آدما همش",
       "t": 3.0
      },
      {
       "chord": "A#m",
       "text": "یه خاطرست ... تو",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "تمومه خاطراته من",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "تویی و بس",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "وقتی میشه با تو لحظه رو",
       "t": 6.0
      },
      {
       "chord": "A#m",
       "text": "نفس کشید",
       "t": 6.0
      },
      {
       "chord": "G#",
       "text": "... باید از",
       "t": 6.0
      },
      {
       "chord": "D#",
       "text": "گذشته های دور",
       "t": 6.0
      },
      {
       "chord": "G#",
       "text": "دست کشید",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#",
       "text": "سرنوشتو با یه پاک من",
       "t": 9.0
      },
      {
       "chord": "A#m",
       "text": "رقم بزن ... من یه",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "جای تو",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "تو یه جای من قدم بزن",
       "t": 9.0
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
       "text": "عشق ما دو تا رو",
       "t": 12.0
      },
      {
       "chord": "D#",
       "text": "هم سفر کرده",
       "t": 12.0
      },
      {
       "chord": "G#",
       "text": "زندگی رو",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "ساده تر کرده",
       "t": 12.0
      },
      {
       "chord": "A#m",
       "text": "هم یه درده",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "هم یه",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "همدرده",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "عشق هم یه زخمه",
       "t": 15.0
      },
      {
       "chord": "D#",
       "text": "هم یه تسکینه",
       "t": 15.0
      },
      {
       "chord": "G#",
       "text": "گاهی شاده",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "گاهی غمگینه",
       "t": 15.0
      },
      {
       "chord": "A#m",
       "text": "تلخیاشم",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "حتی",
       "t": 15.0
      },
      {
       "chord": "A#m",
       "text": "شیرینه",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "",
       "t": 15.0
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
       "text": "من تو شبای گریه کردن",
       "t": 18.0
      },
      {
       "chord": "G#",
       "text": "قبل از این روزای روشن",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "خواب عشقو",
       "t": 18.0
      },
      {
       "chord": "A#m",
       "text": "دیده بودم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "تو دستمو محکم بگیر و",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "زنده کن این زندگی رو",
       "t": 21.0
      },
      {
       "chord": "A#m",
       "text": "تا بسازیم عشقو",
       "t": 21.0
      },
      {
       "chord": "D#",
       "text": "کم کم",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "",
       "t": 21.0
      },
      {
       "chord": "D#",
       "text": "",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "قطره ها",
       "t": 24.0
      },
      {
       "chord": "D#",
       "text": "وقتی به هم",
       "t": 24.0
      },
      {
       "chord": "C#",
       "text": "دل میبندن",
       "t": 24.0
      },
      {
       "chord": "Cm",
       "text": "دریا میشن",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "آدما",
       "t": 27.0
      },
      {
       "chord": "D#",
       "text": "وقتایی که",
       "t": 27.0
      },
      {
       "chord": "C#",
       "text": "عاشق میشن",
       "t": 27.0
      },
      {
       "chord": "Cm",
       "text": "زیبا میشن",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1198",
  "title": "یه لحظه نگام کن",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1198.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یه لحظه نگام کن از ماکان بند در گام Bbm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1198"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1198",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "جالب اینجاست",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "میگفتی تو",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "پیشم بمون",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "هیچ وقت نرو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "برگشت ورق",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "دل کندی و",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "نفهمیدم پس چرا",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "خواستی منو",
       "t": 3.0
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
       "text": "یه لحظه نگام کن",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "دل بده به این دیوونه یه خسته صدام کن",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "بگو رفتنت شوخیه",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "یه دروغ محضه دروغ محضه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نمیخواستم بری",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "وایسادم نگاهت کردمو سوختمو ساختم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "ولی بازم من بدون تو",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "آیندمو تکی ساختم",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «یه لحظه نگام کن»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "یه لحظه نگام کن …",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Gb",
       "text": "ولی بازم من بدونه تو",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "به این زندگی باختم",
       "t": 21.0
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
       "text": "همیشه حرفت هست",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "همش تو این خونه",
       "t": 24.0
      },
      {
       "chord": "Gb",
       "text": "دل من از دوریت",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "میگیره هی بهونه",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نمیشه پرتش کرد",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "ذهنمو دور از فکرت",
       "t": 27.0
      },
      {
       "chord": "Gb",
       "text": "نمیشه ردش کرد",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "که درگیرم با عشقت",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1197",
  "title": "دارم واست",
  "artist": "مرتضی اشرفی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1197.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دارم واست از مرتضی اشرفی در گام Gm — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1197"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1197",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "یه شبه شدم بد",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "عالم واست",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "اینجوری که",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "نمی مونه دارم واست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "یه شبه داری میری و",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "تنها میشم",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "تو که منو",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "دوسم داشتی تا دیشب",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "عشق یکی دیگه شدی",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "من دق کردم",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "تو خیالم دیگه",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "تو رو عاشق کردم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "ولی حالا رفتی و",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "تنها موندم",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "چی میکشم از",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "این دله واموندم",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "دلت از هر کی پر بود",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "سر",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "من خالی",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "کردی",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "خبردار شدی باختم",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "خوشحالی کردی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "باهات بد نبودم",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "دروغ بلد نبودم ببین",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "مشکله من اینه",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "که تو برنمیگردی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "یکی نبود یکی هست",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "دلمو بردی",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "از",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "قصد",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "نیستی",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "ببینی دلم",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "بعد تو از زندگی خستست",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "کاری از این دله",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "تنگ بر نمیاد",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "وقتی",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "شکستست",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1195",
  "title": "نموند و رفت",
  "artist": "امو بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1195.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نموند و رفت از امو بند در گام F#m — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1195"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1195",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "نموند و رفت تو روزای",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "سخت منو تنهام گذاشت",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "با خیال تخت",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چند روزه که حال من بده",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "به قلب عاشقم",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "خوشی نیومده",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "شکسته بازم بغض تو گلوم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "آخه یه چندتا عکسش",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "افتاده پهلوم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "رفت اونی که میگفت دوسم داره",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "همون که میگفت تنهام",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "نمیذاره",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "تنهام نمیذاره",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "تنهام نمیذاره..",
       "t": 12.0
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
       "text": "یه گوشه",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "از",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "اتاق میشینمو",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "همش یه خاطره میاد تو",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "ذهنم ازش",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "اون روز",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "آخرو",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "میاد به خاطرم",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "که داد",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "زدم نرو",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "بمون به خاطرم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "بمون به خاطرم..",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "با اینکه",
       "t": 24.0
      },
      {
       "chord": "Em",
       "text": "رفت با اینکه",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "تنهام گذاشت",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "تو",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "سختیا",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "دلم",
       "t": 24.0
      },
      {
       "chord": "D",
       "text": "میخواد دوباره",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "بهش بگم که",
       "t": 24.0
      },
      {
       "chord": "Em",
       "text": "برگرد بیا",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "برگرد بیا..",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "یادش میوفتمو",
       "t": 30.0
      },
      {
       "chord": "A",
       "text": "یه بغضی میگیره",
       "t": 30.0
      },
      {
       "chord": "Em",
       "text": "گلومو",
       "t": 30.0
      },
      {
       "chord": "F#m",
       "text": "خود به",
       "t": 30.0
      },
      {
       "chord": "G",
       "text": "خود",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "از یه جا به بعد میخواستم",
       "t": 33.0
      },
      {
       "chord": "F#m",
       "text": "هی فراموشش کنم نشد",
       "t": 33.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "همه بهم میگن",
       "t": 36.0
      },
      {
       "chord": "A",
       "text": "اون دیگه",
       "t": 36.0
      },
      {
       "chord": "G",
       "text": "رفته دل",
       "t": 36.0
      },
      {
       "chord": "Em",
       "text": "زده شده",
       "t": 36.0
      },
      {
       "chord": "F#m",
       "text": "ازت گریه",
       "t": 36.0
      },
      {
       "chord": "G",
       "text": "کن ولی",
       "t": 36.0
      },
      {
       "chord": "F#m",
       "text": "به فکر برگشتنش نباش فقط",
       "t": 36.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "به فکر",
       "t": 39.0
      },
      {
       "chord": "Bm",
       "text": "برگشتنش",
       "t": 39.0
      },
      {
       "chord": "Em",
       "text": "نباش فقط..",
       "t": 39.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1194",
  "title": "بعد تو",
  "artist": "علی یاسینی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bbm",
  "difficulty": "سخت",
  "poster": "posters/gm1194.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بعد تو از علی یاسینی در گام Bbm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1194"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1194",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bbm",
       "text": "پشت سر ما دارن",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "هر چی دلشون خواست میگن ...",
       "t": 0.0
      },
      {
       "chord": "Gb",
       "text": "یعنی بر نمیگردی این آدما",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "راست میگن",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "نمیدونم کجام",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "دنباله چی میرم",
       "t": 3.0
      },
      {
       "chord": "Gb",
       "text": "بگو از کی باید",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "سراغتو بگیرم",
       "t": 3.0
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
       "text": "منه ولگرد رو جمع کن از این کوچه ها",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "دارم له میشم تو فکر کن رو به رام ...",
       "t": 9.0
      },
      {
       "chord": "Gb",
       "text": "نذار این اشکا بمونه",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "روی گونه هام نذار",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «منه ولگرد رو...»",
       "t": 12.0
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
       "text": "بعد تو این شهر منو نمیخواد",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "هر چی میپوشم بهم نمیاد",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Ebm",
       "text": "من که پای همه چیه تو بودم",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "پای تمومه بچگیات",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bbm",
       "text": "دیگه بسه بیا",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "طاقت ندارم بگو چی",
       "t": 21.0
      },
      {
       "chord": "Gb",
       "text": "خواستی واست نذاشتم",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "بسه اینقد نامرد نباش",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «منه ولگرد رو...»",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1193",
  "title": "شوخیه مگه",
  "artist": "حمید هیراد",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "آسان",
  "poster": "posters/gm1193.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ شوخیه مگه از حمید هیراد در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1193"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1193",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "گر جان به جان من",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "کنی جان و جهان من تویی ...",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "سیر نمیشوم ز تو",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "تاب و توان من تویی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "نظری به حال ما کن",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "تا روم به سمت کویت ...",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "دیوانه تر از دلم",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "نیست تا شود اسیر رویت",
       "t": 3.0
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
       "text": "شوخی مگه",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "بذاری",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "بری",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "نمونی ...",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "تو یار منی",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "نشون به اون نشونی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "شوخی مگه",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "دلو",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "بزنی",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "به دریا ...",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "عاشقی",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "کنی پرسه",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "نزنی تو شب ها",
       "t": 9.0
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
       "text": "چه کنم وجود من",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "با دل تو ساز شد ...",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "همه دنیای من",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "آن دلبر طناز شد",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "تو که بی وفا نبودی",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "پر جور و جفا نبودی ...",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "تو همه وجود مایی",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "تو ز ما جدا نبودی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «شوخی مگه...»",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1192",
  "title": "سرنوشت",
  "artist": "شادمهر عقیلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1192.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ سرنوشت از شادمهر عقیلی در گام Em، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1192"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1192",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "خونه مون",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "میدون جنگ",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "نیست من به",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "خاطر تو",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "اینجام ... سر",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "چی باید",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "بجنگیم من",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "ازت چیزی نمیخوام",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "جز",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "یه عشق",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "که بین",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "ما هست هر",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "چی دوست",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "داری خراب",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "کن ... مثل",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "هرشب سرنوشت",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "هردوموننننن",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "انتخاب کن",
       "t": 3.0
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
       "text": "من ،",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "من که تسلیم",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "تو بودم از",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "چه جنگی زخم خوردی ...",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "با کی",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "میجنگی",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "عزیزم من",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "ببازم تو نبردی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "دستمو ،",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "دستمو بالا",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "گرفتم نه",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "واسه عقب نشینی ...",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "روبروت",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "آینه",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "گذاشتم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "زندگیمون",
       "t": 9.0
      },
      {
       "chord": "Adim7",
       "text": "ببینی",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "ببینی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "نه غریبه م",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "نه یه دشمن",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "نه تو",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "این خونه",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "اسیری ...",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "نمیخوام",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "کسی فدا شه",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "نمیخواد",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "سنگر",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "بگیری",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1191",
  "title": "اتفاقی دیدمت",
  "artist": "علیرضا طلیسچی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1191.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ اتفاقی دیدمت از علیرضا طلیسچی در گام Cm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1191"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1191",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "تو خلوتم پا",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "بذار بشکنم بذار با",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "فکرت",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "حس عاشقی",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "بمیره",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "توم تا دل بکنم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "باید",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "بگذره تا",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "یادم",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "بره مقصر",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "تموم لحظه های",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "بی کسیم",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "خود منم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "ببین زخممو هنوز",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "مونده جاش هنوز روی قلبم",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "از تو",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "یادگاریه",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "هوامو داشته باش",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "دلم",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "پیشته خوب",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "این نمیشه که",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "تو غرق زندگیتو",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "دلم هنوز تو",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "اشک و گریه",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "هاش",
       "t": 9.0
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
       "text": "بعد",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "چند",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "سال اتفاقی",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "دیدمت",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "انگار یکی",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "پاهامو",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "پابند",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "زد",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "با یه بچه رد شدی",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "که خیریه شد به من",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "یه لبخند",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "زد",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "اتفاقی دیدمش",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "چقدر شبیه تو",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "مثه ماهه",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "سهم من",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "سکوته و (ادامه",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "مسیر و این",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "راهه)",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "(۲",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "مرتبه)",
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
       "chord": "Cm",
       "text": "بی تو لحظه های من",
       "t": 24.0
      },
      {
       "chord": "Cm",
       "text": "نمیگذرن",
       "t": 24.0
      },
      {
       "chord": "Gm",
       "text": "ازم عطر",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "تو هنوز",
       "t": 24.0
      },
      {
       "chord": "Gm",
       "text": "مونده روی",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "پیرهنم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "خوب",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "ببین منو",
       "t": 27.0
      },
      {
       "chord": "Cm",
       "text": "وقتی",
       "t": 27.0
      },
      {
       "chord": "Fm",
       "text": "میشکنم",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "میشکنم ولی",
       "t": 27.0
      },
      {
       "chord": "Gm",
       "text": "یه لحظه دل",
       "t": 27.0
      },
      {
       "chord": "Cm",
       "text": "نمیکنم",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "بعد تو",
       "t": 30.0
      },
      {
       "chord": "Gm",
       "text": "نمیدونی",
       "t": 30.0
      },
      {
       "chord": "Ab",
       "text": "دلم",
       "t": 30.0
      },
      {
       "chord": "Cm",
       "text": "چه حالیه بارون",
       "t": 30.0
      },
      {
       "chord": "Ab",
       "text": "میاد و عطرش",
       "t": 30.0
      },
      {
       "chord": "Fm",
       "text": "",
       "t": 30.0
      },
      {
       "chord": "Gm",
       "text": "",
       "t": 30.0
      },
      {
       "chord": "Ab",
       "text": "",
       "t": 30.0
      },
      {
       "chord": "Gm",
       "text": "این حوالیه هوا",
       "t": 30.0
      },
      {
       "chord": "Cm",
       "text": "عالیه جات خالیه",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "تو چه",
       "t": 33.0
      },
      {
       "chord": "Ab",
       "text": "میدونی دلم",
       "t": 33.0
      },
      {
       "chord": "Gm",
       "text": "الان چه",
       "t": 33.0
      },
      {
       "chord": "Cm",
       "text": "حالیه",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1190",
  "title": "آروم دل",
  "artist": "مسیح و آرش",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1190.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ آروم دل از آرش و مسیح در گام Gm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1190"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1190",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "خیلی دلم تنگه گلای باغچه رو چیدم من",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "ببین چه قشنگه",
       "t": 0.0
      },
      {
       "chord": "Eb",
       "text": "لباس تو پوشیدم واست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "ببین چه خوش رنگه",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "بهم میاد با نه",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "بد نشدم من که",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "ببین چقدر آروم",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "بغضمو قورت میدم نمیاد از این چشا اشک که",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "آروم بغل کردم",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "عکسامونو بد نبودم من که",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "دلمو گم کردم اما باز خیلی دلم تنگه",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "آروم شدم سنگدل",
       "t": 12.0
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
       "text": "آروم به گل چه آسون نشست دلم ببین",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "آروم دل دیگه بی تو من لیم؟ به کی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "خانوم بگه",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "کی میتونه این دلو سر و سامون بده",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "",
       "text": "(بار دوم: آسمون توهم یکم به من بارون بده)",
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
       "chord": "Gm",
       "text": "آروم کشیدی اون ورو اسم تو مونده رو منو",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "خوب یادمه تو میرفتی",
       "t": 27.0
      },
      {
       "chord": "Eb",
       "text": "چشمام با گریه گفت نرو",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "اما میخوام بیای بازم خیلی دلم تنگه واست",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "آروم به گل نشست قلبم هنو کلی حرف دارم واست",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1189",
  "title": "آی عشقم",
  "artist": "منصور",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1189.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ آی عشقم از منصور در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1189"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1189",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "آی عشقم مگه",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "نمیدونی که تو همونی",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "که واسه قلبم آروم جونی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "آی عشقم",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "کاشکی بدونی که تو",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "میتونی به آرزوهام",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "منو برسونی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "آی",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "عشقم تو بیا",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "کنارم که بیقرارم",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "آروم ندارم ...",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "آی عشقم تنها",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "نذارم با تو",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "همیشه فصل بهارم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "خاطرت",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "جمع عزیزم خودم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "هواتو دارم ... اگه",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "باشی تو پیشم",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "من دیگه هیچ غمی ندارم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بودنت",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "در کنارم برام",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "مثل یه خوابه ... بذار",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "واضح تر بگم عشق",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "تو یک عشق نابه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «آی عشقم...»",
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
       "chord": "Dm",
       "text": "مگه میشه مگه داریم",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "تو کل دنیا کسی بتونه مثل تو باشه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "مگه میشه یه آدم",
       "t": 21.0
      },
      {
       "chord": "Bb",
       "text": "از عشق گاهی",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "شبیه دیوونه ها شه",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "تورو من از همین",
       "t": 24.0
      },
      {
       "chord": "C",
       "text": "دقیقه محاله دیگه تنها بذارم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "توی دنیا هیچ",
       "t": 27.0
      },
      {
       "chord": "Bb",
       "text": "آرزویی به جز",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "رسیدن به تو ندارم",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1188",
  "title": "خالیه جای تو",
  "artist": "هوروش بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1188.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خالیه جای تو از هوروش بند در گام Cm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1188"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1188",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "خالیه",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "جای تو بستم پر و",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "بال تو که نری",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "من دورت باشم بگردم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "تو دلت میخواست",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "بری گم شدی تو",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "این شبا از کجا",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "پیدات کنم کجا دنبالت بگردم",
       "t": 3.0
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
       "text": "(دیوونم کردی تو آخه چیو آتیش میزنی",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "هر چقدر دور میشی بازم تو بهم نزدیک تری",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "با تو آخه دیگه عقلم از توی این سر پرید",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "مثل باد و مثل بارون رفتی سریع) (۲ مرتبه)",
       "t": 9.0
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
       "text": "خالیه",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "جای تو پیشم من",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "میترسم تا ابد",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "طاقت نیارم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "عالیه اگه",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "تو باشی من",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "به این دوری",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "دیگه اصلا",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "عادت ندارم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "↻",
       "text": "↻ تکرار «دیوونم کردی...»",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1187",
  "title": "آقا کمک کن",
  "artist": "امیر تتلو",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1187.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ آقا کمک کن از امیر تتلو در گام Gm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1187"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1187",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "صدای تبل و",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "سنج و بوی",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "اسپند ...",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "همه یک",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "رنگن و چه",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "خوبه حسم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "همه چشم",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "انتظارن یه",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "نگاه کن ...",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "ببین با بوی هیئت",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "خو گرفتن",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "هنوزم کوچه",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "هامون تکیه",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "داره ...",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "تو نذری",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "هامونم هرکی",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "فکر کاره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "هنوزم عاشقت",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "خیلی",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "زیاده ...",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "فدات",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "زندگیم با یک",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "اشاره",
       "t": 9.0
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
       "text": "منم اشک چشام",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "خون دلم",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "آقا کمک کن ...",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "میخوام دردا از",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "این خونه برن",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "آقا کمک کن",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "منم محتاجم",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "و غرق",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "گناهم ...",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "میخوام به قول",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "مردونه بدم",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "آقا کمک",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "کن",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "آقا کمک کن",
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
       "chord": "Gm",
       "text": "من از این",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "زمزمه",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "غافل نمیشم ...",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "همون دیوونم و عاقل",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "نمیشم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "منم خب این",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "دلم",
       "t": 21.0
      },
      {
       "chord": "Fm",
       "text": "آروم نداره ...",
       "t": 21.0
      },
      {
       "chord": "Ab",
       "text": "مگه آدم بدا عاشق",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "نمیشن",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "منم دل",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "دارم و",
       "t": 24.0
      },
      {
       "chord": "Fm",
       "text": "دلشوره دارم ...",
       "t": 24.0
      },
      {
       "chord": "Ab",
       "text": "میدونم رو سیاهم دوره",
       "t": 24.0
      },
      {
       "chord": "Gm",
       "text": "راهم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "مگه بعد",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "خدا جز",
       "t": 27.0
      },
      {
       "chord": "Fm",
       "text": "تو کسی هست ...",
       "t": 27.0
      },
      {
       "chord": "Ab",
       "text": "به دستش باشه گره ی کور",
       "t": 27.0
      },
      {
       "chord": "Gm",
       "text": "کارم",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1186",
  "title": "این خیابونا",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1186.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ این خیابونا از ماکان بند در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1186"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1186",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "راه میوفتم تو",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "خیابون",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "هر جارو",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "میبینم ... یاد تو",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "میوفتم یاد قدم هات",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "راه میوفتم تو",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "خیابون",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "پر بغض",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "تو سینم ... یادته",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "میگفتم مال من غمات مال من",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "غمات",
       "t": 3.0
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
       "text": "این خیابونا",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "عطرتو دارن همیشه",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "عطرتو که کم نمیشه",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "عطرتو که کم نمیشه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "این خیابونا",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "منو که بی تو",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "میبینن",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "زیرپای من میشینن",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "تا رسیدن",
       "t": 9.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1184",
  "title": "یه فکری کن برام",
  "artist": "حسین توکلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "متوسط",
  "poster": "posters/gm1184.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یه فکری کن برام از حسین توکلی در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1184"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1184",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Fm",
       "text": "نیستی دنیای من یه جورایی شده مثله قفس ...",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "نمونده بی تو واسه من نفس نه راه پیش دارم نه پس",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "ناخوش احوالمو بی تو بریده دلم از همه ...",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "ماله منه هر چی انگار غمه هر چی بگم بازم کمه",
       "t": 3.0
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
       "text": "یه فکری کن برام یه کاری کن از فکرت درام ...",
       "t": 6.0
      },
      {
       "chord": "C#",
       "text": "نه تو رو نمیتونم نخوام",
       "t": 6.0
      },
      {
       "chord": "Bbm",
       "text": "میبینی چیکار کردی باهام",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "این درد سینه سوز",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "بدتر داره میشه",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "روز به روز ... ولی",
       "t": 9.0
      },
      {
       "chord": "Bbm",
       "text": "عاشقتم هنوز بگو که میای پیشم",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "یه روز",
       "t": 9.0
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
       "text": "خم شده قامتم کم شده طاقتم از",
       "t": 12.0
      },
      {
       "chord": "Cm",
       "text": "وقتی تو نیستی ...",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "مگه نمیگفتی از پا هم بیفتی",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "پشتم وایمیستی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "نیستی بیقرارم شبا رو بیدارم حتی",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "به زور قرص ...",
       "t": 15.0
      },
      {
       "chord": "Eb",
       "text": "من همین الانم جوری نگرانم",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "که نگو و نپرس",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «یه فکری کن برام»",
    "lines": [
     [
      {
       "chord": "",
       "text": "یه فکری کن برام …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1183",
  "title": "نذار برم",
  "artist": "علی عبدالمالکی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1183.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نذار برم از علی عبدالمالکی در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1183"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1183",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "تا دیر نشده",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "جلوی رامو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "بگیر نذار",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "برم نذار",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "برم ...",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "من عاشقتم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دستامو بگیر",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "نذار برم",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "نذار",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "برم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "هرجا بری",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "اسمم روته",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "دیوونه ...",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "خودت هیچی",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "دلت چطور",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "میتونه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "یکی دوتا",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "که نیست",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "خاطراتمون ...",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "یه روز میای",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "سراغم اینو",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "بدون",
       "t": 6.0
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
       "text": "منو از دست",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "نده",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "دلمو پس",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "نده ...",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "به خدا اگه",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "برم واسه",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "دوتاییمون",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "بده",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "منو دیوونه",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "نکن",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "بی کس و بی",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "خونه نکن ...",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دنیایی که",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "با تو ساختمو",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دیگه",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "ویرونه",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "نکن",
       "t": 12.0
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
       "text": "توی قلب من جاته پس",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "بگیر بشین سر جات ...",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "میدونی که قلبم جدیه آخه مگه",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "شوخی داره بات",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "پیش خودت نمیگی برم دلو",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "چطور جمعش کنم ...",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "غمی که توی دلمه آخه",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "چطور کمش",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "کنم",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «هرجا بری»",
    "lines": [
     [
      {
       "chord": "",
       "text": "هرجا بری اسمم روته دیوونه …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1182",
  "title": "چمدون",
  "artist": "رستاک",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1182.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ چمدون از رستاک در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1182"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1182",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "دست بردار ایندفعه نمیتونی",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "برگردی تو، ببین با زندگیم",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "چیکار کردی تو،",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "چجوری یادم بره",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "نامردی تو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دست بردار همه ی پلا رو",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "خراب کردی باز، تو که رفتنو",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "انتخاب کردی باز،",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "چجوری دلمو جواب",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "کردی باز",
       "t": 3.0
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
       "text": "چمدونتو که بازم",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "جمع کردی، دوباره اینجوری",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "نگاهم کردی،",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "به خدا بری نباید",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "برگردی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "وای همه ی پلارو",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "خراب کردی باز،",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "رو دلت زیادی",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "حساب کردی باز،",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "من دارم میمیرم و",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "خونسردی باز",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دست بردار»",
    "lines": [
     [
      {
       "chord": "",
       "text": "دست بردار …",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1181",
  "title": "نگو بر میگردی",
  "artist": "ادی عطار",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "سخت",
  "poster": "posters/gm1181.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نگو بر میگردی از ادی عطار در گام G#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1181"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1181",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "تو آسون زدی شکستی قلبی که یه روز",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "مرهمی بوده واست چقدر راحت",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "سریع گذاشتی رفتی تو",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "ندیدی بدی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "از منی که واسه تو حتی کمی",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "نذاشتم که تو دلت راه بد بری",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "میگی به همه تو که دورم زدی",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "فکر کن که تو دورم زدی",
       "t": 3.0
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
       "text": "نگو برمیگردی نه دیگه نیست واسه من",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "دردی فراموش شدی تو با هر",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "حرفی که زدی خراب شد همه چی",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "وقتی رفتی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "دیگه برنگرد که فرصتی",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "نداری واست بسه چرا",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "باید شب تر شه چشای من",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "به خاطرت",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند ۲",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "وقتی که رفت دلم شکست چشاشو",
       "t": 12.0
      },
      {
       "chord": "D#m",
       "text": "بست رو حسمو دست به هیچی",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "نزد خیلی ساده درد داد به",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "دنیای من",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "فکر نمیکردم که روز دور شه از من اون",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "زندگیم بود و تنها شدم یه چند وقت",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "الان نیستم تو فکرش بگید دور شه از من",
       "t": 18.0
      },
      {
       "chord": "D#",
       "text": "دور شه از من",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1179",
  "title": "چشم تو",
  "artist": "مهدی یراحی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "سخت",
  "poster": "posters/gm1179.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ چشم تو از مهدی یراحی در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1179"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1179",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "چقد موج موهات به دریا میاد",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "چقد با تو ساحل تماشاییه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "سرت رو گذاشتی روی شونمو",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "چقد حس این لحظه",
       "t": 3.0
      },
      {
       "chord": "G#",
       "text": "رویاییه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "موهاتو نبند و رها کن تو باد",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "موهات وقتی که بازه زیباتره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "کنارت پر از حس خوشبختیم",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "تو که باشی این زندگی",
       "t": 9.0
      },
      {
       "chord": "G#",
       "text": "بهتره",
       "t": 9.0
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
       "text": "چشم تو انگیزه ی",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "عاشق شدنو",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "به وجودم",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "داده ...",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "قلب من از",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دیدن زیباییات",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "به تپش",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "افتاده",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "E",
       "text": "مث خواب میمونه",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "این لحظه ها که",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "دستای تو توی",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "دست منه ...",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "چه احساس",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "نابی چه",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "آرامشی الان",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "وقت",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "دلبستنه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "E",
       "text": "غروب و",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "نگاه تو و",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "خنده هات منو",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "حال خوبی که دارم",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "باهات",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "تو گوشم بگو",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "هستی تا آخرش",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "تا من زندگیمو",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "بریزم به",
       "t": 21.0
      },
      {
       "chord": "G#",
       "text": "پات",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «چشم تو»",
    "lines": [
     [
      {
       "chord": "",
       "text": "چشم تو …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1177",
  "title": "سادس",
  "artist": "امیرعباس گلاب",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1177.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ سادس از امیرعباس گلاب در گام Bm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1177"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1177",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند ۱",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "سادست",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "عشق یه اتفاق",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "افتادست که",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دلم کم بابتش",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "نشکست اما",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "پیش اون بی",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "ارادست",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "سادست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دیدمت ای وای عقل از",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "سرم افتاد تب",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "تند نفسات آخر",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "شکستم داد",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "بودنم انگار رفتنو",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "یادت داد میریم",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "برو عزیزم هر چه",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "بادا باد",
       "t": 6.0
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
       "text": "حالا هی برو",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "حالا هی بگرد",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "تا یه جایی که",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "نشه کاری کرد ...",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "شاید دوریمون",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "راه چاره شد",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "شاید عاشقت یه",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "ستاره شد",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "درد ندیدنت",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "برام کم نبود",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "چه حیف عشق من",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "عاشقم نبود ...",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "تو تنهاییات",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "تو تنهاییام",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "خودت با خودت",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "منم با",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "خداااااا",
       "t": 12.0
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
       "text": "سادست که بفهمی",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "من حواسم هست",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "که تهش میرسی",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "به بن بست که",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "منو ساده",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "بدی از",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "دست",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "سادست",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "گفتی دنیاتم اما",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "چه دنیایی من تو",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "تنهایی اسیرم تو",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "کجاهایی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "واسه تو وقتی آخر",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "این دنیاست که",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "بفهمی یکی دنیاشو",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "برات میخواست",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «حالا هی برو»",
    "lines": [
     [
      {
       "chord": "",
       "text": "حالا هی برو حالا هی بگرد …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1176",
  "title": "بهترین اتفاق",
  "artist": "امو بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "emblem.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بهترین اتفاق از امو بند در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1176"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1176",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "نه مگه میشه که چشم از رو تو برداشت",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "بی تو زندگیم یه چیزی کم داشت",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "تورو میخوام فقط مال خودم",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "باش",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "نه نمیتونم ازت جداشم",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "مگه میشه دوست نداشته باشم",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "تویه فکر منی",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "هر جا که",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "باشم",
       "t": 3.0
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
       "text": "تویی بهترین اتفاق زندگی من",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "دوست دارم تورو بیشتر از خودم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "چه حس خوبی داره عاشقت",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "شدن",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "صدبار اگه بمیرمو زنده بشم",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "بازم میشی اونی که من عاشقشم",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "عشقم محاله که ازت دست بکشم",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "من",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "چشمات اخه تمومه زندگیم شده",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "از تو حسی تو دلم کم نشده",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "باید تو بمونی فقط مال خود",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "من",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1175",
  "title": "غصه نخور",
  "artist": "معین راهبر",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1175.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ غصه نخور از معین راهبر در گام Cm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1175"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1175",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "واسه ی اونکه رفته دیگه",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "غصه نخور با خودت",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "اینجوری نکن",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "از همه نبر",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "اون اگه دوست داشت",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "به پات می موند",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "کارو به اینجا نمیکشوند",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "تو رو ته خط نمیرسوند",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "شب تا صبح بیدار",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "که چی",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "پشت هم سیگار",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "که چی",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "گریه واسه",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "اونی که گفت",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "تنهام بذار",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "که چی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "هر چی میگفت",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "نمی مونه باورت نشد",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "هر چی میخواست",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "بفهمی اما سرت نشد",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "تو سرش یه رویای دیگه بود",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "تویه یه دنیای دیگه بود",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "دلش اصلا جای",
       "t": 12.0
      },
      {
       "chord": "Fm",
       "text": "دیگه بود",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1174",
  "title": "شمال",
  "artist": "امین رستمی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1174.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ شمال از امین رستمی در گام Em، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1174"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1174",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "هنوز زنگ میزنم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "به تلفن خاموش",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "بعد یه سال",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "... جات خالی من",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "بازم دارم",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "تنها میرم",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "شمال",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "جاده ها دلشون تنگه",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "واسه ی ما دوتا",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "... عشق من",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "برگرد من",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "نیستم",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "مال این",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "بازیا",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "بهت وابستم",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "هنوز",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "به تو دل",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "بستم",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "هنوز",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "... کاش",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "برگردی یه روز",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "دل ساده",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "بسوز",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "یه لحظش یه سال",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "یه سال و چجور",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "طاقت آورد",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "دلت",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "... عشق من خوب",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "بیا بگو چی بوده",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "مشکلت",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "چی شده مگه میشه",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "تموم بشه",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "اونقد عشق",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "... از دلت",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "چجوری",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "یه دفعه یهو پر",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "زدش",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1172",
  "title": "معذرت",
  "artist": "شهاب مظفری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1172.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ معذرت از شهاب مظفری در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1172"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1172",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "معذرت اگه کمم واسه دلت نگفتم حرفامو",
       "t": 0.0
      },
      {
       "chord": "B7",
       "text": "بهت گذاشتم عاشقم بشی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#",
       "text": "شدم تمام عامل سرگیجه های دائمت",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "نفهمیدی که عشق",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "من تو زندگیت",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "مزاحمه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "معذرت اگه داد میزدم سرت اگه چشمات همش تره",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "اگه بعد از این بازیات میگفتم بار آخره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "B7",
       "text": "شکستنت جلو چشام",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "منو از رو",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "نمیبره",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "دروغام میشد",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "باورت منو ببخش",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "معذرت",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "اگه مجبور شدی",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "بری",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "حق داری",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "هرچی که بگی",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "کاری کردم که",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "دائما بگی",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "لعنت به",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "زندگی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "ترسیدم خیانت کنم",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "بهت از روی",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "بچگی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "معذرت",
       "t": 18.0
      },
      {
       "chord": "C#m",
       "text": "واسه قرصای",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "هر شبت",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "که",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "هرکدومشم",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "کمه واسه",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "آروم",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "گرفتنت",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "E",
       "text": "میدونم هرچی",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "میکشی",
       "t": 21.0
      },
      {
       "chord": "G#m",
       "text": "همش به",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "خاطر منه",
       "t": 21.0
      },
      {
       "chord": "G#m",
       "text": "پشیمونم",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "ببین منو",
       "t": 21.0
      },
      {
       "chord": "G#m",
       "text": "معذرت",
       "t": 21.0
      },
      {
       "chord": "C#m",
       "text": "تنها",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "حرفمه",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "معذرت واسه اون همه خاطره",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "که کرده بازی",
       "t": 24.0
      },
      {
       "chord": "E",
       "text": "با دلت",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "معذرت اگه همش مرددم",
       "t": 27.0
      },
      {
       "chord": "E",
       "text": "گفته بودم که",
       "t": 27.0
      },
      {
       "chord": "G#",
       "text": "قید احساسمو",
       "t": 27.0
      },
      {
       "chord": "C#m",
       "text": "دیگه زدم",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تو لیاقتت این نبود",
       "t": 30.0
      },
      {
       "chord": "F#m",
       "text": "نمیدونستی",
       "t": 30.0
      },
      {
       "chord": "A",
       "text": "من بدم هی",
       "t": 30.0
      },
      {
       "chord": "G#m",
       "text": "بهونه کردم",
       "t": 30.0
      },
      {
       "chord": "F#m",
       "text": "چطور دیگه",
       "t": 30.0
      },
      {
       "chord": "E",
       "text": "جوابتو ندم",
       "t": 30.0
      },
      {
       "chord": "C#m",
       "text": "منو ببخش",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1171",
  "title": "وای دل بی قرارم",
  "artist": "بهنام بانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1171.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ وای دل بی قرارم از بهنام بانی در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1171"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1171",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "دو سه روزه دلم یه حال خوبی داره",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "... تورو دیدن چقد رو من اثر میذاره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "دو سه روزه عجیب چشام",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "همش دنبال توئه کاره توئه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دو سه روزه بهت حواسم هرجا پرته",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "... دو سه روزه عجیبه دلم هواتو کرده",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "داره تو قلب من چی میشه",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "اینا کاره توئه کاره توئه",
       "t": 9.0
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
       "text": "وای دل بی قرارم",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "دیگه دل ندارم",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "... دیگه تا کی باید",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "این عشقو به روم نیارم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "وای دل بی قرارم",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "کیو جز تو دارم",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "... توی آسمون",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "دنیام تویی",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "تک ستارم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دل و دلدار تویی",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "غم و غمخوار منم",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "... به خدا یار تویی",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "دل بیمار منم",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1169",
  "title": "پاییز",
  "artist": "امین بانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "D#m",
  "difficulty": "سخت",
  "poster": "posters/gm1169.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ پاییز از امین بانی در گام D#m، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1169"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1169",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "پاییز یعنی",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "یک غمه دیگه",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "یعنی یه سال",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "مبهمه دیگه",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "... من از همون",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "پاییز که رفتی",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "کلا شدم یک",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "آدمه دیگه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "با اولین برگی",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "که میریزه",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "دلتنگی های من",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "شروع میشه",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "... جوری تنم",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "می لرزه که",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "یک شب با موج سرما",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "روبرو میشه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "منو زخمی",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "رها کردی",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "ببین با من",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "چه کردی",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "... خلاصم کن",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "همین حالا",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "اگه",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "قراره",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "برگردی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "با اولین برگی",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "که میریزه",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "انگار که تو",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "قطبه این خونه",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "... از بعد اون",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "پاییز یک عمره",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "هر روز این خونه",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "زمستونه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "راحت نمیتونم",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "بفهمونم حس",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "کردن این درد",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "یعنی چی",
       "t": 12.0
      },
      {
       "chord": "F#",
       "text": "... یک روز تنها شی",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "بهت میگم تنهایی یک مرد",
       "t": 12.0
      },
      {
       "chord": "D#m",
       "text": "یعنی چی",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
{
  "slug": "gm1167",
  "title": "کار دادی دستم",
  "artist": "پازل بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1167.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ کار دادی دستم از پازل باند در گام G#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1167"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1167",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "عشقت افتاده به قلبم",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "وای از دلم ...",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "بستم",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "دل به",
       "t": 0.0
      },
      {
       "chord": "F#",
       "text": "دلی که",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "برده دلم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "تو که میخندی قلبم",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "آروم میگیره ...",
       "t": 3.0
      },
      {
       "chord": "F#",
       "text": "ناراحت میشی",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "بارون میگیره",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "دنیام آرومه وقتی",
       "t": 6.0
      },
      {
       "chord": "F#",
       "text": "آرومی ...",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "همه عشق و",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "آرزومی",
       "t": 6.0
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
       "text": "دارم مست تو میشم تو چشمات آسمونه ... آخه دست خودت نیست",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "تو چشمات مهربونه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "کار دادی دستم یار دیوونه ...دلم",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "تا آخرش با تو میمونه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "ببین عشقت به قلب من",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "داره حس",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "جنون میده ...",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "تو هستی که",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "بهم دنیا",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "قشنگیشو",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "نشون میده",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «تو که میخندی قلبم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "تو که میخندی قلبم …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1166",
  "title": "قلب من",
  "artist": "شادمهر عقیلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1166.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ قلب من از شادمهر عقیلی در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1166"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1166",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "تمام قلب من اینجاست/",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "باورش اما زمان میخواست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "هر کسی که بین ما بود/",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "هرچقدر کم",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "اشتباه بود",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "عاشقم موندی حتی تو درد/",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "هر کی جز تو",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "ادعا کرد",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "از یه روزی هر چی خوب یا بد/",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "قلب من جز تو",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "همه رو",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "خط زد",
       "t": 9.0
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
       "text": "هر کسی راهش سمت من افتاد/",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "قلب من عمدا",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "اسمتو",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "لو داد",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "راهشو بستم اگه حسی داشت/",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "پای تو موندن",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "بیشتر",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "ارزش داشت",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "بیشتر",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "ارزش داشت",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "بیشتر",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "ارزش داشت",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1165",
  "title": "بازیچه",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1165.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بازیچه از ماکان بند در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1165"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1165",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "این دل دیوونه باور نمیکنه تو رفتی ...",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "این دل دیوونه دیوونه تر شده از وقتی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "تو رفتی نخواستی و نگفتی این دله دیوونه",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "بگیره هی",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "بهونه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "نمیشه که بیخود ببری از دلمو بری تو ...",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "نمیشه که بیخود بری بگی بدرد من نمیخورد",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "نمیشد که با تو نباشه این دل دیوونه",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "نگیره هی",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "بهونه",
       "t": 9.0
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
       "text": "دل منو هی قفلی نکن رو دلت دیوونه ...",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "این دلمو بازیچه نکن بری بی تو نمیتونه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "نه دیگه نمیتونه",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "عمرا بی تو",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "نمیتونه",
       "t": 15.0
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
       "text": "همینجوریشم دلم دیوونه ی نگاته ...",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "همینجوریشم هرجا بری این دلم باهاته",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "فقط تو کنارم بمون این دله دیوونه،",
       "t": 21.0
      },
      {
       "chord": "F",
       "text": "خام اون",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "نگاته",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "از اول به تو حس خوبی داشتمو دارم ...",
       "t": 24.0
      },
      {
       "chord": "F",
       "text": "از اول به تو همه حسّمو هدیه دادم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "پس بدون که یه عمری تا همیشه ...",
       "t": 27.0
      },
      {
       "chord": "F",
       "text": "این دل دیوونه، پیش تو",
       "t": 27.0
      },
      {
       "chord": "E",
       "text": "پیر نمیشه",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1164",
  "title": "با تو آرومم",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1164.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ با تو آرومم از ماکان بند در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1164"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1164",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "دیوونتم",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "عشق پر احساسم ...",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "میدونم اینو که نباشی",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "هوا نیست واسم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بیا دل بده",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "به عمق احساسم ...",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "میدونم اینو که نباشی",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "هوا نیست واسم",
       "t": 3.0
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
       "text": "من اینو میدونم",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "با تو آرومم ...",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "اسمتو میارم همه جا میگم",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "تویی تویی خانومم (×۲)",
       "t": 6.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "اگه من تو رو",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "میخوامت ...",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "میخوامت نمیشم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "بی خیالت",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بی خیال درد و",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "بد بیاری ...",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "تویی که خنده رو",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "رو لبم میاری",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «من اینو میدونم با تو آرومم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "من اینو میدونم با تو آرومم …",
       "t": 15.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1163",
  "title": "دیوونه بازی",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1163.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دیوونه بازی از ماکان بند در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1163"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1163",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "یه روزی یجایی",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "بین این همه تنهایی",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "یکی منو عاشق",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "خودش کرد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "نفهمیدم چی شد",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "دل من هوایی شد",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "از همه خوشیا",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "پُرش کرد،",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "پَرش کرد",
       "t": 3.0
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
       "text": "دیوونه بازی نکن",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "خودتو راضی نکن ...",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "که عاشقم نباشی",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "که عاشقم نباشی",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "دیوونه بهونه هی",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "نگیر دلمو دست کم نگیر ...",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "که عاشقت نباشم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "که عاشقت نباشم (×۲)",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "با تو میخوام",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "این رویا حقیقت شه ...",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "با تو بزار این",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "آرامش عادت شه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "مگه میشه این همه",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "دلی که گرفتارته ...",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "مگه میشه که نبینی این مرد",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "هوادارته",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دیوونه بازی نکن»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دیوونه بازی نکن …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1162",
  "title": "دلی",
  "artist": "علیرضا طلیسچی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1162.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دلی از علیرضا طلیسچی در گام Am، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1162"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1162",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "این همه دیوونه داری",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "خب یکیشم من ...",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "یعنی تو قلبت",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "یه لحظم جا نمیشم من",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "من نمیرم واسه تو",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "پس واسه کی مردم ...",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "من که با اسمت",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "دل یه عالمو بردم",
       "t": 3.0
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
       "text": "من دلی دوست دارم",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "به خدا خیلی دوست دارم",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "به خدا از این",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "علاقه",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "قلبی",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "هیچی",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "کم",
       "t": 6.0
      },
      {
       "chord": "F-Em",
       "text": "نشدا",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "من بگم حرفامو",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "جز تو به کی",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "همه ی زندگیم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "خودتی",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "منی",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "که از تو خاک",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "تو",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "میرسم",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "به خدا",
       "t": 9.0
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
       "text": "قصه ی مهر تو",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "اونجور که بخوای",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "دل بکنی نیست ...",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "حس قلبم به تو",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "انقدره که",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "نابود شدنی نیست",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "بایدم نفس کشید",
       "t": 15.0
      },
      {
       "chord": "Em-F-G",
       "text": "تو آسمون پر ستارت ...",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "ریشه های این",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "دیوونه جون",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "بگیره",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "زیر سایت",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "فرق تو با همه",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "جاهای تو دنیا",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "واسم اینه ...",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "این که آغوش",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "تو بی",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "خطرترین جای زمینه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "پای تو که در میون",
       "t": 21.0
      },
      {
       "chord": "Em-F-G",
       "text": "باشه من این جونو میذارم ...",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "من که بالاتر از",
       "t": 21.0
      },
      {
       "chord": "F",
       "text": "این زندگی",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "چیزی",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "رو ندارم",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «من دلی دوست دارم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "من دلی دوست دارم …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1161",
  "title": "شیک",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1161.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ شیک از ماکان بند در گام Em، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1161"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1161",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "جون چه شیک به هم زده فکر تو این آرامشو ...",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "آخ چه شیکه واسه موندنت پیشم آماده شو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "دل من رفته برات نگیر ازم آمارشو ...",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "جون بخند بخند که طعمش همیشه باهامه جون",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "جونمی",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "آره جونمی",
       "t": 6.0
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
       "text": "مگه نمیدونی چیه که من تنهام ...",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "مگه نمیدونی که میره از دستام",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "این گرما",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "میشم تنها بری میمیرم (×۲)",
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
       "chord": "Em",
       "text": "جون دلم تو بخند",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "جون دلم جاتو",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "گریه میکنم من تو",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "چشماتو ببند جون دلم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "خوبه برام میگی",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "تو از عشق و عاشقی ...",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "کاشکی بخوای",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "تو دلش پیش",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "دلت باشه یکی",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «مگه نمیدونی چیه»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "مگه نمیدونی چیه …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1160",
  "title": "عاشقانه",
  "artist": "حامد همایون",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1160.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عاشقانه از حامد همایون در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1160"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1160",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "یه خیابون دوتا عاشق",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "یه هوای شاعرانه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "ی قشنگو نم بارون بزنه",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "شلق شلق رو گونه هامون",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "بپیچه تو گوش",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "کوچه خنده هامون ...",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "برسه به گوش",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "آسمون صدامون",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Am-G-F",
       "text": "چه قشنگه که",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "بگیری دستمو",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "نگام کنی و ...",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "یهویی یواشکی",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "صدام کنی",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "و",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F",
       "text": "نفسم بشی و",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "من برات بمیرم ...",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "ببرم دوباره",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "دستاتو بگیرم",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "بگم عاشق توام عزیزترینم",
       "t": 9.0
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
       "text": "حالا من عاشقم",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "با تو میبندی",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "چشماتو میگی",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "فقط با تو قشنگه دنیا",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "قدم بزن با من",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "تو نم نم بارون",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "که مثل ما",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "عاشق نمیشه پیدا",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "E",
       "text": "چشات مست و لبات",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "خندون دلت پاکه",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "مث بارون ...",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "ببین لیلی کنار",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "تو چه آرومه",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "دل مجنون",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «حالا من عاشقم با تو»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "حالا من عاشقم با تو …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1159",
  "title": "نگاه تو",
  "artist": "میثم ابراهیمی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "سخت",
  "poster": "posters/gm1159.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نگاه تو از میثم ابراهیمی در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1159"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1159",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "هر ثانیه نگاه تو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "رو به رومه ...",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "یه لحظه با تو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "بودنم",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "آرزومه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "این حس من به تو",
       "t": 3.0
      },
      {
       "chord": "B-A-G#m",
       "text": "یه لحظه کم نمیشه ...",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "خودم هواتو دارم تا ابد همیشه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "رویایی میشه با تو",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "تموم سالم ...",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "قطعا کنار تو",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "خوبه حالم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "این عشق با اینکه",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "خیلی خیلی سادس ...",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "ولی واسه دلم",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "یه حس خیلی فوق العادس",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تا وقتی هستی",
       "t": 12.0
      },
      {
       "chord": "B-A-G#m",
       "text": "هیچی از خدا نمیخوام ...",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "شدی تموم دلخوشی توی دنیام",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "نگاه تو",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "دلیل این حس",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "خوبه ...",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "قلبم فقط واسه",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "تو میکوبه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "آروم آروم اومدی توی قلبمو",
       "t": 18.0
      },
      {
       "chord": "B-A-G#m",
       "text": "یهو شدی تموم دنیام",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "یه بار دیگه خیره شو",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "تو نگام بگو",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "میخونی عشقو توی چشمام",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "فقط صدا بزن",
       "t": 24.0
      },
      {
       "chord": "B",
       "text": "منو یه بار دیگه",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "تا که آروم",
       "t": 24.0
      },
      {
       "chord": "B",
       "text": "بگیره این قلبم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "فقط میخوام بدونی",
       "t": 27.0
      },
      {
       "chord": "A",
       "text": "تو شدی دلیل",
       "t": 27.0
      },
      {
       "chord": "G#m",
       "text": "این نفس هام",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1158",
  "title": "دیوونه",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1158.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دیوونه از فرزاد فرزین در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1158"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1158",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "میگی همه چی خوبه برات بی منم خوبه ...",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "این دل من آشوبه برات دلم آشوبه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "طاقت دوریتو ندارم میمیرم که نباشی ...",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "با تو بیخیال درد و غمو",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "بیخیال همه حواشی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "نذار که تو گوشت بگن حسّتو پای اون نریز ...",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "اونا همه حسودنو حسودی میکنن یه ریز",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "هرچی که دور تر بشیم دور تو خالی تر میشه ...",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "فکر نکنی بدون من",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "آسمون آبی تر میشه",
       "t": 9.0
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
       "text": "دیوونه چشام داره تو نگات اینو میخونه ...",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "تو میخوای ازم ببری",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "چون این آسونه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "اما بری هرجایی بی من",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "زندونه",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "دیوونه کی مث من قدر تورو آخه میدونه ...",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "تو میخوای ازم ببری چون این",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "آسونه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "اما بری هرجایی",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "بی من زندونه",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "دیوونه",
       "t": 21.0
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
       "text": "خودتو نزن به اون راهو برام صحنه سازی نکن ...",
       "t": 24.0
      },
      {
       "chord": "Bb",
       "text": "اگه میخوای بری بگو انقد با دلم بازی نکن",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "مگه چی خواستم من اصلا یه بار رو حرفم حرف نزن ...",
       "t": 27.0
      },
      {
       "chord": "Bb",
       "text": "همه چیم مال توئه انقده منو پس نزن",
       "t": 27.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دیوونه چشام داره»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دیوونه چشام داره …",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1157",
  "title": "لیلای من کو",
  "artist": "حمید حامی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1157.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ لیلای من کو از حمید حامی در گام Bm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1157"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1157",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "کو آشنای",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "شب های من کو ... دیروز",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "من",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "کو",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "فردای",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "من کو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "شهزاده من",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "رویای من کو ... کو هم قبیله",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "لیلای من",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "کو",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "وقتی نوشتم",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "عاشقترینم ... گفتی",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "نمیخوام",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "تو رو",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "بینم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "برات نوشتم",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "یه بیقرارم ... با خنده",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "گفتی",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "دوستت",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "ندارم",
       "t": 9.0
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
       "text": "رو بغض",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "ابرا نامه",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "نوشتم ... قلبمو",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "مهر",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "نامه",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "گذاشتم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "با تو میگیره",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "ترانه هام جون ...",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "وقتی",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "نباشی میمیره",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "مجنون",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "چند روزه بارون",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "داره میباره ... بوی",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "شکستن برام",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "میاره",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "میگه عزلپوش تو رو",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "نمیخواد ... لیلای",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "خوابت دیگه",
       "t": 21.0
      },
      {
       "chord": "F#m-Bm",
       "text": "نمیاد",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1156",
  "title": "آخرین بارون",
  "artist": "مهدی بابادوست",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1156.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ آخرین بارون از مهدی بابادوست در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1156"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1156",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "دوباره باز",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "خیاله تو خیابونایه",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "خیسه شهر ... فاصلمون",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "خیلی شده این دفعه",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "بیشتر از قهر",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "دوباره دیوونه شدم تو",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "این هوایه بارونی ...",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "یه دنیا بغضه تو",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "گلوم نمیشکنه به",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "آسونی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "پاییزه دلگیری نموند اگه",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "میموندی تا تهش ...",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "کج نمیکردی راهتو",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "میومدی تا",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "آخرش",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "قدم زدن تو این هوا یه",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "حاله عاشقونه بود ...",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "گرفتن دستایه من",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "واست یه روز بهونه",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "بود",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "دلم هنوزم واسه تو یه",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "جوره دیگه میزنه ...",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "با اینکه ساده رد شدی",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "ساده ازت",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "نمیگذره",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "هنوز تو",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "گوشم میپیچه",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "صدای خنده",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "های تو ...",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "چطور فراموش",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "بکنم یه دنیا",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "خاطرات",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "تو",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "گذشتی از",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "خیالمو حتی",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "نکردی",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "باورش ...",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "پاییزه دلگیری",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "نبود اگه",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "میموندی تا",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "تهش",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "یادم میاد",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "لحظه ای که",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "داشتی میرفتی",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "از پیشم ...",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "گفتی تو این",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "خزون واست",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "بارون آخری",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "میشم",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "تمومه یادگاریات",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "هنوز واسم",
       "t": 24.0
      },
      {
       "chord": "Bm",
       "text": "یه خاطره ست ...",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "بازم خیابونای",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "خیس لعنت",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "به هر چی",
       "t": 24.0
      },
      {
       "chord": "Em",
       "text": "فاصله",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "ست",
       "t": 24.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دلم هنوزم واسه تو»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دلم هنوزم واسه تو …",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1154",
  "title": "گریه نکن",
  "artist": "حامد محضرنیا",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1154.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ گریه نکن از حامد محضرنیا در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1154"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1154",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "گریه نکن",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "عزیزم کار",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "دنیا",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "همینه ...",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "نمیتونست",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "دستای مارو",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "تو دست هم",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "ببینه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "غصه نخور",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "عزیزم منو",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "تو بی",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "گناهیم ...",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "باید جدا",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "بشیم و دیگه",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "آخر راهیم",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "دیگه",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "آخر",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "راهیم",
       "t": 3.0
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
       "text": "ما که",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "عشقمون مثل",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "زلزله تو",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "دنیا صدا",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "کرد ... دیدی",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "آخرش دنیا",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "ماها رو از هم",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "جدا کرد",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "هیشکی تونست",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "یه لحظه مارو",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "با هم",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "ببینه ...",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "حتی خدا هم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "با عشق منو",
       "t": 9.0
      },
      {
       "chord": "Fm",
       "text": "تو بدجوری تا",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "کرد",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Fm",
       "text": "مارو از هم",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "جدا کرد",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "مارو از هم",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "جدا کرد",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «گریه نکن عزیزم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "گریه نکن عزیزم …",
       "t": 15.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1152",
  "title": "تو که حساسی",
  "artist": "بابک جهانبخش و رضا صادقی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1152.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تو که حساسی از بابک جهانبخش و رضا صادقی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1152"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1152",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "تنها دلیل",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "حال خوب من روز",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "روشن بی غروب من ...",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "حاشیه نرو حرفتو بزن",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "طاقتم طاق شده",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "نزدیکم بمون مرگ",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "فاصله هرچی تو بگی گله بی گله ...",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "اسم تو هنوز روی این دله",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "این دلی که داغ",
       "t": 3.0
      },
      {
       "chord": "F",
       "text": "شده",
       "t": 3.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "C",
       "text": "همین خوبه",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "که مال منی",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "دلواپس حال",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "منی ...",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "بدجور میای به",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "حال و هوام تورو",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "دیگه نمیشه",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "نخوام",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "همه دار و",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "ندار منی تو",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "همیشه بهار",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "منی ...",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "بدجور میای به",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "حال و هوام تورو",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "دیگه نمیشه",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "نخوام",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "از",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "خودمم بهتر",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "منو میشناسی",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "چه با",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "هم جوریم ...",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "تو",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "که حساسی",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "منم",
       "t": 12.0
      },
      {
       "chord": "Em-F-G",
       "text": "احساسی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "پای تو",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "وایمیسم بی",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "رو در",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "وایسی ...",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "چی بشه",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "این عشق",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "تو که حساسی",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "منم",
       "t": 15.0
      },
      {
       "chord": "Em-F-G",
       "text": "احساسی",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «همین خوبه که مال منی»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "همین خوبه که مال منی …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1151",
  "title": "بیست و یک روز بعد",
  "artist": "مهدی یراحی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "posters/gm1151.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بیست و یک روز بعد از مهدی یراحی در گام Em، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1151"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1151",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "یه گوشه ی",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "این شهر یه",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "قصه ی",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "کوتاه ...",
       "t": 0.0
      },
      {
       "chord": "Em",
       "text": "یه کوچه ی",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "بن بست",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "کنار یه",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "ایستگاه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "تنها تو با",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "من همراه",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "تنها تو با",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "من همراه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "دردامو",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "گرفتی تا",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "خوب باشه",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "حالم",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "نذاشتی بگیره",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "هوای",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "خیالم ...",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "دستات",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "آرامشم",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "داد دستات",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "آرامشم",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "داد",
       "t": 6.0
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
       "text": "هیشکی نمیبینه",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "بعد از تو",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "میپاشم ... پر میشم",
       "t": 9.0
      },
      {
       "chord": "Bm",
       "text": "از خالی دیگه نمیتونم",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "شکل خودم باشم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "آیندمو بی تو",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "ندیده",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "میفروشم ... میترسم",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "از دوریت از اینکه برداری",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "دستاتو از دوشم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "آیندمو بی تو",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "ندیده میفروشم ...",
       "t": 15.0
      },
      {
       "chord": "Bm",
       "text": "میترسم از دوریت",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "نرو از",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "آغوشم",
       "t": 15.0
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
       "text": "تکرار اسمته",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "تموم دفترم ...",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "این خونه بعد تو",
       "t": 18.0
      },
      {
       "chord": "Em",
       "text": "میریزه رو سرم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "سایت",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "کم شه بارون",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "میشم خاموش",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "میشه",
       "t": 21.0
      },
      {
       "chord": "C",
       "text": "آتیشم",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1150",
  "title": "یه گیتار",
  "artist": "آرش آردفروشان",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "emblem.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یه گیتار از آرش آردفروشان در گام F#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1150"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1150",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "عشق اگه پیرت نکنه",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "عشق نیست ...",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "از گریه سیرت نکنه",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "عشق نیست",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "اگه که با ابرای",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "سنگین و خیس ...",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "هر شب به جونت نزنه",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "عشق نیست",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "عشقی که فکر بردنه",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "عشق نیست ...",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "اگه تهش نمردنه",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "عشق نیست",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "عشقی که حالتو",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "ببینه اما ...",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "سیگار تعارف نزنه",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "عشق نیست",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "عشق یعنی گریه های",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "زیر رگبار ...",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "یعنی همه کست بشه",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "یه گیتار",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "E",
       "text": "یعنی تموم شب",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "بمونی بیدار ...",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "زل بزنی به عکس",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "روی دیوار",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "عشق یعنی قلبت",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "یه دفعه سرد شه ...",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "حالت شبیه برگای",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "زرد شه",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تموم زندگی",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "واست درد شه ...",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "یعنی یه بچه تو یه شب",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "مرد شه",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "ابری ترین هوا",
       "t": 24.0
      },
      {
       "chord": "D",
       "text": "توی چشامه ...",
       "t": 24.0
      },
      {
       "chord": "Bm",
       "text": "میخوام مثل بارون بشم",
       "t": 24.0
      },
      {
       "chord": "E",
       "text": "ببارم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "از بس که نیستی و",
       "t": 27.0
      },
      {
       "chord": "D",
       "text": "دلم گرفته ...",
       "t": 27.0
      },
      {
       "chord": "E",
       "text": "از بس که نیستی و تورو",
       "t": 27.0
      },
      {
       "chord": "F#m",
       "text": "ندارم",
       "t": 27.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «عشق یعنی گریه های زیر رگبار»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "عشق یعنی گریه های زیر رگبار …",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1149",
  "title": "میدونستم میری",
  "artist": "زانیار",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "posters/gm1149.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ میدونستم میری از زانیار خسروی در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1149"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1149",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "بس بلند پروازی منو از",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "سرت داری میندازی ...",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "هی داری قلبمو میدی",
       "t": 0.0
      },
      {
       "chord": "C#",
       "text": "بازی نمیسازی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "تو به چیت مینازی به",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "خیالت من توی درد سر میندازی ...",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "نه ولی این دفعه خود",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "میبازی خودت میبازی",
       "t": 3.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "(معرفت گیره منفعتت بود ...",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "بودی و باز فکر رفتن تو سرت بود",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "میدونستم میری اما نه",
       "t": 9.0
      },
      {
       "chord": "E",
       "text": "انقد زود ... بازی کردن با همه که",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "عادتت بود) (×۲)",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "زندگیمو باختم تورو باز",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "نشناختم چرا اینجوری شد اگه",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "عاشق بودی میموندی میساختم تورو",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "نمیباختم",
       "t": 12.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «معرفت گیره منفعتت بود»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "معرفت گیره منفعتت بود …",
       "t": 15.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1148",
  "title": "جدایی",
  "artist": "شهاب مظفری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1148.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ جدایی از شهاب مظفری در گام Am، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1148"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1148",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "A",
       "text": "جدایی شوخی نیست از تو که",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "عمرمی چطور کنار بیام",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "راهی ندارم نه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "هر کاری میکنم عادت نمیکنم",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "محاله قلب من",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "طاقت بیاره نه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "نه غیر ممکنه دلتنگ تو نشم نه",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "من نمیتونم من",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "بی تو له نمیشم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "نه دست منه که نیست این حال بعد از این",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "هر کاری میکنم",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "برگردی تو پیشم",
       "t": 9.0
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
       "text": "(من بی تو میمیرم",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "میدونم دیوونم ...",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "رفتی تو",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "بی تو من",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "اینجا نمیمونم) (×۲)",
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
       "chord": "A",
       "text": "دل کندم از همه تا دل بدم به تو",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "دل کندی از منو",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "سنگین شدی باهام",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "این حق من نبود دوریت منو شکست",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "دوریت یه فاجعه است",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "چطور کنار بیام",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "نه عادلانه نیست این حال و روز من",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "تا کی بسوزم",
       "t": 21.0
      },
      {
       "chord": "A",
       "text": "و زانو بغل کنم",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "غیر از تو هیچ کسی با من یکی نشد",
       "t": 24.0
      },
      {
       "chord": "Gm",
       "text": "تا کی با گریه هام",
       "t": 24.0
      },
      {
       "chord": "A",
       "text": "بغضامو حل کنم",
       "t": 24.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «من بی تو میمیرم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "من بی تو میمیرم …",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1147",
  "title": "دل دیوونه",
  "artist": "فرشید ادهمی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "سخت",
  "poster": "posters/gm1147.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دل دیوونه از فرشید ادهمی در گام G#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1147"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1147",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "آدم با عشقش",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "مگه میجنگه ...",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "تو سینه ی تو",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "دله یا سنگه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "از من",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "دیوونه",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "تو نباشی",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "مگه چیزی",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "میمونه .....",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "آدم اگه",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "عاشق شه",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "حتی",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "حال خودشم",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "نمیدونه",
       "t": 3.0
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
       "text": "عشقم",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "بخند تا",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "یکم آروم",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "بگیرم ...",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "دیوونگی",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "کن",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "بذار واست",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "بمیرم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "احساسش",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "از تو",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "دل دیوونش",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "از من ...",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "عاشق ترم",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "کن همه",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "عشقا یه",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "لحظن",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "مگه من",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "حالم میشه",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "بد باشه",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "وقتی که",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "حرف تو وسط باشه ...",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "کیو میشناسی",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "مثل من",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "رگ خوابتو",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "بلد باشه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "آرزوی من",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "زندگی باته",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "زل زدن",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "با عشق",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "توی چشماته ...",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "یکی اینجاست",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "که عاشق تو",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "و بوسیدن",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "دستاته",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «عشقم بخند»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "عشقم بخند تا …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1146",
  "title": "گیسو",
  "artist": "فریدون آسرایی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1146.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ گیسو از فریدون آسرایی در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1146"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1146",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "به دست امن",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "یار من پرنده",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "اعتماد میکرد ...",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "شنیدن صداش",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "انگار عمر",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "منو زیاد میکرد",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "مثال قاصدک",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "تو باد",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "نکنه بی",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "دفاس یارم ...",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "نمیومد به",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "چشماش خب",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "یعنی الان",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "کجاس یارم",
       "t": 3.0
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
       "text": "نصیبم از",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "رخ ماهش",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "به جز بغض غروبی",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "نیست ...",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "دریغا بخت ما",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "انگار امانت دار",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "خوبی نیست",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "حسود به ما",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "شبیخون دل",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "بی کس دل",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "تنها ...",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "دیگه این یادگاری",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "رو نمیشه پس",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "گرفت از ما",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بگو طعنه",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "زدن مردم",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "دل بی صاحب مارو ...",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "یه دم طاقت",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "نمیاورد کسی",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "مصائب مارو",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "نپرسیدم که",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "اون چشما",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "ادامه ی کدوم",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "دریاس ...",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "قسم به اون",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "نگاه مست",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "قیامت تو",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "همین دنیاس",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «به دست امن یار من»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "به دست امن یار من …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1145",
  "title": "یهو میذاره میره",
  "artist": "رامین بی باک و کاروئل",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "آسان",
  "poster": "posters/gm1145.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یهو میذاره میره از رامین بی‌باک و کاروئل در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1145"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1145",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "یهو میذاره میره بی زنه به سرش ...",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "منو تنها میذاره ولی میمونه غمش",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "شب و بی خوابی من تنهام با یه نور شمع ...",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "هربار صدات زدم دورتر شدی ازم",
       "t": 3.0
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
       "text": "دل بریدی از این منه دیوونه ،",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "عزیزم این کارت تو دلم میمونه،",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "چرا دل کندن واسه تو",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "آسونه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Am",
       "text": "وای از این عشق و زخمای تو سینه،",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "منو تهران و شبای غمگینش ،",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "عشق هم تلخه هم به دل",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "میشینه",
       "t": 9.0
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
       "text": "من باختم زندگیم و دوباره برگرد ...",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "نه نمیخوام بسازم دوباره با درد",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "من هنوزم همونم نگو دوستم نداری ...",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "نگو نمیشه با من بسازی",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «دل بریدی از این منه دیوونه»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "دل بریدی از …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1144",
  "title": "نوش دارو",
  "artist": "احسان خواجه‌امیری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1144.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ نوش دارو از احسان خواجه امیری در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1144"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1144",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "مست",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "و بی جان",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "ای",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "دیوانه ...",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "خوابت برده",
       "t": 0.0
      },
      {
       "chord": "C",
       "text": "در",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "میخانه",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "ای",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "دیوانه",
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
       "chord": "Dm",
       "text": "بزن و برقص",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "و بنوش دل من بی عقل و هوش غم تو مگر",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "کم شود از دوش",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "نفس من و جان",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "من غم خوش پنهان من تو همه ی درمان",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "من ای من",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "ای یار",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "ای عشق",
       "t": 6.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "Dm",
       "text": "آن",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "دم",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "خوش سحر",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "آن که",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "میزند",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "به در کاش خود",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "خود تو باشی",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "از",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "شراب در",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "بدن",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "آنچه",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "میرسد",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "به من کاش خود",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "خود تو باشی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "کاش خود",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "خود تو",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "باشی ...",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "کاش خود",
       "t": 15.0
      },
      {
       "chord": "C",
       "text": "خود تو",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "باشی",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «بزن و برقص و بنوش»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "بزن و برقص و بنوش …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1143",
  "title": "خوب یا بد",
  "artist": "سینا شعبانخانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1143.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خوب یا بد از سینا شعبانخانی در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1143"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1143",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "تو بگو دیگه چیکار باید کنه دلم",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "شاید عاشق تر",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "شی تو ... میدونی تو دلم آتیشه بگو",
       "t": 0.0
      },
      {
       "chord": "Fm",
       "text": "چجور میشه",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "عاشق تر شی تو",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "میدونی این",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "دل به مو",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "بنده از هر",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "کی غیر",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "تو دل کنده ...",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "تو همونی که با",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "تو دلم آرومه",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "آخه از",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "چشمات خیلی",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "چیزا معلومه",
       "t": 3.0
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
       "text": "چقدر تو رو دوست دارم ،",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "فقط تو رو دوست دارم ...",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "تو هر جوری باشی خوب یا بد",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "تو رو دوست دارم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "با این دل وامونده ،",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "که پیش تو جا مونده ...",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "که میتپه واست ،",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "من فقط",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "تو رو دوست",
       "t": 9.0
      },
      {
       "chord": "Gm-Ab",
       "text": "دارم",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «چقدر تو رو دوست دارم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "چقدر تو رو دوست دارم …",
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
       "chord": "Cm",
       "text": "یه دفعه نمیدونم چی شد ، دلم هوایی شد",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "حالم بهتر",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "شد ... یه نفر اومد و پیدا شد ، که",
       "t": 15.0
      },
      {
       "chord": "Fm",
       "text": "توو دلم جا شد",
       "t": 15.0
      },
      {
       "chord": "Cm",
       "text": "حالم بهتر شد",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "اونی که",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "حالمو عوض",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "کرده این",
       "t": 18.0
      },
      {
       "chord": "Eb",
       "text": "عاشق",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "عطرشو هوس کرده ...",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "آره تو اون تویی که",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "میخوامش عشق",
       "t": 18.0
      },
      {
       "chord": "Fm",
       "text": "من دل",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "بده به من",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "با عشق",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «چقدر تو رو دوست دارم»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "چقدر تو رو دوست دارم …",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1140",
  "title": "بی تو",
  "artist": "امیر عظیمی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1140.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بی تو از امیر عظیمی در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1140"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1140",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "زندگی یک چمدان است که",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "می آوری اش/بار و بندیل",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "سبک می کنی و",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "می بری اش",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "خود کشی مرگ قشنگی که به آن",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "دل بستم/دست کم هر دو سه شب",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "سیر به فکرش",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "هستم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "گاه و بی گاه پر از پنجره",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "های خطرم/به سرم میزند",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "این مرتبه حتما",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "بپرم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "چمدان دست تو و ترس به",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "چشمان من است/این غم انگیز ترین",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "حالت غمگین شدن",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "است",
       "t": 9.0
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
       "text": "(بی تو من با بدن لخت",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "خیابان چه کنم/با غم انگیز",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "ترین حالت تهران",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "چه کنم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "بی تو پتیاره ی پاییز مرا",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "می شکند/این شب وسوسه",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "انگیز مرا می",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "شکند)",
       "t": 15.0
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
       "text": "قبل رفتن دو سه خط فحش بده",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "داد بکش/هی تکانم بده نفرین",
       "t": 18.0
      },
      {
       "chord": "Cm",
       "text": "کن و فریاد",
       "t": 18.0
      },
      {
       "chord": "Dm",
       "text": "بکش",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "قبل رفتن بگذار از ته دل",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "آب شوم/طوری از ریشه بکش",
       "t": 21.0
      },
      {
       "chord": "Cm",
       "text": "بره که کوتاه",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "شوم",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "مثل سیگار خطرناک ترین دودم باش/",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "شعله آغوش کن و حضرت",
       "t": 24.0
      },
      {
       "chord": "Cm",
       "text": "نمرودم",
       "t": 24.0
      },
      {
       "chord": "Dm",
       "text": "باش",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "هر پسر بچه که راهش به خیابان تو خورد/",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "یک شبه مرد شد و یکه به",
       "t": 27.0
      },
      {
       "chord": "Cm",
       "text": "میدان زد و",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "مرد",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "من تو را دیدم و آرام به",
       "t": 30.0
      },
      {
       "chord": "Dm",
       "text": "خاک افتادم/و از آن روز که",
       "t": 30.0
      },
      {
       "chord": "Cm",
       "text": "در بند تو ام",
       "t": 30.0
      },
      {
       "chord": "Dm",
       "text": "آزادم",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "چای داغی که دلم بود به دستت دادم/",
       "t": 33.0
      },
      {
       "chord": "Dm",
       "text": "آنقدر سرد شدم از دهنت افتادم",
       "t": 33.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "می پرم دلهره کافیست خدایا تو ببخش/",
       "t": 36.0
      },
      {
       "chord": "Dm",
       "text": "خودکشی دست خودم نیست خدایا",
       "t": 36.0
      },
      {
       "chord": "Cm",
       "text": "تو",
       "t": 36.0
      },
      {
       "chord": "Dm",
       "text": "ببخش",
       "t": 36.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1138",
  "title": "دوباره به سرم زده",
  "artist": "حمید امینی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "F#m",
  "difficulty": "متوسط",
  "poster": "emblem.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دوباره به سرم زده از حمید امینی در گام F#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1138"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1138",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "بی تو این حاله من بده انقده آزارم نده ...",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "بی تو این حاله من دوباره به سرم زده",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "نباشم دیگه پیشت میشی فراموش زودی ...",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "نفهمیدی انگار که عشقه کی بودی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "شبیهه حرفات نبودی و یکی دو تا نبود عشقه دلت ...",
       "t": 6.0
      },
      {
       "chord": "E",
       "text": "یه روز دیر میفهمی اون اصل کاری کرده ولت",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "تو خیلی خوبی و نمیدونم با خوبی مشکلت چیه ...",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "هیچ جوری معلوم نیست توی دلت الان کیه",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "دارم ازت دل میکنم به هر دری که میزنم ...",
       "t": 12.0
      },
      {
       "chord": "E",
       "text": "نشدی عوض جوری که انگاری مشکلت منم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D",
       "text": "نه این منم که واسه تو هر کاری کردم بسه ...",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "دیگه شدم از این همه درگیری هامون",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "خسته",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "منم",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "و یه دل",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "همیشه",
       "t": 18.0
      },
      {
       "chord": "E",
       "text": "احساسی ...",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "دلی که نداری",
       "t": 18.0
      },
      {
       "chord": "C#m",
       "text": "بهش حس خاصی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "میزارم",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "میرم بعد",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "این همه",
       "t": 21.0
      },
      {
       "chord": "E",
       "text": "مدت ...",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "بخشیدم هی",
       "t": 21.0
      },
      {
       "chord": "C#m",
       "text": "بهت دادم فرصت",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «بی تو این حال من»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "بی تو این حال من …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1137",
  "title": "بریم دریا",
  "artist": "امیرعباس گلاب",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "سخت",
  "poster": "posters/gm1137.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بریم دریا از امیر عباس گلاب در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1137"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1137",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "رویاهاتو جمع کن",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "باید بریم دریا ...",
       "t": 0.0
      },
      {
       "chord": "E-F#m-C#m",
       "text": "باید یه چند روزی",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دور شیم از این",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "دنیا",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "دوربینتو بردار",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "بی کوله و تقویم ...",
       "t": 3.0
      },
      {
       "chord": "E-F#m-C#m",
       "text": "چند وقته",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "عکسای دوتایی",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "ننداختیم",
       "t": 3.0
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
       "text": "تا آخر جاده با رویات",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "هم آغوشم ...",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "این لحظه ها رو",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "به دنیا",
       "t": 6.0
      },
      {
       "chord": "C#m-B-A",
       "text": "نمیفروشم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "دستاتو میگیرم",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "بارون شروع میشه ...",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "موهاتو میبوسم",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "شب زیر و رو",
       "t": 9.0
      },
      {
       "chord": "C#m-B-A",
       "text": "میشه",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "عطر تو",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "آغاز",
       "t": 12.0
      },
      {
       "chord": "G#m",
       "text": "شکوه",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "جنگل هاست ...",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "چشمای",
       "t": 12.0
      },
      {
       "chord": "G#m-B",
       "text": "معصومت خود خود",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "دریاست",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "با تو",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "گمم",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "توی یه",
       "t": 15.0
      },
      {
       "chord": "C#m",
       "text": "شادی مبهم ...",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "از زخم",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "تقدیرم",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "هیچی",
       "t": 15.0
      },
      {
       "chord": "G#",
       "text": "نمیفهمم",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «تا آخر جاده با رویات»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "تا آخر جاده با رویات …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1135",
  "title": "خدا منو ببین",
  "artist": "فرزاد فرزین",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1135.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ خدا منو ببین از فرزاد فرزین در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1135"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1135",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm-G-Bm",
       "text": "امان از این تنهایی",
       "t": 0.0
      },
      {
       "chord": "F#m-G-F#m",
       "text": "شدم مث دریایی",
       "t": 0.0
      },
      {
       "chord": "Em-F#m-G",
       "text": "که هر طرف می چرخه",
       "t": 0.0
      },
      {
       "chord": "Bm-Em-Bm",
       "text": "تو ساحلش تویی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm-G-Bm",
       "text": "سرابتو می بینه",
       "t": 3.0
      },
      {
       "chord": "F#m-G-F#m",
       "text": "تو قلب هر آیینه",
       "t": 3.0
      },
      {
       "chord": "Em",
       "text": "تمام فکرش اینه",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "مقابلش تویی",
       "t": 3.0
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
       "text": "خدا منو ببین",
       "t": 6.0
      },
      {
       "chord": "Em",
       "text": "این زندگی رویای من نیست",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "میدونم",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "اینجا جای من نیست",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "خدا منو",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "ببین",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "خدا منو ببین",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "رویامو برگردون",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "به شب هام من",
       "t": 9.0
      },
      {
       "chord": "D",
       "text": "زندگیمو از تو",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "میخوام",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "خدا منو ببین",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "خدا منو",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "ببین",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "G-A-Bm",
       "text": "رفیق",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "هرشبم",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "تنهاییامه",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "اینو نگاه من",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "به همه میگه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "اگه فکر نجات",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "هردومونی",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "به من فرصت بده",
       "t": 15.0
      },
      {
       "chord": "Em",
       "text": "یه بار",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "دیگه",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «خدا منو ببین»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "خدا منو ببین …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1134",
  "title": "تو فکرتم باز",
  "artist": "علیرضا مهدوی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1134.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تو فکرتم باز از علیرضا مهدوی در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1134"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1134",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "من تو فکرتم باز",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "دلم چه تنهاس",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "نداری احساس /",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "تو نموندی",
       "t": 0.0
      },
      {
       "chord": "Ab",
       "text": "با من ببینی",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "واقن چه حسی دارم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "من دلم گرفته",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "شدم یه خسته",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "جدایی بسه /",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "تو عوض شد",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "حالت وقتی که",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "ثابت کردم",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "میخوامت",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "شبام پره از اشک",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "به یاد تو همش",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "ازت به سادگی",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "نمیشه که گذشت",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "دنیام تاریک و سرد",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "تویی مرهمه درد",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "بدون تو کاره",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "دیگه نمیشه کرد",
       "t": 9.0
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
       "text": "این اشک های لعنتی",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "نمیدن هیچ فرصتی",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "میبارن از چشم من",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "رو عکسات به راحتی",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "به عکسای لعنتیت",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "میشم خیره ساعتی",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "تو رفتی از پیش من",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "بدون هیچ علتی",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "ندیدی ندید چشمام جز تو کسی",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "تو برگرد دوباره تموم شه دلواپسی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Ab",
       "text": "تو نیستی و تلخ میگذره هر ثانیه",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "خود تو میگفتی که دنیا بی تو فانیه",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1133",
  "title": "تو دیوونه بودی",
  "artist": "علی یاسینی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "G#m",
  "difficulty": "سخت",
  "poster": "posters/gm1133.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ تو دیوونه بودی از علی یاسینی در گام G#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1133"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1133",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "تو دیوونه بودی نمیخوام چیزی ازت بمونه",
       "t": 0.0
      },
      {
       "chord": "D#m",
       "text": "زوری خاطره هات اونم نمیخوام بمونه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "چند بار بگم برو با هرکی میمونه پیشت بردار ببر",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "اون عکس دوتایی چند ساله پیشو",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "چیزی نگو نمیخوام منو قانع کنی",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "میری برو اینجا دیگه جای تو نیست",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "اینجا دیگه جای",
       "t": 6.0
      },
      {
       "chord": "D#m",
       "text": "تو نیست",
       "t": 6.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "G#m",
       "text": "چشمات همه زندگیم بود /",
       "t": 9.0
      },
      {
       "chord": "F#",
       "text": "رسوندی به کجا زندگیمو",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "تو خوبی فک کن که من یه دندم /",
       "t": 12.0
      },
      {
       "chord": "D#m",
       "text": "بعد تو نشد که من بخندم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "D#m",
       "text": "چرا ناراحتی خودت دلمو زدی برم",
       "t": 15.0
      },
      {
       "chord": "F#",
       "text": "بدون من سر کن دیگه از این به بعد",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "G#m",
       "text": "حرفای تو نمیشه که یادم بره",
       "t": 18.0
      },
      {
       "chord": "D#m",
       "text": "بگو چی شد چجوری",
       "t": 18.0
      },
      {
       "chord": "C#m",
       "text": "اومد واقن",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "دلت",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1132",
  "title": "دلگیری",
  "artist": "ماکان بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1132.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دلگیری از ماکان بند در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1132"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1132",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "بد کاری دستم میدی",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "از تو دستم میری ...",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "میدونم آخرشم",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "میمونه بام دلگیری",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "نمیذاره تاثیری رو دل تو اصلا ...",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "اینکه من وابستم",
       "t": 3.0
      },
      {
       "chord": "Cm",
       "text": "تو بری",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "میترسم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "من واسه چشمات دل تنگم پره میترسم ...",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "بد شده انگاری",
       "t": 6.0
      },
      {
       "chord": "Cm",
       "text": "حال من نیست",
       "t": 6.0
      },
      {
       "chord": "Dm",
       "text": "دستم",
       "t": 6.0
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
       "text": "دوباره",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "این قلب",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "بی قراره",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "آروم",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "نداره که",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "طاقت بیاره،",
       "t": 9.0
      },
      {
       "chord": "Cm",
       "text": "نگو که چشمات",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "دوسم نداره",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "دوسم نداره",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «بد کاری دستم میدی»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "بد کاری دستم میدی …",
       "t": 12.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1130",
  "title": "عشق تو صدام",
  "artist": "مازیار فلاحی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Am",
  "difficulty": "متوسط",
  "poster": "posters/gm1130.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ عشق تو صدام از مازیار فلاحی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1130"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1130",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F-G-Am",
       "text": "عشق تو صدام",
       "t": 0.0
      },
      {
       "chord": "Em-F-G",
       "text": "مث غم توی بارونه ...",
       "t": 0.0
      },
      {
       "chord": "G-F-Em",
       "text": "زندگیم شده شب و",
       "t": 0.0
      },
      {
       "chord": "Dm-F-G",
       "text": "روزای وارونه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F-G-Dm",
       "text": "از حال من",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "کسی چیزی",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "نمیدونه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F-G-Am",
       "text": "وقتی نیستی خونه",
       "t": 6.0
      },
      {
       "chord": "Em-F-G",
       "text": "خونه ساکت و آرومه ...",
       "t": 6.0
      },
      {
       "chord": "G-F-Em",
       "text": "شب تو خیالم سر تو",
       "t": 6.0
      },
      {
       "chord": "Dm-F-G",
       "text": "روی زانومه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "F-G-Dm",
       "text": "برگرد بیا به خونه ...",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "خونه",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "بی تو",
       "t": 9.0
      },
      {
       "chord": "G-Am",
       "text": "زندونه",
       "t": 9.0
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
       "text": "بیا بی بهونه",
       "t": 12.0
      },
      {
       "chord": "Em",
       "text": "برگرد پیش",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "این دیوونه",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "برگرد ...",
       "t": 12.0
      },
      {
       "chord": "F",
       "text": "حتی یه شب",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "دیگه به اون شبای",
       "t": 12.0
      },
      {
       "chord": "Am-G-F",
       "text": "خوب عاشقونه برگرد (×۲)",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "پیش این دیوونه",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "برگرد",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F-G-Am",
       "text": "از تو چشام",
       "t": 18.0
      },
      {
       "chord": "Em-F-G",
       "text": "همه حرفامو میخونی ...",
       "t": 18.0
      },
      {
       "chord": "G-F-Em",
       "text": "غیر ممکنه بگی",
       "t": 18.0
      },
      {
       "chord": "Dm-F-G",
       "text": "هیچی نمیدونی",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F-G-Dm",
       "text": "اما چشات میگه",
       "t": 21.0
      },
      {
       "chord": "G",
       "text": "دیگه",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "نمیمونی",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "F-G-Am",
       "text": "رفتی اما هر وقت",
       "t": 24.0
      },
      {
       "chord": "Em-F-G",
       "text": "اگه راهتو گم کردی ...",
       "t": 24.0
      },
      {
       "chord": "G-F-Em",
       "text": "هر شب تو خوابم میشینم",
       "t": 24.0
      },
      {
       "chord": "Dm-F-G",
       "text": "تا تو برگردی",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "F-G-Dm",
       "text": "برگرد بیا به خونه ...",
       "t": 27.0
      },
      {
       "chord": "Am",
       "text": "خونه",
       "t": 27.0
      },
      {
       "chord": "Dm",
       "text": "بی تو",
       "t": 27.0
      },
      {
       "chord": "G-Am",
       "text": "زندونه",
       "t": 27.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1128",
  "title": "همخونه",
  "artist": "حمید امینی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Em",
  "difficulty": "متوسط",
  "poster": "emblem.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ همخونه از حمید امینی در گام Em، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1128"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1128",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Em",
       "text": "گفتی شب خوش از پشت زدی بهم خنجر آروم ...",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "رفتم رد شد چند روزه مصرف داروم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "تایپ کن بنویس چقدر براش میمیری ...",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "همین روزاست",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "که دیگه",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "میری",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Em",
       "text": "گفتم اینجا هیچکی از دل من خبر داره ...",
       "t": 6.0
      },
      {
       "chord": "D",
       "text": "عشقم امروز دورش پر از طرفداره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "اینبار دیگه تو زندگیش هدف داره ...",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "ولی دیگه",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "منو",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "نداره",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "C",
       "text": "دل شکستن دیگه چقدر آسونه ...",
       "t": 12.0
      },
      {
       "chord": "Bm",
       "text": "این روزا",
       "t": 12.0
      },
      {
       "chord": "D",
       "text": "فقط شدیم",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "همخونه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "اعتماد ها مرده",
       "t": 15.0
      },
      {
       "chord": "D",
       "text": "دلای آزرده",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "دیگه ارزشی",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "نداری",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "C",
       "text": "هرکی با هر کی نشست عاشق شد ...",
       "t": 18.0
      },
      {
       "chord": "Bm",
       "text": "قلبت رو",
       "t": 18.0
      },
      {
       "chord": "D",
       "text": "آروم کسی",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "صاحب شد",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "که یه روز میفهمی دیگه",
       "t": 21.0
      },
      {
       "chord": "D",
       "text": "تو این روزا راهی",
       "t": 21.0
      },
      {
       "chord": "Am",
       "text": "جز ترکش",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "نداری",
       "t": 21.0
      },
      {
       "chord": "Em",
       "text": "نداررری",
       "t": 21.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1127",
  "title": "برداشت رفت",
  "artist": "محسن ابراهیم‌زاده",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "سخت",
  "poster": "posters/gm1127.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ برداشت رفت از محسن ابراهیم‌زاده در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1127"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1127",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "امشب",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "یه غم",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "تو دلمه",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "که باز",
       "t": 0.0
      },
      {
       "chord": "B",
       "text": "واسم ته نداره ...",
       "t": 0.0
      },
      {
       "chord": "A",
       "text": "یادش کاری",
       "t": 0.0
      },
      {
       "chord": "G#m",
       "text": "میکنه که چشام تا خود صبح بباره",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "هر کی",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "یه روز اومد",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "توی دل من",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "فرداش رفت ...",
       "t": 3.0
      },
      {
       "chord": "A",
       "text": "قلبی که",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "یه عمری به من",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "داده بودو",
       "t": 3.0
      },
      {
       "chord": "G#m",
       "text": "برداشت رفت",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "بیقراره دلم بی تو",
       "t": 6.0
      },
      {
       "chord": "A",
       "text": "آروم نداره نگم برات",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "هوای شهر",
       "t": 6.0
      },
      {
       "chord": "B",
       "text": "وقتی که نیستی",
       "t": 6.0
      },
      {
       "chord": "G#m",
       "text": "حس و حال نداره یه بیماره",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "B",
       "text": "رفتی واسم",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "خوشی ساعتی شد عشقت واسه من",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "چه قیمتی شد چقدر",
       "t": 9.0
      },
      {
       "chord": "G#m",
       "text": "بعد رفتنت به این دلم بی حرمتی شد",
       "t": 9.0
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
       "text": "(بد کردی به دلم",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "چیزی نمونده توی دلم",
       "t": 12.0
      },
      {
       "chord": "C#m",
       "text": "هرچی دیدم",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "بعد خندیدم هی",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "به روت نیاوردم که نگی وسواسه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A",
       "text": "نپرسیدی از خودت دلم رو",
       "t": 15.0
      },
      {
       "chord": "G#m",
       "text": "کی به جز تو حساسه) (×۲)",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «امشب یه غم تو دلمه»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "امشب یه غم تو دلمه …",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1126",
  "title": "هر جا که باشی",
  "artist": "امو بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1126.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ هر جا که باشی از امو بند در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1126"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1126",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "درگیر عشق تو شدم تو که خواب و خیال شبامی /",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "قید همه چیز و زدم واسه این که الان تو باهامی",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "هرچی تو دنیاس به کنار تو",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "تموم چیزی که میخوامی",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "وقتی به تو خیره میشم چشام از تو سیر نمیشن /",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "رویای شب های منی تو همونی که عاشقشم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "زندگی بی تو واسه من",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "خیلی سخته حتی تصورشم",
       "t": 9.0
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
       "text": "هرجا که باشی",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "تو فکر توام",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "حس میکنم پیشه منی /",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "باور قلب من",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "اینه که ما",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "تا آخرش ماله همیم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "ماه قشنگ شبام",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "مثل یه خوابی برام",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "لحظه به لحظه",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "زندگیمو با تو",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "فقط سر میکنم /",
       "t": 18.0
      },
      {
       "chord": "A",
       "text": "وقتی تو چشام",
       "t": 18.0
      },
      {
       "chord": "G",
       "text": "زل میزنی",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "عشقتو باور میکنم",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "هرجوری باشی باهام",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "دنیا رو با تو میخوام",
       "t": 21.0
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
       "text": "بذار دستتو توی دستم که بدون تو از همه خستم /",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "تو که بهتر از هرکی میدونی تو خیالی هرجا که هستم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "تو چیکار کردی با دلم که تو",
       "t": 27.0
      },
      {
       "chord": "F#m",
       "text": "نگاه اول به تو دل بستم",
       "t": 27.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «هرجا که باشی»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "هرجا که باشی …",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1125",
  "title": "یه آدم جدید",
  "artist": "رضا شیری",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Gm",
  "difficulty": "متوسط",
  "poster": "posters/gm1125.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ یه آدم جدید از رضا شیری در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1125"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1125",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Gm",
       "text": "یه آدم",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "جدید اومد تو",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "زندگیم ... قول",
       "t": 0.0
      },
      {
       "chord": "F",
       "text": "داده بشه کل زندگیم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "یه آدم عجیب",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "عوض کرده",
       "t": 3.0
      },
      {
       "chord": "Eb",
       "text": "منو ... تو چشام",
       "t": 3.0
      },
      {
       "chord": "Dm",
       "text": "نگاه کرد و گفت که نرو",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Gm",
       "text": "یه آدم",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "جدید اومد تو",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "زندگیم ... رفته تو",
       "t": 6.0
      },
      {
       "chord": "F",
       "text": "قلبمو شده زندگیم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "یه آدم",
       "t": 9.0
      },
      {
       "chord": "Dm",
       "text": "مثبت و خیلی",
       "t": 9.0
      },
      {
       "chord": "Eb",
       "text": "مهربون ... بیا",
       "t": 9.0
      },
      {
       "chord": "F",
       "text": "جوونم",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "فقط بمون",
       "t": 9.0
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
       "text": "(یه آدم",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "جذاب یه عشق",
       "t": 12.0
      },
      {
       "chord": "Eb",
       "text": "تازه ... من اونو",
       "t": 12.0
      },
      {
       "chord": "Dm",
       "text": "میخوام بی اندازه",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "یه عالمه",
       "t": 15.0
      },
      {
       "chord": "F",
       "text": "عشق تو",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "چشماشه ... من اونو میخوام",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "هرجوری که باشه) (×۲)",
       "t": 15.0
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
       "text": "من",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "نمیرم آخه پاکه",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "دلت ... تو رو",
       "t": 18.0
      },
      {
       "chord": "F",
       "text": "ندیدن خیلی مشکله",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "Eb",
       "text": "بدون تو",
       "t": 21.0
      },
      {
       "chord": "Dm",
       "text": "دیگه سخته",
       "t": 21.0
      },
      {
       "chord": "Eb",
       "text": "برام ... با تو",
       "t": 21.0
      },
      {
       "chord": "F",
       "text": "باشم حل",
       "t": 21.0
      },
      {
       "chord": "Gm",
       "text": "مشکلام",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «یه آدم جذاب»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "یه آدم جذاب …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1124",
  "title": "ماه دلم",
  "artist": "هوروش بند",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "C#m",
  "difficulty": "سخت",
  "poster": "posters/gm1124.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ ماه دلم از هوروش بند در گام C#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1124"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1124",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "ای",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "ماه",
       "t": 0.0
      },
      {
       "chord": "C#m",
       "text": "دلم",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "اشکامو",
       "t": 0.0
      },
      {
       "chord": "Bm",
       "text": "ببین ببین",
       "t": 0.0
      },
      {
       "chord": "D",
       "text": "که از توو سینه پر میزنه",
       "t": 0.0
      },
      {
       "chord": "E",
       "text": "به هر دری",
       "t": 0.0
      },
      {
       "chord": "C#m-Bm-A",
       "text": "در میزنه تو رو خدا ببین",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "درمونه",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "دلم،",
       "t": 3.0
      },
      {
       "chord": "C#m",
       "text": "دیدار",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "توئه",
       "t": 3.0
      },
      {
       "chord": "Bm",
       "text": "چجوری",
       "t": 3.0
      },
      {
       "chord": "D",
       "text": "آرومشم کنم",
       "t": 3.0
      },
      {
       "chord": "E",
       "text": "دلی رو که",
       "t": 3.0
      },
      {
       "chord": "C#m-Bm-A",
       "text": "اینجوری گرفتاره توئه",
       "t": 3.0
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
       "text": "بیا پیشه دلم؛ باش یکم /",
       "t": 6.0
      },
      {
       "chord": "Bm",
       "text": "یا بیا و نیفت از چشمم /",
       "t": 6.0
      },
      {
       "chord": "C#m",
       "text": "یا که این دل و از جاش بکن ماه من",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm-C#m-D-E",
       "text": "بیا پیشه دلم",
       "t": 9.0
      },
      {
       "chord": "C#m",
       "text": "باش یکم",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Bm-C#m-D-E",
       "text": "یا بیا و نیفت از چشمم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "یا که",
       "t": 15.0
      },
      {
       "chord": "E-Bm-C#m-D",
       "text": "این دل و از جاش",
       "t": 15.0
      },
      {
       "chord": "Bm-C#m",
       "text": "بکن",
       "t": 15.0
      },
      {
       "chord": "E",
       "text": "ماه من",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "E",
       "text": "هیــــ",
       "t": 18.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "C#m",
       "text": "تموم",
       "t": 21.0
      },
      {
       "chord": "E-A",
       "text": "این شبا رو با",
       "t": 21.0
      },
      {
       "chord": "C#m",
       "text": "یادت",
       "t": 21.0
      },
      {
       "chord": "E-D",
       "text": "قدم زدم این کوچه ها",
       "t": 21.0
      },
      {
       "chord": "Bm",
       "text": "شاهد بپرس",
       "t": 21.0
      },
      {
       "chord": "C#m",
       "text": "چجوره حال این عاشق",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "C#m",
       "text": "همه",
       "t": 24.0
      },
      {
       "chord": "E-A",
       "text": "درا رو بستی",
       "t": 24.0
      },
      {
       "chord": "C#m",
       "text": "روم",
       "t": 24.0
      },
      {
       "chord": "E-D",
       "text": "آخر چجور بیام",
       "t": 24.0
      },
      {
       "chord": "Bm",
       "text": "سراغ تو تا که",
       "t": 24.0
      },
      {
       "chord": "C#m",
       "text": "بشینم این گوشه دری واشه",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1123",
  "title": "دیوونه جان",
  "artist": "بابک جهانبخش",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Dm",
  "difficulty": "متوسط",
  "poster": "posters/gm1123.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ دیوونه جان از بابک جهانبخش در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1123"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1123",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Am",
       "text": "چشمام",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "تورو",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "دارن و",
       "t": 0.0
      },
      {
       "chord": "Bb",
       "text": "فکرت",
       "t": 0.0
      },
      {
       "chord": "Am",
       "text": "فقط با من و",
       "t": 0.0
      },
      {
       "chord": "Dm",
       "text": "با تو همیشه",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "غرق رویام",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "دستم",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "اگه",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "خالیه",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "حسم",
       "t": 3.0
      },
      {
       "chord": "C",
       "text": "ولی عالیه",
       "t": 3.0
      },
      {
       "chord": "Bb",
       "text": "مگه من از",
       "t": 3.0
      },
      {
       "chord": "Am",
       "text": "خدا چی میخوام",
       "t": 3.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "F",
       "text": "دیوونه",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "جان",
       "t": 6.0
      },
      {
       "chord": "Bb",
       "text": "جنون",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "من تموم",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "نمیشه رسیده",
       "t": 6.0
      },
      {
       "chord": "C",
       "text": "عشق تو به ریشه به",
       "t": 6.0
      },
      {
       "chord": "Am",
       "text": "ریشه",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "عشقم",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "الان که",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "بهت",
       "t": 9.0
      },
      {
       "chord": "C",
       "text": "پناه",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "آوردم خودم رو",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "دست تو",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "سپردم نترس که",
       "t": 9.0
      },
      {
       "chord": "Am",
       "text": "آخرش چی میشه",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Dm",
       "text": "عشقم",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "باور",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "نمیکنم که",
       "t": 12.0
      },
      {
       "chord": "C",
       "text": "اینجام",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "کنار تو",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "صاحب",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "دنیام بگو که",
       "t": 12.0
      },
      {
       "chord": "Am",
       "text": "با منی همیشه",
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
       "chord": "Am",
       "text": "تقدیر",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "تو",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "مشتمه",
       "t": 15.0
      },
      {
       "chord": "Bb",
       "text": "مثل",
       "t": 15.0
      },
      {
       "chord": "Am",
       "text": "کوه",
       "t": 15.0
      },
      {
       "chord": "Dm",
       "text": "پشتمه محاله که",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "تورو بازم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bb",
       "text": "آرامش",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "خندته",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "این",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "حس",
       "t": 18.0
      },
      {
       "chord": "C",
       "text": "مثبته",
       "t": 18.0
      },
      {
       "chord": "Bb",
       "text": "باز خودمو با تو",
       "t": 18.0
      },
      {
       "chord": "Am",
       "text": "میسازم",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1122",
  "title": "حیف 2",
  "artist": "سامان جلیلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1122.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ حیف 2 از سامان جلیلی در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1122"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1122",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Bm",
       "text": "اومدی",
       "t": 0.0
      },
      {
       "chord": "F#m-G-A",
       "text": "عاشقم کنی",
       "t": 0.0
      },
      {
       "chord": "F#m-G-A",
       "text": "یا که عذابم بشی",
       "t": 0.0
      },
      {
       "chord": "Em-F#m-G",
       "text": "درد دلامو یادته",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "F#m-G-A",
       "text": "رفتی که با نبودنت",
       "t": 3.0
      },
      {
       "chord": "F#m-G-A",
       "text": "به گریه عادتم بدی",
       "t": 3.0
      },
      {
       "chord": "Em-F#m-G",
       "text": "بغض صدامو یادته",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "لحظه شماری میکنم",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "واسه روز تولدت",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "واسه من آرزو شده",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "که دعوتم کنی خودت",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "من حتی",
       "t": 9.0
      },
      {
       "chord": "A",
       "text": "راضیم به این",
       "t": 9.0
      },
      {
       "chord": "Em",
       "text": "نگاه",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "بی تفاوت",
       "t": 9.0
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
       "text": "حیف دوست داشتنش حیف",
       "t": 12.0
      },
      {
       "chord": "A",
       "text": "دل کنده بود حیف",
       "t": 12.0
      },
      {
       "chord": "G",
       "text": "عاشق نبود",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "حیف",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "حیف دوس دارمش حیف",
       "t": 15.0
      },
      {
       "chord": "A",
       "text": "دلتنگشم حیف",
       "t": 15.0
      },
      {
       "chord": "G",
       "text": "عاشقشم",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "حیف",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F#m-G-A",
       "text": "همیشه نیمه های شب",
       "t": 18.0
      },
      {
       "chord": "F#m-G-A",
       "text": "تو رو بهونه میکنم",
       "t": 18.0
      },
      {
       "chord": "Em-F#m-G",
       "text": "دلتنگیامو یادته",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "F#m-G-A",
       "text": "تو نیستی و برای من",
       "t": 21.0
      },
      {
       "chord": "F#m-G-A",
       "text": "شبیه تو کسی نبود",
       "t": 21.0
      },
      {
       "chord": "Em-F#m-G",
       "text": "تنهایامو یادته",
       "t": 21.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "برای قاب عکس تو",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "دوباره هدیه میخرم",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "خودمو با خیال تو",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "با گریه خونه میبرم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "من و",
       "t": 27.0
      },
      {
       "chord": "A",
       "text": "دیوونه تر نکن",
       "t": 27.0
      },
      {
       "chord": "Em",
       "text": "بی تو چی",
       "t": 27.0
      },
      {
       "chord": "F#m",
       "text": "اومده سرم",
       "t": 27.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «حیف دوست داشتنش»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "حیف دوست داشتنش …",
       "t": 30.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1121",
  "title": "حرفای تکراری",
  "artist": "سامان جلیلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Bm",
  "difficulty": "متوسط",
  "poster": "posters/gm1121.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ حرفای تکراری از سامان جلیلی در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1121"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1121",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "هنوز",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "حال و",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "هوای تو رو",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دارم ... بعد",
       "t": 0.0
      },
      {
       "chord": "G",
       "text": "این همه سال من",
       "t": 0.0
      },
      {
       "chord": "F#m",
       "text": "دیوونه",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "تو یه",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "کاری با زندگیم کردی که ... تا ابد تووی",
       "t": 3.0
      },
      {
       "chord": "G",
       "text": "فکر من",
       "t": 3.0
      },
      {
       "chord": "F#m",
       "text": "می مونه",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "قاب",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "عکسای",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "یادگاری‌مونو",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "... از رو",
       "t": 6.0
      },
      {
       "chord": "G",
       "text": "دیوارای خونه",
       "t": 6.0
      },
      {
       "chord": "F#m",
       "text": "برداشتم",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "تا",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "یادم بره باور این حرفت ... که یه روز رو",
       "t": 9.0
      },
      {
       "chord": "G",
       "text": "تصمیمت",
       "t": 9.0
      },
      {
       "chord": "F#m",
       "text": "اثر داشتم",
       "t": 9.0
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
       "text": "من احساس خوبی ندارم به تو ...",
       "t": 12.0
      },
      {
       "chord": "F#m",
       "text": "به آینده ی بی تو بودن خوشم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "نه چیزی بخواه و نه چیزی بگو ...",
       "t": 15.0
      },
      {
       "chord": "F#m",
       "text": "که حرفاتو با این سکوت میکشم",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "بدون تو هم زندگی میشه کرد ...",
       "t": 18.0
      },
      {
       "chord": "F#m",
       "text": "نیازی به بودن کنار تو نیست",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "G",
       "text": "کسی که همیشه به یاد تو بود ...",
       "t": 21.0
      },
      {
       "chord": "F#m",
       "text": "دیگه لحظه ای بی قرار تو نیست",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "F#m",
       "text": "با اینکه",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "گفتم هر چی که",
       "t": 24.0
      },
      {
       "chord": "F#m",
       "text": "دارم ... پیش تو",
       "t": 24.0
      },
      {
       "chord": "G",
       "text": "احساس غرور میکنم",
       "t": 24.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "یه",
       "t": 27.0
      },
      {
       "chord": "F#m-G-A",
       "text": "جوری که حتی",
       "t": 27.0
      },
      {
       "chord": "F#m",
       "text": "نمیفهمم از ...",
       "t": 27.0
      },
      {
       "chord": "G",
       "text": "یه کوچه کنارت",
       "t": 27.0
      },
      {
       "chord": "F#m",
       "text": "عبور میکنم",
       "t": 27.0
      }
     ],
     [
      {
       "chord": "F#m",
       "text": "با",
       "t": 30.0
      },
      {
       "chord": "G",
       "text": "حرفای",
       "t": 30.0
      },
      {
       "chord": "F#m",
       "text": "تکراریه",
       "t": 30.0
      },
      {
       "chord": "F#m",
       "text": "بعد از تو ...",
       "t": 30.0
      },
      {
       "chord": "G",
       "text": "نمیخوام بگم از زندگی",
       "t": 30.0
      },
      {
       "chord": "F#m",
       "text": "سیرم",
       "t": 30.0
      }
     ],
     [
      {
       "chord": "Bm",
       "text": "فقط",
       "t": 33.0
      },
      {
       "chord": "F#m",
       "text": "خواستم اینکه به تو ثابت شه ...",
       "t": 33.0
      },
      {
       "chord": "G",
       "text": "ادامه دارم بی تو",
       "t": 33.0
      },
      {
       "chord": "F#m",
       "text": "نمیمیرم",
       "t": 33.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1120",
  "title": "حماقت",
  "artist": "سامان جلیلی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "A#m",
  "difficulty": "سخت",
  "poster": "posters/gm1120.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ حماقت از سامان جلیلی در گام A#m، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1120"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1120",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "A#m",
       "text": "هزار و یک قسم به پام",
       "t": 0.0
      },
      {
       "chord": "A#m-D#m",
       "text": "میخورد میگفت بمون برام",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "G#m-C#",
       "text": "میگفت که",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "تا",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "روز",
       "t": 3.0
      },
      {
       "chord": "A#m",
       "text": "ابد نذار",
       "t": 3.0
      },
      {
       "chord": "C#",
       "text": "کسی",
       "t": 3.0
      },
      {
       "chord": "B",
       "text": "بیاد به جام ... نذار کسی بیاد به",
       "t": 3.0
      },
      {
       "chord": "D#m",
       "text": "جام",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "هزار و یک قسم به پاش",
       "t": 6.0
      },
      {
       "chord": "A#m-D#m",
       "text": "بخور که چی تنهاش نذار",
       "t": 6.0
      }
     ],
     [
      {
       "chord": "G#m-C#",
       "text": "حالا طرف",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "بهت",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "بگه",
       "t": 9.0
      },
      {
       "chord": "A#m",
       "text": "کدوم قول و",
       "t": 9.0
      },
      {
       "chord": "C#",
       "text": "کدوم",
       "t": 9.0
      },
      {
       "chord": "B",
       "text": "قرار ... کدوم قول و کدوم",
       "t": 9.0
      },
      {
       "chord": "D#m",
       "text": "قرار",
       "t": 9.0
      }
     ]
    ]
   },
   {
    "label": "همخوان",
    "lines": [
     [
      {
       "chord": "A#m-D#m",
       "text": "حماقت",
       "t": 12.0
      },
      {
       "chord": "A#m-D#m",
       "text": "منو",
       "t": 12.0
      },
      {
       "chord": "D#m",
       "text": "ببین",
       "t": 12.0
      },
      {
       "chord": "A#m",
       "text": "که به",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "کی",
       "t": 12.0
      },
      {
       "chord": "B-C#",
       "text": "دل",
       "t": 12.0
      },
      {
       "chord": "B-C#",
       "text": "داده بودم ...",
       "t": 12.0
      },
      {
       "chord": "C#",
       "text": "خدای من",
       "t": 12.0
      },
      {
       "chord": "B",
       "text": "دیدی براش یه شوخی",
       "t": 12.0
      },
      {
       "chord": "D#m",
       "text": "ساده بودم",
       "t": 12.0
      }
     ],
     [
      {
       "chord": "A#m-D#m",
       "text": "گفتم اینا",
       "t": 15.0
      },
      {
       "chord": "A#m-D#m",
       "text": "توهمه",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "که از",
       "t": 15.0
      },
      {
       "chord": "A#m",
       "text": "نبودن تو",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "میترسم",
       "t": 15.0
      },
      {
       "chord": "B-C#",
       "text": "... تهش",
       "t": 15.0
      },
      {
       "chord": "B-C#",
       "text": "دیدم که",
       "t": 15.0
      },
      {
       "chord": "C#",
       "text": "اونی که",
       "t": 15.0
      },
      {
       "chord": "B",
       "text": "میباره این بارو",
       "t": 15.0
      },
      {
       "chord": "D#m",
       "text": "منم",
       "t": 15.0
      }
     ]
    ]
   },
   {
    "label": "بند 2",
    "lines": [
     [
      {
       "chord": "D#m",
       "text": "یادت",
       "t": 18.0
      },
      {
       "chord": "A#m",
       "text": "میاد",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "حرفایی که چه",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "راحت",
       "t": 18.0
      },
      {
       "chord": "G#m",
       "text": "زدی تو",
       "t": 18.0
      },
      {
       "chord": "B",
       "text": "زیرش ... منو",
       "t": 18.0
      },
      {
       "chord": "C#",
       "text": "کشید به مات عشق با",
       "t": 18.0
      },
      {
       "chord": "D#m",
       "text": "ظاهر سر به زیرش",
       "t": 18.0
      }
     ],
     [
      {
       "chord": "A#m",
       "text": "داری پلاک",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "برگشتی و",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "یکی یکی",
       "t": 21.0
      },
      {
       "chord": "C#",
       "text": "خراب",
       "t": 21.0
      },
      {
       "chord": "B",
       "text": "میکنی ... بی معرفت بگو به من رو",
       "t": 21.0
      },
      {
       "chord": "D#m-A#m-C#",
       "text": "قلب کی حساب میکنی",
       "t": 21.0
      }
     ]
    ]
   },
   {
    "label": "↻ تکرار «حماقت منو ببین»",
    "lines": [
     [
      {
       "chord": "↻",
       "text": "حماقت منو ببین …",
       "t": 24.0
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "gm1119",
  "title": "بسمه",
  "artist": "بهنام بانی",
  "genre": "پاپ",
  "dateFa": "۲۸ آذر ۱۴۰۵",
  "isNew": false,
  "key": "Cm",
  "difficulty": "سخت",
  "poster": "posters/gm1119.svg",
  "source": "editorial",
  "description": "آکورد گیتار آهنگ بسمه از بهنام بانی در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
  "sourceRef": {
   "name": "گیتارمن (guitareman.rzb.ir)",
   "url": "https://guitareman.rzb.ir/post/1119"
  },
  "credit": {
   "name": "گیتارمن",
   "url": "https://guitareman.rzb.ir/post/1119",
   "profile": "#/post/guitareman"
  },
  "sections": [
   {
    "label": "بند 1",
    "lines": [
     [
      {
       "chord": "Cm",
       "text": "بسمه",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "هرچی تنها شدم",
       "t": 0.0
      },
      {
       "chord": "Cm",
       "text": "شکستم دیگه بسمه /",
       "t": 0.0
      },
      {
       "chord": "Gm",
       "text": "دلمو بازی نمیدم",
       "t": 0.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "دیگه بسمه تنهایی /",
       "t": 3.0
      },
      {
       "chord": "Fm",
       "text": "بزار حس کنم اینجایی /",
       "t": 3.0
      },
      {
       "chord": "Ab",
       "text": "تو که میدونی هنوزم زخمه",
       "t": 3.0
      },
      {
       "chord": "Gm",
       "text": "دلم",
       "t": 3.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "تو بری همه چی داغونه /",
       "t": 6.0
      },
      {
       "chord": "Fm",
       "text": "همه چیه منی دیوونه /",
       "t": 6.0
      },
      {
       "chord": "Ab",
       "text": "چجوری جداییتو بفهمه",
       "t": 6.0
      },
      {
       "chord": "Gm",
       "text": "دلم",
       "t": 6.0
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
       "text": "نرو رد نشو از دله سادم /",
       "t": 9.0
      },
      {
       "chord": "Bb",
       "text": "نرو من که اجازه ندادم /",
       "t": 9.0
      },
      {
       "chord": "Ab",
       "text": "نرو لعنتی اشک یه مرد و",
       "t": 9.0
      },
      {
       "chord": "Gm",
       "text": "نریز",
       "t": 9.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "نرو بسه غرورم و نشکن /",
       "t": 12.0
      },
      {
       "chord": "Bb",
       "text": "نگو خسته شدی دیگه از من /",
       "t": 12.0
      },
      {
       "chord": "Ab",
       "text": "نرو لعنتی هیچکی شبیه تو",
       "t": 12.0
      },
      {
       "chord": "Gm",
       "text": "نیس",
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
       "chord": "Cm",
       "text": "چی به روز تو اومده آخه بگو /",
       "t": 15.0
      },
      {
       "chord": "Ab-Bb-Cm",
       "text": "پس علاقه و عشق تو کو /",
       "t": 15.0
      },
      {
       "chord": "Fm-Gm-Ab",
       "text": "چرا انقد",
       "t": 15.0
      },
      {
       "chord": "Ab",
       "text": "سردی",
       "t": 15.0
      },
      {
       "chord": "Gm",
       "text": "باهام",
       "t": 15.0
      }
     ],
     [
      {
       "chord": "Cm",
       "text": "بخاطر من بگو اون که دل تو رو برده کیه /",
       "t": 18.0
      },
      {
       "chord": "Ab-Bb-Cm",
       "text": "بگو فرقی که داره چیه /",
       "t": 18.0
      },
      {
       "chord": "Fm-Gm-Ab",
       "text": "تو چرا",
       "t": 18.0
      },
      {
       "chord": "Ab",
       "text": "بد کردی",
       "t": 18.0
      },
      {
       "chord": "Gm",
       "text": "باهام",
       "t": 18.0
      }
     ]
    ]
   }
  ]
 },
{
 "slug": "gmc0",
 "title": "قطار",
 "artist": "سینا پارسیان",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc0.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ قطار از سینا پارسیان در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "ما رفیقیم درست مثل زخم و نمک و",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "خون و جگر",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "مثل اشک و گونه و",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "تیغ و سپر",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "مثل نعش پسر و",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "دوش پدر",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "قفست را بشکن گرچه قفس من باشم",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "قسمت این بوده که من در صف دشمن باشم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "من قطارم تو مسافر برو من",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "میبایست تا دم مرگ به روی ریل",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "آهن باشم",
      "t": 9.0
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
      "text": "یک عمر به عشقت",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "غم بسیار کشیدم",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "بر طعنه ی مردم",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "خط انکار کشیدم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "هی سوت کشیدم",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "ز سرم دود",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "بلند شد هی رفتم",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "و هی رفتم",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "و سیگار",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "کشیدم",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «یک عمر به عشقت»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "یک عمر به عشقت …",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "قسمت میدهم از من بگذر راهی نیست",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "سرنوشت من و تقدیر تو همراهی نیست",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ای طناب کهنه پوسیده ی خاطرخواهی",
      "t": 24.0
     },
     {
      "chord": "C",
      "text": "برو هم قد تو در سینه ی من",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "چاهی نیست",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc2",
 "title": "ستاره",
 "artist": "رامین بی‌باک",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc2.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ستاره از رامین بی‌باک در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "میخوام بهت ثابت شه دیوونم",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "شدی",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "زندگیم شدی",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "جونم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "حالی که تو این روزا",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "دارم به تو",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "و عشق تو",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "مدیونم",
      "t": 3.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «حالی که تو این روزا»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "حالی که تو این روزا …",
      "t": 6.0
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
      "text": "من همه دنیارو با تو دارم",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "کیو جات بذارم",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "کی به جز تو",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "میتونه قلبمو آروم کنه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "تویی تک ستارم",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "همه ی دار و ندارم",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "اون چشا",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "میتونه",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "جادوم کنه",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «من همه دنیارو»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "من همه دنیارو با تو دارم …",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "همین که تو باشی برام بسه تو",
      "t": 18.0
     },
     {
      "chord": "G",
      "text": "خود",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "خود",
      "t": 18.0
     },
     {
      "chord": "G",
      "text": "آرزوهامی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "دیگه چیزی نمیخوام از دنیا",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "تو",
      "t": 21.0
     },
     {
      "chord": "G",
      "text": "درست همون که",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "میخوامی",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «دیگه چیزی نمیخوام»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "دیگه چیزی نمیخوام از دنیا …",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc11",
 "title": "آزادی",
 "artist": "سامان جلیلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc11.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ آزادی از سامان جلیلی در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "نمیتونی بمونی خب",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "برو",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "صدای پای",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "رفتن تورو",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "هزار بار",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "شنیدم اینم",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "روش چه کاریه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "کی میدونه چه",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "حالی دارمو",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "دیگه نپرسه",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "هیشکی حالمو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "کجاست عشق",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "شیرین کی",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "فرهاده چه کاریه",
      "t": 9.0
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
      "text": "آزادی من",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "بهت حق میدم",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "من تورو",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "بخشیدم آزادی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "هر چی شه",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "تقدیرم من",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "خود تقصیرم آزادی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "من بهت حق",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "میدم من تورو",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "بخشیدم آزادی",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «هر چی شه تقدیرم»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "هر چی شه تقدیرم من …",
      "t": 21.0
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
      "text": "من عشقو یاد",
      "t": 24.0
     },
     {
      "chord": "C#",
      "text": "کی دادم",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "تقاص این",
      "t": 24.0
     },
     {
      "chord": "C#",
      "text": "گناهو دادم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "از اولم",
      "t": 27.0
     },
     {
      "chord": "C#",
      "text": "دل تو",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "واسه من نبود",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "این آخرین",
      "t": 30.0
     },
     {
      "chord": "C#",
      "text": "قراره",
      "t": 30.0
     },
     {
      "chord": "Cm",
      "text": "عشقم تو بودی",
      "t": 30.0
     },
     {
      "chord": "C#",
      "text": "عشق و نور چشمم",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «از اولم دل تو»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "از اولم دل تو واسه من نبود …",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc14",
 "title": "بارون نم نم",
 "artist": "محمد علیزاده",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc14.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بارون نم نم از محمد علیزاده در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "همه",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "زندگیم",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "رفت از",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "زندگیم رو",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "لب هام فقط",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "آه و افسوس دارم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "اگه",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "آخرین",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "روزه پس واسه",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "چی مثل روز اول",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "تو رو دوست دارم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "اگه",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "آخرین",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "روزه",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "پس واسه",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "چی مثل روز اول",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "میمیرم برات",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تو",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "حق",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "منی از همه",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "زندگی ولی حق ندارم",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "بمونم باهات",
      "t": 9.0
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
      "text": "بارون نم نم",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "اومد و",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "رو قلب من",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "غم اومد و من دیگه",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "دخلم",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "اومد و",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "ازت خبر نیست",
      "t": 15.0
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
      "text": "خیلی",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "چیزا بود که",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "بگم دردامو",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "ریختم تو خودم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تنهام",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "گذاشتی له شدم",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "ازت خبر نیست که نیست",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "من",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "عشقو",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "فقط با تو",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "میشناختم تو فکرم",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "چه رویایی",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "ساختم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "تا دستای تو خیلی راهی نبود ولی",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "باختم عشقو",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "بدم باختم",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc15",
 "title": "تنهاترین",
 "artist": "رضا صادقی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc15.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ تنهاترین از رضا صادقی در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "نخواستم بفهمی چقدر",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "بی قرارم نداشتم تو اون حال بمونی کنارم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "چجوری آخه",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "باورت شد که دوست",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "ندارم چرا",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "دردمو تو",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "نگاه",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "ندیدی",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "ندیدی که تو حسرت تو",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "میسوزم یه روزی میفهمی چی اومد به روزم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "نموندی ولی چشم",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "به راه تو موندم",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "هنوزم میتونم",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "بفهمم",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "بی من",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "چی",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "کشیدی",
      "t": 9.0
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
      "text": "نخواستم",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "نخواستم که توی دلت",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "غم بشینه",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "نذاشتم",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "نذاشتم کسی گریه",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "هامو ببینه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "کسی که ازت",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "خواست",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "بری",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "بی تو",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "تنهاترینه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "چه جوری میذاشتم",
      "t": 18.0
     },
     {
      "chord": "Eb",
      "text": "بمونی و پرپر",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "شی پیشم یه جوری",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "شکستم شکسته",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "تر از این",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "نمیشم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "عزیزم",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "دارم",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "از نبود",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "تو دیوونه",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "میشم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "دارم از",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "نبود تو",
      "t": 24.0
     },
     {
      "chord": "Fm",
      "text": "دیوونه میشم",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc16",
 "title": "ماه",
 "artist": "سینا پارسیان",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc16.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ماه از سینا پارسیان در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "بی آن که چیزی یادمان",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "باشد بی آنکه حرفی در میان باشد",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "بگذر ز من",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "بگذار تا",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "تنها",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "یک ماه در این",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "آسمان باشد",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تقدیر من این است راهی",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "نیست عشقی که گاهی هست گاهی نیست",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "شکی در این که",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "بی گناهی",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "نیست",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "اما ز من دوری",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "کن و بگذر",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بی آنکه حرفی",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "در میان باشد",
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
      "chord": "Cm",
      "text": "تو را میبوسم از دور ولی",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "با نا امیدی",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "تو حق داری از این عشق",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "به جز دوری چه دیدی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو را از دست دادم تو",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "پایم ایستادی",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "نبودم آن که دیدی",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "غلط تشخیص دادی",
      "t": 18.0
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
      "text": "دوری کن از دیوانه ای",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "چون من این بهترین",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "راه است دیوانه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "در آسمان من فقط",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "جای مهتاب",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "یک ماه است",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "دیوانه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "از هر چه میگفتم",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "پشیمانم مانند",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "موهایت پریشانم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "اما خودم هم خوب",
      "t": 30.0
     },
     {
      "chord": "Gm",
      "text": "میدانم",
      "t": 30.0
     },
     {
      "chord": "Ab",
      "text": "این آخرین راه است",
      "t": 30.0
     },
     {
      "chord": "Cm",
      "text": "دیوانه",
      "t": 30.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc17",
 "title": "عادلانه نیست",
 "artist": "رضا بهرام",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc17.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عادلانه نیست از رضا بهرام در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "عادلانه نیست",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "بی تو",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "سر کنم بی",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "هوای تو",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "عادلانه نیست",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "دوریه من",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "از دستای",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "تو",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "عادلانه نیست",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "من بمانم",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "و حسرت",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "مدام",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "عادلانه نیست",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "قسمتم از این",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "عشق نا",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "تمام",
      "t": 9.0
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
      "text": "هم مسیر من",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "حال زندگی",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "رو به راه",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "نیست",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "هم مسیر من",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "حق ما دوتا",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "درد و آه نیست",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «هم مسیر من»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "هم مسیر من حال زندگی …",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "سهم ما از این",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "زندگی",
      "t": 21.0
     },
     {
      "chord": "Bm",
      "text": "چرا عادلانه",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "نیست",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بی تو این شب",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "ناتمام من",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "عاشقانه",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "نیست",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بی تو میروم",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "جانم از",
      "t": 27.0
     },
     {
      "chord": "Bm",
      "text": "سرم ای پناه",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "من",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "پای من بمان",
      "t": 30.0
     },
     {
      "chord": "Em",
      "text": "بی تو",
      "t": 30.0
     },
     {
      "chord": "Bm",
      "text": "خسته ام تکیه",
      "t": 30.0
     },
     {
      "chord": "F#m",
      "text": "گاه من",
      "t": 30.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «هم مسیر من»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "هم مسیر من حال زندگی …",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc18",
 "title": "همسایه",
 "artist": "سینا پارسیان",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc18.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ همسایه از سینا پارسیان در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "همسایه ی دیوار به",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "دیوارم خوابیدی و من",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "هنوز بیدارم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "تو ماه",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "سپیدی که نمی",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "تابی من ابر",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "سیاهم که نمیبارم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "بی رحم ترین آدم",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "دنیامی مربوط ترین",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "عاشق چشماتم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "من عاشقتم منی که",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "معمولا از آدم",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "بی عاطفه بیزارم",
      "t": 9.0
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
      "text": "از خونه ی من تا تو",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "چقدر",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "راهه دیواره من",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "اینقدر کوتاهه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اینقدر که وقتی که تو",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "خوابیدی",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "معلومه که",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "من هنوز",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "بیدارم",
      "t": 15.0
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
      "text": "تو نقطه ی پیوند شب و",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "روزی",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "خوش میبری و",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "خوب نمیدوزی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "روزم به شبم دوخته شد با",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "عشق تا صبح",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "بهم",
      "t": 21.0
     },
     {
      "chord": "Bbm",
      "text": "پلک",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "نمیذارم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تا صبح",
      "t": 24.0
     },
     {
      "chord": "Bbm",
      "text": "بهم پلک",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "نمیذارم",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc19",
 "title": "نوازش",
 "artist": "میثم ابراهیمی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "difficulty": "متوسط",
 "poster": "posters/gmc19.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نوازش از میثم ابراهیمی در گام Bbm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "سخته براش دیوونه وار",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "تب کنی",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "اما به جاش با",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "فکرش شب کنی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "روزاتو باش",
      "t": 3.0
     },
     {
      "chord": "D#m",
      "text": "تلخه به جات",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "یکی بیاد",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "دیوونگیت",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "نیاد به",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "چشماش",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تنهایی شب بشکنی تو خلوتت آخرشم خیابونا هم صحبت دردات",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "بشن",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "سخته که اشکات هم قدم شه با",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "بارونای این شهر",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "چقدر با عشق موهاشو میکردم",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "نوازش رقصید همه جوره به",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "سازش",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "این دل دیوونه ولی یه لحظه هم نبود حواسش",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "چقدر با عشق",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "سپردم این دلو یه جا",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "بش فکر نمیکردم",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "نخوادش",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "رفت تموم خوبی هام ده آخه این نبود جوابش",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "B",
      "text": "هیچکس قد من عاشق اون",
      "t": 24.0
     },
     {
      "chord": "Bbm",
      "text": "نیست که",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "مثل من کی آخه وایمیسه پای قلبش",
      "t": 27.0
     },
     {
      "chord": "Bbm",
      "text": "نذاره اون چشاش خیس شه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "اسمش قسم راستم بود به",
      "t": 30.0
     },
     {
      "chord": "Bbm",
      "text": "عشقش از همه خاص تر بود",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "رفت و دلخوشی ندارم چی",
      "t": 33.0
     },
     {
      "chord": "Bbm",
      "text": "آخه واسم موند",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «چقدر با عشق موهاشو»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "چقدر با عشق موهاشو میکردم نوازش …",
      "t": 36.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc20",
 "title": "زیبای چشم سفید",
 "artist": "شهاب مظفری",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "difficulty": "متوسط",
 "poster": "posters/gmc20.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ زیبای چشم سفید از شهاب مظفری در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "جونم به لب رسید",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "تا عاشقم شدی تا",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "بی قرار و مجنون",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "و شیدا",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "مثل خودم شدی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "حالا که وقتشه پاتو",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "عقب نکش تصویر",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "عشقو خاموشو",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "تنها رو پوست",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "شب نکش",
      "t": 3.0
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
      "text": "بی قراری نکن دلم",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "گریه زاری نکن دلم",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "قایق گم شدم ببین تا",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "کمر غرق",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "تو گلم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "استخونم شکسته شد در زدم هر جا",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "بسته شد",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "وقتی افسرده تر شدم",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "عشقمم دیگه",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "خسته شد",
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
      "chord": "Fm",
      "text": "وابسته تر شدم اون",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "خسته تر شدو با",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "خنده میگفت ای",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "بابا ول کن حرفای",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "بیخودو",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "بغض منو ندید اشک",
      "t": 18.0
     },
     {
      "chord": "C#",
      "text": "منو ندید تا",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "زندگیمون اومد",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "شروع شه اون به",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "تهش رسید",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "زیبای چشم سفید",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «بی قراری نکن دلم»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "بی قراری نکن دلم …",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc21",
 "title": "باز آمدم",
 "artist": "محسن چاوشی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc21.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ باز آمدم از محسن چاوشی در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "C#",
      "text": "بازآمدم بازآمدم از پیش",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "آن یار آمدم",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "در من نگر در من نگر",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "بهر تو غمخوار آمدم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "شاد آمدم شاد آمدم از",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "جمله آزاد آمدم",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "چندین هزاران سال شد",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "تا من به گفتار آمدم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "آن جا روم آن جا روم بالا بدم بالا روم",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "بازم رهان بازم رهان",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "کاین جا",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "به زنهار آمدم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "من مرغ لاهوتی بدم دیدی که ناسوتی شدم",
      "t": 9.0
     },
     {
      "chord": "D",
      "text": "دامش ندیدم ناگهان",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "در وی گرفتار آمدم",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "بند ۲",
   "lines": [
    [
     {
      "chord": "C#",
      "text": "من نور پاکم ای پسر",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "نه مشت خاکم مختصر",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "آخر صدف من نیستم",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "من در شهوار آمدم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "ما را به چشم سر مبین",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "ما را به چشم سر ببین",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "آن جا بیا ما را ببین",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "کان جا",
      "t": 15.0
     },
     {
      "chord": "D",
      "text": "سبکبار",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "آمدم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "از چار مادر برترم وز هفت آبا نیز هم",
      "t": 18.0
     },
     {
      "chord": "D",
      "text": "من گوهر کانی بدم",
      "t": 18.0
     },
     {
      "chord": "Bm",
      "text": "کاین جا",
      "t": 18.0
     },
     {
      "chord": "C#",
      "text": "به دیدار آمدم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "یارم به بازار آمده‌ست چالاک و هشیار آمده‌ست",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "ور نه به بازارم",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "چه کار",
      "t": 21.0
     },
     {
      "chord": "Bm",
      "text": "وی را",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "طلبکار",
      "t": 21.0
     },
     {
      "chord": "C#",
      "text": "آمدم",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc24",
 "title": "دیوونگی",
 "artist": "رامین بی‌باک",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "D#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc24.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دیوونگی از رامین بی‌باک در گام D#m، ریتم — — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "خوب بودی تو ذهنم",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "نمیتونی بد باشی",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "اونیکه حرفاشو",
      "t": 0.0
     },
     {
      "chord": "G#m",
      "text": "به من نمیزد باشی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "خوب میدونی قلبم به چی خوش",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "این روزا",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "راحت تو دنیایه تو",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "همیشه انکار میشم",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "تو این خونه کم کم دارم",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "به دیوار میشم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "میبندم چشمامو به یادت",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "بیدار",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "میشم",
      "t": 9.0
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
      "text": "من اونم که هنوز",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "خونش داره واسه تو میجوشه",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "لباسی که تو دوست داشتی",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "واسه کسی نمیپوشه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "من اونم که دلش میخواست تو دستای تو",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "جادو",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "شه",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "تو که نباشی این دیوونگی",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "میاد",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "سراغم",
      "t": 18.0
     },
     {
      "chord": "C#",
      "text": "یه چند وقتیه که به یاد تو",
      "t": 18.0
     },
     {
      "chord": "D#",
      "text": "پریده",
      "t": 18.0
     },
     {
      "chord": "G#m",
      "text": "خوابم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "من که چیزی نخواستم غیر موندن که",
      "t": 21.0
     },
     {
      "chord": "C#",
      "text": "دنیا جا بشه",
      "t": 21.0
     },
     {
      "chord": "G#m",
      "text": "تویه",
      "t": 21.0
     },
     {
      "chord": "Bbm",
      "text": "اتاقم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "اشکی شدم که از",
      "t": 24.0
     },
     {
      "chord": "Bbm",
      "text": "چشمت افتاد",
      "t": 24.0
     },
     {
      "chord": "D#m",
      "text": "اما ندیدی چه جوری",
      "t": 24.0
     },
     {
      "chord": "Bbm",
      "text": "میشکست",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "کجای راهی رو به بن بست میدونی",
      "t": 27.0
     },
     {
      "chord": "Bbm",
      "text": "راه",
      "t": 27.0
     },
     {
      "chord": "B",
      "text": "نرفتم",
      "t": 27.0
     },
     {
      "chord": "Bbm",
      "text": "هست",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc26",
 "title": "هولم نکن",
 "artist": "سینا شعبانخانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "G#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc26.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ هولم نکن از سینا شعبانخانی در گام G#m، ریتم — — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "دلی که رو هوا زدی",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "دادی دست",
      "t": 0.0
     },
     {
      "chord": "G#m",
      "text": "باد ببره",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "دلت و گوش مالی میدم",
      "t": 0.0
     },
     {
      "chord": "G#m",
      "text": "که عشق و از یاد ببره",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "با این همه هزاریم",
      "t": 3.0
     },
     {
      "chord": "C#m",
      "text": "که تو بخوای",
      "t": 3.0
     },
     {
      "chord": "G#m",
      "text": "بد شی باهام",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "یه حرفی رو دلم نشست",
      "t": 3.0
     },
     {
      "chord": "G#m",
      "text": "هولم نکن میگم الان",
      "t": 3.0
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
      "text": "تو اون دل دیوونت",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "جای منه",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "منم عاشقت میشم",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "جای همه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "اگه حالم و میدونی",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "درکم کن",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "بیا شر غم و",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "دیگه کمتر کن",
      "t": 9.0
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
      "text": "من که نازتو گرون میخرم",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "سنگتو به جون میزنم",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "واسه تو جنون دارم و",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "از بقیه دل میکنم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "این عاشق و نذار که بره",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "هی گره نزن رو گره",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "کی مثه منه واسه تو",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "اینقده",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "امون بت بده",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc27",
 "title": "یار روزای روشن",
 "artist": "سارا نائینی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "difficulty": "متوسط",
 "poster": "posters/gmc27.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یار روزای روشن از سارا نائینی در گام Bbm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "آمده",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "از خیالی",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "دور رو",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "برویم",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "نشسته",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "آمده گر چه خیلی",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "دیر با غروری",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "شکسته",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "روزگار",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "از منو",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "از او",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "خنده ها برده",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "بسیار",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "روبروی همو این",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "بار هر دو در حال",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "انکار",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "بازی",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "چرخ بازیگر",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "چرخش",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "شوخ",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "ایام",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "روبروی همو این",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "بار",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "مثل یک خواب",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "آرام",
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
      "chord": "Bbm",
      "text": "گفتنی",
      "t": 18.0
     },
     {
      "chord": "D#m",
      "text": "ها چه",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "آسان ست",
      "t": 18.0
     },
     {
      "chord": "C#",
      "text": "با رفیق",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "قدیمی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "سخته",
      "t": 21.0
     },
     {
      "chord": "D#m",
      "text": "گفتن ولی",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "از آن",
      "t": 21.0
     },
     {
      "chord": "C#",
      "text": "خاطرات",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "صمیمی",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "یار شب های بی پایان",
      "t": 24.0
     },
     {
      "chord": "D#m",
      "text": "یار",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "روزای",
      "t": 24.0
     },
     {
      "chord": "C#",
      "text": "روشن",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "تا ابد در زمان جاریست",
      "t": 27.0
     },
     {
      "chord": "F",
      "text": "خاطرات تو با",
      "t": 27.0
     },
     {
      "chord": "Bbm",
      "text": "من",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc29",
 "title": "نفسم",
 "artist": "بابک مافی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "difficulty": "متوسط",
 "poster": "posters/gmc29.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نفسم از بابک مافی در گام Fm، ریتم — — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "همین که مهربونه",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "دلت پام",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "میمونه دلت",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "خود عاشقیه",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "عزیزم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "ساده میگی عشق منی",
      "t": 3.0
     },
     {
      "chord": "F#",
      "text": "بهم زل میزنی",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "خود",
      "t": 3.0
     },
     {
      "chord": "F#",
      "text": "عاشقیه",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "عزیزم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "میره قلبم با صدای تو",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "خودمو میبینم",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "تو",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "چشمای",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "تو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "نفسم میره دیگه",
      "t": 9.0
     },
     {
      "chord": "D#m",
      "text": "برای تو",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "نفسم",
      "t": 9.0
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
      "text": "قلبم مال خود خودته",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "عشقم میزارمت",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "رو دوتا",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "چشمم",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "کاش بمونی",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "تو",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "برام",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "عزیزم مگه این دل",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "دست برداره",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "تورو",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "خیلی دوست داره",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "کاش بمونی",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "تو",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "برام",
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
      "chord": "Fm",
      "text": "هر دفعه حرف تو که میشه",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "تو دلم آتیشه",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "خاطرت",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "چه عزیزه",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "برام",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "عشقم منو کشته چشات",
      "t": 21.0
     },
     {
      "chord": "F#",
      "text": "نگم اینو برات",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "خاطرت",
      "t": 21.0
     },
     {
      "chord": "F#",
      "text": "که عزیزه",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "برام",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "مگه میشه به تو",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "دل ندم واست",
      "t": 24.0
     },
     {
      "chord": "D#m",
      "text": "حتی قید",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "دنیارو",
      "t": 24.0
     },
     {
      "chord": "D#m",
      "text": "زدم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "میبینی با قلبم",
      "t": 27.0
     },
     {
      "chord": "D#m",
      "text": "سمتت اومدم",
      "t": 27.0
     },
     {
      "chord": "C#",
      "text": "نفسم",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc31",
 "title": "خداحافظ",
 "artist": "محمد ستایش",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خداحافظ از محمد ستایش در گام Dm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بهم گفتی اشکام واسه تو",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "مهم نیس ... بهم گفتی میرم تا چشمات بشه خیس",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "واسه بار آخر نکردی نگاهم ...",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "فقط گفتی خوشبخت",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "نمیشیم ما با هم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "واست عشقو جز من نکرد هیشکی معنی ...",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "جلوتو گرفتم دلم گیره یعنی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "ولی تو به اشکام نکردی توجه ...",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "نباید به جز این",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "ازت داشت توقع",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بهت گفتم آخه چی شد آرزوهام ...",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "نرو از غم تو سفید میشه موهام",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Eb",
      "text": "تو گفتی که اصلا ندارم",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "به تو حس ...",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "نگو دیگه",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "چیزی",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "خداحافظ",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "خداحافظ",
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
      "chord": "Gm",
      "text": "از این قلب عاشق بریدی چه فوری ...",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "بهت گفتم آخه دلتو چطوری",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "شده راضی که من چشاتو نبینم ...",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "تو گفتی ندارم",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "دلی توی سینم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بهت گفتم عشقم خدا بوده شاهد ...",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "چه روزایی که من چشام بود به راهت",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "تو گفتی که بسه نزن حرف بی خود ...",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "چه مظلومه قلبم",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "چی فک کرد و چی شد",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc43",
 "title": "خط خاموش",
 "artist": "رضا عادلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc43.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خط خاموش از رضا عادلی در گام Dm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "اگه نمیخواستی بمونی",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "چرا",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "تو خلوت",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "من پاگذاشتی ...",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "آخه چرا بی",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "ابروم کردی",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "اگه تو دلت",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "کسی رو داشتی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "میخواستی انتقامتو",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "بگیری",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "مگه",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "شکستنت گناه من بود ...",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "تقاصشو",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "چرا من پس میدم",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "تو که لالایی",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "شبات صدای من بود",
      "t": 3.0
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
      "text": "تو این تنهایی با خودم",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "عکساتو دونه به دونه",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "میبینمو خیال",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "میبافم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "تمام سهم من شده",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "یه خط خاموشو",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "خاطره هایی",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "که کرده",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "کلافم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دلتنگتمو دلتنگیات برای کی",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "بجز منه بگو اصلا",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "حواس تو به من",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "هست",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "حال و هوام طوفانیه و",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "نفس ندارم و",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "کاشکی دلم",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "به دست تو نمی",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "شکست",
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
      "chord": "Dm",
      "text": "دلتنگم",
      "t": 18.0
     },
     {
      "chord": "Eb",
      "text": "این حس و",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "حالو دوس",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "ندارم",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "بعیده",
      "t": 18.0
     },
     {
      "chord": "Eb",
      "text": "بتونم",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "بعد تو دووم",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "بیارم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "دلگیرم",
      "t": 21.0
     },
     {
      "chord": "Eb",
      "text": "ازون نگاه",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "سرد و",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "سنگین",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "عجیبه",
      "t": 21.0
     },
     {
      "chord": "Eb",
      "text": "منو میبینی",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "اما",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "نمیخندی",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «تو این تنهایی با خودم»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "تو این تنهایی با خودم …",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc46",
 "title": "خودم خواستم",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "difficulty": "متوسط",
 "poster": "posters/gmc46.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خودم خواستم از روزبه بمانی در گام Bbm، ریتم — — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "چنان مردم از",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "بعد دل کندنت",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "که روح من",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "از خیر",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "این تن گذشت",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "گلایه ندارم نرو",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "گوش کن تو",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "باید بدانی",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "چه بر من گذشت",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تو باید بدانی",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "چه بر من گذشت",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "زمانی که دیدم",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "کجا",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "میروی",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "تقاصت همین است",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "عزیز دلم که",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "بنشینی از",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "کشتنم بشنوی",
      "t": 3.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "خودم خواستم با تمام وجود",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "با تویی که نبود ، عاشقانه بمانم",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "من این عشق را",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "با همین",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "کوه غم",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "روی دوش",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "دلم تا",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "ابد",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "میکشانم",
      "t": 6.0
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
      "text": "چنان شاخه‌ی خشک",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "روی درخت",
      "t": 9.0
     },
     {
      "chord": "D#m",
      "text": "میان زمین و",
      "t": 9.0
     },
     {
      "chord": "D#m",
      "text": "هوا مانده‌ام",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "برای تو که",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "سال ها رفته ای",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "چگونه بگویم",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "چرا",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "مانده ام ؟",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "چگونه بگویم",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "چرا عاشقم",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "مرا عشق",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "راه فریبی شده",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "چگونه تو را",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "میپرستم هنوز",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "عجب",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "روزگار",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "غریبی",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "شده",
      "t": 12.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc47",
 "title": "تمرین تنهایی",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc47.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ تمرین تنهایی از روزبه بمانی در گام Cm، ریتم — — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "تو از من چی رو",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "میگیری",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "همین حسی که",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "بخشیدی",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "چه فردایی",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "توو رویاته",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "که امروز",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "اونو فهمیدی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "من از تو چی رو",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "میگیرم",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "که تن میدی",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "به تبعیدم",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "نرو دنبال",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "آرامش من",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "این حسو",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "بهت",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "میدم",
      "t": 3.0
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
      "text": "شریک سقف",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "هم بودن",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "دلیل",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "موندگاری نیست",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "تو دنیای منی",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "اما به",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "دنیا",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "اعتباری",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "نیست",
      "t": 6.0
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
      "text": "سراب پیش چشماتو",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "یه اقیانوس",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "میبینی",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "منو که ماه تو بودم",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "داری",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "فانوس",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "میبینی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نمیدونم تو چی میخوای",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "از این تمرین",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "تنهایی",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "از اینکه نیستی با من",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "ولی",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "با من",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "همینجایی",
      "t": 12.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc48",
 "title": "حواست نیست",
 "artist": "سجاد فلاحی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "difficulty": "متوسط",
 "poster": "posters/gmc48.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ حواست نیست از سجاد فلاحی در گام Bbm، ریتم — — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند ۱",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "تو نبود تو اشک راه کشتن چشمامو میشناسه",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تو حواست نیست تنهاییش به کنار",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "این دفعه حرف",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "یه عمر احساسه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "دیدی حال منو که چه دردی میپیچه تو جونم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "بعد تو چجوری",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "پای این همه",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "خاطره باید",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "یه عمر بمونم",
      "t": 9.0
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
      "text": "خیلی سخته برام تو بری",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "منو این تب و بیتابی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تو نبودن تو منم و",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "شب و گریه و",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "بی خوابی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تا ابد واسه من همون احساس قشنگ و نابی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "تا ابد واسه",
      "t": 21.0
     },
     {
      "chord": "Bbm",
      "text": "من",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "رحم کن تو به من دیدن",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "جای خالی تو زوده",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "راهه رفتن عشق واسه من",
      "t": 27.0
     },
     {
      "chord": "C#",
      "text": "تو نبود من",
      "t": 27.0
     },
     {
      "chord": "F#",
      "text": "مسدوده",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "بعد از این واسه من زندگی",
      "t": 30.0
     },
     {
      "chord": "F#",
      "text": "توی این خونه",
      "t": 30.0
     },
     {
      "chord": "Bbm",
      "text": "نابوده نابوده",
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
      "chord": "Bbm",
      "text": "فکر دوری ازت این روزا شده بدجوری کابوسم",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "خیلی دلتنگم عکس تو واسه تسکین",
      "t": 36.0
     },
     {
      "chord": "Ab",
      "text": "دلتنگیم گاهی",
      "t": 36.0
     },
     {
      "chord": "C#",
      "text": "میبوسم",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "بعد رفتن تو واسه زندگی خیلی بی انگیزم",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "مدام حس میکنم بی تو چند وقته که",
      "t": 42.0
     },
     {
      "chord": "Ab",
      "text": "به باد رفته",
      "t": 42.0
     },
     {
      "chord": "C#",
      "text": "همه چیزم",
      "t": 42.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc49",
 "title": "حق میدم",
 "artist": "علی منتظری",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc49.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ حق میدم از علی منتظری در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "حق میدم من بهت",
      "t": 0.0
     },
     {
      "chord": "G#m",
      "text": "حق میدم",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "تو یه عمری",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "عاشقم بودی",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "بهت بد کردم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو میخواستی",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "بری اما",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "راهت و",
      "t": 3.0
     },
     {
      "chord": "G#m",
      "text": "سد کردم",
      "t": 3.0
     },
     {
      "chord": "E",
      "text": "اما حالا که",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "تو رفتی بهت",
      "t": 3.0
     },
     {
      "chord": "C#m",
      "text": "عادت کردم",
      "t": 3.0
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
      "text": "تو رو...",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "به هرکی",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "میپرستی",
      "t": 6.0
     },
     {
      "chord": "E",
      "text": "قسم",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "یه کاری کن",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "فراموشت",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "کنم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "باید که",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "ترک آغوشت",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "کنم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "تو رو...",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "به خاطرات",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "تلخمون",
      "t": 12.0
     },
     {
      "chord": "E",
      "text": "قسم",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "یه کاری کن",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "فراموشت",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "کنم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "E",
      "text": "باید که",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "ترک آغوشت",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "کنم",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "حق میدم من بهت",
      "t": 18.0
     },
     {
      "chord": "G#m",
      "text": "حق میدم",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "تو یه عمری",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "پای حرفای",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "دروغم موندی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو که حتی",
      "t": 21.0
     },
     {
      "chord": "B",
      "text": "یه دفعه",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "قلب منو",
      "t": 21.0
     },
     {
      "chord": "G#m",
      "text": "نشکوندی",
      "t": 21.0
     },
     {
      "chord": "E",
      "text": "تو که توی",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "خاطرات لعنتیم",
      "t": 21.0
     },
     {
      "chord": "C#m",
      "text": "جا موندی",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار همخوان",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "تو رو... به هرکی میپرستی قسم...",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc50",
 "title": "دو برابر",
 "artist": "شهاب مظفری",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc50.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دو برابر از شهاب مظفری در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "G",
      "text": "جای ناخونام رو دیوار تو رو",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "نقاشی کشید بشکنه",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "پایی که هیچ وقت به",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "گرد پاهات نرسید",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "شب که میشه دو برابر",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "نفسم میره برات",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "خوش به حالت که",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "میدونی یکی میمیره برات",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "خب",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "حالا که چی بگو من",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "چیکار کنم با",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "یه بغضه سنگین",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "آخه من کجا و",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "این عاشقی",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "کجا کار",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "خدا رو",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "ببین",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "هی واسه",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "آبرو داریه",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "خنده ی روی لبام",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "هی تو که رفتی توقعی نیست از",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "خاطره هام چیزی باقی نمونده که از",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "خدا چیزی بخوام",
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
      "chord": "G",
      "text": "تو نباشی پنجره بسته بمونه",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "بهتره دوست ندارم",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "بوی عطرت از سر",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "خونه بپره",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "کاش میشد یه جور بشه",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "یه شب یهو وا بشه",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "در من میمیرم واسه",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "این اومدنای بی خبر",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "لحظه به لحظه ی",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "من یعنی از تو",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "شکنجه شدن",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "از الان تا ابد",
      "t": 21.0
     },
     {
      "chord": "G",
      "text": "دیگه درد",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "تورو دارم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "وای به خاطره هات",
      "t": 24.0
     },
     {
      "chord": "Am-G-Am",
      "text": "به غمایی که داره میاد",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "دیگه تو اتاقمون",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "پامو",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "نمیذارم",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc52",
 "title": "مرا دیوانه کردی",
 "artist": "هوروش بند",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc52.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مرا دیوانه کردی از هوروش بند در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "رفتم از قلب تو انگار",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "فکرتم هر شبو",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "هر جا میره این دل",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "واست هر بار تو",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "مرا دیوانه کردی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "کاشکی نداشتم تو رو از",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "اولشم",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "نبودی تو",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "کاشکی که پیدات نمیشد",
      "t": 3.0
     },
     {
      "chord": "D",
      "text": "بد",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "دلمو شکوندی",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "تو نموندی تو",
      "t": 3.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «رفتم از قلب تو»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "رفتم از قلب تو انگار …",
      "t": 6.0
     }
    ]
   ]
  },
  {
   "label": "بند",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "ماهی برکه برقص",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "کام دنیام شده",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "تلخ بیخیاله هر چی",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "غصه ست دل به",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "دریا بزن",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "اون همه خاطره رو میبرم",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "غرق کنم به چه درد",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "میخوره دریا",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "با کی",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "خلوت کنم",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «کاشکی نداشتم»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "کاشکی نداشتم …",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc53",
 "title": "شلیک",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "difficulty": "متوسط",
 "poster": "posters/gmc53.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ شلیک از روزبه بمانی در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "گنجشک ترین آدم او من شده بودم",
      "t": 0.0
     },
     {
      "chord": "",
      "text": "او دغدغش بود مرا باز بگیرد",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "حرصش که درآمد بدنم خون به جگر شد",
      "t": 3.0
     },
     {
      "chord": "",
      "text": "من سیب شدم بلکه مرا گاز بگیرد",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "می آمد و میدید مرا مثل دوتا دوست",
      "t": 6.0
     },
     {
      "chord": "",
      "text": "من را به دلش یکسره نزدیک نمیکرد",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "در جوخه اعدام من بی همه چیزش",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "می آمد و پا میشد و شلیک نمیکرد",
      "t": 9.0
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
      "text": "دیوونتم با",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "اینکه",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "فهمیدم",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "یه عمره",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "این رابطه از سمت تو",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "عاشق نداره",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "انقدر نگو",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "احساست از دیوونگیته",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "احساس اسمش روشه",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "چون",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "منطق",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "نداره",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "من آرزویی",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "غیر",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "احساست",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "ندارم",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "از بس که رویامو",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "بهت نزدیک کردم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "یکبار که",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "دنبال ردت",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "رفته",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "بودم",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "من به خودم از پشت سر",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "شلیک",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "کردم",
      "t": 21.0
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
      "text": "حال من حال اون",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "آدم زخمیه",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "که خودش دیده زخمش چقدر کاریه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "اما جایی",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "نمیره",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "خوش نشسته",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "بمیره",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "من بمیرم بمونم",
      "t": 30.0
     },
     {
      "chord": "Bb",
      "text": "تهش عاشقم",
      "t": 30.0
     },
     {
      "chord": "Ab",
      "text": "بی تو این حسم این عشقم این منطقم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تا تو باشی",
      "t": 33.0
     },
     {
      "chord": "Gm",
      "text": "همینم",
      "t": 33.0
     },
     {
      "chord": "Ab",
      "text": "تا تو باشی",
      "t": 33.0
     },
     {
      "chord": "Gm",
      "text": "همینم",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "میری ببینی",
      "t": 36.0
     },
     {
      "chord": "Cm",
      "text": "جات و با کی",
      "t": 36.0
     },
     {
      "chord": "Gm",
      "text": "میشه پر",
      "t": 36.0
     },
     {
      "chord": "Cm",
      "text": "کرد",
      "t": 36.0
     },
     {
      "chord": "Ab",
      "text": "با اینکه این دوری",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "تحمل کردنی نیست",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "تو انقدر",
      "t": 39.0
     },
     {
      "chord": "Bb",
      "text": "بودی کنار",
      "t": 39.0
     },
     {
      "chord": "Fm",
      "text": "من",
      "t": 39.0
     },
     {
      "chord": "Bb",
      "text": "بفهمی",
      "t": 39.0
     },
     {
      "chord": "Ab",
      "text": "جای کسی با هیچ کس",
      "t": 39.0
     },
     {
      "chord": "Fm",
      "text": "پر",
      "t": 39.0
     },
     {
      "chord": "Cm",
      "text": "کردنی نیست",
      "t": 39.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc56",
 "title": "خاک",
 "artist": "مهدی یراحی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc56.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خاک از مهدی یراحی در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "دارم از سرزمینه داغ دیدم از این خاکه",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "بر از پرواز میگم ...",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "هنوزم زیر بارونه گلولست",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "دارم از غربته اهواز میگم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "هوا هر روز بدتر",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "آب کمتر",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "تمامه کار مردم انتظاره",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "مگه میشه",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "نشه کاری واسش کرد",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "واسه خاکی که",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "اینقد درد",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "داره",
      "t": 3.0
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
      "text": "آخه تا کی واسه حاله هوامون قراره",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "رد بارونو",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "بگیریم ...",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "واسه آبادیه",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "یک جایه دیگه",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "نباید جون",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "کارونو",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "بگیریم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نباید جون",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "کارونو بگیریم",
      "t": 9.0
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
      "text": "تویی که عمرتو تو جنگ بودی",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "توکه با گاز خردل آشنایی",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "خدایی",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "این هوای غرق در خاک",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "چه فرقی",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "میکنه با",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "شیمیایی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "یه شهری که طلا تویه رگاشه",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "بذار خونه تنش خرجه خودش شه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "یه خاکی که به دنیا نفت میده",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "بذار چند قطرشم خرج خودش شه",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار همخوان",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "آخه تا کی واسه حاله هوامون …",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc58",
 "title": "امیر کائنات",
 "artist": "رضا صادقی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "difficulty": "متوسط",
 "poster": "posters/gmc58.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ امیر کائنات از رضا صادقی در گام Gm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "ای امیر بی نظیر",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "کائنات ...",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "ای زلال",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "اشک تو آب حیات",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "مادرت گفته به تو",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "الماس من ...",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "جان تو جان",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "حسین",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "عباس",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "من",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "من تمام عمر",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "نامت برده ام ...",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "روزی از",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "خانه کرامت خورده ام",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "معرفت پیش تو",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "قد خم میکند ...",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "سجده بر",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "سالار",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "عالم",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "میکند",
      "t": 9.0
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
      "text": "سرو والا قامت",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "ام البنین ...",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "در میان",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "نیزه های",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "آتشین",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ماه زیبای بنی هاشم ببین ...",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "گشته ام",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "آواره ای",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "خلوت",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "نشین",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ای امید لحظه های ناگذیر ...",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "ساقی بی دست",
      "t": 18.0
     },
     {
      "chord": "Eb",
      "text": "دستم را",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "بگیر",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دست بی دستان گرفتن کار توست ...",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "دست گیرم",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "بودی از روز",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "نخست",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 3",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "با که گویم شوق و شور",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "من تویی ...",
      "t": 24.0
     },
     {
      "chord": "Eb",
      "text": "مهربان سنگ",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "صبور من تویی",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ساقی لب تشنه تا روز ابد ...",
      "t": 27.0
     },
     {
      "chord": "F",
      "text": "آب از رویت",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "خجالت",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "میکشد",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "ای که دل در دام عشقت شد اسیر ...",
      "t": 30.0
     },
     {
      "chord": "F",
      "text": "ساقی بی دست",
      "t": 30.0
     },
     {
      "chord": "Eb",
      "text": "دستم را",
      "t": 30.0
     },
     {
      "chord": "F",
      "text": "بگیر",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "دستم را بگیر ...",
      "t": 33.0
     },
     {
      "chord": "F",
      "text": "دستم را بگیر ...",
      "t": 33.0
     },
     {
      "chord": "Gm",
      "text": "دستم را بگیر",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc59",
 "title": "دلخون",
 "artist": "محسن چاوشی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "difficulty": "متوسط",
 "poster": "posters/gmc59.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دلخون از محسن چاوشی در گام Em، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "وقتی که شب حکم",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "شبیخون داد ...",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "صحرا پر از",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "خون کبوتر شد",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "توی چشام دریای",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "بارونو ...",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "توی گلوم بارون",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "خنجر شد",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "از آب یاد مبهمی",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "دارم ...",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "چون تشنه ام",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "سیراب میمیرم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از مردم بزدل",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "دلم خونه ...",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "از کوفه دلگیر",
      "t": 9.0
     },
     {
      "chord": "B7",
      "text": "دلگیرم",
      "t": 9.0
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
      "text": "ای کاش پیش خواهرم",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "بودم ...",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "تا باز مرهم رو",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "برم میذاشت",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "دستی بریده دست",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "مظلومی ...",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "گل روی قبر مادرم",
      "t": 15.0
     },
     {
      "chord": "B7",
      "text": "میذاشت",
      "t": 15.0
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
      "text": "ایمان من بی وقفه",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "رنجم داد ...",
      "t": 18.0
     },
     {
      "chord": "B",
      "text": "آزاده بودم بس",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "جفا دیدم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "مکر و دو رنگی ظلم و",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "بد قولی ...",
      "t": 21.0
     },
     {
      "chord": "B",
      "text": "آه از اهل دنیا کی",
      "t": 21.0
     },
     {
      "chord": "B7",
      "text": "وفا دیدم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "دنیای بی ارزش چه",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "میدونه ...",
      "t": 24.0
     },
     {
      "chord": "B",
      "text": "کی غصه داره کی",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "دلش خونه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "این درد که غمگین تر",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "از درده ...",
      "t": 27.0
     },
     {
      "chord": "B",
      "text": "این خونه که قرمز تر",
      "t": 27.0
     },
     {
      "chord": "B7",
      "text": "از خونه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "حس میکنم از دور از",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "نزدیک ...",
      "t": 30.0
     },
     {
      "chord": "B",
      "text": "عطر حرم عطر",
      "t": 30.0
     },
     {
      "chord": "Em",
      "text": "شهیدارو",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "بیزارم از این خیل ابن",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "الوقت ...",
      "t": 33.0
     },
     {
      "chord": "B",
      "text": "پس میزنم ابن",
      "t": 33.0
     },
     {
      "chord": "B7",
      "text": "الیزیدارو",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار همخوان",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "ای کاش پیش خواهرم …",
      "t": 36.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc60",
 "title": "باور من",
 "artist": "محمد اسماعیلی و حسین تقی زاده",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "D#m",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ باور من از محمد اسماعیلی و حسین تقی زاده در گام D#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "اشکامو نمیبینی",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "دردامو نمیگیری",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "دستامو از",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "گذشته پرم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "تنهامو آسمونم",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "قهر بامو",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "نمیبینم فردامو",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "تو نباشی گلم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "آرومم کن هنوزم",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "داغونم بی تو",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "زیر بارونم چرا",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "خالیه جات",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "آشوبم تویی دور",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "اما خوبم نباشی",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "مغلوبم پیش",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "خاطره هام",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "من به هوای",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "چشات همه",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "خاطراتو دنبال",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "تو میگردم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "نفسامو بعد از",
      "t": 15.0
     },
     {
      "chord": "B-Bbm-G#m",
      "text": "نگاه تو",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "گم کردم",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "تویی مرهم",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "زخم شبای پر از دردم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "تو باور من",
      "t": 18.0
     },
     {
      "chord": "G#m",
      "text": "بیا آرزوی",
      "t": 18.0
     },
     {
      "chord": "C#",
      "text": "هر لحظه و",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "ثانیه هام",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "بیا معنی هر",
      "t": 21.0
     },
     {
      "chord": "B",
      "text": "نفس از",
      "t": 21.0
     },
     {
      "chord": "Bbm",
      "text": "همه",
      "t": 21.0
     },
     {
      "chord": "G#m",
      "text": "خاطره هام",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "بیا واسه همیشه",
      "t": 24.0
     },
     {
      "chord": "G#m",
      "text": "توو تک تک",
      "t": 24.0
     },
     {
      "chord": "D#m",
      "text": "قافیه هام",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "دیوونتم نرو دیگه",
      "t": 27.0
     },
     {
      "chord": "C#",
      "text": "نمیتونم بگو",
      "t": 27.0
     },
     {
      "chord": "B",
      "text": "واسه تو میمونم",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "تا همیشه برام",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "میخونم این ترانه رو",
      "t": 30.0
     },
     {
      "chord": "C#",
      "text": "میدونم میری",
      "t": 30.0
     },
     {
      "chord": "B",
      "text": "تنها میمونم",
      "t": 30.0
     },
     {
      "chord": "Bb",
      "text": "پای قول و قرار",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "ممنونتم من عذابمو",
      "t": 33.0
     },
     {
      "chord": "C#",
      "text": "مدیونم به نگاه تو",
      "t": 33.0
     },
     {
      "chord": "B",
      "text": "ممنوعم به ی",
      "t": 33.0
     },
     {
      "chord": "Bb",
      "text": "جرعه نگاه",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "این خونه تو نباشی ی زندونه",
      "t": 36.0
     },
     {
      "chord": "C#",
      "text": "که میگیره همش",
      "t": 36.0
     },
     {
      "chord": "B",
      "text": "بهونه دل من",
      "t": 36.0
     },
     {
      "chord": "Bb",
      "text": "به فدات",
      "t": 36.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc61",
 "title": "کور بودم",
 "artist": "علی عبدالمالکی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "difficulty": "متوسط",
 "poster": "posters/gmc61.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ کور بودم از علی عبدالمالکی در گام Em، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "تو رو داشتم",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "ولی تو",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "خواب بودم",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "کنارم بودی",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "اما دور",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "بودم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "نفهمیدم داری",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "از دست",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "میری",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "تو رو میدیدم",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "اما کور",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "بودم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "نمیذاشتی بفهمم",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "گریه",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "هاتو",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "نمیخواستی دلم",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "آشوب",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "باشه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "همه چیو خراب",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "کردم",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "میدونم",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "تو میخواستی همه چی",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "خوب",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "باشه",
      "t": 9.0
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
      "text": "حواسم پرت",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "دنیای خودم",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "بود",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "نمی دیدم چقدر",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "بی تاب بودی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو رو داشتم",
      "t": 15.0
     },
     {
      "chord": "D",
      "text": "ولی تو",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "خواب بودم",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "نفهمیدم چرا",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "بی خواب",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "بودی",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc66",
 "title": "مسلخ",
 "artist": "محسن چاوشی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc66.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مسلخ از محسن چاوشی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "داغ جوون دیده‌ی",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "پرپر منم",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "مسلخ سروای",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "تناور منم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "باغ گل بی بر و",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "بی برگ من",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "حرمت آهوی",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "جوون مرگ من",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "ناجی باغ گل",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "بی برگ کو",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "ضامن آهوی",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "جوون مرگ کو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "شب شد و پیک تب و",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "غم سر رسید",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "عطر گلاب از خود",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "قمصر رسید",
      "t": 9.0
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
      "text": "جنگو جلو جهل و",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "جنون آوردن",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "دختر شاه",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "پریونو بردن",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "حال من از رفته و",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "مونده بد شد",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "قالی کرمون تو",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "دبی لگد شد",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "غیرت من خار",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "بیابون شده",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "بی تو کفن خواب",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "خیابون شده",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "بغض من از سنگ و",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "سفاله ولی",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "این من و این",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "گریه بگو یا علی",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 3",
   "lines": [
    [
     {
      "chord": "F",
      "text": "حق ابرای جهان",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "در توئه آخ",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "نگو بغض اخوان",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "در توئه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "رحم به ابرای",
      "t": 27.0
     },
     {
      "chord": "D",
      "text": "بهارم کنین",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "شاخه گلی",
      "t": 27.0
     },
     {
      "chord": "D",
      "text": "خرج مزارم کنین",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "جهلو جلو جرم و",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "جنون آوردن",
      "t": 30.0
     },
     {
      "chord": "F",
      "text": "دختر شاه",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "پریونو بردن",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "دست عجم خار",
      "t": 33.0
     },
     {
      "chord": "D",
      "text": "رطب میخوره",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "شیره نخلارو",
      "t": 33.0
     },
     {
      "chord": "D",
      "text": "عرب میخوره",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "F",
      "text": "تا میری آتیش بکشی",
      "t": 36.0
     },
     {
      "chord": "Am",
      "text": "غماتو",
      "t": 36.0
     },
     {
      "chord": "F",
      "text": "پیرهن عثمون",
      "t": 36.0
     },
     {
      "chord": "Am",
      "text": "میکنم صداتو",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "از من و از غیرتم",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "ای هم نفس",
      "t": 39.0
     },
     {
      "chord": "F",
      "text": "گریه به خاک پدری",
      "t": 39.0
     },
     {
      "chord": "Am",
      "text": "موند و بس",
      "t": 39.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار همخوان",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "تا میری آتیش بکشی غماتو …",
      "t": 42.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc69",
 "title": "لبخندت",
 "artist": "علیرضا ادیب",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ لبخندت از علیرضا ادیب در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "چشمای تو دیدنی",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "ترین حالت عشقه ...",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "لبخند تو دلفریب",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "ترین عادت",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "عشقه",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو پیچ و تاب موهای تو",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "میرسم",
      "t": 3.0
     },
     {
      "chord": "D",
      "text": "به",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "دریا ...",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "میرقصی و میرقصه",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "به سازت",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "همه دنیا",
      "t": 3.0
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
      "text": "عشق یعنی",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "لبخندت",
      "t": 6.0
     },
     {
      "chord": "Bm-A-G",
      "text": "دل منی که میره ... آرامش",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "چشمات",
      "t": 6.0
     },
     {
      "chord": "Bm-A-G",
      "text": "یه حس بی نظیره",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "عشق یعنی",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "همین حال خوش",
      "t": 9.0
     },
     {
      "chord": "Bm-A-G",
      "text": "دلت کنارم ... یعنی",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "دستتو",
      "t": 9.0
     },
     {
      "chord": "Bm-A-G",
      "text": "بگیرم و تنهات نذارم",
      "t": 9.0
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
      "text": "رگ خواب دلم",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "دست توئه بمون کنارش ...",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "میخندی",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "غم و غصه",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "میره رد کارش",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "وقتی که میخندی دلمو",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "میکنی",
      "t": 15.0
     },
     {
      "chord": "D",
      "text": "از",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "جاش ...",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "تورو دوس دارم",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "تا ابد کنار",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "من باش",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «عشق یعنی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "عشق یعنی …",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc70",
 "title": "پرواز",
 "artist": "فرهان صادقی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "difficulty": "متوسط",
 "poster": "posters/gmc70.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ پرواز از فرهان صادقی در گام Fm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "پرواز کن",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "پرواز کن تا آسمان ... تا رویایی ترین",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "رویای",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "عاشقان،",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "پرواز کن",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "پرواز کن",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "پرواز کن",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "پرواز کن",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "تا اوج رسیدن ها دیدن ها ... احساس خوبه از همه چیز",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "رهیدن",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "ها،",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "پرواز کن",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "پرواز کن",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "پرواز کن",
      "t": 3.0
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
      "text": "رها",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "شو رها",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "شو",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "رها شو ...",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "به عشق",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "آشنا",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "آشنا",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "شو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "رها شو",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "رها شو",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "رها شو ...",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "تو",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "فارغ ز رنگ",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "فنا شو",
      "t": 9.0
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
      "text": "به آبی ترین",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "بزم پرواز ...",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "تو کوک کن",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "ساز دل",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "هم آواز",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "تو بال و پر عشق",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "باش و ...",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "دل انگیز ترین نبض",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "هر نوا شو",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «رها شو رها شو»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "رها شو رها شو …",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc74",
 "title": "از عشق بگو",
 "artist": "رضا بهرام",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc74.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ از عشق بگو از رضا بهرام در گام F#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "دلداده ی",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "توام",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "رویای",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "هر شبی",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "عاشق نمیشدم",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "عاشق شدم ببین",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "رفتی از کنارم",
      "t": 3.0
     },
     {
      "chord": "E",
      "text": "اما رفتنت پر از معما",
      "t": 3.0
     },
     {
      "chord": "D",
      "text": "حیف",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "گفتمت از عشق و باور",
      "t": 3.0
     },
     {
      "chord": "E",
      "text": "گفتی از نگاه آخر",
      "t": 3.0
     },
     {
      "chord": "Db-D",
      "text": "حیف",
      "t": 3.0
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
      "text": "راحت از این دل مرو که",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "جانم میرود",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "هر کجا روانه شوم",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "صدایت میزنم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "جان من",
      "t": 9.0
     },
     {
      "chord": "D",
      "text": "رها به",
      "t": 9.0
     },
     {
      "chord": "Db",
      "text": "سوی تو شد",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "نگاه من",
      "t": 9.0
     },
     {
      "chord": "D",
      "text": "اسیر",
      "t": 9.0
     },
     {
      "chord": "Db",
      "text": "موی تو شد",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "دل به دریاها بزن از عشق بگو",
      "t": 12.0
     },
     {
      "chord": "E",
      "text": "زیبای من به هر کجا روی",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "کنار توام",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "جان جانانم تویی زیبا تویی رویا تویی",
      "t": 15.0
     },
     {
      "chord": "E",
      "text": "قسم به جان من",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "قسم نرو",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "چشمات دار و ندارم",
      "t": 18.0
     },
     {
      "chord": "E",
      "text": "بود دار و ندارم",
      "t": 18.0
     },
     {
      "chord": "D",
      "text": "گو",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "من دل بستم به آنکه",
      "t": 18.0
     },
     {
      "chord": "E",
      "text": "دلدارم بود دلبر نازم",
      "t": 18.0
     },
     {
      "chord": "Db-D",
      "text": "گووووو",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc75",
 "title": "من دیوانه نیستم",
 "artist": "سیامک عباسی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc75.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ من دیوانه نیستم از سیامک عباسی در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "درسته که",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "درگیر",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "روزای",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "سختم /",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "برای تو که",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "وقت",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "دارم",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "عزیزم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "واسه این",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "همه",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "نا امیدی",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "دعا کن /",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "دعا کنی",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "فقط کم",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "نیارم عزیزم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "جوونم",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "جوونم",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "جوونم",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "جوونم /",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "نه اونقد که",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "از عشق",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "چیزی",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "ندونم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "نه اونقد",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "که عین",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "خیالم",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "نباشه /",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "نه اونقد که",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "بی تو",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "بخوام و",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "بتونم",
      "t": 9.0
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
      "text": "ای عشق ببین دلم شکسته",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "از این شبای خسته",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "از این همه",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "جدایی (بار دوم: B)",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "ای عشق خراب",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "حال و روزم",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "میسازمو میسوزم",
      "t": 15.0
     },
     {
      "chord": "Bm-Em",
      "text": "تو تنهایی",
      "t": 15.0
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
      "text": "از این زخم کهنه",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "ابایی ندارم /",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "که زخم عمیقا",
      "t": 18.0
     },
     {
      "chord": "Bm",
      "text": "نمک گیر عشقه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "چشای سیاه تو",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "تقصیر من نیست /",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "چشای سیاه تو",
      "t": 21.0
     },
     {
      "chord": "Bm",
      "text": "تقصیر عشقه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "ببین اسم",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "این عشقه",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "دیوونگی",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "نیست /",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "که این عشق",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "راه نجاتی",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "نداره",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تا روزی که",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "زندم تو",
      "t": 27.0
     },
     {
      "chord": "A",
      "text": "دوست دارم /",
      "t": 27.0
     },
     {
      "chord": "Em",
      "text": "چرا عشقم",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "به تو",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "ارتباطی",
      "t": 27.0
     },
     {
      "chord": "Bm",
      "text": "نداره",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc76",
 "title": "عاشق شدن",
 "artist": "محسن ابراهیم‌زاده",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc76.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عاشق شدن از محسن ابراهیم‌زاده در گام Dm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "دل من با دل تو خوشه",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "اوا",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "اوا",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "بدجوری دوریت منو میکشه",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "اوا",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "اوا",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تو باشی من رو هوام",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "تو دوایی و دوام",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "بی تو دنیارو نه نمیخوام",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "اوا",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "اوا",
      "t": 3.0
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
      "text": "عاشق شدن راه با صفایی داره",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "غم و بی قراری داره",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "دوست داره هرکاری میکنی",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "دل از کارات سر دراره",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "بد جوری بی تو بیداره",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "تا خود صبح بیخوابی داره",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "ای وای از",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "عشق",
      "t": 12.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «عاشق شدن»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "عاشق شدن …",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "کی میتونه مثل تو پا به پای دلم باشه",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "یه جوری دل میتونه",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "با عشق تو بی",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "پروا شه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "که اگه هرچی فاصله‌ست به من و تو",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "اصرار کنه",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "نمیتونه ما دوتارو",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "به دوری",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "وادار کنه",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «عاشق شدن»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "عاشق شدن …",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc78",
 "title": "عطر لعنتی",
 "artist": "رضا عادلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc78.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عطر لعنتی از رضا عادلی در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "میگن اگه عشقتو دوس",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "داری نباید بهش عطر هدیه بدی",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "جدایی",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "میاره و شاید",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "یه غریبه جاتو",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "تو دلش بگیره ...",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "خیلی راحت بگه برو",
      "t": 3.0
     },
     {
      "chord": "F#m-G-A",
      "text": "دلم اسیره",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "کاش نمیدادم اون عطر",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "لعنتی رو کاش میشد دوباره",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "برگشت به",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "گذشته",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "کاش بیدار بشم ببینم",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "که یه خوابه ...",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "کاش بگی که رفتنت",
      "t": 9.0
     },
     {
      "chord": "F#m-G-A",
      "text": "فقط سرابه",
      "t": 9.0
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
      "text": "برگرددددد",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "که روزام",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "بدون تو",
      "t": 12.0
     },
     {
      "chord": "Bm",
      "text": "رنگ",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "شبامه،",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "من هنوز",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "عاشقمو",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "حسم به تو",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "داره ادامه،",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "بی تو گریه",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "این شبا",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "سهم",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "چشامه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "ای وایایایایایای،",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "اگه به",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "سال بکشه",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "و تورو",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "نبینم،",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "اگه اتفاقی",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "با کسی",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "یه روز",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "تورو ببینم،",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "بیا جونمو",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "بگیر",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "راضی به",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "اینم",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "A",
      "text": "توی سلول تاریکم",
      "t": 18.0
     },
     {
      "chord": "G",
      "text": "که همش",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "دیوار و",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "دیواره ...",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "دل سادم",
      "t": 18.0
     },
     {
      "chord": "G",
      "text": "ترک خورد و",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "دیگه شد تیکه و",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "پاره",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "هر ترانه ای",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "که میگم",
      "t": 21.0
     },
     {
      "chord": "Bm",
      "text": "فقط بوی",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "اونو داره ...",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "اما سهمم",
      "t": 21.0
     },
     {
      "chord": "G",
      "text": "از عشق اون",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "فقط این شبای",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "تاره",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «برگرددددد»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "برگرددددد …",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc81",
 "title": "Belalım",
 "artist": "Mahsun Kırmızıgül",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "difficulty": "متوسط",
 "poster": "posters/gmc81.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ Belalım از Mahsun Kırmızıgül در گام Em، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "Yine hasretle bir güne /",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "Giriyorum hayalinle",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "",
      "text": "Aklımdan çıkmıyorsun /",
      "t": 3.0
     },
     {
      "chord": "D",
      "text": "Belalım",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "Sensiz geçen akşamlarda /",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "Mutlu musun oralarda",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "",
      "text": "Yine başım belalarda /",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "Belalım",
      "t": 9.0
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
      "text": "Belalım yaban çiçeğim /",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "Belalım aşkım gerçeğim",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "Belalım tek sevdiceğim /",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "Belalım ah",
      "t": 15.0
     },
     {
      "chord": "C-D",
      "text": "yaralım",
      "t": 15.0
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
      "text": "Sevdiğim dert ortağımsın /",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "Hazanımsın baharımsın",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "",
      "text": "Sen benim tek",
      "t": 21.0
     },
     {
      "chord": "D",
      "text": "varlığımsın",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc82",
 "title": "به تو هدیه میکنم",
 "artist": "عارف",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc82.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ به تو هدیه میکنم از عارف در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "شعرای عاشقانمو",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "حرفای شاعرانمو",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "پاییزمو بهارمو",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "گردش روزگارمو",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "نور شبامو ماهمو",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "دلخوشی و پناهمو",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "اشکهای بی بهانمو",
      "t": 3.0
     },
     {
      "chord": "F#",
      "text": "صدامو این ترانمو",
      "t": 3.0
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
      "text": "به تو هدیه میکنم",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "به تو هدیه میکنم",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "به تو هدیه میکنم",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "به تو هدیه میکنم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "به تو هدیه میکنم",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "که با من همسفری",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "دستامو میگیری",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "منو به",
      "t": 9.0
     },
     {
      "chord": "F#7",
      "text": "اوج",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "میبری",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "لحظه به لحظه شادیمو",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "لحظه ی خاص و عادیمو",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "حال و هوای خوبمو",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "طلوعمو غروبمو",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "صداقت و سادگیمو",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "خوشی های زندگیمو",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "دارو ندار دنیامو",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "امروزمو فرداهامو",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «به تو هدیه میکنم»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "به تو هدیه میکنم …",
      "t": 18.0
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
      "text": "خنده‌های عمیقمو",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "ثانیه مو دقیقه مو",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "زیباترین لحظه هامو",
      "t": 21.0
     },
     {
      "chord": "F#",
      "text": "قشنگترین رویاهامو",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "آرزوهای کالمو",
      "t": 24.0
     },
     {
      "chord": "A",
      "text": "ناب ترین حالمو",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "هرچی بهش رسیدمو",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "این موهای سپیدمو",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «به تو هدیه میکنم»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "به تو هدیه میکنم …",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc83",
 "title": "دلپسند",
 "artist": "فرهان صادقی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bbm",
 "difficulty": "متوسط",
 "poster": "posters/gmc83.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دلپسند از فرهان صادقی در گام Bbm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bbm",
      "text": "اومدی تو زندگیمو",
      "t": 0.0
     },
     {
      "chord": "Gb",
      "text": "قسمتم این بوده لابد ...",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "که برام بودن با تو",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "واسه بودنم",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "نفس شد",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تو یه آن و تو یه لحظه",
      "t": 3.0
     },
     {
      "chord": "Gb",
      "text": "تورو دیدم تورو خواستم ...",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "واسه اثبات علاقم",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "با نگاه تو رو",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "راستم",
      "t": 3.0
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
      "text": "زندگی با تو",
      "t": 6.0
     },
     {
      "chord": "Gb",
      "text": "قشنگه",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "با تو و",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "عشق تو داشتن ...",
      "t": 6.0
     },
     {
      "chord": "Gb",
      "text": "نمیشه",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "بی تو بمونم",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "آخه چشمام تورو",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "خواستن",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "وقتی تو نباشی",
      "t": 9.0
     },
     {
      "chord": "Gb",
      "text": "دنیا",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "خالی از",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "هر آرزومه ...",
      "t": 9.0
     },
     {
      "chord": "Gb",
      "text": "زیاده",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "خواه نگاتم",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "که یه حس نا",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "تمومه",
      "t": 9.0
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
      "text": "با تو آسون میشه رد شد",
      "t": 12.0
     },
     {
      "chord": "Gb",
      "text": "با تو بی معنیه بن بست ...",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "عاشق تو قصه ها هم",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "مثل من که دل",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "نمیبست",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "مثه من کی پی اینه که",
      "t": 15.0
     },
     {
      "chord": "Gb",
      "text": "نگاه تو بخنده ...",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "دلخوش دلخوشیاتم",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "عشق تو چه دل",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "پسنده",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «زندگی با تو قشنگه»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "زندگی با تو قشنگه …",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc84",
 "title": "رابطه",
 "artist": "افشین آذری",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "G#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc84.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ رابطه از افشین آذری در گام G#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "این خوشی سهم دلم بود",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "تو برام کاری نکردی ...",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "ته دلخوشیم",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "همین بود",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "پس چرا",
      "t": 0.0
     },
     {
      "chord": "G#m",
      "text": "برنمیگردی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "جونمو خواستی بهت دادم",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "لابد میگفتی",
      "t": 3.0
     },
     {
      "chord": "G#m",
      "text": "چقد سادم ...",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "(اشتباه من",
      "t": 3.0
     },
     {
      "chord": "C#m",
      "text": "همین بود",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "دل ندادی",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "دل بهت",
      "t": 3.0
     },
     {
      "chord": "G#m",
      "text": "دادم) ×2",
      "t": 3.0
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
      "text": "تو یه رابطه میخواستی",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "که فقط",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "سرت شلوغ",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "باشه ... واستم",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "فرقی",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "نداشت حرفایی",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "که میگی دروغ",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "باشه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "یه چیزی هست تو دلم",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "باید بگم",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "نگم که میمیرم ...",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "یه روزی",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "مونده به مرگم",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "من این",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "انتقامو",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "میگیرم",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "منو یادت تک و تنها",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "حرفای نگفته داریم ...",
      "t": 12.0
     },
     {
      "chord": "C#m",
      "text": "انقده خوبیم",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "که رو",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "حرفامونم حرف",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "نمیذاریم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "G#m",
      "text": "فک میکردم که پریزادی",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "بد بودی و",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "خوب نشون دادی ...",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "(دوست داری",
      "t": 15.0
     },
     {
      "chord": "C#m",
      "text": "برگردی",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "برگرد اما",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "از چشم من",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "افتادی) ×2",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «تو یه رابطه میخواستی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "تو یه رابطه میخواستی …",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc85",
 "title": "دیوونه",
 "artist": "سامان جلیلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc85.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دیوونه از سامان جلیلی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F",
      "text": "آشوبی با مشتت به تخت",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "میکوبی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "اتاقتم تاریکه هیشکی نمیتونه بیاد",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "نزدیکت",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "بیتابی شبارو با این گریه ها",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "میخوابی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "نگاهتم غمگینه حتی هوای خونه هم",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "سنگینه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "میپرسی اینو از خودت چرا تنهایی و این",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "روزگار",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "سهم منه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "بیزاری از این گریه های",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "نیمه شب این درد تکراری و از",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "همه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "ترسیدی حتی از عکست که تو آینه",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "دیدی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "انگار شدی دیوونه کی حال این دیوونه رو",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "میدونه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "دیوونه میمونی چون میدونی هیشکی نیس",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "قدرتو",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "بدونه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "میترسی از این خونه این خونه مثل یه",
      "t": 27.0
     },
     {
      "chord": "F",
      "text": "زندونه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "بیداری بیزاری از هرکی که",
      "t": 30.0
     },
     {
      "chord": "F",
      "text": "میخنده",
      "t": 30.0
     },
     {
      "chord": "Em",
      "text": "غمگینی",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "حتی هوای خونتم سنگینه",
      "t": 33.0
     },
     {
      "chord": "Em",
      "text": "سنگینه",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «میپرسی اینو»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "میپرسی اینو …",
      "t": 36.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc86",
 "title": "رسم مجنونی",
 "artist": "فرهان صادقی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ رسم مجنونی از فرهان صادقی در گام Cm، ریتم 6/8 سنگین — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "یه دنیا اگه آرزو تو دله همه آرزوم چتر",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "دستانه و",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "تو",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "این شهر",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "بارون",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "دلم تنگته",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "میدونم",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "تو میفهمی حال منو",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "چقدر حال من فرق داره ببین تو این لحظه هایی که",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "سمتت",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "میام",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "همینکه",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "تو باور کنی",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "کافیه من از دنیا جز تو چی آخه",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "بخوام",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "اگه دعوتم کردی به",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "شهر عشق ... اجابت",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "کن این دل",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "پریشونیو",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "حواسم تو این روزا",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "پرت توئه ... تو",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "یادم بده رسم",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "مجنونیو",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "شکستم تو این لحظه ها تو",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "خودم من از من به",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "سمت تو راهی",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "شدم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "شاید سخته جبرانش",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "اما ببخش اگه",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "بنده ی رو سیاهی",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "شدم",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc87",
 "title": "خوزستان",
 "artist": "محسن چاوشی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc87.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خوزستان از محسن چاوشی در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "تنهای تنهای تنهایی مظلوم مظلوم",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "مظلومی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بی یار بی یار بی یاری",
      "t": 3.0
     },
     {
      "chord": "E",
      "text": "خوزستان خوزستان",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "خوزستان",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "بی دردا خوابیدن خوابیدن نامردا خوابیدن",
      "t": 6.0
     },
     {
      "chord": "E",
      "text": "خوابیدن",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "اما تو بیداره بیداری",
      "t": 9.0
     },
     {
      "chord": "E",
      "text": "خوزستان خوزستان",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "خوزستان",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "ای مردم ای مردم ای مردم بارون کو بارون کو بارون کو",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "ای بارون ای بارون ای بارون",
      "t": 15.0
     },
     {
      "chord": "E",
      "text": "کارون کو کارون کو کارون",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "کو",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "از خاکت از نفتت از خون ات شب دستش رنگینه رنگینه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "ای قاضی ای قاضی ای قاضی",
      "t": 21.0
     },
     {
      "chord": "E",
      "text": "شب جرمش سنگینه",
      "t": 21.0
     },
     {
      "chord": "B",
      "text": "سنگینه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "بمب بارون بمب بارون بمب بارون طیاره طیاره",
      "t": 24.0
     },
     {
      "chord": "B",
      "text": "طیاره",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "نارنجک نارنجک نارنجک خمپاره خمپاره",
      "t": 27.0
     },
     {
      "chord": "B",
      "text": "خمپاره",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "این ظلمه وقتی که زالوها تو جیب این مردم میلولن",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "وقتی که خیلی از این مردم",
      "t": 33.0
     },
     {
      "chord": "E",
      "text": "بی پوله بی پوله بی",
      "t": 33.0
     },
     {
      "chord": "B",
      "text": "پولن",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "ای قاضی این مردم چی میگن آبادی آبادی آبادی",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "ای قاضی این مردم چی میخوان",
      "t": 39.0
     },
     {
      "chord": "E",
      "text": "آزادی آزادی",
      "t": 39.0
     },
     {
      "chord": "B",
      "text": "آزادی",
      "t": 39.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "جان آرا جان آرا جان آرا خوزستان تنهای تنها شد",
      "t": 42.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "خوزستان از اشکه این مردم",
      "t": 45.0
     },
     {
      "chord": "E",
      "text": "دریا شد دریا شد دریا",
      "t": 45.0
     },
     {
      "chord": "B",
      "text": "شد",
      "t": 45.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «ای قاضی مردم چی میگن آبادی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "ای قاضی مردم چی میگن آبادی …",
      "t": 48.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc88",
 "title": "عوض کردی",
 "artist": "هوروش بند",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc88.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عوض کردی از هوروش بند در گام Bm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "کافیه اخم کنی تا جونم بره عمرمو بدجوری مدیونم",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "بهت",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو بخند جای تو گریه میکنم تا نخندی مگه من ول",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "میکنم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو بگی به من برات جون میدمو تا دنیا دنیاست من برات",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "میمیرمو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "کافیه لب تر کنی پشتت درام دنیا با تو توی این مشته",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "برام",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "عوض کردی طعم زندگیمو از کجا اومدی حیفه",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "بیخود",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "دورشی از من بی تو",
      "t": 15.0
     },
     {
      "chord": "F#m",
      "text": "قلبم میگیره میزنه بی تو پر",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "پر",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "من کنارت تا ابد میمونمو تو بری بدجوری من",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "داغونمو",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "تو بمون طاقت ندارم بعد تو نمیشه باور کنم",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "نبودتو",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «کافیه لب تر کنی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "کافیه لب تر کنی …",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc89",
 "title": "عجب جایی",
 "artist": "گوگوش",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "difficulty": "متوسط",
 "poster": "posters/gmc89.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عجب جایی از گوگوش در گام Fm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "عجب جایی به داد من",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "رسیدی تا من",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "دنیارو",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "زیباتر",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "ببینم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تا من اونقد بخوام زنده بمونم، باهات رویامو تا",
      "t": 3.0
     },
     {
      "chord": "Eb-C#",
      "text": "آخر",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "ببینم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "عجب جایی به داد من",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "رسیدی تا من",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "دنیارو",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "تنهایی",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "نگردم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "تو تنها آدمی هستی که هیچ وقت",
      "t": 9.0
     },
     {
      "chord": "Eb-C#",
      "text": "باهاش احساس تنهایی",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "نکردم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "تا از پیشت میرم دلتنگ میشم،",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "مرورت میکنن",
      "t": 12.0
     },
     {
      "chord": "Eb-C#",
      "text": "هُرم",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "نفسهام",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "به هیشکی جز تو",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "احساسی ندارم، به جز",
      "t": 15.0
     },
     {
      "chord": "C#7",
      "text": "تو از خدا چیزی",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "نمیخوام",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "تا وقتی که تورو دارم کنارم،",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "چه فرقی میکنه کی هست و",
      "t": 18.0
     },
     {
      "chord": "Bbm",
      "text": "کی",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "نیست",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "بگو داریم توو بیداری",
      "t": 21.0
     },
     {
      "chord": "C#",
      "text": "میبینیم، که بین",
      "t": 21.0
     },
     {
      "chord": "C#7",
      "text": "دستامون هیچ مانعی",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "نیست",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "F7",
      "text": "پُر از خوشحالی بی وقفه",
      "t": 24.0
     },
     {
      "chord": "Bbm",
      "text": "میشم، تا دستام توی دستای تو",
      "t": 24.0
     },
     {
      "chord": "Fm",
      "text": "میره",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "شاید این لحظه باور کردنی نیست، که از خوشحالی من گریه‌م",
      "t": 27.0
     },
     {
      "chord": "Fm",
      "text": "میگیره",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "ببین تا پُر شدم از نا امیدی، غمو از توو دلم بیرون",
      "t": 30.0
     },
     {
      "chord": "Fm",
      "text": "کشیدی",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "دارم دنیارو زیباتر میبینم، عجب جایی به داد من",
      "t": 33.0
     },
     {
      "chord": "Fm",
      "text": "رسیدی",
      "t": 33.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «عجب جایی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "عجب جایی …",
      "t": 36.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc90",
 "title": "Senin İçin Değer",
 "artist": "Koray Avcı",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Em",
 "difficulty": "متوسط",
 "poster": "posters/gmc90.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ Senin İçin Değer از Koray Avcı در گام Em، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "Görür görmez",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "yeşerdi tüm umutlarım",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "Henüz hazır",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "değilse kalbin anlarım",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "Yetim bir yalnızlık",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "içinde kor gibi geçer zaman",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "Senin olmadığın",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "her an",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "Rüyalarımda",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "özlemin, hayallerimde nefesin",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "Bekliyor",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "kalbim, inan",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "Her mevsim bu hasretin",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "hazin hikayesi",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "Yalansız gönlümle sabır",
      "t": 21.0
     },
     {
      "chord": "G-F-Em",
      "text": "taşı, içi keder",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "Masal değil vadettiğim bir",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "aşk efsanesi",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "Neyim varsa al götür,",
      "t": 27.0
     },
     {
      "chord": "G-F-Em",
      "text": "senin için değer",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc91",
 "title": "بچه که نیستم",
 "artist": "ماکان بند",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc91.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بچه که نیستم از ماکان بند در گام F#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "در همین حد بدون که رفتم از کنارت رک بگم دست و دلم",
      "t": 0.0
     },
     {
      "chord": "C#m",
      "text": "نمیره که باز بیام",
      "t": 0.0
     },
     {
      "chord": "Bm",
      "text": "سراغت",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "تند رفتم یکم تو عاشقت شدن پات موند این دلم",
      "t": 3.0
     },
     {
      "chord": "C#m",
      "text": "جوابشو چی بدم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "میگفتم درست میشه مشکلاتم با تو بدتر شد ریختی سرم همه ی",
      "t": 6.0
     },
     {
      "chord": "C#m",
      "text": "درداتو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "سر به راه بودم ولی تو آدمش نبودی این همه برو بیا واسه تو داشت چه",
      "t": 9.0
     },
     {
      "chord": "C#m",
      "text": "سودی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "خودتو زدی به اوت راهو منم که ساده طول کشید حالیت کنم توقعت",
      "t": 12.0
     },
     {
      "chord": "C#m",
      "text": "زیاده",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "بچه که نیستم تو نگام کنی میخونم",
      "t": 15.0
     },
     {
      "chord": "Bm-C#m",
      "text": "آخرشو خط به خط بلدم بازیاتو صفر تا",
      "t": 15.0
     },
     {
      "chord": "C#m",
      "text": "صدشو",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "انقد شیرین بودن دروغات که آخر سر زد دلمو",
      "t": 18.0
     },
     {
      "chord": "Bm-C#m",
      "text": "زبونم بند میومد همیشه که بهت بگم",
      "t": 18.0
     },
     {
      "chord": "C#m",
      "text": "حسمو",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «سر به راه بودم ولی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "سر به راه بودم ولی …",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc93",
 "title": "حواسم نیست",
 "artist": "بابک مافی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc93.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ حواسم نیست از بابک مافی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "باز خوندم واسه تو",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "همونجوری",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "هنوز",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "موندم واسه",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "تو",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "میمیرم",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "بگی به من",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "احساستو",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "میمیرم",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "میمیرم",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "میمیرم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "حواسم نیست شدی",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "همه کس",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "من",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "حواسم نیست",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "تویی",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "دلواپس من",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "حواسم",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "نیست",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "همه دیدن",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "که میخندم",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "وقتی",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "اینجایی /",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "همه دیدن",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "که",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "میمیرم وقتی",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "تنهایی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "واقعی",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "بود ته",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "چشمام",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "هرچی میدیدی /",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "هرچی",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "خوندم هرچی",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "گفتم هرچی",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "میشنیدی",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «حواسم نیست»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "حواسم نیست …",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc97",
 "title": "نشد",
 "artist": "امین بانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc97.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نشد از امین بانی در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "باید نفس بکشم توی هوای خودم /",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "باید که سر بذارم رو شونه های خودم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "باید که گریه کنم واسه عزای خودم /",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "شبونه گل ببرم خودم",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "برای خودم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "نشد نشد که بیام بازم به دیدن تو /",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "نشد نفس بکشم نفس کشیدن تو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "روزای تار منه شبای روشن تو /",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "چقدر غریبه شدی",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "منم منم",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "منه",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "تو",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "هنوز رویای تو دنبال منه",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "هنوز زخمای تو رو بال منه",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "هنوز از خواب خوشت میبرم هر",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "شب",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "ببین تقدیر بد بی خبرو",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "ببین طوفانیه چشمای ترو",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "ببین تو دوریو تنهاترم هر",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "شب",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "انگار کسی فکر",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "پریشونی من",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "نیست",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "کسی تو شب بارونی من",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "نیست دیگه",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "وقت پشیمونی من",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "نیست",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "انگار تو قلبم",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "غم دلخواه تو",
      "t": 21.0
     },
     {
      "chord": "C",
      "text": "مونده",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "هنوز قلب من همراه تو",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "مونده",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "هنوز پشت سرم آه تو مونده",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "انگار",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc98",
 "title": "چه کردی",
 "artist": "امین بانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "A#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc98.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ چه کردی از امین بانی در گام A#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "D#m",
      "text": "تو با قلب ویرانه",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "من چه کردی",
      "t": 0.0
     },
     {
      "chord": "A#m",
      "text": "ببین عشق دیوانه",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "من",
      "t": 0.0
     },
     {
      "chord": "C#",
      "text": "چه",
      "t": 0.0
     },
     {
      "chord": "A#m",
      "text": "کردی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "در ابریشم عادت",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "آسوده بودم",
      "t": 3.0
     },
     {
      "chord": "D#m",
      "text": "تو با حال پروانه",
      "t": 3.0
     },
     {
      "chord": "C#",
      "text": "من",
      "t": 3.0
     },
     {
      "chord": "A#m",
      "text": "چه",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "کردیییی",
      "t": 3.0
     },
     {
      "chord": "A#m",
      "text": "چه کردی",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "ننوشیده از جام چشم تو",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "مستم",
      "t": 6.0
     },
     {
      "chord": "A#m",
      "text": "خمارست میخانه",
      "t": 6.0
     },
     {
      "chord": "C#",
      "text": "من چه",
      "t": 6.0
     },
     {
      "chord": "B",
      "text": "کردی",
      "t": 6.0
     },
     {
      "chord": "G#m",
      "text": "چه",
      "t": 6.0
     },
     {
      "chord": "A#m",
      "text": "کردی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "مگر لایق تکیه دادن",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "نبودم",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "تو با حسرت شانه",
      "t": 9.0
     },
     {
      "chord": "D#m",
      "text": "من",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "چه",
      "t": 9.0
     },
     {
      "chord": "A#m",
      "text": "کردیییی",
      "t": 9.0
     },
     {
      "chord": "B",
      "text": "چه",
      "t": 9.0
     },
     {
      "chord": "A#m",
      "text": "کردی",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "مرا خسته کردی و خود خسته",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "رفتی",
      "t": 12.0
     },
     {
      "chord": "A#m",
      "text": "سفر کرده با خانه",
      "t": 12.0
     },
     {
      "chord": "C#",
      "text": "من چه",
      "t": 12.0
     },
     {
      "chord": "B",
      "text": "کردی",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "چه",
      "t": 12.0
     },
     {
      "chord": "A#m",
      "text": "کردی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "D#m",
      "text": "جهان من از گریه ات خیس",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "باران",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "تو با سقف کاشانه",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "من",
      "t": 15.0
     },
     {
      "chord": "C#",
      "text": "چه",
      "t": 15.0
     },
     {
      "chord": "A#m",
      "text": "کردیییی",
      "t": 15.0
     },
     {
      "chord": "B",
      "text": "چه",
      "t": 15.0
     },
     {
      "chord": "A#m",
      "text": "کردی",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "↻ تکرار «تو با قلب ویرانه ی من چه کردی»",
   "lines": [
    [
     {
      "chord": "↻",
      "text": "تو با قلب ویرانه ی من چه کردی …",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc99",
 "title": "Vurulmuşum",
 "artist": "Mustafa Ceceli, Cinare Melikzade",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc99.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ Vurulmuşum از Mustafa Ceceli, Cinare Melikzade در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "C#",
      "text": "O yangının kalbimde benim,",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "ebedi yanar",
      "t": 0.0
     },
     {
      "chord": "B",
      "text": "bir türlü",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "sönmedi",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C#",
      "text": "O sevmeyip terketti diye,",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "deli diyorlar",
      "t": 3.0
     },
     {
      "chord": "B",
      "text": "bana inan onsuz",
      "t": 3.0
     },
     {
      "chord": "E",
      "text": "deliyim",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Gözlerim onu",
      "t": 6.0
     },
     {
      "chord": "C#m",
      "text": "görür,",
      "t": 6.0
     },
     {
      "chord": "D",
      "text": "yüreğim",
      "t": 6.0
     },
     {
      "chord": "C#m",
      "text": "ona ölür,",
      "t": 6.0
     },
     {
      "chord": "Bm",
      "text": "ona ölür",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Onu ne zaman",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "unutur,",
      "t": 9.0
     },
     {
      "chord": "G#m",
      "text": "unutursa",
      "t": 9.0
     },
     {
      "chord": "C#",
      "text": "yok olur",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "Vurulmuşum",
      "t": 12.0
     },
     {
      "chord": "C#m",
      "text": "bir yara,",
      "t": 12.0
     },
     {
      "chord": "D",
      "text": "gözü kaşı",
      "t": 12.0
     },
     {
      "chord": "C#m",
      "text": "kapkara",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Son kez görsem",
      "t": 15.0
     },
     {
      "chord": "A",
      "text": "bir defa, ben ölürüm",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "onu yaşatırım",
      "t": 15.0
     },
     {
      "chord": "C#m",
      "text": "ben",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "Sarılmışım",
      "t": 18.0
     },
     {
      "chord": "C#m",
      "text": "boş yere,",
      "t": 18.0
     },
     {
      "chord": "D",
      "text": "tutunurdum",
      "t": 18.0
     },
     {
      "chord": "C#m",
      "text": "sevgiye",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Çok az kaldı",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "düşmeme, ben kime",
      "t": 21.0
     },
     {
      "chord": "Bm",
      "text": "bir daha",
      "t": 21.0
     },
     {
      "chord": "C#m",
      "text": "inanırım",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "D",
      "text": "Çok az kaldı",
      "t": 24.0
     },
     {
      "chord": "A",
      "text": "düşmeme,",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "bu acıya",
      "t": 24.0
     },
     {
      "chord": "Bm",
      "text": "nasıl",
      "t": 24.0
     },
     {
      "chord": "C#m",
      "text": "dayanırım",
      "t": 24.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "Sarılmışım",
      "t": 27.0
     },
     {
      "chord": "C#m",
      "text": "boş yere,",
      "t": 27.0
     },
     {
      "chord": "D",
      "text": "tutunurdum",
      "t": 27.0
     },
     {
      "chord": "C#m",
      "text": "sevgiye",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Başka şarkı",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "dinleme,",
      "t": 30.0
     },
     {
      "chord": "F#",
      "text": "şarkıları",
      "t": 30.0
     },
     {
      "chord": "Bm",
      "text": "bile",
      "t": 30.0
     },
     {
      "chord": "C#m",
      "text": "kıskanırım",
      "t": 30.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc100",
 "title": "Ateşle Oynama",
 "artist": "Erol Evgin ft Sıla",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "F#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc100.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ Ateşle Oynama از Erol Evgin ft Sıla در گام F#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "Sevgilim sen ve",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "ben bu sevgiden",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "Çok ayrı",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "şeyler",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "anlı",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "yoruz",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "Sen güce bense aşka aşığız",
      "t": 3.0
     },
     {
      "chord": "Bm",
      "text": "Bu yüzden",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "anla",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "şa",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "mıyoruz",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "İçimden kos",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "kocaman",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "bir yer",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "Sana da",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "başkalarına da",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "yeter",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "Bu yürek aşkla ölür bin defa",
      "t": 9.0
     },
     {
      "chord": "Bm",
      "text": "Bin defa",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "doğar",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "aşkla",
      "t": 9.0
     },
     {
      "chord": "F#m",
      "text": "yeniden",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Gelir geçer ne sevdalar",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "Değişir",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "her şey değişir",
      "t": 12.0
     },
     {
      "chord": "F#m",
      "text": "insan",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "Seneler sonra",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "utanır herkes",
      "t": 15.0
     },
     {
      "chord": "Bm",
      "text": "Bu boş anlamsız küçük",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "oyunlardan",
      "t": 15.0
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
      "text": "Ateşle oynama,",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "ateşle oynama",
      "t": 18.0
     },
     {
      "chord": "Em",
      "text": "Sonunda ellerin, dillerin",
      "t": 18.0
     },
     {
      "chord": "F#m",
      "text": "yanacak",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bm",
      "text": "Dilersen gel beni",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "bir kere daha vur",
      "t": 21.0
     },
     {
      "chord": "Em",
      "text": "Vurduğun yerlerde güller",
      "t": 21.0
     },
     {
      "chord": "F#m",
      "text": "açacak",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "F#m",
      "text": "Sevgilim anlamsız",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "bu savaş",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "Savaşlardan",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "daha",
      "t": 24.0
     },
     {
      "chord": "Em",
      "text": "güçlüdür",
      "t": 24.0
     },
     {
      "chord": "F#m",
      "text": "aşk",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "A",
      "text": "Bitecek kavgalar bitecek bu hayat",
      "t": 27.0
     },
     {
      "chord": "Bm",
      "text": "Sevgilim",
      "t": 27.0
     },
     {
      "chord": "A",
      "text": "bizi",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "aşk",
      "t": 27.0
     },
     {
      "chord": "F#m",
      "text": "kurtaracak",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc101",
 "title": "Gül Bence",
 "artist": "İlyas Yalçıntaş",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Bm",
 "difficulty": "متوسط",
 "poster": "posters/gmc101.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ Gül Bence از İlyas Yalçıntaş در گام Bm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Bm",
      "text": "Bu aralar",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "durgunum",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "Nedensiz",
      "t": 0.0
     },
     {
      "chord": "F#m",
      "text": "yorgunum",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Em-F#m-G",
      "text": "Üzgünüm adını",
      "t": 3.0
     },
     {
      "chord": "F#m",
      "text": "unuttum",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "O yüzden bu kadar",
      "t": 3.0
     },
     {
      "chord": "D",
      "text": "mutsuzum",
      "t": 3.0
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
      "text": "Ben giderken sen üzülme",
      "t": 6.0
     },
     {
      "chord": "F#m",
      "text": "Hatalıydım ben sence",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "Ağlanacak şu haline",
      "t": 9.0
     },
     {
      "chord": "F#m-G-A",
      "text": "Yana yana gül bence",
      "t": 9.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc102",
 "title": "Şehrin Yolu",
 "artist": "İlyas Yalçıntaş",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Gm",
 "difficulty": "متوسط",
 "poster": "posters/gmc102.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ Şehrin Yolu از İlyas Yalçıntaş در گام Gm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "Bu aşkın",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "tozlu yolunu",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "Bulduğum",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "yerden",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "Gündüz",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "gözü görmediğim",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "Çaldın",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "benden",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "Sürgün gibi",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "çekmediğim",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "Kalmadı",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "senden",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "Ellerimle",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "yazdım",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "bu sonu",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "Şimdi",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "yerle bir şehrin",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "yolu",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "Gönlüme girdin ama son oldu",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "Yalancı gül sevemem",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "Bin kere geldin ama hiç oldu",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "Yürekle yol",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "çizemem",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "Dertle bir oldu adım çok yandı",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "Sonunda kal diyemem",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "Gözlerimin içine kar yağdı",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "Soğukla baş",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "edem",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc103",
 "title": "قیصر",
 "artist": "داریوش",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc103.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ قیصر از داریوش در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "این روزا",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "گوزنو سر نمی",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "برن میشکنن شاخشو میفرستن",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "تو باغ",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "این روزا طاقو",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "نمیریزن",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "سرش",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "سر گلشونو",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "میکوبن",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "به طاق",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "آخر نمایشا",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "عوض",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "شده",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "همه نقش",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "همو بازی",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "می کنن",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "اونایی که",
      "t": 9.0
     },
     {
      "chord": "C",
      "text": "چشمشون",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "به قدرته",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "هم پیاله",
      "t": 9.0
     },
     {
      "chord": "C",
      "text": "هاشو راضی",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "می کنن",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "نمی دونم اگه",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "برگردیم",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "عقب",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "دل طوقی",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "واسه کی بر",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "میزنه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "اگه فرمونو یه",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "شب دوره",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "کنن",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "چند تا چاقو",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "پشت قیصر",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "می زنه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "نمی دونم اگه",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "برگردیم",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "عقب",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "داش آکل",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "به عشق کی سر",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "می کنه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "اگه رستمو",
      "t": 21.0
     },
     {
      "chord": "C",
      "text": "بینه",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "روی خاک",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "پشتشو",
      "t": 21.0
     },
     {
      "chord": "C",
      "text": "بازم به خنجر",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "می کنه",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "C",
      "text": "پای روضه ی",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "خودت",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "گریه نکن",
      "t": 24.0
     },
     {
      "chord": "C",
      "text": "وقتی گریه",
      "t": 24.0
     },
     {
      "chord": "A",
      "text": "ننگ مردون",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "گیه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "دوره ای که",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "عاقلاش",
      "t": 27.0
     },
     {
      "chord": "Am",
      "text": "زنجیرین",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "سوته دل",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "شدن یه دیوون",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "گیه",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "این روزا دوره ی",
      "t": 30.0
     },
     {
      "chord": "Bb",
      "text": "غیرت",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "کشیه",
      "t": 30.0
     },
     {
      "chord": "C",
      "text": "کی می دونه",
      "t": 30.0
     },
     {
      "chord": "A",
      "text": "قیصر این روزا",
      "t": 30.0
     },
     {
      "chord": "Dm",
      "text": "کجاست",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "بکشی و نکشی",
      "t": 33.0
     },
     {
      "chord": "C",
      "text": "می کشنت",
      "t": 33.0
     },
     {
      "chord": "Am",
      "text": "این جا",
      "t": 33.0
     },
     {
      "chord": "Bb",
      "text": "بازارچه ی",
      "t": 33.0
     },
     {
      "chord": "C",
      "text": "آب منگلی",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "است",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc104",
 "title": "یاد تو",
 "artist": "مانی رهنما",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc104.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یاد تو از مانی رهنما در گام Dm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "از من و تو",
      "t": 0.0
     },
     {
      "chord": "E",
      "text": "روی ساحل",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "تنها یک",
      "t": 0.0
     },
     {
      "chord": "D",
      "text": "رد پا مونده",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "رفتی اما",
      "t": 0.0
     },
     {
      "chord": "A",
      "text": "رنگ چشمات",
      "t": 0.0
     },
     {
      "chord": "Dm-A-Bb",
      "text": "تو نگاه دریا مونده",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "از من و تو",
      "t": 3.0
     },
     {
      "chord": "E",
      "text": "توی جنگل",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "بین شاه",
      "t": 3.0
     },
     {
      "chord": "D",
      "text": "بلوطای پیر",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "هنوزم",
      "t": 3.0
     },
     {
      "chord": "A",
      "text": "عکس دو تا قلب",
      "t": 3.0
     },
     {
      "chord": "Dm-A-Bb",
      "text": "رو تن درختا مونده",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "از تو تنها",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "یادی مونده",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "پشت این",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "پنجره سرد",
      "t": 6.0
     },
     {
      "chord": "A",
      "text": "یاد اون چشماى نازت",
      "t": 6.0
     },
     {
      "chord": "Dm-A-Bb",
      "text": "که منو دیوونه می کرد",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "یاد اون ساعت",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "سنگین",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "لحظه ی",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "وداع آخر",
      "t": 9.0
     },
     {
      "chord": "A",
      "text": "که بهت با گریه گفتم",
      "t": 9.0
     },
     {
      "chord": "Dm-A-Bb",
      "text": "یه روزی دوباره برگرد",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "شب ویرونی",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "آینه شب سوختن",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "ستاره",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "شبی که با خنده گفتی دیگه فایده ای نداره",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "حالا من موندم و",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "یاد عشقی که",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "شکست و فرسود",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "یاد آغوشی که یک روز",
      "t": 15.0
     },
     {
      "chord": "Dm-Am-Bb",
      "text": "تکیه گاه بغض من بود",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "هنوزم وقتی",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "غروبا",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "دریا رنگ",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "غم می گیره",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "وقتی تو دستای صخره",
      "t": 18.0
     },
     {
      "chord": "Dm-A-Bb",
      "text": "موجی آهسته می میره",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "من به یاد تو",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "می افتم",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "نازنین",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "رفته از دست",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "اما افسوس دیگه انگار",
      "t": 21.0
     },
     {
      "chord": "Dm-A-Bb",
      "text": "واسه گریه خیلی دیره",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc105",
 "title": "یه اشتباه",
 "artist": "هوروش بند",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "C#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc105.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یه اشتباه از هوروش بند در گام C#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "C#m",
      "text": "ببین با یه اشتباه کشیدیم به ناکجا",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "راه من دور بود قدم تو شوم بود",
      "t": 3.0
     },
     {
      "chord": "C#m",
      "text": "هر کدوم رفتیم یه جا",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "C#m",
      "text": "تو رو از دست دادم یه شب منو دوریت دیوونه کرد",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#m",
      "text": "انگاری کم بود هر چی شدم مجنون",
      "t": 9.0
     },
     {
      "chord": "C#m",
      "text": "ندیدن باز اون چشات",
      "t": 9.0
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
      "text": "آخرش دنیای نامرد",
      "t": 12.0
     },
     {
      "chord": "A",
      "text": "دست ما دوتا رو",
      "t": 12.0
     },
     {
      "chord": "G#m",
      "text": "از هم دیگه وا کرد",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "مثه خوابی",
      "t": 15.0
     },
     {
      "chord": "G#m",
      "text": "بودی انگار",
      "t": 15.0
     },
     {
      "chord": "C#m-G#m-A-B",
      "text": "یکی اومد منو از خوابت بیدار کرد",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "G#m",
      "text": "ازت عزیزم من دلم پره",
      "t": 18.0
     },
     {
      "chord": "A",
      "text": "این عشقت امشب غصه میخوره",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "B",
      "text": "ما هر چی خواستیم",
      "t": 21.0
     },
     {
      "chord": "A",
      "text": "زندگی نذاشت هی بد اومد",
      "t": 21.0
     },
     {
      "chord": "G#m",
      "text": "فرصتی نداشت",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc106",
 "title": "حس من",
 "artist": "سینا شعبانخانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc106.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ حس من از سینا شعبانخانی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "آتیشه تو قلبم",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "گیجم هنوزم",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "منو میخوای یا نه",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "آشوبه دل من",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "قلبمو نشکن",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "بگو میای یا نه",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "یا نه",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "یا نه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "رفتی ولی با رفتنت حس من کمتر نشد",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "خواستم فراموشت کنم اما باز آخر نشد",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "گفتی که برمیگردی و قلب من باور نکرد",
      "t": 9.0
     },
     {
      "chord": "E",
      "text": "اون خنده های آخرت حالمو بهتر نکرد",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "گفتم یه چند وقت بگذره که عشقت از یادم بره",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "دیوونه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "رفتی ولی نیومدی زخمی که به قلبم زدی",
      "t": 15.0
     },
     {
      "chord": "F",
      "text": "میمونه",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc107",
 "title": "جون و دلم",
 "artist": "میثم ابراهیمی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc107.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ جون و دلم از میثم ابراهیمی در گام Cm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "وقتی تورو",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "دارم همه چی",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "ردیفه",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "منو میکشه چشمات که همرو حریفه",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "جز توئه",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "دیوونه هیشکی",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "نمیدونه",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "وقتی پیش منی حالم چه میزونه",
      "t": 3.0
     }
    ]
   ]
  },
  {
   "label": "ترجیع‌بند",
   "lines": [
    [
     {
      "chord": "Gm",
      "text": "جون و",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "دلم میره",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "برات",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "مگه میشه دل تورو نخواد",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "یه جوری",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "میخوام تورو عزیزم",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "چشم همه",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "حسودامون دراد",
      "t": 9.0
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
      "text": "بوم بوم",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "میزنه دلم",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "وای نگو دیگه منو نمیخوای",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "منی که دل",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "بهت دادمو",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "حالا حالاها",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "عاشقتم ای وای",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "بوم بوم",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "ضربان قلبم",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "داره میره بالا نم نم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "بیا حواستو",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "بده به من",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "دیوونه دل بده",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "تو کم کم",
      "t": 21.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc108",
 "title": "من یه دیوونم",
 "artist": "بهنام بانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "A#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc108.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ من یه دیوونم از بهنام بانی در گام A#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "یه جورایی دلم گیره",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "یه جورایی حواسم نیست",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "کلافم من یه وقتایی",
      "t": 3.0
     },
     {
      "chord": "F#",
      "text": "که عطرت رو",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "لباسم نیست",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "تو دنیامی نمیذارم",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "یه مو حتی ازت کم شه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "بمون پیشم نذار دنیام",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "برای من",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "جهنم شه",
      "t": 9.0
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
      "text": "من یه دیوونم که باشی زنده می مونه",
      "t": 12.0
     },
     {
      "chord": "G#",
      "text": "عاشقی که چیزی از منطق نمیدونه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "من یه دیوونم که وقتی میری آشوبه",
      "t": 15.0
     },
     {
      "chord": "G#",
      "text": "قلبش از بس با توئه",
      "t": 15.0
     },
     {
      "chord": "A#m",
      "text": "بی تو نمی کوبه",
      "t": 15.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "فکرت میزنه باز به سرم",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "وقتی خالیه دور و ورم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "انگار همه ی دنیای من",
      "t": 21.0
     },
     {
      "chord": "F#",
      "text": "شدی تو",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "عزیزم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "از من نشدی دور یه قدم",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "ساختی با همه خوب و بدم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "حاله منو کی میدونه",
      "t": 27.0
     },
     {
      "chord": "F#",
      "text": "جز خوده تو",
      "t": 27.0
     },
     {
      "chord": "Fm",
      "text": "عزیزم عزیزم",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc109",
 "title": "دل دیوونه",
 "artist": "احمد سعیدی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc109.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دل دیوونه از احمد سعیدی در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "منو به اوج عاشقی بردی",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "وقتی دلم",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "تنها و بی",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "کس بود",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تو اومدی تا حس کنم",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "زندم",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "چشات برای عاشقی",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "بس",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "بود",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دنیای من پیش تو",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "آرومه",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "من از همه",
      "t": 6.0
     },
     {
      "chord": "Gm",
      "text": "دورم درکم کن",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "با خوبی بی حد و",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "اندازت",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "دردای این دیوونه رو",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "کم",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "کن",
      "t": 9.0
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
      "text": "بگو چی تو نگات داری که دلمو برده",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "دیوونته تورو میخواد رو تو قسم",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "خورده",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "دست توئه",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "این دل",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "دیوونه",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "تا آخرش",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "واسه تو",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "میمونه",
      "t": 15.0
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
      "text": "با تو من",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "آرومم",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "حتی وقتی",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "دورم",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "با تو احساسم کم نمیشه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تورو دوست دارم",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "رو چشمام میزارم",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "تو رو هر لحظه تا",
      "t": 21.0
     },
     {
      "chord": "Cm-Ab",
      "text": "همیشه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "از این عشق",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "محاله",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "بکشم",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "دست",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "آخه",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "زندگیم",
      "t": 24.0
     },
     {
      "chord": "Gm",
      "text": "با تو یه",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "حس فوق العادست",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "هیچ کسی",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "جاتو",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "نمیگیره",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "برام",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "تا تورو",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "دارم از",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "خدا چیزی",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "نمیخوام",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc110",
 "title": "ببین چقدر دوست دارم",
 "artist": "سیامک عباسی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "A#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc110.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ببین چقدر دوست دارم از سیامک عباسی در گام A#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "به جای من",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "نفس بکش",
      "t": 0.0
     },
     {
      "chord": "G#",
      "text": "که زنده‌ام",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "برای تو",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "که قلب من",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "میگیره بی هوای تو",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "بمون بمون",
      "t": 3.0
     },
     {
      "chord": "F#",
      "text": "به خاطر",
      "t": 3.0
     },
     {
      "chord": "G#",
      "text": "تموم خاطراتمون",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "قد یه پلک",
      "t": 6.0
     },
     {
      "chord": "G#",
      "text": "نبینمت",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "دلتنگ میشم",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "بمون",
      "t": 6.0
     },
     {
      "chord": "D#m",
      "text": "دلتنگ میشم",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "بمون",
      "t": 6.0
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
      "text": "من عاشق همین نگاه عاشقونه",
      "t": 9.0
     },
     {
      "chord": "D#m",
      "text": "تو میشمو",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "فقط ببین چجوری واسه تو",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "دیوونه",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "میشمو",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "ببین چقدر دوست دارم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "برای عشق تو",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "غرورمو شکستمو",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G#",
      "text": "فقط برای عشق تو",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "چشامو",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "رو تموم دنیا",
      "t": 18.0
     },
     {
      "chord": "D#m",
      "text": "بستمو ببین چقدر دوست دارم",
      "t": 18.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "محاله که ازت",
      "t": 21.0
     },
     {
      "chord": "F#",
      "text": "بی‌خبر",
      "t": 21.0
     },
     {
      "chord": "G#",
      "text": "بشم",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "به خاطر",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "توئه",
      "t": 21.0
     },
     {
      "chord": "D#m",
      "text": "نفس که میکشم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "دوباره بی هوا",
      "t": 24.0
     },
     {
      "chord": "F#",
      "text": "منو صدا",
      "t": 24.0
     },
     {
      "chord": "G#",
      "text": "بزن",
      "t": 24.0
     },
     {
      "chord": "Fm",
      "text": "به خاطر",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "توئه",
      "t": 24.0
     },
     {
      "chord": "D#m",
      "text": "صدای قلب من",
      "t": 24.0
     },
     {
      "chord": "A#m-G#-F#",
      "text": "صدای قلب من",
      "t": 24.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc111",
 "title": "آهای خبردار",
 "artist": "همایون شجریان",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc111.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ آهای خبردار از همایون شجریان در گام Cm، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm-Eb-Cm",
      "text": "آهای خبردار",
      "t": 0.0
     },
     {
      "chord": "Cm-Eb-Cm",
      "text": "مستی یا هوشیار",
      "t": 0.0
     },
     {
      "chord": "Cm-Eb-Cm",
      "text": "خوابی یا بیدار",
      "t": 0.0
     },
     {
      "chord": "Cm-Eb-Cm",
      "text": "خوابی یا بیدار",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو شب سیاه تو شب تاریک",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "از چپ و از راست",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "از دور و نزدیک",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "یه نفر داره جار میزنه جار",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "آهای غمی که مثل یه بختک",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "رو سینه‌ی من",
      "t": 6.0
     },
     {
      "chord": "Cm-Fm",
      "text": "شده ای آوار",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "از گلوی من",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "دستاتو بردار",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "دستاتو بردار",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "از گلوی من",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "از گلوی من",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "دستاتو بردار",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "کوچه‌های شهر",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "پر ولگرده",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "دل پره درده",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "شهر پره مردو",
      "t": 12.0
     },
     {
      "chord": "Cm-Fm",
      "text": "پره نامرده",
      "t": 12.0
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
      "text": "آهای خبردار",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "آهای خبردار",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "باغ داریم تا باغ",
      "t": 15.0
     },
     {
      "chord": "Cm-Eb",
      "text": "یکی غرق گل یکی پره خار",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "مرد داریم تا مرد",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "یکی سر کار",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "یکی سر بار آهای خبردار",
      "t": 18.0
     },
     {
      "chord": "Cm-Bb",
      "text": "یکی سر دار",
      "t": 18.0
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
      "text": "توی کوچه‌ها",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "یه نسیم رفته",
      "t": 21.0
     },
     {
      "chord": "Cm-Ab",
      "text": "پی ولگردی",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "توی باغچه‌ها",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "پاییز اومده",
      "t": 21.0
     },
     {
      "chord": "Cm-Ab",
      "text": "پی نامردی",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "توی آسمون",
      "t": 24.0
     },
     {
      "chord": "Bb-Ab",
      "text": "ماه و دق میده",
      "t": 24.0
     },
     {
      "chord": "Ab-Bb",
      "text": "ماه و دق میده",
      "t": 24.0
     },
     {
      "chord": "Cm-Ab",
      "text": "درد بی‌دردی",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bb-Ab",
      "text": "پاییز اومده",
      "t": 27.0
     },
     {
      "chord": "Ab-Bb",
      "text": "پاییز اومده",
      "t": 27.0
     },
     {
      "chord": "Cm-Ab",
      "text": "پی نامردی",
      "t": 27.0
     },
     {
      "chord": "Ab-Bb",
      "text": "یه نسیم رفته",
      "t": 27.0
     },
     {
      "chord": "Gm-Ab",
      "text": "پی ولگردی",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc112",
 "title": "ابر می‌بارد",
 "artist": "همایون شجریان",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "difficulty": "متوسط",
 "poster": "posters/gmc112.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ابر می‌بارد از همایون شجریان در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "ابر می‌بارد و من",
      "t": 0.0
     },
     {
      "chord": "Bbm",
      "text": "می‌شوم از",
      "t": 0.0
     },
     {
      "chord": "Fm-Eb-Db",
      "text": "یار جدا",
      "t": 0.0
     },
     {
      "chord": "Db",
      "text": "چون کنم دل",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "به چنین روز",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "ز دلدار",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "جدا",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "ابر و باران و من و",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "یار ستاده",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "به وداع",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "من جدا گریه‌کنان",
      "t": 3.0
     },
     {
      "chord": "Fm-Eb-Db",
      "text": "ابر جدا یار جدا",
      "t": 3.0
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
      "text": "ای مرا در سر هر",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "مویی به",
      "t": 6.0
     },
     {
      "chord": "Db",
      "text": "زلفت",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "بندی",
      "t": 6.0
     },
     {
      "chord": "Bbm",
      "text": "ای مرا در سر هر",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "مویی به",
      "t": 6.0
     },
     {
      "chord": "Db",
      "text": "زلفت",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "بندی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "چه کنی بند",
      "t": 9.0
     },
     {
      "chord": "Db",
      "text": "ز بندم همه",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "یکبار",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "جدا",
      "t": 9.0
     },
     {
      "chord": "Bbm",
      "text": "همه یکبار",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "جدا",
      "t": 9.0
     }
    ]
   ]
  },
  {
   "label": "بند 3",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "دیده از بهر تو",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "خونبار",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "شد ای مردم",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "چشم",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "دیده از بهر تو",
      "t": 12.0
     },
     {
      "chord": "Bbm",
      "text": "خونبار",
      "t": 12.0
     },
     {
      "chord": "Eb",
      "text": "شد ای مردم",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "چشم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Db",
      "text": "مردمی کن،",
      "t": 15.0
     },
     {
      "chord": "Bbm",
      "text": "مشو از",
      "t": 15.0
     },
     {
      "chord": "Eb",
      "text": "مردمی کن،",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "مشو از",
      "t": 15.0
     },
     {
      "chord": "Fm-Eb-Db",
      "text": "دیده‌ی خونبار جدا",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc113",
 "title": "خرقه",
 "artist": "روزبه بمانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc113.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ خرقه از روزبه بمانی در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بر تن مکن",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "این خرقه را",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "چون عشق در",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "جان تو نیست",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "این حجره داران را",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "مبین",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "این جامه دکان",
      "t": 3.0
     },
     {
      "chord": "Dm-Am",
      "text": "تو نیست",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "از هر چه",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "تزویرت کند",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "این جامه یعنی",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "دور شو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "حتی سلیمانی",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "اگر",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "این جامه یعنی",
      "t": 9.0
     },
     {
      "chord": "Dm-Am",
      "text": "مور شو",
      "t": 9.0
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
      "text": "این خرقه بر",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "تن می‌کنی",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "تا عشق را",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "لایق شوی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "در آسمان",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "حل می‌شوی",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "تا در زمین",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "عاشق شوی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "این خرقه بر",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "این حکم نیست",
      "t": 18.0
     },
     {
      "chord": "Gm",
      "text": "که تو خدای",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "مردمی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "پوشیده‌ای",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "ثابت کنی",
      "t": 21.0
     },
     {
      "chord": "Gm",
      "text": "که خاک",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "پای مردمی",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "که خاک",
      "t": 21.0
     },
     {
      "chord": "C",
      "text": "پای",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "مردمی",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "تو هر دروغت قحطی است",
      "t": 24.0
     },
     {
      "chord": "Am",
      "text": "وقتی که باور می‌شود",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Gm",
      "text": "واعظ به کفر",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "افتاد اگر",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "یه شهر کافر",
      "t": 27.0
     },
     {
      "chord": "Gm",
      "text": "می‌شود",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "یه شهر کافر",
      "t": 27.0
     },
     {
      "chord": "Dm-C",
      "text": "می‌شود",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "عاشق زلیخا ماندن است",
      "t": 30.0
     },
     {
      "chord": "Am",
      "text": "چون قید دنیا را زده",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تقصیر یوسف",
      "t": 33.0
     },
     {
      "chord": "Bb",
      "text": "نیست که",
      "t": 33.0
     },
     {
      "chord": "C",
      "text": "دلبر به دنیا",
      "t": 33.0
     },
     {
      "chord": "Dm",
      "text": "آمده",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc114",
 "title": "گمونم",
 "artist": "رضا صادقی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc114.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ گمونم از رضا صادقی در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "گمونم",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "یه روزی دلم پای عشقت بمیره",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "میدونم",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "جوونیم داره پای عشق تو میره",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "میترسم",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "کنارم نباشی و",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "بارون بگیره",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "میترسم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نگفتی",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "یه روزی میاد بی تو گریه‌ام بگیره",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "نگفتی",
      "t": 12.0
     },
     {
      "chord": "Ab",
      "text": "دیگه خاطرات تو یادم نمیره",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "نگفتی",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "دلم تویه تنهایی",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "باید بمیره",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "نگفتی",
      "t": 15.0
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
      "text": "چی اومد",
      "t": 18.0
     },
     {
      "chord": "Gm-Fm-Gm-Ab-Bb",
      "text": "سر من که قول داده بودم دیگه برنگردم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Fm-Gm-Ab",
      "text": "که امشب دوباره به یاد چشات",
      "t": 21.0
     },
     {
      "chord": "Fm-G",
      "text": "گریه کردم",
      "t": 21.0
     },
     {
      "chord": "Bb-Ab-Bb",
      "text": "که انگار تمومی نداره",
      "t": 21.0
     },
     {
      "chord": "Eb-Fm",
      "text": "دیگه بی تو دردم",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "یه امشب",
      "t": 24.0
     },
     {
      "chord": "Gm-Fm-Gm-Ab-Bb",
      "text": "چی میشه سرم رو روی شونه‌ی تو بذارم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Fm-Gm-Ab",
      "text": "سرم رو دیگه از روی شونه‌هات",
      "t": 27.0
     },
     {
      "chord": "Fm-G",
      "text": "بر ندارم",
      "t": 27.0
     },
     {
      "chord": "Bb-Ab-Bb",
      "text": "یجوری بخوابم که یادم بره",
      "t": 27.0
     },
     {
      "chord": "Cm-Gm",
      "text": "روزگارم",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc115",
 "title": "ماه عسل",
 "artist": "مسیح و آرش",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc115.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ماه عسل از مسیح و آرش در گام Am، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "حس میکنم عشق",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "دردی که دنیامو",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "بغل کرده",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "حال و هوای من",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "تا برنگردی بر نمیگرده",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "وقتی ازم دوری",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "دلتنگی رو قلب من",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "آواره",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "هر جا برم فکرت",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "حتی یه شب تنهام نمیذاره",
      "t": 3.0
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
      "text": "حال دلم با تو خوشه",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "بغضت صدامو میکشه",
      "t": 6.0
     },
     {
      "chord": "Dm-G-F",
      "text": "این عشقه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "هر جا که میرم مقصدی با من به دنیا اومدی",
      "t": 9.0
     },
     {
      "chord": "Em-F-G",
      "text": "این عشقه",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "وقتی بهت فکر میکنم",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "حس میکنم عطر تو رو",
      "t": 12.0
     },
     {
      "chord": "Dm-G-F",
      "text": "می‌گیرم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "حتی من از تصور اینکه به من فکر میکنی",
      "t": 15.0
     },
     {
      "chord": "Em-F-G",
      "text": "می‌میرم",
      "t": 15.0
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
      "text": "وقتی ازم دوری",
      "t": 18.0
     },
     {
      "chord": "G",
      "text": "دنیام جهنمه",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "حس میکنم هوا",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "کمه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "هر جا برم دورم",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "هرجا بری دوری",
      "t": 21.0
     },
     {
      "chord": "G",
      "text": "غربت تمومه",
      "t": 21.0
     },
     {
      "chord": "Em-Dm",
      "text": "عالمه",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Em",
      "text": "وقتی ازت دورم",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "قلبم نمیزنه",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "این حال هر شب",
      "t": 24.0
     },
     {
      "chord": "Dm",
      "text": "منه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "دنیا بدون تو",
      "t": 27.0
     },
     {
      "chord": "F",
      "text": "زندون بی دره",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "بغضه که گریه میشه",
      "t": 27.0
     },
     {
      "chord": "Em-Dm",
      "text": "بسره",
      "t": 27.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc116",
 "title": "ماه عسل",
 "artist": "بهنام بانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "A#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc116.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ماه عسل از بهنام بانی در گام A#m، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "مثه پرسه تو بارونی",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "مثه حاله یه مهمونی",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "مثه ماه عسل",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "می‌مونی",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "چی بهت بگم از حالم",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "از تو از خودم از خیالم",
      "t": 3.0
     },
     {
      "chord": "D#m",
      "text": "تو که حاله",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "منو میدونی",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "پای این همه خاطره",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "با دل خون",
      "t": 6.0
     },
     {
      "chord": "G#",
      "text": "اگه میشه بمون",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "بری جونمو میری پشت سرت نرو جون دوتامون",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "از خیال تو دل کندم",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "از تصورشم میمیرم من",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "باور",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "کن",
      "t": 9.0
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
      "text": "نرو از همه خاطره‌هام ای رویام",
      "t": 12.0
     },
     {
      "chord": "G#",
      "text": "نرو ای همه دنیام",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "من بدون تو تنهام",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "تو که میدونی",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "چه نباشی چه باشی من عاشقتم",
      "t": 15.0
     },
     {
      "chord": "G#",
      "text": "از من رد شی من عاشقتم",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "حتی بد شی من",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "عاشقتم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "چه نباشی چه باشی تو باورمی",
      "t": 18.0
     },
     {
      "chord": "G#",
      "text": "فکر هر شب تو سرمی",
      "t": 18.0
     },
     {
      "chord": "F#",
      "text": "عشق اول و",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "آخرمی",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc117",
 "title": "بارون",
 "artist": "سامان جلیلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc117.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ بارون از سامان جلیلی در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "جای خالی من،",
      "t": 0.0
     },
     {
      "chord": "Db",
      "text": "برات عادت شده",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "یکی اینجا برای تو،",
      "t": 0.0
     },
     {
      "chord": "Db",
      "text": "بی‌طاقت",
      "t": 0.0
     },
     {
      "chord": "Eb",
      "text": "شده",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "تو رو حس میکنم،",
      "t": 3.0
     },
     {
      "chord": "Db",
      "text": "تووی تنهاییام",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "بی تو از زندگی،",
      "t": 3.0
     },
     {
      "chord": "Db",
      "text": "چی میتونم",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "بخوام",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "یا باید رفتن،",
      "t": 6.0
     },
     {
      "chord": "Db",
      "text": "تو رو باور کنم",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "یا که دنیامو با،",
      "t": 6.0
     },
     {
      "chord": "Db",
      "text": "تو خاکستر",
      "t": 6.0
     },
     {
      "chord": "Eb",
      "text": "کنم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "یا که زندونی،",
      "t": 9.0
     },
     {
      "chord": "Db",
      "text": "تو و این خونه شم",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "یا توو تنهاییام،",
      "t": 9.0
     },
     {
      "chord": "Db",
      "text": "بی تو دیوونه",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "شم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "این خونه بی تو زندونه،",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "واسه‌ی من دیوونه",
      "t": 12.0
     },
     {
      "chord": "Db",
      "text": "بگو اسمشو چی میتونم",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "بذارم",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "جز تو کی دردمو میفهمه،",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "چرا اینهمه بی‌رحمه",
      "t": 15.0
     },
     {
      "chord": "Db",
      "text": "آخه خاطره‌هایی که با تو",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "دارم",
      "t": 15.0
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
      "text": "ببار بارون و،",
      "t": 18.0
     },
     {
      "chord": "Db",
      "text": "دلم داغون و",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "نمیخوام عشق،",
      "t": 18.0
     },
     {
      "chord": "Db",
      "text": "بدون اونو",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "ببار بارون و،",
      "t": 21.0
     },
     {
      "chord": "Db",
      "text": "دلم داغون و",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "نمیخوام عشق،",
      "t": 21.0
     },
     {
      "chord": "Db",
      "text": "بدون اونو",
      "t": 21.0
     },
     {
      "chord": "Fm",
      "text": "ببار بارون و",
      "t": 21.0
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
      "text": "مسیریو که با،",
      "t": 24.0
     },
     {
      "chord": "Db",
      "text": "تو قدم زدم",
      "t": 24.0
     },
     {
      "chord": "Cm",
      "text": "بعد تو هر دفعه،",
      "t": 24.0
     },
     {
      "chord": "Db",
      "text": "اشتباه",
      "t": 24.0
     },
     {
      "chord": "Eb",
      "text": "اومدم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Eb",
      "text": "واسه اینکه هوات،",
      "t": 27.0
     },
     {
      "chord": "Db",
      "text": "بیفته از سرم",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "باید چند بار",
      "t": 27.0
     },
     {
      "chord": "Db",
      "text": "از این خیابون",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "بگذرم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "وقتی که بارون میباره",
      "t": 30.0
     },
     {
      "chord": "Cm",
      "text": "شونه‌هام تو رو کم داره",
      "t": 30.0
     },
     {
      "chord": "Db",
      "text": "توو خیابونا تنهایی پرسه",
      "t": 30.0
     },
     {
      "chord": "Cm",
      "text": "زدم",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "بس که دلم با تو درگیره",
      "t": 33.0
     },
     {
      "chord": "Cm",
      "text": "نمیدونه کجا میره",
      "t": 33.0
     },
     {
      "chord": "Db",
      "text": "به هوای تو تا ته شهر",
      "t": 33.0
     },
     {
      "chord": "Cm",
      "text": "اومدم",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc118",
 "title": "ماهی تنگ دلم",
 "artist": "مسعود ابراهیم خانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ ماهی تنگ دلم از مسعود ابراهیم خانی در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Em",
      "text": "ماهی تنگ",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "دلم دلش",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "خونه",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "خونه",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "پریشونه",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "گلم",
      "t": 0.0
     },
     {
      "chord": "Em-Em",
      "text": "یک پرنده",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "تو",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "قفس",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "نمیمونه",
      "t": 0.0
     },
     {
      "chord": "F",
      "text": "نمیمونه",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "نمیخونه",
      "t": 0.0
     },
     {
      "chord": "Em",
      "text": "گلم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "آخه بیمارت شدم",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "محوه تکرارت شدم",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "تا تو بخشیدی مرا",
      "t": 3.0
     },
     {
      "chord": "Em",
      "text": "عاشق ایثارت شدم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "منکه تا دیدم تورا",
      "t": 6.0
     },
     {
      "chord": "F",
      "text": "همچو گل چیدم تورا",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "تو هوای صبحی و",
      "t": 6.0
     },
     {
      "chord": "Em",
      "text": "با عشق بوسیدم تورا",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "جان دل",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "اشک از",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "دو دیده",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "میرود",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "قطرهایش",
      "t": 9.0
     },
     {
      "chord": "F-Am",
      "text": "سیل جانم",
      "t": 9.0
     },
     {
      "chord": "Em",
      "text": "میشود",
      "t": 9.0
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
      "text": "تو پناهی",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "بی پناهم",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "آرزویم",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "زنده کن",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "تو به",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "چشمانو",
      "t": 12.0
     },
     {
      "chord": "F",
      "text": "نگاهت چشم من را",
      "t": 12.0
     },
     {
      "chord": "Em",
      "text": "بنده کن",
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
      "chord": "Em",
      "text": "خواب شبهای",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "پیاپی",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "شوق دیدار",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "تو بود",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "اشک من",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "همچو طبیبی گرچه",
      "t": 15.0
     },
     {
      "chord": "Em",
      "text": "بیمار تو بود",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc119",
 "title": "غرور",
 "artist": "پیام شیاری",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "posters/gmc119.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ غرور از پیام شیاری در گام Dm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "قسمت نشد بهت",
      "t": 0.0
     },
     {
      "chord": "Am/Bb/C",
      "text": "بگم که من چقدر",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "دوستت دارم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نشد برای داشتنت رو",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "این غرور",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "پا",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "بذارم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "حسمو پنهون کردم از",
      "t": 6.0
     },
     {
      "chord": "Am/Bb/C",
      "text": "نگاه",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "مهربون تو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "نخواستم اینو بدونی که",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "می‌میرم",
      "t": 9.0
     },
     {
      "chord": "C",
      "text": "بدون",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "تو",
      "t": 9.0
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
      "text": "حالا می‌گم که خاطرت",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "واسم عزیز بوده",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "و",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "هست",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "رفتم و تو",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "سکوت شب",
      "t": 15.0
     },
     {
      "chord": "Am/Bb",
      "text": "بغض ترانه‌هام",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "شکست",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "شده یه آرزو",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "واسم لمس",
      "t": 18.0
     },
     {
      "chord": "C",
      "text": "دوباره‌ی",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "تنت",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "C",
      "text": "تو اینقدر خوبی که",
      "t": 21.0
     },
     {
      "chord": "Am",
      "text": "منم خوبم",
      "t": 21.0
     },
     {
      "chord": "Am/Bb",
      "text": "کنار",
      "t": 21.0
     },
     {
      "chord": "Dm",
      "text": "خواستنت",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "بگو چطور نبینمت",
      "t": 24.0
     },
     {
      "chord": "Am/Bb/C",
      "text": "اونم حالا که",
      "t": 24.0
     },
     {
      "chord": "C",
      "text": "عاشقم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "تو داری رخنه می‌کنی",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "به",
      "t": 27.0
     },
     {
      "chord": "C",
      "text": "همه‌ی",
      "t": 27.0
     },
     {
      "chord": "Dm",
      "text": "دقایقم",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "یه روزی برمی‌گردم و",
      "t": 30.0
     },
     {
      "chord": "Am/Bb/C",
      "text": "زل می‌زنم",
      "t": 30.0
     },
     {
      "chord": "C",
      "text": "توی چشات",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "بهت می‌گم دوستت دارم",
      "t": 33.0
     },
     {
      "chord": "Bb",
      "text": "تموم هستی‌مه",
      "t": 33.0
     },
     {
      "chord": "C",
      "text": "نگات",
      "t": 33.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc120",
 "title": "عاشقونه",
 "artist": "پیام شیاری",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ عاشقونه از پیام شیاری در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "عشق می‌تونه ساده باشه مثل تو",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "عاشقونه اتفاق بیفته و",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "مثل چشمات واسه من",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "زندگی باشه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "حس چشمات خود عشقه که منو",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "می‌بره تا ته عاشق شدن و",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "از نگاهم همه حرفامو",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "می‌خونه",
      "t": 15.0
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
      "text": "دو تا دیوونه",
      "t": 18.0
     },
     {
      "chord": "Ab",
      "text": "یکی مجنونه",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "عاشقی",
      "t": 18.0
     },
     {
      "chord": "Bb",
      "text": "سهم دوتامونه",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "دو تا وابسته",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "دو تا دلبسته",
      "t": 21.0
     },
     {
      "chord": "Bb",
      "text": "عشقا از هم",
      "t": 21.0
     },
     {
      "chord": "Cm",
      "text": "نمی‌شن خسته",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "دو تا دیوونه",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "لیلی و مجنونه",
      "t": 24.0
     },
     {
      "chord": "Fm",
      "text": "عاشقی",
      "t": 24.0
     },
     {
      "chord": "Bb",
      "text": "سهم دوتامونه",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "دو تا وابسته",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "یکی من دلبسته",
      "t": 27.0
     },
     {
      "chord": "Bb",
      "text": "عشقا از هم",
      "t": 27.0
     },
     {
      "chord": "Cm",
      "text": "نمی‌شن خسته",
      "t": 27.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Bb",
      "text": "آره عشق یه حس",
      "t": 30.0
     },
     {
      "chord": "Cm",
      "text": "سادست",
      "t": 30.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "تب چشمات",
      "t": 33.0
     },
     {
      "chord": "Cm",
      "text": "فوق‌العادست",
      "t": 33.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "وقتی نزدیکمی",
      "t": 36.0
     },
     {
      "chord": "Ab",
      "text": "بدجور",
      "t": 36.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "ریتم قلبم",
      "t": 39.0
     },
     {
      "chord": "Cm",
      "text": "بی‌ارادست",
      "t": 39.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc121",
 "title": "صد سال",
 "artist": "بهنام بانی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "A#m",
 "difficulty": "متوسط",
 "poster": "posters/gmc121.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ صد سال از بهنام بانی در گام A#m، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "A#m",
      "text": "بد شدی با من رفتی که چی شه",
      "t": 0.0
     },
     {
      "chord": "G#",
      "text": "تو نگفتی بری می‌مونه دلم پیشت",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "فکر نمی‌کردم حست عادی شه",
      "t": 3.0
     },
     {
      "chord": "G#",
      "text": "بشه بارون چشام",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "هوای دل ابری شه",
      "t": 3.0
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
      "text": "صد سال یه بار هم کسی مثل من عاشق نمی‌شه",
      "t": 6.0
     },
     {
      "chord": "G#",
      "text": "دوست دارم چطور دلت واسم تنگ نمی‌شه",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "دوست دارم آخه چرا دلم سنگ نمی‌شه",
      "t": 9.0
     },
     {
      "chord": "G#",
      "text": "دوست دارم آره",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "دوست دارم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "A#m",
      "text": "حالا لالای لالای لالای حالا لالای لالای لای",
      "t": 12.0
     },
     {
      "chord": "G#",
      "text": "حالا لالای لالای لالای حالا لالای لالای لای",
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
      "chord": "A#m",
      "text": "بد شدی با من منه دیوونه",
      "t": 15.0
     },
     {
      "chord": "G#",
      "text": "منی که حالم بی تو داغونه",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F#",
      "text": "همه می‌گفتن بات نمی‌مونه",
      "t": 18.0
     },
     {
      "chord": "G#",
      "text": "دیدی بات موندم",
      "t": 18.0
     },
     {
      "chord": "F",
      "text": "منه دیوونه",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc122",
 "title": "آخرین رؤیا",
 "artist": "علی زند وکیلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Fm",
 "difficulty": "متوسط",
 "poster": "posters/gmc122.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ آخرین رؤیا از علی زند وکیلی در گام Fm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Fm",
      "text": "برگرد",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "عاشق‌ترین",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "هم‌درد",
      "t": 0.0
     },
     {
      "chord": "D#m",
      "text": "آخر چگونه از خیالت بگذرم",
      "t": 0.0
     },
     {
      "chord": "F#",
      "text": "برگرد و غمگینم مکن",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Bbm",
      "text": "شب‌ها",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "ای آخرین",
      "t": 3.0
     },
     {
      "chord": "Bbm",
      "text": "رؤیا",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "من بی تو از رویای خود تنهاترم",
      "t": 3.0
     },
     {
      "chord": "D#m",
      "text": "تنهاتر از",
      "t": 3.0
     },
     {
      "chord": "F#",
      "text": "اینم",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "مکن",
      "t": 3.0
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
      "text": "مرا بگیر",
      "t": 6.0
     },
     {
      "chord": "Fm-Bbm",
      "text": "آتشم بزن و",
      "t": 6.0
     },
     {
      "chord": "G#",
      "text": "جان بده به من و",
      "t": 6.0
     },
     {
      "chord": "F#",
      "text": "در سپیده‌ی",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "جان",
      "t": 6.0
     },
     {
      "chord": "Fm-F#-G#",
      "text": "روشن باش",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "مرا ببین",
      "t": 9.0
     },
     {
      "chord": "Fm-Bbm",
      "text": "ای که بی تو منم",
      "t": 9.0
     },
     {
      "chord": "G#",
      "text": "بی تو می‌شکنم",
      "t": 9.0
     },
     {
      "chord": "F#",
      "text": "ای تمام جهان",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "با من",
      "t": 9.0
     },
     {
      "chord": "Fm-F#-G#",
      "text": "باش",
      "t": 9.0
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
      "text": "شمع توام تو ببین",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "در اشک من بنشین",
      "t": 12.0
     },
     {
      "chord": "F#",
      "text": "ای روشنای جهان",
      "t": 12.0
     },
     {
      "chord": "D#m",
      "text": "رو سوی",
      "t": 12.0
     },
     {
      "chord": "Fm",
      "text": "سایه مکن",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "بی من مرو به سفر",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "از گریه‌ام مگذر",
      "t": 15.0
     },
     {
      "chord": "F#",
      "text": "ای بی تو من نگران",
      "t": 15.0
     },
     {
      "chord": "D#m",
      "text": "از من",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "گلایه مکن",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc123",
 "title": "یار شیرین",
 "artist": "لیلا فروهر",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Am",
 "difficulty": "متوسط",
 "poster": "posters/gmc123.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ یار شیرین از لیلا فروهر در گام Am، ریتم 6/8 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "چه دلنواز اومدم اما",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "با ناز اومدم",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "شکوفه‌ریز اومدم اما",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "عزیز",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "اومدم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "آخه گفته بودی",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "دیر نکن",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "عاشقو",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "دلگیر نکن",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "گفته بودی",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "زود بیا",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "لحظه‌ی",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "موعود بیا",
      "t": 6.0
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
      "text": "منم اون یار",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "شیرین منم",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "اون یار",
      "t": 9.0
     },
     {
      "chord": "E",
      "text": "با ناز",
      "t": 9.0
     },
     {
      "chord": "Am",
      "text": "واسه عاشق",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "دلتنگ",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "دلم خونه",
      "t": 9.0
     },
     {
      "chord": "E",
      "text": "دلباز",
      "t": 9.0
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
      "text": "گفتی بیا بی‌قرار انگار",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "که اومد بهار",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "گفتی بیا سرزده انگار",
      "t": 12.0
     },
     {
      "chord": "Dm",
      "text": "که عید",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "اومده",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "بذار مهتابو",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "پیرهن کنم",
      "t": 15.0
     },
     {
      "chord": "Dm",
      "text": "چشمتو",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "روشن کنم",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "سکه‌ی دیدار",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "بشم",
      "t": 18.0
     },
     {
      "chord": "Dm",
      "text": "عیدی واسه",
      "t": 18.0
     },
     {
      "chord": "Am",
      "text": "یار بشم",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "دلم خونه دلباز",
      "t": 21.0
     },
     {
      "chord": "E",
      "text": "دلم خونه دلباز",
      "t": 21.0
     },
     {
      "chord": "F",
      "text": "دلم خونه",
      "t": 21.0
     },
     {
      "chord": "E",
      "text": "دلباز",
      "t": 21.0
     }
    ]
   ]
  },
  {
   "label": "بند 3",
   "lines": [
    [
     {
      "chord": "Am",
      "text": "من خواب شیرینتم",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "کنار بالینتم",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "می‌خوام قصه خواهش بگم",
      "t": 24.0
     },
     {
      "chord": "F",
      "text": "شعر",
      "t": 24.0
     },
     {
      "chord": "E",
      "text": "نوازش بگم",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Am",
      "text": "حالا زلفالمو",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "در هم بریز",
      "t": 27.0
     },
     {
      "chord": "F",
      "text": "خوابمو برهم بریز",
      "t": 27.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "نگو دیر شد و",
      "t": 30.0
     },
     {
      "chord": "E",
      "text": "شور و تاب رفت",
      "t": 30.0
     },
     {
      "chord": "F",
      "text": "عاشق خسته",
      "t": 30.0
     },
     {
      "chord": "E",
      "text": "خواب رفت",
      "t": 30.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc124",
 "title": "مینای دل",
 "artist": "هایده",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc124.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ مینای دل از هایده در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "خودم تنها",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "تنها دلم",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "چو شام بی‌فردا",
      "t": 0.0
     },
     {
      "chord": "Fm",
      "text": "دلم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "چو کشتی بی‌ناخدا",
      "t": 3.0
     },
     {
      "chord": "Fm",
      "text": "به سینه‌ی دریا",
      "t": 3.0
     },
     {
      "chord": "F",
      "text": "دلم",
      "t": 3.0
     },
     {
      "chord": "Cm",
      "text": "به سینه‌ی دریا",
      "t": 3.0
     },
     {
      "chord": "Eb",
      "text": "دلم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "تو ای خدای",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "مهربان",
      "t": 6.0
     },
     {
      "chord": "Cm",
      "text": "تو ای پناه",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "بی‌کسان",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "به سنگ غم مشکن دگر",
      "t": 9.0
     },
     {
      "chord": "Fm",
      "text": "چو شیشه مینا",
      "t": 9.0
     },
     {
      "chord": "F",
      "text": "دلم",
      "t": 9.0
     },
     {
      "chord": "Cm",
      "text": "چو شیشه مینا",
      "t": 9.0
     },
     {
      "chord": "Eb",
      "text": "دلم",
      "t": 9.0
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
      "text": "تو هم برو ای بی‌وفا",
      "t": 12.0
     },
     {
      "chord": "Cm-Bbm",
      "text": "مبر بر لب نام مرا",
      "t": 12.0
     },
     {
      "chord": "Cm-Db",
      "text": "دل تنگم بیگانه شد",
      "t": 12.0
     },
     {
      "chord": "Cm-Bbm",
      "text": "نمی‌خواهد",
      "t": 12.0
     },
     {
      "chord": "Cm-Db",
      "text": "دیگر تو را",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "نشان من دیگر مجو",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "حدیث دل",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "دیگر مگو",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "دلم شکسته",
      "t": 15.0
     },
     {
      "chord": "Cm",
      "text": "زیر پا",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "F",
      "text": "نمی‌خواهد دیگر تو را",
      "t": 18.0
     },
     {
      "chord": "Cm",
      "text": "نمی‌خواهد",
      "t": 18.0
     },
     {
      "chord": "Eb",
      "text": "دیگر",
      "t": 18.0
     },
     {
      "chord": "Cm-Db",
      "text": "تو را",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc126",
 "title": "سرنوشت",
 "artist": "صاحب اسماعیلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Dm",
 "difficulty": "متوسط",
 "poster": "emblem.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ سرنوشت از صاحب اسماعیلی در گام Dm، ریتم 2/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "کجای غربت دنیا",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "به یادم موندی",
      "t": 0.0
     },
     {
      "chord": "C",
      "text": "این روزا که بازم",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "با همه دوریت",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "تورو",
      "t": 0.0
     },
     {
      "chord": "Am",
      "text": "حس می‌کنم",
      "t": 0.0
     },
     {
      "chord": "Dm",
      "text": "اینجا",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "کجای سرنوشت من",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "با تو یک روز",
      "t": 3.0
     },
     {
      "chord": "Gm-D-C",
      "text": "یکی می‌شه دوباره",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "زندگی من",
      "t": 3.0
     },
     {
      "chord": "Am",
      "text": "شبیه",
      "t": 3.0
     },
     {
      "chord": "C",
      "text": "زندگی",
      "t": 3.0
     },
     {
      "chord": "Dm",
      "text": "می‌شه",
      "t": 3.0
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
      "text": "به گوشت می‌رسه حرفام",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "صدامو می‌شنوی یا نه",
      "t": 6.0
     },
     {
      "chord": "Gm-D-C",
      "text": "هنوزم بی‌قراری و",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "هنوزم",
      "t": 6.0
     },
     {
      "chord": "C",
      "text": "فکرمی",
      "t": 6.0
     },
     {
      "chord": "Am",
      "text": "یا",
      "t": 6.0
     },
     {
      "chord": "Dm",
      "text": "نه",
      "t": 6.0
     }
    ]
   ]
  },
  {
   "label": "بند 2",
   "lines": [
    [
     {
      "chord": "Dm",
      "text": "من اینجا از چشات دورم",
      "t": 9.0
     },
     {
      "chord": "C",
      "text": "به این تنهایی مجبورم",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "ولی همراهمه یادت",
      "t": 9.0
     },
     {
      "chord": "Dm",
      "text": "با یادت",
      "t": 9.0
     },
     {
      "chord": "C",
      "text": "این روزا",
      "t": 9.0
     },
     {
      "chord": "Gm",
      "text": "جورم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "می‌دونم مثل من قلبت",
      "t": 12.0
     },
     {
      "chord": "Am",
      "text": "هنوز لبریز از احساسه",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "ازت دورم ولی بازم",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "دلت رو",
      "t": 12.0
     },
     {
      "chord": "C",
      "text": "عشقم",
      "t": 12.0
     },
     {
      "chord": "Bb",
      "text": "حساسه",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Dm",
      "text": "به عشق روزی زندم",
      "t": 15.0
     },
     {
      "chord": "Am",
      "text": "که دستات سهم من باشه",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "نگاهت تا ته دنیا",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "به سمت",
      "t": 15.0
     },
     {
      "chord": "C",
      "text": "قلب",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "من",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "باشه",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc127",
 "title": "این قرارمون نبود",
 "artist": "هوروش",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc127.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ این قرارمون نبود از هوروش در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "این قرارمون نبود",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "که عشقو تو دلم بیاری",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "جا بزنی",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "واسه قلبم",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "جای خالیتو",
      "t": 0.0
     },
     {
      "chord": "Cm",
      "text": "بذاری",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "عشق تو یه ماه زیباست عشق تو عزیز جونه",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "قربون دلت برم که",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "با دلم",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "نامهربونه",
      "t": 3.0
     }
    ]
   ]
  },
  {
   "label": "همخوان",
   "lines": [
    [
     {
      "chord": "Gm/Bb/Ab/Cm",
      "text": "آخه چرا احساس منو",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "تو به بازی گرفتی",
      "t": 6.0
     },
     {
      "chord": "Fm",
      "text": "ندیدی که من عاشقمو",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Gm/Ab/Bb",
      "text": "هر چی بود بینمون",
      "t": 9.0
     },
     {
      "chord": "Gm/Ab/Bb",
      "text": "نابود شد",
      "t": 9.0
     },
     {
      "chord": "Fm/Gm/Ab",
      "text": "این دلم واست",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "آسون",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "مرد",
      "t": 9.0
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
      "text": "چه سخته سر کنم با این اتاقو این شبا",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Ab",
      "text": "بگو بهم نیای گلم",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "آخه برم کجا",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "این حق من نبود",
      "t": 15.0
     },
     {
      "chord": "Gm",
      "text": "ولم کنی",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "تو بی‌هوا",
      "t": 15.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc128",
 "title": "دلشوره",
 "artist": "صاحب اسماعیلی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc128.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ دلشوره از صاحب اسماعیلی در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "ازم رو برمی‌گردونی مثل یه شهر تاریکم",
      "t": 0.0
     },
     {
      "chord": "Gm",
      "text": "بهم خیره بشی بازم",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "به دنیای تو",
      "t": 0.0
     },
     {
      "chord": "Bb",
      "text": "نزدیکم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "کنارت شهر احساسم یه شهر امن و آرومه",
      "t": 3.0
     },
     {
      "chord": "Gm",
      "text": "تو که دور می‌شی تو چشمام",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "بازم دلتنگی",
      "t": 3.0
     },
     {
      "chord": "Bb",
      "text": "معلومه",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "منو دلشوره می‌گیره می‌رم تا مرز بیتابی",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "شبایی که تو نیستی و",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "پرم از حس",
      "t": 6.0
     },
     {
      "chord": "Bb",
      "text": "بی‌خوابی",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "چشام دریاچه‌ی اشک شد وقتی دیدم که دلگیری",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "با چشمام از تو پرسیدم",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "چرا از پیش",
      "t": 9.0
     },
     {
      "chord": "Bb",
      "text": "من می‌ری",
      "t": 9.0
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
      "text": "چرا بهم می‌گفتی تورو می‌خوام",
      "t": 12.0
     },
     {
      "chord": "Gm",
      "text": "چرا گفتی باهات",
      "t": 12.0
     },
     {
      "chord": "Cm",
      "text": "تا ته دنیام",
      "t": 12.0
     }
    ],
    [
     {
      "chord": "Bb",
      "text": "ولی حالا داری می‌ری و می‌گی",
      "t": 15.0
     },
     {
      "chord": "Ab",
      "text": "تو و احساستو",
      "t": 15.0
     },
     {
      "chord": "Bb",
      "text": "دیگه نمی‌خوام",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "منو دلشوره می‌گیره",
      "t": 18.0
     }
    ]
   ]
  }
 ]
},
{
 "slug": "gmc129",
 "title": "نارنج و ترنج",
 "artist": "حمید حامی",
 "genre": "پاپ",
 "dateFa": "۲۸ آذر ۱۴۰۵",
 "isNew": false,
 "key": "Cm",
 "difficulty": "متوسط",
 "poster": "posters/gmc129.svg",
 "source": "editorial",
 "description": "آکورد گیتار آهنگ نارنج و ترنج از حمید حامی در گام Cm، ریتم 4/4 — برگه‌ی آرشیو گیتارمن، بازنویسی و بازبینی‌شده.",
 "sourceRef": {
  "name": "گیتارمن (کانال تلگرام گیتار من)",
  "url": "https://t.me/Guitareman01"
 },
 "credit": {
  "name": "گیتارمن",
  "url": "https://t.me/Guitareman01",
  "profile": "#/post/guitareman"
 },
 "sections": [
  {
   "label": "بند 1",
   "lines": [
    [
     {
      "chord": "Cm",
      "text": "ما قرار بود",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "قلب دنیا رو",
      "t": 0.0
     },
     {
      "chord": "G",
      "text": "بلرزونیم",
      "t": 0.0
     },
     {
      "chord": "G7",
      "text": "با چشم روزگار",
      "t": 0.0
     },
     {
      "chord": "Ab",
      "text": "آتش بسوزونیم",
      "t": 0.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "ما قرار بود هیچ",
      "t": 3.0
     },
     {
      "chord": "Ab",
      "text": "تقدیرو",
      "t": 3.0
     },
     {
      "chord": "G",
      "text": "نخوابونیم",
      "t": 3.0
     }
    ],
    [
     {
      "chord": "Cm",
      "text": "عمره از جاده‌ها چشم",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "برنمی‌دارم",
      "t": 6.0
     },
     {
      "chord": "G",
      "text": "سرمو رو سینه‌ی",
      "t": 6.0
     },
     {
      "chord": "G7",
      "text": "دلی",
      "t": 6.0
     },
     {
      "chord": "Ab",
      "text": "نمی‌ذارم",
      "t": 6.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "هنوز اندازه‌ی",
      "t": 9.0
     },
     {
      "chord": "Ab",
      "text": "اول روزا",
      "t": 9.0
     },
     {
      "chord": "G",
      "text": "دوست دارم",
      "t": 9.0
     }
    ],
    [
     {
      "chord": "Ab-Fm",
      "text": "دوست دارم",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "دوست دارم",
      "t": 12.0
     },
     {
      "chord": "Fm-Ab",
      "text": "دوست دارم",
      "t": 12.0
     },
     {
      "chord": "G",
      "text": "دوست دارم",
      "t": 12.0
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
      "text": "هرجا دلت لرزید",
      "t": 15.0
     },
     {
      "chord": "G-Fm",
      "text": "غم تو چشمات",
      "t": 15.0
     },
     {
      "chord": "G",
      "text": "لغزید",
      "t": 15.0
     },
     {
      "chord": "G-Fm",
      "text": "می‌تونی برگردی",
      "t": 15.0
     },
     {
      "chord": "Fm",
      "text": "می‌تونی",
      "t": 15.0
     },
     {
      "chord": "G-Ab",
      "text": "برگردی",
      "t": 15.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "تنها آسمون",
      "t": 18.0
     },
     {
      "chord": "G-Fm",
      "text": "دنیا تو سوزوند",
      "t": 18.0
     },
     {
      "chord": "G",
      "text": "می‌تونی برگردی",
      "t": 18.0
     },
     {
      "chord": "G-Fm",
      "text": "می‌تونی",
      "t": 18.0
     },
     {
      "chord": "Fm",
      "text": "برگردی",
      "t": 18.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "هر وقت که ترسید",
      "t": 21.0
     },
     {
      "chord": "G",
      "text": "از غصه خشکید",
      "t": 21.0
     },
     {
      "chord": "Cm-G7-G",
      "text": "می‌تونی برگردی",
      "t": 21.0
     },
     {
      "chord": "Ab",
      "text": "می‌تونی",
      "t": 21.0
     },
     {
      "chord": "G-Fm",
      "text": "برگردی",
      "t": 21.0
     }
    ],
    [
     {
      "chord": "G",
      "text": "هرجا که بارون شد",
      "t": 24.0
     },
     {
      "chord": "G",
      "text": "دلت یهو خجل شد",
      "t": 24.0
     },
     {
      "chord": "Cm-G7-G",
      "text": "می‌تونی برگردی",
      "t": 24.0
     },
     {
      "chord": "Ab",
      "text": "می‌تونی",
      "t": 24.0
     },
     {
      "chord": "G-Fm",
      "text": "برگردی",
      "t": 24.0
     }
    ],
    [
     {
      "chord": "Fm",
      "text": "گل نارنج و ترنجم",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "من که از تو نمی‌رنجم",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "گل نارنج و ترنجم",
      "t": 27.0
     },
     {
      "chord": "Fm",
      "text": "من که",
      "t": 27.0
     },
     {
      "chord": "Ab",
      "text": "از تو نمی‌",
      "t": 27.0
     },
     {
      "chord": "G",
      "text": "رنجم",
      "t": 27.0
     }
    ]
   ]
  }
 ]
}
];
