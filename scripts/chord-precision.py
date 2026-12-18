#!/usr/bin/env python3
"""Beat-precision sheet builder (Mohammad QA 2026-12-18).

The old editorial pass smoothed the engine output to phrase level and
dropped short chords. That lost genuine one-beat changes (e.g. in
«عطر موهات» the one-beat B on «جا» before A on «گذاشتی», the one-beat
C#m on «باشی»/«عشق») and anchored several chords a word late.

This builder keeps EVERY engine segment (normalized to triads:
Abm->G#m, Emaj7->E, Amaj7->A, *m7->*m, E/Ab->E) and anchors each one
on the exact word sounding at / first sung after its beat time (ct):
  - anchor = first word starting at/after ct-0.15s;
  - a function word (با/به/از/که/رو/را/یه/و/در/تا) is a pickup, so the
    anchor shifts to the previous (sounding) word;
  - if two changes land before the same next word, the earlier one
    anchors the previous word (one-beat passing chords stay visible);
  - a segment far before the next sung word is instrumental/carry,
    not an anchor (only the latest segment before a line-start word
    anchors that line).
Word times come from forced alignment of the official lyrics.

Usage: chord-precision.py <engine.json> <sections.json> <out.json> [beat-tempo]
beat-tempo = engine beat tempo (e.g. 129 for «عطر موهات», whose sheet
tempo 65 is half-time); segments lasting ~one beat get "one": true and
are drawn with a trailing hyphen toward the next chord (B- A = B-A).
A chord continuing over a line boundary is written once at the end of
the earlier line: the next line's first segment becomes carry.
sections.json: {"sections":[{label,lines:[[{chord,text,t,w}]]}]} (word
times in `w`); output is the rebuilt sections list.
"""
import json
import sys

FUNC = {"با", "به", "از", "که", "رو", "را", "یه", "و", "در", "تا"}
NORM = {"Abm": "G#m", "Abm7": "G#m", "Emaj7": "E", "Amaj7": "A",
        "F#m7": "F#m", "C#m7": "C#m", "E/Ab": "E"}


