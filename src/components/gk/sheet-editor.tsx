"use client";
/* ویرایشگر برگه آکورد — مینیمال، مثل کنترل‌های صفحه آهنگ:
   آکورد را با انگشت/ماوس بکش و روی کلمه مقصد رها کن (کلمه مقصد
   زنده هایلایت می‌شود)، روی آکورد یا کلمه بزن تا در تولبار
   شیشه‌ای پایین ویرایش شود. دکمه اضافه و مستطیل نداریم.
   میانبرها: جهت‌نما لنگر را کلمه‌به‌کلمه می‌برد، Ctrl+Z/Y
   برگردان/دوباره، Delete حذف برچسب آکورد، Ctrl+S فرستادن،
   Esc بستن. نتیجه پیشنهاد ویرایش برای مدیر است. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Redo2, Send, Undo2, X } from "lucide-react";
import type { SheetSection, SheetSeg, SongEntry } from "@/lib/songs";
import { tx } from "@/lib/ui-text";
import { loadWriterState, newId, saveWriterState } from "@/lib/writer-db";

type Pos = { s: number; l: number; wi: number };
type ChordEv = { chord: string; one?: boolean };
type LineModel = { words: string[]; chords: Map<number, ChordEv>; times: Map<number, number>; carryChord?: string };

const splitWords = (t: string) => t.trim().split(/\s+/).filter(Boolean);

function parseLine(line: SheetSeg[]): LineModel {
  const words: string[] = []; const chords = new Map<number, ChordEv>();
  const times = new Map<number, number>(); let carryChord: string | undefined;
  for (const seg of line) {
    const ws = splitWords(seg.text);
    if (seg.t != null && ws.length) times.set(words.length, seg.t);
    if (seg.carry) { if (!words.length) carryChord = seg.chord; }
    else if (ws.length) chords.set(words.length, { chord: seg.chord, one: seg.one });
    words.push(...ws);
  }
  return { words, chords, times, carryChord };
}

function buildLine(m: LineModel, fallback: string): SheetSeg[] {
  if (!m.words.length) return [];
  const firstChord = [...m.chords.entries()].sort((a, b) => a[0] - b[0])[0]?.[1].chord;
  const segs: SheetSeg[] = []; let cur: SheetSeg | null = null;
  m.words.forEach((w, i) => {
    const ev = m.chords.get(i);
    if (ev || !cur) {
      cur = ev
        ? { chord: ev.chord, text: w, ...(ev.one ? { one: true } : {}) }
        : { chord: m.carryChord ?? firstChord ?? fallback, text: w, carry: true };
      if (m.times.has(i)) cur.t = m.times.get(i);
      segs.push(cur);
    } else cur.text += " " + w;
  });
  return segs;
}

/* جابه‌جایی آکورد از کلمه مبدأ به کلمه مقصد؛ اگر مقصد آکورد دارد
   جایشان عوض می‌شود. روی کپی کار می‌کند و برمی‌گرداند. */
function moveChord(sections: SheetSection[], src: Pos, dst: Pos, fallback: string): SheetSection[] | null {
  if (src.s === dst.s && src.l === dst.l && src.wi === dst.wi) return null;
  const d = structuredClone(sections);
  const srcLine = parseLine(d[src.s].lines[src.l]);
  const moved = srcLine.chords.get(src.wi);
  if (!moved) return null;
  const sameLine = src.s === dst.s && src.l === dst.l;
  const dstLine = sameLine ? srcLine : parseLine(d[dst.s].lines[dst.l]);
  const occupant = dstLine.chords.get(dst.wi);
  srcLine.chords.delete(src.wi);
  if (occupant) srcLine.chords.set(src.wi, occupant);
  dstLine.chords.set(dst.wi, moved);
  d[src.s].lines[src.l] = buildLine(srcLine, fallback);
  if (!sameLine) d[dst.s].lines[dst.l] = buildLine(dstLine, fallback);
  return d;
}

const txtBtn = "px-2 py-1 text-sm font-bold text-muted-foreground transition hover:text-primary disabled:opacity-30";
const tabBtn = (active: boolean) =>
  `border-b-2 px-1 pb-0.5 text-sm font-black transition ${active ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`;

