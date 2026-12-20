import { chordFamily, chordLabel, hidesChord } from "../src/lib/sheet-fold";
const seg = (chord: string, text: string) => ({ chord, text }) as never;
// GREEN: singer stops, chord changes to G#m in the gap, next مصرع opens
// with a different chord -> end chord MUST be written
const green = [seg("D#", "زخم خاطره هایت"), seg("G#m", "—")];
const greenNext = [seg("C#m7", "به درد دلم")];
if (hidesChord(green, 1, undefined, greenNext)) throw new Error("green end chord hidden");
// GREEN with no next line at all -> written
if (hidesChord(green, 1)) throw new Error("green end chord hidden (no next)");
// ORANGE: same G#m already opens next مصرع -> duplicate at end hidden
const orangeNext = [seg("G#m", "تو لحظه پایان")];
if (!hidesChord(green, 1, undefined, orangeNext)) throw new Error("orange duplicate shown");

// POINTLESS 7 (Mohammad 2026-12-20, Reza «تو خنده‌ی محبوب خاطره‌هایی»):
// C#m7 C#m C#m7 C#m C#m7 in one line = ONE plain C#m label.
// Regression: family of C#m7 is C#m, not C#.
if (chordFamily("C#m7") !== "C#m") throw new Error("family C#m7");
if (chordFamily("G#7") !== "G#") throw new Error("family G#7");
if (chordFamily("Cmaj7") !== "C") throw new Error("family Cmaj7");
const reza = [seg("C#m7", "تو خنده ی محبوب"), seg("C#m", "—"), seg("C#m7", "خاطره هایی"),
              seg("C#m", "—"), seg("C#m7", "—"), seg("G#m", "—")];
const shown = reza.map((g, i) => hidesChord(reza, i) ? null :
  chordLabel(g as never, (g as { chord: string }).chord, reza, i)).filter(Boolean);
if (shown.join(" ") !== "C#m G#m") throw new Error(`reza run shown: ${shown.join(" ")}`);
// plain-first run also collapses to one plain label
const plainFirst = [seg("G#m", "تو لحظه پایان"), seg("G#m7", "دلهره هایی"),
                    seg("G#m", "—"), seg("G#m7", "—"), seg("D#m7", "—")];
const shown2 = plainFirst.map((g, i) => hidesChord(plainFirst, i) ? null :
  chordLabel(g as never, (g as { chord: string }).chord, plainFirst, i)).filter(Boolean);
if (shown2.join(" ") !== "G#m D#m7") throw new Error(`plain-first shown: ${shown2.join(" ")}`);
// a lone real 7th stays; exact same-chord repeats in one line collapse to one
const lone = [seg("G#m", "همیشه مرا"), seg("D#7", "بی بهانه شنیدی")];
if (hidesChord(lone, 1)) throw new Error("lone real 7th hidden");
const exact = [seg("G#m", "—"), seg("G#m", "—")];
if (!hidesChord(exact, 1)) throw new Error("exact repeat shown twice");
const exact7 = [seg("C#m7", "تو"), seg("C#m7", "خنده"), seg("G#m", "—")];
const shown3 = exact7.map((g, i) => hidesChord(exact7, i) ? null :
  chordLabel(g as never, (g as { chord: string }).chord, exact7, i)).filter(Boolean);
if (shown3.join(" ") !== "C#m G#m") throw new Error(`exact-7 run shown: ${shown3.join(" ")}`);
// one-beat dash sits on the LEFT, between the two chords (-C#m, never C#m-)
const oneBeat = { chord: "C#m", text: "جا", one: true } as never;
if (chordLabel(oneBeat, "C#m") !== "-C#m") throw new Error("one-beat dash not prefix");
console.log("test-sheet-fold: green/orange + pointless-7 collapse (C#m7×5 -> C#m) + dash prefix — PASS");