def build(engine, secs, beat_tempo=None):
    lines = []
    for si, sec in enumerate(secs):
        for li, line in enumerate(sec["lines"]):
            words = []
            for g in line:
                if g["text"].strip() == "—":
                    continue
                ws = g["text"].split()
                wt = g.get("w") or [g["t"] + 0.3 * i for i in range(len(ws))]
                words += list(zip(ws, wt))
            if words:
                lines.append((si, li, words))
    allwords = [(w, t, si, li) for si, li, words in lines for w, t in words]

    segs = []
    for s in engine["segments"]:
        c = NORM.get(s["chord"], s["chord"])
        if segs and segs[-1]["chord"] == c and abs(segs[-1]["end"] - s["start"]) < 0.01:
            segs[-1]["end"] = s["end"]
        else:
            segs.append({"chord": c, "start": s["start"], "end": s["end"]})

    anchors = {}
    for s in segs:
        ct = s["start"]
        cand = [i for i, (w, t, si, li) in enumerate(allwords) if t >= ct - 0.15]
        if not cand:
            continue
        i = cand[0]
        w, t, si, li = allwords[i]
        if t - ct > 3.5:
            later = [x for x in segs if ct < x["start"] < t]
            if later:
                continue
            if not (i == 0 or allwords[i - 1][2:] != (si, li)):
                continue
        if w in FUNC and i > 0 and ct - allwords[i - 1][1] < 2.0:
            i -= 1
        anchors.setdefault(i, []).append(s)
    # conflicts: earlier change anchors the previous word; an anchor that
    # starts well before the word and loses to a later change on the same
    # word is instrumental, drop it
    for i in sorted(list(anchors)):
        while len(anchors[i]) > 1:
            s = anchors[i][0]
            if s["start"] < allwords[i][1] - 0.5 and \
                    (i == 0 or allwords[i - 1][1] > s["start"]):
                anchors[i].pop(0)
                continue
            s = anchors[i].pop(0)
            if i == 0:
                anchors[i].insert(0, s)
                break
            anchors.setdefault(i - 1, []).append(s)
            anchors[i - 1].sort(key=lambda x: x["start"])

    gidx, k = {}, 0
    for si, li, words in lines:
        gidx[(si, li)] = list(range(k, k + len(words)))
        k += len(words)

    def active(t):
        for s in segs:
            if s["start"] <= t < s["end"]:
                return s
        return segs[-1]

    # first sung word time after each section (instrumental trim)
    out = []
    for si, sec in enumerate(secs):
        newlines = []
        for li, line in enumerate(sec["lines"]):
            if (si, li) not in gidx:
                ts = [g["t"] for g in line]
                lo = min(ts)
                nxt = [t for w, t, a, b in allwords if t > lo]
                hi = min(nxt) if nxt else max(ts) + 8
                # a segment that anchors a sung word is not instrumental
                anchored = {id(x) for v in anchors.values() for x in v}
                inst = [s for s in segs if lo - 0.01 <= s["start"] < hi
                        and id(s) not in anchored]
                newlines.append([{"chord": s["chord"], "text": "—",
                                  "t": round(s["start"], 3),
                                  "ct": round(s["start"], 3)} for s in inst])
                continue
            idxs = gidx[(si, li)]
            words = [allwords[i] for i in idxs]
            cuts = [i for i in idxs if i in anchors]
            line_segs, pos = [], idxs[0]
            first_cut = cuts[0] if cuts else None
            if first_cut is None or first_cut > pos:
                end = first_cut if first_cut is not None else idxs[-1] + 1
                line_segs.append((active(words[0][1]), words[:end - pos], True))
                pos = end
            for ci, i in enumerate(cuts):
                if i < pos:
                    continue
                nxt = cuts[ci + 1] if ci + 1 < len(cuts) else idxs[-1] + 1
                for s in anchors[i][:-1]:
                    line_segs.append((s, [], False))
                line_segs.append((anchors[i][-1],
                                  words[i - idxs[0]:nxt - idxs[0]], False))
                pos = nxt
            # split long segments into carry chunks (editorial rule 9:
            # anchor stays on first chunk, word spacing stays tight)
            split = []
            for s, ws, carry in line_segs:
                chunks, cur = [], []
                for wd in ws:
                    if cur and (len(cur) >= 3 or wd[1] - cur[-1][1] > 2.5):
                        chunks.append(cur); cur = []
                    cur.append(wd)
                if cur:
                    chunks.append(cur)
                if len(ws) <= 4 and len(chunks) == 1:
                    split.append((s, ws, carry))
                else:
                    for j, ch in enumerate(chunks):
                        split.append((s, ch, carry or j > 0))
            nl = []
            for s, ws, carry in split:
                if not ws:
                    nl.append({"chord": s["chord"], "text": "",
                               "t": round(s["start"], 3), "w": [],
                               "ct": round(s["start"], 3)})
                else:
                    seg = {"chord": s["chord"],
                           "text": " ".join(w for w, t, a, b in ws),
                           "t": round(ws[0][1], 3),
                           "w": [round(t, 3) for w, t, a, b in ws],
                           "ct": round(s["start"], 3)}
                    if carry:
                        seg["carry"] = True
                    elif beat_tempo and 0 < s["end"] - s["start"] <= 1.3 * 60 / beat_tempo:
                        seg["one"] = True
                    nl.append(seg)
            newlines.append(nl)
        out.append({"label": sec["label"], "lines": newlines})
    # cross-line dedupe: continuing chord written once, at the end of
    # the earlier line; the next line starts as carry (Mohammad QA)
    prev = None
    for sec in out:
        for line in sec["lines"]:
            if line and prev and not line[0].get("carry") \
                    and line[0]["chord"] == prev:
                line[0]["carry"] = True
                line[0].pop("one", None)
            for si, g in enumerate(line):
                hide = g.get("carry") or (si > 0 and not line[si - 1].get("carry")
                                          and line[si - 1]["chord"] == g["chord"])
                if not hide and g["chord"]:
                    prev = g["chord"]
    return out


if __name__ == "__main__":
    engine = json.load(open(sys.argv[1]))
    secs = json.load(open(sys.argv[2]))["sections"]
    out = build(engine, secs, float(sys.argv[4]) if len(sys.argv) > 4 else None)
    json.dump(out, open(sys.argv[3], "w"), ensure_ascii=False, indent=1)
    for sec in out:
        print(sec["label"])
        for line in sec["lines"]:
            print("  " + " | ".join(
                f"[{g['chord']}{'-' if g.get('one') else ''}{'~' if g.get('carry') else ''} ct{g['ct']}] {g['text'] or '(empty)'}"
                for g in line))