export function SheetEditor({ song, en, onClose, onSubmitSections }: { song: SongEntry; en: boolean; onClose: () => void; onSubmitSections?: (sections: SheetSection[]) => string }) {
  const [sections, setSections] = useState<SheetSection[]>(() => structuredClone(song.sections));
  const [past, setPast] = useState<SheetSection[][]>([]);
  const [future, setFuture] = useState<SheetSection[][]>([]);
  const [sel, setSel] = useState<Pos | null>(null);
  const [msg, setMsg] = useState("");
  const [drag, setDrag] = useState<{ label: string; x: number; y: number; target: Pos | null } | null>(null);
  const chordInputRef = useRef<HTMLInputElement>(null);
  const fallback = song.key || "Am";
  const dirty = useMemo(() => JSON.stringify(sections) !== JSON.stringify(song.sections), [sections, song]);

  const commit = useCallback((next: SheetSection[]) => {
    setPast((p) => [...p.slice(-49), sections]); setFuture([]); setSections(next);
  }, [sections]);
  const edit = useCallback((fn: (d: SheetSection[]) => void) => {
    const d = structuredClone(sections); fn(d); commit(d);
  }, [sections, commit]);
  const undo = useCallback(() => {
    const prev = past[past.length - 1]; if (!prev) return;
    setPast(past.slice(0, -1)); setFuture([sections, ...future]); setSections(prev);
  }, [past, future, sections]);
  const redo = useCallback(() => {
    const next = future[0]; if (!next) return;
    setFuture(future.slice(1)); setPast([...past, sections]); setSections(next);
  }, [past, future, sections]);

  const selModel = sel ? parseLine(sections[sel.s]?.lines[sel.l] ?? []) : null;
  const selChord = sel && selModel ? selModel.chords.get(sel.wi) : undefined;
  const selWord = sel && selModel ? selModel.words[sel.wi] : undefined;

  const submit = useCallback(() => {
    if (onSubmitSections) { setMsg(onSubmitSections(sections)); return; }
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
    setMsg(tx(en, "ویرایشت به‌صورت پیشنهاد برای مدیر فرستاده شد؛ با تأییدش امتیاز می‌گیری.",
                 "Your edit was sent to the admin as a proposal; approval earns points."));
  }, [dirty, en, sections, song, onSubmitSections]);

  /* حرکت لنگر با کیبورد: در متن راست‌به‌چپ، جهت‌نمای چپ یعنی
     کلمه بعدی و راست یعنی کلمه قبلی. */
  const nudge = useCallback((dir: 1 | -1) => {
    if (!sel || !selChord) return;
    const lineLen = parseLine(sections[sel.s].lines[sel.l]).words.length;
    const wi = sel.wi + dir;
    if (wi < 0 || wi >= lineLen) return;
    const next = moveChord(sections, sel, { ...sel, wi }, fallback);
    if (next) { commit(next); setSel({ ...sel, wi }); }
  }, [sel, selChord, sections, commit, fallback]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA";
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); submit(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") { e.preventDefault(); redo(); return; }
      if (e.key === "Escape") { typing ? (e.target as HTMLElement).blur() : sel ? setSel(null) : onClose(); return; }
      if (typing) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); nudge(en ? -1 : 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); nudge(en ? 1 : -1); }
      else if ((e.key === "Delete" || e.key === "Backspace") && sel && selChord) {
        e.preventDefault();
        edit((d) => { const m = parseLine(d[sel.s].lines[sel.l]); m.chords.delete(sel.wi);
          d[sel.s].lines[sel.l] = buildLine(m, fallback); });
      } else if (e.key === "Enter" && selChord) { e.preventDefault(); chordInputRef.current?.focus(); chordInputRef.current?.select(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo, submit, nudge, sel, selChord, edit, en, fallback, onClose]);

  /* درگ آکورد: اشاره‌گر را دنبال می‌کنیم، کلمه زیر اشاره‌گر از
     data-drop خوانده و هایلایت می‌شود، رها کردن یعنی جابه‌جایی. */
  const startDrag = (e: React.PointerEvent, src: Pos, label: string) => {
    if (e.button !== undefined && e.button !== 0) return;
    const startX = e.clientX, startY = e.clientY; let active = false;
    const targetAt = (x: number, y: number): Pos | null => {
      const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-drop]");
      if (!el?.dataset.drop) return null;
      const [s, l, wi] = el.dataset.drop.split(",").map(Number);
      return { s, l, wi };
    };
    const move = (ev: PointerEvent) => {
      if (!active && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 7) return;
      active = true;
      setDrag({ label, x: ev.clientX, y: ev.clientY, target: targetAt(ev.clientX, ev.clientY) });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!active) { setSel(src); return; }
      const dst = targetAt(ev.clientX, ev.clientY);
      setDrag(null);
      if (dst) {
        const next = moveChord(sections, src, dst, fallback);
        if (next) { commit(next); setSel(dst); return; }
      }
      setSel(src);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const setChordAt = (fn: (m: LineModel) => void) => {
    if (!sel) return;
    edit((d) => { const m = parseLine(d[sel.s].lines[sel.l]); fn(m);
      d[sel.s].lines[sel.l] = buildLine(m, fallback); });
  };

  return createPortal(
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 backdrop-blur-sm" role="dialog" aria-modal="true"
      aria-label={tx(en, "ویرایش برگه آکورد", "Edit chord sheet")}>
      <div className="mx-auto my-6 w-[min(96vw,52rem)] px-2 pb-28 pt-2 text-white sm:my-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="font-fantasy text-3xl">{tx(en, "ویرایش برگه", "Edit sheet")}</h2>
          <span className="text-sm text-white/60">{song.artist} / {song.title}</span>
          <button onClick={onClose} className="ms-auto flex items-center gap-1 text-sm font-bold text-white/70 transition hover:text-primary">
            <X className="h-4 w-4" />{tx(en, "بستن", "Close")}
          </button>
        </div>
        <p className="mt-1 text-sm leading-7 text-white/60">
          {tx(en, "آکورد را بکش و روی کلمه درست رها کن. روی آکورد یا کلمه بزن تا پایین ویرایش شود.",
                 "Drag a chord onto the right word. Tap a chord or word to edit it below.")}
        </p>
        {msg && <p role="status" className="mt-2 text-sm font-bold text-primary">{msg}</p>}

        <div dir="rtl" className="mt-6 space-y-8">
          {sections.map((sec, si) => (
            <div key={si}>
              <div className="flex items-baseline gap-3">
                <input value={sec.label} aria-label={tx(en, "اسم بخش", "Section name")}
                  onChange={(e) => edit((d) => { d[si].label = e.target.value; })}
                  className="w-36 border-b border-transparent bg-transparent pb-0.5 text-sm font-black text-white/80 outline-none transition focus:border-primary/60" />
                <button className="text-xs font-bold text-white/40 transition hover:text-primary"
                  onClick={() => edit((d) => { d[si].lines.push([{ chord: fallback, text: tx(en, "متن تازه", "new text") }]); })}>
                  + {tx(en, "خط", "Line")}
                </button>
                <button className="text-xs font-bold text-white/40 transition hover:text-red-400"
                  onClick={() => { edit((d) => { d.splice(si, 1); }); setSel(null); }}>
                  {tx(en, "حذف بخش", "Delete section")}
                </button>
              </div>
              <div className="mt-2 space-y-1">
                {sec.lines.map((line, li) => {
                  const m = parseLine(line);
                  return (
                    <p key={li} className="flex flex-wrap items-end justify-center gap-x-2.5 gap-y-1 py-1 text-center text-lg leading-8">
                      {m.words.map((w, wi) => {
                        const ev = m.chords.get(wi);
                        const isSel = sel?.s === si && sel?.l === li && sel?.wi === wi;
                        const isTarget = drag?.target?.s === si && drag?.target?.l === li && drag?.target?.wi === wi;
                        return (
                          <span key={wi} data-drop={`${si},${li},${wi}`}
                            className="inline-flex select-none flex-col items-center">
                            <span className="flex h-6 items-end">
                              {ev ? (
                                <button type="button" dir="ltr" aria-pressed={isSel}
                                  aria-label={`${ev.chord} — ${tx(en, "بکش تا جابه‌جا شود", "drag to move")}`}
                                  onPointerDown={(e) => startDrag(e, { s: si, l: li, wi }, `${ev.chord}${ev.one ? "-" : ""}`)}
                                  onClick={() => setSel({ s: si, l: li, wi })}
                                  className={`chord-latin cursor-grab touch-none px-1 text-sm font-black transition active:cursor-grabbing ${
                                    isSel ? "text-primary underline decoration-2 underline-offset-4" : "text-primary/90 hover:text-primary"}`}>
                                  {ev.chord}{ev.one ? "-" : ""}
                                </button>
                              ) : isTarget && drag ? (
                                <span dir="ltr" className="chord-latin px-1 text-sm font-black text-primary/50">{drag.label}</span>
                              ) : null}
                            </span>
                            <button type="button" onClick={() => setSel({ s: si, l: li, wi })}
                              className={`px-0.5 transition ${isTarget
                                ? "rounded bg-primary/25 text-white underline decoration-primary decoration-2 underline-offset-4"
                                : isSel ? "text-primary" : "text-white/90 hover:text-white"}`}>
                              {w}
                            </button>
                          </span>
                        );
                      })}
                      {m.words.length === 0 && <span className="text-sm text-white/40">{tx(en, "خط خالی", "Empty line")}</span>}
                    </p>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <button className="mt-6 text-sm font-bold text-white/40 transition hover:text-primary"
          onClick={() => edit((d) => { d.push({ label: tx(en, "بخش تازه", "New section"), lines: [[{ chord: fallback, text: tx(en, "متن تازه", "new text") }]] }); })}>
          + {tx(en, "بخش تازه", "New section")}
        </button>
      </div>

      {drag && (
        <span dir="ltr" style={{ left: drag.x, top: drag.y }}
          className="chord-latin pointer-events-none fixed z-[90] -translate-x-1/2 -translate-y-[180%] rounded-full bg-black/70 px-3 py-1 text-sm font-black text-primary ring-1 ring-primary/50 backdrop-blur">
          {drag.label}
        </span>
      )}

      {/* تولبار شیشه‌ای واحد، مثل کنترل‌های صفحه آهنگ */}
      <div className="fixed inset-x-0 bottom-4 z-[80] flex justify-center px-3">
        <div className="flex max-w-full flex-wrap items-center justify-center gap-x-1 gap-y-1 rounded-full bg-black/60 px-3 py-2 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">
          {sel && selWord !== undefined ? (
            <>
              {selChord ? (
                <>
                  <input ref={chordInputRef} value={selChord.chord} dir="ltr"
                    aria-label={tx(en, "اسم آکورد", "Chord name")}
                    onChange={(e) => setChordAt((m) => { const ev = m.chords.get(sel.wi); if (ev) ev.chord = e.target.value; })}
                    className="chord-latin w-20 bg-transparent text-center text-base font-black text-primary outline-none" />
                  <button onClick={() => setChordAt((m) => { const ev = m.chords.get(sel.wi); if (ev) ev.one = !ev.one; })}
                    aria-pressed={!!selChord.one} className={tabBtn(!!selChord.one)}>
                    {tx(en, "تک‌ضرب", "One beat")}
                  </button>
                  <button onClick={() => setChordAt((m) => { m.chords.delete(sel.wi); })}
                    className={`${txtBtn} hover:text-red-400`}>{tx(en, "حذف آکورد", "Remove chord")}</button>
                </>
              ) : (
                <button onClick={() => setChordAt((m) => { m.chords.set(sel.wi, { chord: fallback }); })}
                  className={`${txtBtn} text-primary`}>+ {tx(en, "آکورد", "Chord")}</button>
              )}
              <span className="h-5 w-px bg-white/15" aria-hidden />
              <input value={selWord} aria-label={tx(en, "متن کلمه", "Word text")}
                onChange={(e) => setChordAt((m) => { m.words[sel.wi] = e.target.value; })}
                className="w-24 bg-transparent text-center font-bold outline-none" />
              <button onClick={() => { setChordAt((m) => { m.words.splice(sel.wi + 1, 0, tx(en, "کلمه", "word"));
                  const shifted = new Map<number, ChordEv>();
                  m.chords.forEach((ev, i) => shifted.set(i > sel.wi ? i + 1 : i, ev)); m.chords = shifted; });
                  setSel({ ...sel, wi: sel.wi + 1 }); }}
                className={txtBtn}>+ {tx(en, "کلمه", "Word")}</button>
              <button onClick={() => { setChordAt((m) => { m.words.splice(sel.wi, 1);
                  const shifted = new Map<number, ChordEv>();
                  m.chords.forEach((ev, i) => { if (i !== sel.wi) shifted.set(i > sel.wi ? i - 1 : i, ev); }); m.chords = shifted; });
                  setSel(null); }}
                className={`${txtBtn} hover:text-red-400`}>{tx(en, "حذف کلمه", "Delete word")}</button>
              <button onClick={() => { edit((d) => { d[sel.s].lines.splice(sel.l, 1); }); setSel(null); }}
                className={`${txtBtn} hover:text-red-400`}>{tx(en, "حذف خط", "Delete line")}</button>
              <span className="h-5 w-px bg-white/15" aria-hidden />
            </>
          ) : (
            <span className="px-2 text-sm text-white/60">
              {tx(en, "آکورد را بکش، یا روی کلمه بزن", "Drag a chord, or tap a word")}
            </span>
          )}
          <button onClick={undo} disabled={!past.length} className={txtBtn} aria-label={tx(en, "برگردان", "Undo")}>
            <Undo2 className="h-4 w-4" /></button>
          <button onClick={redo} disabled={!future.length} className={txtBtn} aria-label={tx(en, "دوباره", "Redo")}>
            <Redo2 className="h-4 w-4" /></button>
          <button onClick={() => { commit(structuredClone(song.sections)); setSel(null); }} disabled={!dirty} className={txtBtn}>
            {tx(en, "از اول", "Reset")}</button>
          <span className="h-5 w-px bg-white/15" aria-hidden />
          <button onClick={submit} disabled={!dirty && !onSubmitSections}
            className="flex items-center gap-1.5 px-2 py-1 text-sm font-black text-primary transition hover:brightness-125 disabled:opacity-30">
            <Send className="h-4 w-4" />{tx(en, "فرستادن برای مدیر", "Send to admin")}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
