# Regenerate worker/gulzar-titles.json (pre-shaped Gulzar Nastaliq title
# glyph paths; worker cannot run HarfBuzz). Needs: pip install uharfbuzz
# fonttools, Gulzar-Regular.ttf + songs.json (api/songs.json) in cwd.
import json, re, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

data=open('gulzar.ttf','rb').read()
face=hb.Face(data); font=hb.Font(face)
tt=TTFont('gulzar.ttf'); gs=tt.getGlyphSet(); order=tt.getGlyphOrder()
songs=json.load(open('songs.json'))['songs']
strings=set()
for s in songs:
    strings.add(s['title'])
    strings.add(f"{s['title']} — {s['artist']} (ادامه)")
entries={}; glyphs={}
for txt in sorted(strings):
    buf=hb.Buffer(); buf.add_str(txt); buf.guess_segment_properties(); hb.shape(font,buf)
    seq=[]
    for info,pos in zip(buf.glyph_infos,buf.glyph_positions):
        gid=info.codepoint
        seq.append([gid,pos.x_advance,pos.x_offset,pos.y_offset])
        if gid not in glyphs:
            pen=SVGPathPen(gs)
            gs[order[gid]].draw(pen)
            glyphs[gid]=re.sub(r'-?\d+\.\d+',lambda m:str(round(float(m.group()),1)).rstrip('0').rstrip('.'),pen.getCommands())
    entries[txt]=seq
out={"upem":tt['head'].unitsPerEm,"glyphs":glyphs,"titles":entries}
json.dump(out,open('worker/gulzar-titles.json','w'),ensure_ascii=False,separators=(',',':'))
import os; print(len(entries),len(glyphs),os.path.getsize('worker/gulzar-titles.json'))
