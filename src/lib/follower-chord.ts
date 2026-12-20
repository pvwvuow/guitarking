/* Follower chord highlight: WHICH drawn chord label lights up.
   Mohammad 2026-12-20 (Sami Beigi «تو بلدی منو» screenshot): the word
   «هوامو» was lit red but the F#m written above it was dark, while the
   same F#m written on the NEXT مصرع was already lit. Root cause: the
   highlight was picked from the chord clock (ct) alone, and every
   written label counted as a new chord event. A chord that simply
   continues across lines is written again on each line with the SAME
   ct, so "last event at or before now" landed on the last repeated
   label — a future line's instance lighting early, the instance above
   the sung word never lighting at all.

   Rule (system-wide, every song): the highlight belongs to an exact
   segment instance in its exact time window, never to a chord label.
   - While a segment is being sung, the chord written above THAT
     segment lights and stays lit until the next segment. A repeated
     same-label chord on a later line lights only when its own segment
     is sung; an earlier same-label instance never stays lit wrongly.
   - A hidden label (carry words, or a non-first member of a collapsed
     same-family run) lights the drawn label it continues.
   - A silent chord change (end-of-مصرع green chord, interlude dash)
     lights its own instance when its time comes, even though the
     lyric follower stays on the last sung word.
   - In an instrumental gap (or before the first lyric) the sounding
     chord's instance lights — but never a future segment's instance
     when the same chord is already written above a started segment:
     the started instance keeps the light until its successor sings. */
import { chordFamily, isSilent } from "./sheet-fold";

export interface FollowerSeg {
  li: number;
  si: number;
  /** lyric start */
  t: number;
  /** chord start (beat-exact when the sheet was synced) */
  ct: number;
  chord: string;
  text: string;
  /** label not drawn (carry / collapsed run / orange duplicate) */
  cont: boolean;
}

const drawn = (e: FollowerSeg) => !e.cont && !!e.chord && e.chord !== "N";

/** the drawn instance a segment's chord is shown as: itself when its
    label is drawn, otherwise the drawn label it continues (run start /
    previous line's chord for carry words) */
function resolveDrawn(segs: FollowerSeg[], e: FollowerSeg): FollowerSeg | null {
  if (drawn(e)) return e;
  const i = segs.indexOf(e);
  const fam = chordFamily(e.chord);
  let nearest: FollowerSeg | null = null;
  for (let k = i - 1; k >= 0; k--) {
    if (!drawn(segs[k])) continue;
    if (chordFamily(segs[k].chord) === fam) return segs[k];
    nearest ??= segs[k];
  }
  return nearest;
}

export function pickChordHighlight<T extends FollowerSeg>(
  segs: T[],
  opts: { time: number; active: T | null; inGap: boolean }
): T | null {
  const { time, active, inGap } = opts;
  if (!segs.length) return null;
  // chronological (lyric-time) order; input is normally already so
  const chrono = [...segs].sort((a, b) => a.t - b.t || a.li - b.li || a.si - b.si);

  // silent chord change after the active segment (end-of-مصرع / dash
  // inside a sung line): its own instance lights when its time comes,
  // before the next sung segment takes over
  if (active) {
    const ai = chrono.indexOf(active);
    for (let k = ai + 1; k < chrono.length; k++) {
      const e = chrono[k];
      if (!isSilent(e.text) || e.t > time) break;
      if (drawn(e) && e.t <= time && e.ct <= time) {
        // a later silent change may supersede this one; keep scanning
        let latest = e;
        for (let j = k + 1; j < chrono.length && isSilent(chrono[j].text); j++)
          if (drawn(chrono[j]) && chrono[j].t <= time && chrono[j].ct <= time)
            latest = chrono[j];
        return latest;
      }
    }
  }

  // a segment is being sung (or an interlude segment is active): the
  // chord written above exactly that segment lights until the next one
  if (active && !inGap) return resolveDrawn(chrono, active) as T | null;

  // instrumental gap / before the first lyric: the sounding chord by
  // the chord clock, but a future segment's repeated label never
  // steals the light from the started instance of the same chord
  const events = chrono.filter(drawn).sort((a, b) => a.ct - b.ct || a.t - b.t);
  let ev: T | null = null;
  for (const e of events) if (e.ct <= time) ev = e;
  if (!ev) return active ? (resolveDrawn(chrono, active) as T | null) : null;
  if (ev.t > time) {
    const fam = chordFamily(ev.chord);
    const ei = events.indexOf(ev);
    for (let k = ei - 1; k >= 0; k--) {
      if (chordFamily(events[k].chord) !== fam) break;
      if (events[k].t <= time) return events[k];
    }
  }
  return ev;
}
