"use client";
/* ویرایشگر برگه آکورد — برای نویسنده‌ها: جابه‌جایی لنگر آکورد
   جلو/عقب کلمه‌به‌کلمه، ویرایش/حذف آکورد و متن، تک‌ضرب، حذف/افزودن
   بخش و خط. نتیجه به‌صورت پیشنهاد ویرایش برای مدیر فرستاده می‌شود؛
   کاتالوگ مستقیم عوض نمی‌شود. */
import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight,
  Copy, Plus, Redo2, RotateCcw, Send, Trash2, Undo2, X,
} from "lucide-react";
import type { SheetSection, SheetSeg, SongEntry } from "@/lib/songs";
import { tx } from "@/lib/ui-text";
import { loadWriterState, newId, saveWriterState } from "@/lib/writer-db";

type Sel = { s: number; l: number; g: number };
const pill = "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-foreground/15 backdrop-blur transition hover:ring-primary/60 disabled:opacity-40";
const words = (t: string) => t.trim().split(/\s+/).filter(Boolean);

export function SheetEditor({ song, en, onClose }: { song: SongEntry; en: boolean; onClose: () => void }) {
  const [sections, setSections] = useState<SheetSection[]>(() => structuredClone(song.sections));
  const [past, setPast] = useState<SheetSection[][]>([]);
  const [future, setFuture] = useState<SheetSection[][]>([]);
  const [sel, setSel] = useState<Sel | null>(null);
  const [msg, setMsg] = useState("");
  const seg: SheetSeg | undefined = sel ? sections[sel.s]?.lines[sel.l]?.[sel.g] : undefined;
  const dirty = useMemo(() => JSON.stringify(sections) !== JSON.stringify(song.sections), [sections, song]);

  const commit = (next: SheetSection[]) => {
    setPast((p) => [...p.slice(-49), sections]); setFuture([]); setSections(next);
  };
  const edit = (fn: (d: SheetSection[]) => void) => { const d = structuredClone(sections); fn(d); commit(d); };
  const undo = () => { const prev = past[past.length - 1]; if (!prev) return;
    setPast(past.slice(0, -1)); setFuture([sections, ...future]); setSections(prev); setSel(null); };
  const redo = () => { const next = future[0]; if (!next) return;
    setFuture(future.slice(1)); setPast([...past, sections]); setSections(next); setSel(null); };

  /* لنگر جلو: کلمه اول این سگمنت از زیر آکورد بیرون می‌آید و
     بدون برچسب (carry) می‌شود؛ آکورد روی کلمه بعدی می‌نشیند. */
  const anchorForward = () => { if (!sel || !seg) return; const w = words(seg.text);
    if (w.length < 2) return;
    edit((d) => { const line = d[sel.s].lines[sel.l]; const g = line[sel.g];
      line.splice(sel.g, 1, { chord: g.chord, text: w[0], carry: true },
        { ...g, text: w.slice(1).join(" ") }); });
    setSel({ ...sel, g: sel.g + 1 }); };
  /* لنگر عقب: آخرین کلمه سگمنت قبلی زیر این آکورد می‌آید. */
  const anchorBack = () => { if (!sel || !seg || sel.g === 0) return;
    const prev = sections[sel.s].lines[sel.l][sel.g - 1]; const pw = words(prev.text);
    if (!pw.length) return;
    edit((d) => { const line = d[sel.s].lines[sel.l];
      line[sel.g].text = pw[pw.length - 1] + (line[sel.g].text.trim() ? " " + line[sel.g].text.trim() : "");
      line[sel.g - 1].text = pw.slice(0, -1).join(" ");
      if (!line[sel.g - 1].text) line.splice(sel.g - 1, 1); });
    setSel({ ...sel, g: pw.length === 1 ? sel.g - 1 : sel.g }); };

  const submit = () => {
    const st = loadWriterState();
    const me = st.users.find((u) => u.id === st.sessionUserId);
    if (!me || (me.role !== "writer" && me.role !== "admin")) {
      setMsg(tx(en, "برای فرستادن ویرایش اول در پنل نویسندگی ثبت‌نام کن و دسترسی نویسندگی بگیر.",
                   "Register in the writer panel and get authorship before sending edits."));
      return;
    }
    if (!dirty) { setMsg(tx(en, "هنوز چیزی عوض نشده است.", "Nothing changed yet.")); return; }
    st.proposals.push({ id: newId(), userId: me.id, songSlug: song.slug, songTitle: song.title, artist: song.artist,
      field: "chord", current: tx(en, "برگه فعلی سایت", "Current site sheet"),
      proposed: JSON.stringify(sections), reason: tx(en, "ویرایش کامل برگه از ویرایشگر آهنگ", "Full sheet edit from the song editor"),
      status: "pending", pointsAwarded: 0, createdAt: Date.now() });
    saveWriterState(st);
    setMsg(tx(en, "ویرایشت به‌صورت پیشنهاد برای مدیر فرستاده شد؛ با تأییدش امتیاز می‌گیری. در پنل نویسندگی می‌توانی وضعیتش را ببینی.",
                 "Your edit was sent to the admin as a proposal; approval earns points. Track it in the writer panel."));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm" role="dialog" aria-modal="true"
      aria-label={tx(en, "ویرایش برگه آکورد", "Edit chord sheet")}>
      <div className="mx-auto my-10 w-[min(96vw,56rem)] rounded-[2rem] bg-background/95 p-4 shadow-2xl ring-1 ring-foreground/10 backdrop-blur-xl sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-fantasy text-3xl">{tx(en, "ویرایش برگه", "Edit sheet")}</h2>
          <span className="text-sm text-muted-foreground">{song.artist} / {song.title}</span>
          <span className="ms-auto flex gap-1.5">
            <button onClick={undo} disabled={!past.length} className={pill}><Undo2 className="h-3.5 w-3.5" />{tx(en, "برگردان", "Undo")}</button>
            <button onClick={redo} disabled={!future.length} className={pill}><Redo2 className="h-3.5 w-3.5" />{tx(en, "دوباره", "Redo")}</button>
            <button onClick={() => { commit(structuredClone(song.sections)); setSel(null); }} disabled={!dirty} className={pill}><RotateCcw className="h-3.5 w-3.5" />{tx(en, "از اول", "Reset")}</button>
            <button onClick={onClose} className={pill}><X className="h-3.5 w-3.5" />{tx(en, "بستن", "Close")}</button>
          </span>
        </div>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          {tx(en, "روی هر آکورد بزن تا انتخاب شود؛ بعد لنگرش را کلمه‌به‌کلمه جلو یا عقب ببر، اسمش را عوض کن یا حذفش کن. متن هر تکه هم قابل ویرایش است.",
                 "Tap a chord to select it, then move its anchor word by word, rename or delete it. Every text piece is editable too.")}
        </p>
        {msg && <p role="status" className="mt-3 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary ring-1 ring-primary/25">{msg}</p>}

        {sel && seg && (
          <div className="sticky top-2 z-10 mt-4 flex flex-wrap items-center gap-1.5 rounded-[2rem] bg-background/90 p-2 ring-1 ring-primary/30 backdrop-blur-xl">
            <span className="chord-latin px-2 font-black text-primary" dir="ltr">{seg.carry ? "—" : seg.chord}{seg.one ? "-" : ""}</span>
            <button onClick={anchorBack} disabled={sel.g === 0} className={pill} title={tx(en, "لنگر یک کلمه عقب", "Anchor one word back")}>
              {en ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}{tx(en, "لنگر عقب", "Anchor back")}</button>
            <button onClick={anchorForward} disabled={words(seg.text).length < 2} className={pill} title={tx(en, "لنگر یک کلمه جلو", "Anchor one word forward")}>
              {tx(en, "لنگر جلو", "Anchor fwd")}{en ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}</button>
            <input value={seg.chord} dir="ltr" aria-label={tx(en, "اسم آکورد", "Chord name")}
              onChange={(e) => edit((d) => { d[sel.s].lines[sel.l][sel.g].chord = e.target.value; })}
              className="chord-latin w-24 rounded-full bg-foreground/[0.06] px-3 py-1.5 text-center text-sm font-black outline-none ring-1 ring-foreground/15 focus:ring-primary/60" />
            <button onClick={() => edit((d) => { const g = d[sel.s].lines[sel.l][sel.g]; g.one = !g.one; })} aria-pressed={!!seg.one}
              className={`${pill} ${seg.one ? "bg-primary text-white ring-primary" : ""}`}>{tx(en, "تک‌ضرب", "One beat")}</button>
            <button onClick={() => edit((d) => { const g = d[sel.s].lines[sel.l][sel.g]; g.carry = !g.carry; })} aria-pressed={!!seg.carry}
              className={`${pill} ${seg.carry ? "bg-primary text-white ring-primary" : ""}`}>{tx(en, "بدون برچسب", "No label")}</button>
            <button onClick={() => edit((d) => { d[sel.s].lines[sel.l].splice(sel.g + 1, 0, { chord: seg.chord, text: tx(en, "کلمه", "word") }); })} className={pill}>
              <Plus className="h-3.5 w-3.5" />{tx(en, "تکه بعد", "Add piece")}</button>
            <button onClick={() => { edit((d) => { d[sel.s].lines[sel.l].splice(sel.g, 1); }); setSel(null); }} className={`${pill} text-red-400 ring-red-400/40`}>
              <Trash2 className="h-3.5 w-3.5" />{tx(en, "حذف تکه", "Delete piece")}</button>
          </div>
        )}

        <div dir="rtl" className="mt-5 space-y-6">
          {sections.map((sec, si) => (
            <div key={si}>
              <div className="flex flex-wrap items-center gap-1.5">
                <input value={sec.label} aria-label={tx(en, "اسم بخش", "Section name")}
                  onChange={(e) => edit((d) => { d[si].label = e.target.value; })}
                  className="rounded-full bg-foreground/[0.06] px-3 py-1 text-sm font-black outline-none ring-1 ring-foreground/10 focus:ring-primary/60" />
                <button onClick={() => edit((d) => { d[si].lines.push([{ chord: song.key || "Am", text: tx(en, "متن تازه", "new text") }]); })} className={pill}><Plus className="h-3.5 w-3.5" />{tx(en, "خط", "Line")}</button>
                <button onClick={() => edit((d) => { d.splice(si + 1, 0, { label: tx(en, "بخش تازه", "New section"), lines: [[{ chord: song.key || "Am", text: tx(en, "متن تازه", "new text") }]] }); })} className={pill}><Plus className="h-3.5 w-3.5" />{tx(en, "بخش", "Section")}</button>
                <button onClick={() => { edit((d) => { d.splice(si, 1); }); setSel(null); }} className={`${pill} text-red-400 ring-red-400/40`}><Trash2 className="h-3.5 w-3.5" />{tx(en, "حذف بخش", "Delete section")}</button>
              </div>
              <div className="mt-3 space-y-3">
                {sec.lines.map((line, li) => (
                  <div key={li} className="flex items-start gap-2">
                    <div className="flex flex-1 flex-wrap items-end justify-center gap-x-2 gap-y-2 rounded-3xl bg-foreground/[0.03] px-3 py-2 ring-1 ring-foreground/[0.06]">
                      {line.map((g, gi) => {
                        const active = sel?.s === si && sel?.l === li && sel?.g === gi;
                        return (
                          <span key={gi} className={`inline-flex flex-col items-center rounded-2xl px-1.5 py-1 ${active ? "bg-primary/10 ring-1 ring-primary/50" : ""}`}>
                            <button type="button" dir="ltr" onClick={() => setSel({ s: si, l: li, g: gi })}
                              className="chord-latin min-h-6 px-1 text-sm font-black text-primary" aria-pressed={active}>
                              {g.carry ? "·" : `${g.chord}${g.one ? "-" : ""}`}
                            </button>
                            <input value={g.text} aria-label={tx(en, "متن تکه", "Piece text")}
                              onFocus={() => setSel({ s: si, l: li, g: gi })}
                              onChange={(e) => edit((d) => { d[si].lines[li][gi].text = e.target.value; })}
                              style={{ width: `${Math.max(3, g.text.length + 1)}ch` }}
                              className="bg-transparent text-center outline-none focus:text-primary" />
                          </span>);
                      })}
                      {line.length === 0 && <span className="py-2 text-sm text-muted-foreground">{tx(en, "خط خالی", "Empty line")}</span>}
                    </div>
                    <span className="flex flex-col gap-1">
                      <button disabled={li === 0} onClick={() => edit((d) => { const [x] = d[si].lines.splice(li, 1); d[si].lines.splice(li - 1, 0, x); })} className={pill} aria-label={tx(en, "خط بالا", "Line up")}><ArrowUp className="h-3.5 w-3.5" /></button>
                      <button disabled={li === sec.lines.length - 1} onClick={() => edit((d) => { const [x] = d[si].lines.splice(li, 1); d[si].lines.splice(li + 1, 0, x); })} className={pill} aria-label={tx(en, "خط پایین", "Line down")}><ArrowDown className="h-3.5 w-3.5" /></button>
                      <button onClick={() => edit((d) => { d[si].lines.splice(li + 1, 0, structuredClone(d[si].lines[li])); })} className={pill} aria-label={tx(en, "تکثیر خط", "Duplicate line")}><Copy className="h-3.5 w-3.5" /></button>
                      <button onClick={() => { edit((d) => { d[si].lines.splice(li, 1); }); setSel(null); }} className={`${pill} text-red-400 ring-red-400/40`} aria-label={tx(en, "حذف خط", "Delete line")}><Trash2 className="h-3.5 w-3.5" /></button>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button onClick={submit} disabled={!dirty}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 font-black text-white transition hover:brightness-110 disabled:opacity-50">
            <Send className="h-4 w-4" />{tx(en, "فرستادن ویرایش برای مدیر", "Send edit to admin")}
          </button>
          <a href="#/writer" onClick={onClose} className={pill}>{tx(en, "پنل نویسندگی", "Writer panel")}</a>
          {dirty && <span className="flex items-center gap-1 text-sm font-bold text-primary"><Check className="h-4 w-4" />{tx(en, "تغییر داری", "You have changes")}</span>}
        </div>
      </div>
    </div>
  );
}
