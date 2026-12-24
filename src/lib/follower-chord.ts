/* Follower chord highlight: WHICH drawn chord label lights up, and WHEN.
   Mohammad 2026-12-24 (Plan B «میدونم», second report): the chord must
   change as the previous line is ending and it falls onto the next
   line — at the chord's own musical start `ct` — NOT when the lyric
   segment above it starts being sung (`t`). Singers push or delay a
   syllable; the band changes chord on the beat. «میدونم» is sung at
   t=78.68 but its C#m already sounds from ct=77.624, while the
   previous line is finishing; lighting it at 78.68 is late. Likewise
   G#m over «عوض شدم تو» sounds at ct=79.343, before the words at
   t=79.961. The preview fill must therefore complete exactly at `ct`
   and the highlight switch then — never fill, vanish and backtrack
   (the first Plan B bug), and never wait for `t` (this one).

   One clock for the chord follower: `ct`. The lyric follower (red
   word) keeps its own `t` clock; the two may legitimately differ by
   a beat. The only guard kept from the 2026-12-20 Sami Beigi rule:
   a chord that simply CONTINUES across lines is written again with
   the SAME `ct` — that repeated label is not a new change, so the
   started instance keeps the light until its own segment is sung,
   and a future line's copy never steals it early. A repeated label
   with a NEW `ct` is a real re-attack: it lights at its `ct`, as
   the music falls onto its line. */
import { chordFamily } from "./sheet-fold";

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
const EPS = 1e-6;

/** drawn chord events in chord-clock order */
function events<T extends FollowerSeg>(segs: T[]): T[] {
  return segs
    .filter(drawn)
    .sort((a, b) => a.ct - b.ct || a.t - b.t || a.li - b.li || a.si - b.si);
}

/** the drawn instance a segment's chord is shown as (carry / collapsed
    run): the nearest earlier drawn label of the same family */
function resolveDrawn<T extends FollowerSeg>(segs: T[], e: T): T | null {
  if (drawn(e)) return e;
  const chrono = [...segs].sort((a, b) => a.t - b.t || a.li - b.li || a.si - b.si);
  const i = chrono.indexOf(e);
  const fam = chordFamily(e.chord);
  let nearest: T | null = null;
  for (let k = i - 1; k >= 0; k--) {
    if (!drawn(chrono[k])) continue;
    if (chordFamily(chrono[k].chord) === fam) return chrono[k];
    nearest ??= chrono[k];
  }
  return nearest;
}

export function pickChordHighlight<T extends FollowerSeg>(
  segs: T[],
  opts: { time: number; active: T | null; inGap: boolean }
): T | null {
  const { time, active } = opts;
  if (!segs.length) return null;
  const evs = events(segs);
  // the sounding chord: last drawn event whose ct has arrived,
  // regardless of when its lyric segment starts
  let idx = -1;
  for (let i = 0; i < evs.length; i++) if (evs[i].ct <= time + EPS) idx = i;
  if (idx < 0) return active ? resolveDrawn(segs, active) : null;
  const ev = evs[idx];
  if (ev.t > time) {
    // same-ct continuation group: the started instance keeps the
    // light; if none has started, the group's first instance (the
    // line the music is falling onto) lights, never a later copy
    const fam = chordFamily(ev.chord);
    let first = ev;
    for (let k = idx - 1; k >= 0; k--) {
      const e = evs[k];
      if (Math.abs(e.ct - ev.ct) > EPS || chordFamily(e.chord) !== fam) break;
      if (e.t <= time) return e;
      first = e;
    }
    return first;
  }
  return ev;
}

/** Next-chord preview fill ("the bar under the next chord").
    Counts down to the next drawn event's `ct` — the exact moment
    pickChordHighlight switches to it — so the fill only ever
    completes into the highlight: it never fills a chord and then
    abandons it, and it never waits for the lyric `t`. Same-ct
    continuation copies are not transitions. */
export function pickChordPreview<T extends FollowerSeg>(
  segs: T[],
  opts: { time: number; active: T | null; inGap: boolean; period: number }
): { seg: T; progress: number } | null {
  const { time, active, inGap, period } = opts;
  if (!segs.length || !(period > 0)) return null;
  const lit = pickChordHighlight(segs, { time, active, inGap });
  const evs = events(segs);
  for (const e of evs) {
    if (e.ct <= time + EPS) continue;
    // a continuation copy of the lit chord (same ct) never takes over
    if (
      lit &&
      Math.abs(e.ct - lit.ct) <= EPS &&
      chordFamily(e.chord) === chordFamily(lit.chord)
    )
      continue;
    const window = 2 * period;
    const toNext = e.ct - time;
    if (toNext > window) return null;
    return { seg: e, progress: Math.min(1, Math.max(0, 1 - toNext / window)) };
  }
  return null;
}
