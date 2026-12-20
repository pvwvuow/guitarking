import { pickChordHighlight, type FollowerSeg } from "../src/lib/follower-chord";

const seg = (
  li: number, si: number, t: number, ct: number,
  chord: string, text: string, cont = false
): FollowerSeg => ({ li, si, t, ct, chord, text, cont });

const at = (segs: FollowerSeg[], time: number, active: FollowerSeg | null, inGap = false) =>
  pickChordHighlight(segs, { time, active, inGap });
const id = (e: FollowerSeg | null) => (e ? `${e.li}:${e.si}:${e.chord}` : "null");
const eq = (got: FollowerSeg | null, want: string, what: string) => {
  if (id(got) !== want) throw new Error(`${what}: got ${id(got)}, want ${want}`);
};

// Sami Beigi «تو بلدی منو» verse 1, real timings: F#m continues over
// three مصرع, written on each line with the SAME ct=19.528. The old
// chord-clock pick landed on the last duplicate (می‌خونی از) while
// «هوامو» was being sung.
const sami = [
  seg(2, 0, 16.997, 12.423, "G#7", "می‌شناسی"),
  seg(2, 1, 17.718, 17.786, "C#m7", "حال و"),
  seg(2, 2, 18.358, 19.528, "F#m", "هوامو درد و دوامو"),
  seg(3, 0, 22.403, 19.528, "F#m", "می‌دونی هیچ جا نمیرم من گوشه‌گیرم"),
  seg(4, 0, 27.708, 19.528, "F#m", "می‌خونی از"),
  seg(4, 1, 28.769, 28.352, "G#", "ته چشمام اینکه چی می‌خوام"),
];
eq(at(sami, 18.5, sami[2]), "2:2:F#m", "sami havamo own F#m lights");
eq(at(sami, 20.0, sami[2]), "2:2:F#m", "sami havamo stays, next line dark");
eq(at(sami, 21.5, sami[2], true), "2:2:F#m", "sami gap keeps started instance");
eq(at(sami, 23.0, sami[3]), "3:0:F#m", "sami next line lights in its turn");
eq(at(sami, 28.0, sami[4]), "4:0:F#m", "sami third line lights in its turn");
eq(at(sami, 17.9, sami[1]), "2:1:C#m7", "sami previous segment own chord");
eq(at(sami, 29.0, sami[5]), "4:1:G#", "sami chord change moves on");

// same label on consecutive lines, distinct ct each time
const lines = [
  seg(0, 0, 0, 0, "Am", "یک"),
  seg(1, 0, 4, 4, "Am", "دو"),
  seg(2, 0, 8, 8, "Am", "سه"),
];
eq(at(lines, 1, lines[0]), "0:0:Am", "consecutive line 1");
eq(at(lines, 5, lines[1]), "1:0:Am", "consecutive line 2, previous released");
eq(at(lines, 9, lines[2]), "2:0:Am", "consecutive line 3");

// same label within one line: collapsed same-family run, only the
// first label is drawn, singing a later member lights that instance
const run = [
  seg(0, 0, 0, 0, "C#m7", "تو خنده‌ی محبوب"),
  seg(0, 1, 3, 3, "C#m", "خاطره‌هایی", true),
  seg(0, 2, 6, 6, "C#m7", "دلهره‌هایی", true),
  seg(0, 3, 9, 9, "G#m", "بی‌بهانه"),
];
eq(at(run, 4, run[1]), "0:0:C#m7", "run member lights run start");
eq(at(run, 7, run[2]), "0:0:C#m7", "run member 2 lights run start");
eq(at(run, 10, run[3]), "0:3:G#m", "after run moves on");

// carry words (no label drawn) light the previous line's chord instance
const carry = [
  seg(0, 0, 0, 0, "F#", "رویاها"),
  seg(1, 0, 4, 0, "F#", "الکی ساختم", true),
  seg(1, 1, 7, 7, "Bm", "رفتم"),
];
eq(at(carry, 5, carry[1]), "0:0:F#", "carry lights previous instance");
eq(at(carry, 8, carry[2]), "1:1:Bm", "after carry moves on");

// interlude: fully silent line segments are active in turn
const interlude = [
  seg(0, 0, 0, 0, "C#m7", "—"),
  seg(1, 0, 7, 7, "F#m7", "—"),
  seg(1, 1, 8.4, 8.4, "G#7", "—"),
  seg(1, 2, 9.3, 9.3, "F#m7", "—"),
  seg(2, 0, 12, 12, "G#7", "می‌شناسی"),
];
eq(at(interlude, 7.5, interlude[1]), "1:0:F#m7", "interlude first");
eq(at(interlude, 8.6, interlude[2]), "1:1:G#7", "interlude second");
eq(at(interlude, 10, interlude[3]), "1:2:F#m7", "interlude repeat lights own instance");
eq(at(interlude, 13, interlude[4]), "2:0:G#7", "lyric after interlude");

// end-of-مصرع green chord: singer stops, chord changes in the gap,
// its own instance lights before the next مصرع sings
const green = [
  seg(0, 0, 0, 0, "D#", "زخم خاطره‌هایت"),
  seg(0, 1, 4, 4, "G#m", "—"),
  seg(1, 0, 7, 7, "C#m7", "به درد دلم"),
];
eq(at(green, 2, green[0]), "0:0:D#", "green sung part");
eq(at(green, 5, green[0]), "0:1:G#m", "green end chord lights in gap");
eq(at(green, 8, green[2]), "1:0:C#m7", "green next line takes over");

// orange: hidden duplicate dash at line end never steals the light
const orange = [
  seg(0, 0, 0, 0, "D#", "زخم خاطره‌هایت"),
  seg(0, 1, 4, 4, "G#m", "—", true),
  seg(1, 0, 7, 4, "G#m", "تو لحظه‌ی پایان"),
];
eq(at(orange, 5, orange[0]), "0:0:D#", "orange hidden dash dark");
eq(at(orange, 8, orange[2]), "1:0:G#m", "orange next line own instance");

// before the first lyric: a pickup chord change lights its instance,
// but a repeated same-label future line never lights early in a gap
const pickup = [
  seg(0, 0, 0, 0, "F#m7", "—"),
  seg(1, 0, 10, 6, "G#7", "می‌شناسی"),
];
eq(at(pickup, 7, pickup[0], true), "1:0:G#7", "pickup chord in intro gap");
const gapRepeat = [
  seg(0, 0, 0, 0, "F#m", "هوامو"),
  seg(1, 0, 10, 0, "F#m", "می‌دونی"),
  seg(2, 0, 20, 0, "F#m", "می‌خونی"),
];
eq(at(gapRepeat, 5, gapRepeat[0], true), "0:0:F#m", "gap same-label future dark");
eq(at(gapRepeat, 15, gapRepeat[1], true), "1:0:F#m", "gap latest started instance");
eq(at(gapRepeat, -1, null), "null", "before everything dark");

console.log(
  "test-follower-chord: Sami هوامو instance + consecutive/within-line repeats + carry + interlude + green/orange + pickup/gap — PASS"
);
