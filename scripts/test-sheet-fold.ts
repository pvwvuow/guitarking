import { hidesChord } from "../src/lib/sheet-fold";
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
console.log("test-sheet-fold: green written, orange duplicate hidden — PASS");
