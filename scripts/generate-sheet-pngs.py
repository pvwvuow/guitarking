#!/usr/bin/env python3
"""Render an A4-ratio PNG chord sheet per song into out/api/song/<slug>.png
from the JSON files written by generate-seo.ts. AI assistants can fetch
and send these images directly. White sheet, chords above each line."""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.getcwd(), "out", "api", "song")
W, H = 1240, 1754  # A4 ratio
FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf",
    "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Regular.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
FONT = next((f for f in FONT_CANDIDATES if os.path.exists(f)), None)
if not FONT:
    sys.exit("no Arabic-capable font found")

LATIN = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def font(size):
    return ImageFont.truetype(FONT, size)
def lfont(size):
    return ImageFont.truetype(LATIN, size)

def clean(t):
    return t.replace("↻", "").replace("—", " ").replace("–", " ").strip()

def render(song, path):
    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)
    title_f, meta_f, chord_f, text_f, sec_f = font(52), font(30), lfont(30), font(36), font(34)
    y = 70
    d.text((W // 2, y), f"آکورد آهنگ {song['title']}", font=title_f, fill="#111",
           anchor="ma", direction="rtl", language="fa")
    y += 80
    d.text((W // 2, y), f"{song['artist']} گام", font=meta_f,
           fill="#c00", anchor="ma", direction="rtl", language="fa")
    d.text((W // 2, y + 44), song['key'], font=lfont(30), fill="#c00", anchor="ma")
    y += 118
    # collect rows, shrink line height if the sheet is long
    rows = []
    for sec in song["sections"]:
        rows.append(("sec", clean(sec["label"])))
        for line in sec["lines"]:
            chords = "   ".join(g["chord"] for g in line["segments"] if g["chord"])
            if chords:
                rows.append(("chord", chords))
            if line["text"]:
                rows.append(("text", clean(line["text"])))
    avail = H - y - 90
    step = min(56, avail // max(1, len(rows)))
    if step < 56:  # scale fonts down with the row height, never overlap
        k = step / 56
        chord_f, text_f, sec_f = lfont(max(16, int(30 * k))), font(max(18, int(36 * k))), font(max(18, int(34 * k)))
    for kind, txt in rows:
        if y > H - 80:
            break
        if kind == "sec":
            d.text((W - 80, y), txt, font=sec_f, fill="#c00", anchor="ra",
                   direction="rtl", language="fa")
        elif kind == "chord":
            d.text((W - 80, y), txt, font=chord_f, fill="#c00", anchor="ra")
        else:
            d.text((W - 80, y), txt, font=text_f, fill="#111", anchor="ra",
                   direction="rtl", language="fa")
        y += step
    d.text((W // 2, H - 60), "GuitarKing", font=lfont(28), fill="#888", anchor="ma")
    img.convert("P", palette=Image.ADAPTIVE, colors=32).save(path, optimize=True)

def one(f):
    with open(os.path.join(OUT, f), encoding="utf-8") as fh:
        song = json.load(fh)
    render(song, os.path.join(OUT, f[:-5] + ".png"))

def main():
    from multiprocessing import Pool
    files = [f for f in os.listdir(OUT) if f.endswith(".json")]
    with Pool(4) as pool:
        pool.map(one, files)
    print(f"PNG sheets: {len(files)}")

if __name__ == "__main__":
    main()
