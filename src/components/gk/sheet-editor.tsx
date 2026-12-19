"use client";
/* ویرایشگر برگه آکورد — دقیقاً مثل نمایش صفحه آهنگ: همان فاصله
   کلمه‌ها و همان اندازه‌ها، بدون جابه‌جایی متن. آکورد بالای کلمه
   شناور است و پهنایش فاصله کلمه‌ها را عوض نمی‌کند (کلمه‌های کوتاه
   مثل «تو» هم جابه‌جا نمی‌شوند).
   - روی هر کلمه بزن: همان‌جا، مثل چت، ویرایش می‌شود.
   - فقط خود آکورد کشیده می‌شود؛ مقصد نزدیک‌ترین کلمه است، حتی
     کلمه کوتاه، و زنده هایلایت می‌شود.
   - تولبار کوچک شناور کنار انتخاب می‌ایستد و فقط ابزار ضروری دارد.
   میانبرها: جهت‌نما لنگر، Ctrl+Z/Y، Delete حذف آکورد، Ctrl+S
   فرستادن، Esc بستن. نتیجه پیشنهاد ویرایش برای مدیر است. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pencil, Redo2, Send, Undo2, X } from "lucide-react";
import type { SheetSection, SheetSeg, SongEntry } from "@/lib/songs";
import { tx } from "@/lib/ui-text";
import { loadWriterState, newId, saveWriterState } from "@/lib/writer-db";

type Pos = { s: number; l: number; wi: number };
type ChordEv = { chord: string; one?: boolean };
type LineModel = { words: string[]; chords: Map<number, ChordEv>; times: Map<number, number>; carryChord?: string };

const splitWords = (t: string) => t.trim().split(/\s+/).filter(Boolean);
const samePos = (a: Pos | null, b: Pos) => !!a && a.s === b.s && a.l === b.l && a.wi === b.wi;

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

/* جابه‌جایی آکورد روی کلمه مقصد؛ اگر مقصد آکورد دارد جایشان عوض
   می‌شود تا هیچ آکوردی گم نشود. کلمه‌ها دست نمی‌خورند. */
