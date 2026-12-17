#!/usr/bin/env python3
"""Optimize GuitarKing images: heavy base64-JPEG-in-SVG / JPG / PNG -> WebP.

Images stay as .svg wrappers with an embedded WebP (same filenames/refs,
publishable as text through the GitHub connector, which cannot push binary).
Posters max 800px q82, avatars max 400px q82, backgrounds max 1600w q80,
emblem keeps alpha q90. JPG/PNG refs in src/ are rewritten to .svg.
Run from repo root: python3 scripts/optimize-images.py
"""
import base64, io, os, re
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

def load(path):
    if path.endswith('.svg'):
        s = open(path, encoding='utf-8').read()
        m = re.search(r'data:image/\w+;base64,([A-Za-z0-9+/=]+)', s)
        return Image.open(io.BytesIO(base64.b64decode(m.group(1)))) if m else None
    return Image.open(path)

def convert(path, max_w, quality):
    im = load(path)
    if im is None:
        print('skip (no raster):', path); return None
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA' if 'transparency' in im.info or im.mode == 'P' else 'RGB')
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=quality, method=6)
    b64 = base64.b64encode(buf.getvalue()).decode()
    out = re.sub(r'\.(svg|jpg|jpeg|png)$', '.svg', path)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{im.width}" height="{im.height}" '
           f'viewBox="0 0 {im.width} {im.height}"><image width="{im.width}" height="{im.height}" '
           f'href="data:image/webp;base64,{b64}"/></svg>')
    before = os.path.getsize(path)
    with open(out, 'w', encoding='utf-8') as f:
        f.write(svg)
    if out != path:
        os.remove(path)
    return before, len(svg)

jobs = []
for f in sorted(os.listdir('public/posters')):
    if f.endswith(('.svg', '.jpg', '.jpeg', '.png')):
        jobs.append((f'public/posters/{f}', 800, 82))
for f in sorted(os.listdir('public/artists')):
    if f.endswith(('.svg', '.jpg', '.jpeg', '.png')):
        jobs.append((f'public/artists/{f}', 400 if '-avatar' in f else 1600,
                     82 if '-avatar' in f else 80))
if os.path.exists('public/emblem.png'):
    jobs.append(('public/emblem.png', 512, 90))

tb = ta = n = 0
for path, w, q in jobs:
    r = convert(path, w, q)
    if r:
        tb += r[0]; ta += r[1]; n += 1
print(f'{n} images: {tb/1e6:.1f}MB -> {ta/1e6:.1f}MB ({100*(1-ta/tb):.0f}% smaller)')

# inline base64 poster (vali-man) -> file
songs = 'src/lib/songs.ts'
s = open(songs, encoding='utf-8').read()
m = re.search(r'"poster": "data:image/jpeg;base64,([A-Za-z0-9+/=]+)"', s)
if m:
    im = Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGB')
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=82, method=6)
    b64 = base64.b64encode(buf.getvalue()).decode()
    with open('public/posters/vali-man.svg', 'w', encoding='utf-8') as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{im.width}" height="{im.height}" '
                f'viewBox="0 0 {im.width} {im.height}"><image width="{im.width}" height="{im.height}" '
                f'href="data:image/webp;base64,{b64}"/></svg>')
    s = s[:m.start()] + '"poster": "posters/vali-man.svg"' + s[m.end():]
    open(songs, 'w', encoding='utf-8').write(s)
    print('inline poster -> public/posters/vali-man.svg')

for root, _, files in os.walk('src'):
    for f in files:
        if not f.endswith(('.ts', '.tsx')):
            continue
        p = os.path.join(root, f)
        t = open(p, encoding='utf-8').read()
        nt = re.sub(r'((?:posters|artists)/[A-Za-z0-9._-]+)\.(?:jpg|jpeg|png)', r'\1.svg', t)
        nt = nt.replace('emblem.png', 'emblem.svg')
        if nt != t:
            open(p, 'w', encoding='utf-8').write(nt)
            print('refs updated:', p)
