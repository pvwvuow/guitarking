#!/usr/bin/env python3
"""Permanent regression tests for sheet_sync recall rules (v7.9).

Owner's rule: single-beat and end-of-mesra chords must be written on
their own line, never dropped and never pushed to the next line.
Run: python3 python/test_sheet_sync.py   (no audio, no librosa needed
beyond chord_detect's import-time deps; stubs it if unavailable)
"""
import os
import sys
import types

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import chord_detect  # noqa: F401
except Exception:
    stub = types.ModuleType("chord_detect")

    def chord_parse(label):
        notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A",
                 "A#", "B"]
        flats = {"Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#",
                 "Bb": "A#"}
        s = (label or "").strip()
        if not s or s == "N":
            return None, ""
        root = s[:2] if len(s) > 1 and s[1] in "#b" else s[:1]
        root = flats.get(root, root)
        if root not in notes:
            return None, ""
        return notes.index(root), s[len(root) if root == s[:len(root)]
                                      else 2:]

    stub.chord_parse = chord_parse
    stub.key_from_chords = lambda labels: None
    stub.normalize_label = lambda x: x
    sys.modules["chord_detect"] = stub

import sheet_sync as ss

P = 0.5  # one beat, seconds (120 bpm)


def res(segments, tempo=120):
    return {"tempo": tempo, "bpb": 4, "duration": 40.0,
            "beats": [i * P for i in range(80)],
            "downbeats": [i * 2.0 for i in range(20)],
            "segments": segments}


def seg(chord, a, b):
    return {"chord": chord, "start": a, "end": b}


FAIL = []


def check(name, cond, detail=""):
    print(("PASS " if cond else "FAIL ") + name +
          ("" if cond else f"  {detail}"))
    if not cond:
        FAIL.append(name)


# 1. build_line: change after the last word stays on THIS line as '—'
line = ss.build_line(
    [("که", 0.0), ("در", 0.5), ("بارش", 1.0), ("جان", 2.0)],
    [seg("Cm", 0.0, 1.0), seg("G7", 1.0, 2.5), seg("Cm", 2.5, 3.0),
     seg("G7", 3.0, 4.0)],
    line_end=4.0, period=P)
check("build_line trailing chord on same line",
      [p["chord"] for p in line] == ["Cm", "G7", "Cm", "G7"]
      and line[-1]["text"] == "—", str(line))
check("build_line one-beat flag",
      line[2].get("one") is True, str(line))

# 2. build_line: change BETWEEN words is not sampled away
line = ss.build_line(
    [("a", 0.0), ("b", 2.0)],
    [seg("C", 0.0, 1.0), seg("F", 1.0, 1.5), seg("C", 1.5, 3.0)],
    line_end=3.0, period=P)
check("build_line between-words change kept",
      [p["chord"] for p in line] == ["C", "F", "C"], str(line))

# 3. fill: dead-zone end-of-line chord (starts b-0.25 beat) inserted
sheet = {"key": "C", "sections": [{"label": "بند", "lines": [
    [{"chord": "C", "text": "a b c d", "t": 4.0, "ct": 4.0,
      "w": [4.0, 4.5, 5.0, 5.5]}],
    [{"chord": "F", "text": "e f", "t": 8.0, "ct": 8.0,
      "w": [8.0, 8.5]}],
]}]}
rep = ss.fill_inside(sheet, res([seg("C", 4.0, 7.75),
                                 seg("G", 7.75, 8.25),
                                 seg("F", 8.25, 10.0)]))
l0 = sheet["sections"][0]["lines"][0]
check("fill dead-zone EOL chord inserted",
      any(p["chord"] == "G" for p in l0), str(l0))

# 4. fill: quality change G -> G7 -> G kept (strict comparison)
sheet = {"key": "Cm", "sections": [{"label": "بند", "lines": [
    [{"chord": "G", "text": "a b c d e f", "t": 0.0, "ct": 0.0,
      "w": [0.0, 0.5, 1.0, 1.5, 2.0, 2.5]}],
    [{"chord": "Cm", "text": "g", "t": 4.0, "ct": 4.0, "w": [4.0]}],
]}]}
ss.fill_inside(sheet, res([seg("G", 0.0, 1.0), seg("G7", 1.0, 1.5),
                           seg("G", 1.5, 4.0), seg("Cm", 4.0, 6.0)]))
l0 = sheet["sections"][0]["lines"][0]
check("fill G->G7->G kept",
      [p["chord"] for p in l0] == ["G", "G7", "G"], str(l0))

# 5. fill: clipped one-beat EOL chord (full span past next ct) kept
sheet = {"key": "C", "sections": [{"label": "بند", "lines": [
    [{"chord": "C", "text": "a b c d", "t": 4.0, "ct": 4.0,
      "w": [4.0, 4.5, 5.0, 5.5]}],
    [{"chord": "F", "text": "e f", "t": 8.0, "ct": 8.0,
      "w": [8.0, 8.5]}],
]}]}
ss.fill_inside(sheet, res([seg("C", 4.0, 7.6), seg("G", 7.6, 8.1),
                           seg("F", 8.1, 10.0)]))
l0 = sheet["sections"][0]["lines"][0]
check("fill clipped 1-beat EOL kept",
      any(p["chord"] == "G" for p in l0), str(l0))

# 6. check: missing_chord reports an engine chord absent from sheet
sheet = {"key": "C", "sections": [{"label": "بند", "lines": [
    [{"chord": "C", "text": "a b", "t": 4.0, "ct": 4.0,
      "w": [4.0, 4.5]}],
    [{"chord": "F", "text": "e f", "t": 8.0, "ct": 8.0,
      "w": [8.0, 8.5]}],
]}]}
rep = ss.check_sheet(sheet, res([seg("C", 4.0, 6.0),
                                 seg("Am", 6.0, 6.5),
                                 seg("C", 6.5, 8.0),
                                 seg("F", 8.0, 10.0)]))
miss = [r for r in rep if r["type"] == "missing_chord"]
check("check missing_chord sees dropped Am",
      any(r["chord"] == "Am" for r in miss), str(rep))

# 7. check: complete sheet reports no missing_chord
sheet = {"key": "C", "sections": [{"label": "بند", "lines": [
    [{"chord": "C", "text": "a b", "t": 4.0, "ct": 4.0,
      "w": [4.0, 4.5]},
     {"chord": "Am", "text": "—", "t": 6.0, "ct": 6.0, "one": True},
     {"chord": "C", "text": "—", "t": 6.5, "ct": 6.5}],
    [{"chord": "F", "text": "e f", "t": 8.0, "ct": 8.0,
      "w": [8.0, 8.5]}],
]}]}
rep = ss.check_sheet(sheet, res([seg("C", 4.0, 6.0),
                                 seg("Am", 6.0, 6.5),
                                 seg("C", 6.5, 8.0),
                                 seg("F", 8.0, 10.0)]))
check("check complete sheet clean",
      not [r for r in rep if r["type"] == "missing_chord"], str(rep))

print(f"\n{7 - len(FAIL)}/7 passed" if not FAIL else
      f"\nFAILED: {FAIL}")
sys.exit(1 if FAIL else 0)