function moveChord(sections: SheetSection[], src: Pos, dst: Pos, fallback: string): SheetSection[] | null {
  if (samePos(src, dst)) return null;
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

/* ویرایش یک کلمه درجا: متن تازه می‌تواند چند کلمه باشد (کلمه‌ها
   اضافه می‌شوند و آکوردهای بعدی درست جابه‌جا می‌شوند) یا خالی
   باشد (کلمه حذف می‌شود). هیچ کلمه‌ای به هم نمی‌چسبد یا قاطی
   نمی‌شود. */
function replaceWord(sections: SheetSection[], pos: Pos, text: string, fallback: string): SheetSection[] {
  const d = structuredClone(sections);
  const m = parseLine(d[pos.s].lines[pos.l]);
  const fresh = splitWords(text);
  const delta = fresh.length - 1;
  const chords = new Map<number, ChordEv>();
  m.chords.forEach((ev, i) => {
    if (i < pos.wi) chords.set(i, ev);
    else if (i === pos.wi) { if (fresh.length) chords.set(i, ev); }
    else chords.set(i + delta, ev);
  });
  m.words.splice(pos.wi, 1, ...fresh);
  m.chords = chords;
  d[pos.s].lines[pos.l] = buildLine(m, fallback);
  return d;
}

const txtBtn = "px-2 py-1 text-sm font-bold text-white/80 transition hover:text-primary disabled:opacity-30";

export function SheetEditor({ song, en, onClose, onSubmitSections }: { song: SongEntry; en: boolean; onClose: () => void; onSubmitSections?: (sections: SheetSection[]) => string }) {
  const [sections, setSections] = useState<SheetSection[]>(() => structuredClone(song.sections));
  const [past, setPast] = useState<SheetSection[][]>([]);
  const [future, setFuture] = useState<SheetSection[][]>([]);
  const [sel, setSel] = useState<Pos | null>(null);
  const [editing, setEditing] = useState<Pos | null>(null);
  const [draft, setDraft] = useState("");
  const [msg, setMsg] = useState("");
  const [drag, setDrag] = useState<{ label: string; x: number; y: number; target: Pos | null } | null>(null);
  const [barPos, setBarPos] = useState<{ x: number; y: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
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

  const nudge = useCallback((dir: 1 | -1) => {
    if (!sel || !selChord) return;
    const lineLen = parseLine(sections[sel.s].lines[sel.l]).words.length;
    const wi = sel.wi + dir;
    if (wi < 0 || wi >= lineLen) return;
    const next = moveChord(sections, sel, { ...sel, wi }, fallback);
    if (next) { commit(next); setSel({ ...sel, wi }); }
  }, [sel, selChord, sections, commit, fallback]);

  const commitWord = useCallback(() => {
    if (!editing) return;
    const pos = editing; setEditing(null);
    const cur = parseLine(sections[pos.s].lines[pos.l]).words[pos.wi];
    if (draft.trim() !== cur) commit(replaceWord(sections, pos, draft, fallback));
    setSel(pos);
  }, [editing, draft, sections, commit, fallback]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA";
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); submit(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") { e.preventDefault(); redo(); return; }
      if (e.key === "Escape") {
        if (editing) { setEditing(null); return; }
        typing ? (e.target as HTMLElement).blur() : sel ? setSel(null) : onClose(); return;
      }
      if (typing) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); nudge(en ? -1 : 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); nudge(en ? 1 : -1); }
      else if ((e.key === "Delete" || e.key === "Backspace") && sel && selChord) {
        e.preventDefault();
        edit((d) => { const m = parseLine(d[sel.s].lines[sel.l]); m.chords.delete(sel.wi);
          d[sel.s].lines[sel.l] = buildLine(m, fallback); });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo, submit, nudge, sel, selChord, edit, en, fallback, onClose, editing]);

  /* تولبار شناور کنار کلمه انتخاب‌شده می‌ایستد و با اسکرول همراهش
     می‌آید؛ پایین صفحه گیر نکرده است. */
  useEffect(() => {
    if (!sel) { setBarPos(null); return; }
    const place = () => {
      const el = rootRef.current?.querySelector<HTMLElement>(`[data-drop="${sel.s},${sel.l},${sel.wi}"]`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      setBarPos({ x: Math.min(Math.max(r.left + r.width / 2, 150), window.innerWidth - 150),
                  y: r.bottom + 10 });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => { window.removeEventListener("scroll", place, true); window.removeEventListener("resize", place); };
  }, [sel, sections]);

  /* مقصد درگ = نزدیک‌ترین کلمه به اشاره‌گر، نه فقط کلمه‌ای که
     دقیقاً زیر آن است؛ کلمه کوتاه «تو» هم راحت گرفته می‌شود و
     برچسب شناور یا آکورد همسایه راه را نمی‌بندد. */
  const targetAt = useCallback((x: number, y: number): Pos | null => {
    const els = rootRef.current?.querySelectorAll<HTMLElement>("[data-drop]");
    if (!els) return null;
    let best: Pos | null = null; let bestScore = Infinity;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dy = Math.abs(y - cy);
      if (dy > 44) return; /* فقط همان خط و دوروبرش */
      const score = Math.abs(x - cx) + dy * 2;
      if (score < bestScore) {
        bestScore = score;
        const [s, l, wi] = (el.dataset.drop as string).split(",").map(Number);
        best = { s, l, wi };
      }
    });
    return best;
  }, []);

  const startDrag = (e: React.PointerEvent, src: Pos, label: string) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    const startX = e.clientX, startY = e.clientY; let active = false;
    const move = (ev: PointerEvent) => {
      if (!active && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) return;
      active = true;
      setDrag({ label, x: ev.clientX, y: ev.clientY, target: targetAt(ev.clientX, ev.clientY) });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      setDrag(null);
      if (!active) { setSel(src); return; }
      const dst = targetAt(ev.clientX, ev.clientY);
      if (dst && !samePos(src, dst)) {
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

  const startWordEdit = (pos: Pos, word: string) => {
    setSel(pos); setEditing(pos); setDraft(word);
  };

  return createPortal(
    <div ref={rootRef} className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 backdrop-blur-sm" role="dialog" aria-modal="true"
      aria-label={tx(en, "ویرایش برگه آکورد", "Edit chord sheet")}>
      <div className="mx-auto my-6 w-[min(96vw,56rem)] px-2 pb-32 pt-2 text-white sm:my-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="font-fantasy text-3xl">{tx(en, "ویرایش برگه", "Edit sheet")}</h2>
          <span className="text-sm text-white/60">{song.artist} / {song.title}</span>
          <button onClick={onClose} className="ms-auto flex items-center gap-1 text-sm font-bold text-white/70 transition hover:text-primary">
            <X className="h-4 w-4" />{tx(en, "بستن", "Close")}
          </button>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm leading-7 text-white/60">
          <Pencil className="h-4 w-4 shrink-0 text-primary" />
          {tx(en, "روی هر کلمه بزن تا همان‌جا ویرایش شود. آکورد را بکش و روی کلمه درست رها کن.",
                 "Tap any word to edit it in place. Drag a chord onto the right word.")}
        </p>
        {msg && <p role="status" className="mt-2 text-sm font-bold text-primary">{msg}</p>}

        {/* همان چیدمان نمایش صفحه آهنگ: خط وسط‌چین، کلمه‌ها نزدیک،
            آکورد شناور بالای کلمه بدون تغییر فاصله‌ها */}
        <div dir="rtl" className="relative mt-6 px-1 py-2 sm:px-6">
          {sections.map((sec, si) => (
            <div key={si}>
              <div className="mb-2.5 mt-7 flex items-center gap-4 first:mt-0">
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/35 to-primary/5" />
                <span className="flex items-center gap-2 text-[11px] font-black tracking-wide text-white/60">
                  <i className="h-1.5 w-1.5 rotate-45 bg-primary/70" />
                  <input value={sec.label} aria-label={tx(en, "اسم بخش", "Section name")}
                    onChange={(e) => edit((d) => { d[si].label = e.target.value; })}
                    className="w-24 bg-transparent text-center outline-none transition focus:text-primary" />
                  <i className="h-1.5 w-1.5 rotate-45 bg-primary/70" />
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/35 to-primary/5" />
              </div>
              {sec.lines.map((line, li) => {
                const m = parseLine(line);
                const rowChars = m.words.join(" ").length + 1;
                const rowFont = `min(18px, ${(94 / Math.max(rowChars * 0.52, 1)).toFixed(2)}vw)`;
                return (
                  <div key={li} style={{ fontSize: rowFont }}
                    className={`relative flex flex-nowrap justify-center gap-x-1 px-1 pb-0 pt-6 sm:gap-x-2 ${li > 0 ? "mt-1.5" : ""}`}>
                    {m.words.map((w, wi) => {
                      const ev = m.chords.get(wi);
                      const pos = { s: si, l: li, wi };
                      const isSel = samePos(sel, pos);
                      const isTarget = !!drag && samePos(drag.target, pos);
                      const isEditing = samePos(editing, pos);
                      return (
                        <span key={wi} data-drop={`${si},${li},${wi}`}
                          className="relative inline-flex min-w-0 flex-col items-start px-0.5">
                          {ev && (
                            <button type="button" dir="ltr" aria-pressed={isSel}
                              aria-label={`${ev.chord} — ${tx(en, "بکش تا جابه‌جا شود", "drag to move")}`}
                              title={tx(en, "بکش تا روی کلمه دیگری بنشیند", "Drag onto another word")}
                              onPointerDown={(e) => startDrag(e, pos, `${ev.chord}${ev.one ? "-" : ""}`)}
                              className={`chord-latin absolute bottom-full right-0.5 cursor-grab touch-none whitespace-nowrap text-[1.06em] font-black leading-6 tracking-wide transition active:cursor-grabbing ${
                                isSel ? "text-primary underline decoration-2 underline-offset-4" : "text-primary/70 hover:text-primary"}`}>
                              {ev.chord}{ev.one ? "-" : ""}
                            </button>
                          )}
                          {isTarget && drag && !ev && (
                            <span dir="ltr" aria-hidden
                              className="chord-latin pointer-events-none absolute bottom-full right-0.5 whitespace-nowrap text-[1.06em] font-black leading-6 tracking-wide text-primary/50">
                              {drag.label}
                            </span>
                          )}
                          {isEditing ? (
                            <input autoFocus value={draft} dir="rtl"
                              aria-label={tx(en, "ویرایش کلمه", "Edit word")}
                              onChange={(e) => setDraft(e.target.value)}
                              onBlur={commitWord}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") { e.preventDefault(); commitWord(); }
                                if (e.key === "Escape") { e.preventDefault(); setEditing(null); }
                              }}
                              ref={(el) => { if (el && document.activeElement === el && !el.dataset.sel) { el.dataset.sel = "1"; el.select(); } }}
                              style={{ width: `${Math.max(draft.length + 1, 3)}ch` }}
                              className="rounded-full bg-black/60 px-2 text-center text-[1em] font-medium leading-7 text-white ring-1 ring-primary/70 backdrop-blur outline-none" />
                          ) : (
                            <button type="button"
                              onClick={() => startWordEdit(pos, w)}
                              onDoubleClick={() => startWordEdit(pos, w)}
                              title={tx(en, "بزن تا همین کلمه ویرایش شود", "Tap to edit this word")}
                              className={`whitespace-nowrap text-[1em] font-medium leading-7 transition ${
                                isTarget
                                  ? "rounded bg-primary/30 text-white underline decoration-primary decoration-2 underline-offset-4"
                                  : isSel
                                    ? "text-primary underline decoration-dotted decoration-primary/70 underline-offset-4"
                                    : "text-white/90 underline decoration-dotted decoration-white/25 underline-offset-4 hover:text-white hover:decoration-primary/70"}`}>
                              {w}
                            </button>
                          )}
                        </span>
                      );
                    })}
                    {m.words.length === 0 && <span className="text-sm text-white/40">{tx(en, "خط خالی", "Empty line")}</span>}
                  </div>
                );
              })}
              <div className="mt-1 text-center">
                <button className="text-xs font-bold text-white/40 transition hover:text-primary"
                  onClick={() => edit((d) => { d[si].lines.push([{ chord: fallback, text: tx(en, "متن تازه", "new text") }]); })}>
                  + {tx(en, "خط", "Line")}
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-4 text-sm font-bold text-white/40 transition hover:text-primary"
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

      {/* تولبار شناور ضروری، کنار انتخاب */}
      {sel && barPos && !drag && (
        <div style={{ left: barPos.x, top: Math.min(barPos.y, window.innerHeight - 64) }}
          className="fixed z-[80] flex -translate-x-1/2 items-center gap-x-1 whitespace-nowrap rounded-full bg-black/60 px-3 py-1.5 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">
          {selChord ? (
            <>
              <input value={selChord.chord} dir="ltr" aria-label={tx(en, "اسم آکورد", "Chord name")}
                onChange={(e) => setChordAt((m) => { const ev = m.chords.get(sel.wi); if (ev) ev.chord = e.target.value; })}
                className="chord-latin w-16 bg-transparent text-center text-base font-black text-primary outline-none" />
              <button onClick={() => setChordAt((m) => { const ev = m.chords.get(sel.wi); if (ev) ev.one = !ev.one; })}
                aria-pressed={!!selChord.one}
                className={`border-b-2 px-1 pb-0.5 text-sm font-black transition ${selChord.one ? "border-primary text-primary" : "border-transparent text-white/70 hover:text-white"}`}>
                {tx(en, "تک‌ضرب", "One beat")}
              </button>
              <button onClick={() => setChordAt((m) => { m.chords.delete(sel.wi); })}
                className={`${txtBtn} hover:text-red-400`}>{tx(en, "حذف آکورد", "Remove")}</button>
            </>
          ) : (
            <button onClick={() => setChordAt((m) => { m.chords.set(sel.wi, { chord: fallback }); })}
              className={`${txtBtn} text-primary`}>+ {tx(en, "آکورد", "Chord")}</button>
          )}
          <span className="h-5 w-px bg-white/15" aria-hidden />
          <button onClick={undo} disabled={!past.length} className={txtBtn} aria-label={tx(en, "برگردان", "Undo")}>
            <Undo2 className="h-4 w-4" /></button>
          <button onClick={redo} disabled={!future.length} className={txtBtn} aria-label={tx(en, "دوباره", "Redo")}>
            <Redo2 className="h-4 w-4" /></button>
          <span className="h-5 w-px bg-white/15" aria-hidden />
          <button onClick={submit} disabled={!dirty && !onSubmitSections}
            className="flex items-center gap-1.5 px-2 py-1 text-sm font-black text-primary transition hover:brightness-125 disabled:opacity-30">
            <Send className="h-4 w-4" />{tx(en, "فرستادن برای مدیر", "Send")}
          </button>
        </div>
      )}
      {!sel && (
        <div className="fixed inset-x-0 bottom-4 z-[80] flex justify-center px-3">
          <div className="flex items-center gap-x-1 rounded-full bg-black/60 px-3 py-1.5 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">
            <span className="px-2 text-sm text-white/60">
              {tx(en, "روی کلمه بزن یا آکورد را بکش", "Tap a word or drag a chord")}
            </span>
            <button onClick={undo} disabled={!past.length} className={txtBtn} aria-label={tx(en, "برگردان", "Undo")}>
              <Undo2 className="h-4 w-4" /></button>
            <button onClick={redo} disabled={!future.length} className={txtBtn} aria-label={tx(en, "دوباره", "Redo")}>
              <Redo2 className="h-4 w-4" /></button>
            <button onClick={submit} disabled={!dirty && !onSubmitSections}
              className="flex items-center gap-1.5 px-2 py-1 text-sm font-black text-primary transition hover:brightness-125 disabled:opacity-30">
              <Send className="h-4 w-4" />{tx(en, "فرستادن برای مدیر", "Send")}
            </button>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
