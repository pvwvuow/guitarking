"use client";
/* ویرایشگر برگه آکورد — دقیقاً مثل نمایش صفحه آهنگ: همان فاصله
   کلمه‌ها و همان اندازه‌ها، بدون جابه‌جایی متن. آکورد بالای کلمه
   شناور است و پهنایش فاصله کلمه‌ها را عوض نمی‌کند (کلمه‌های کوتاه
   مثل «تو» هم جابه‌جا نمی‌شوند).
   - روی هر خط بزن: کل خط مثل چت ویرایش می‌شود، بدون باکس و بردر.
     کل خط را می‌شود پاک کرد؛ بک‌اسپیس در ابتدای خط به خط قبلی
     می‌افتد و آنجا هم پاک می‌کند؛ Enter خط را دوتا می‌کند.
   - فقط خود آکورد کشیده می‌شود؛ مقصد نزدیک‌ترین کلمه است، حتی
     کلمه کوتاه، و زنده هایلایت می‌شود. لنگر آکورد با ویرایش متن
     روی همان کلمه می‌ماند.
   - تولبار شیشه‌ای واقعاً شناور است، مثل مینی‌پلیر: بکشش بالا یا
     پایین، هرجا رها کنی همان سمت می‌نشیند و جایش یادش می‌ماند.
   میانبرها: Alt+C ویرایش آکورد درجا (Ctrl+K مال مرورگر است و
   استفاده نمی‌شود)، جهت‌نما حرکت روی کلمه/ردیف آکورد و متن (Alt+چپ/راست جابه‌جایی آکورد)، Ctrl+Z/Y، Delete حذف آکورد،
   Ctrl+S ذخیره، Esc لغو ویرایش خط/بستن. نتیجه پیشنهاد برای مدیر است. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, ChevronUp, Copy, GripHorizontal, Pencil, Redo2, Save, Trash2, Undo2, X } from "lucide-react";
import type { SheetSection, SheetSeg, SongEntry } from "@/lib/songs";
import { tx } from "@/lib/ui-text";
import { cloudWriter, effectiveWriterRole, hasWriterAccess, loadWriterState, newId, saveWriterState } from "@/lib/writer-db";

type Pos = { s: number; l: number; wi: number };
type LinePos = { s: number; l: number };
type ChordEv = { chord: string; one?: boolean };
type LineModel = { words: string[]; chords: Map<number, ChordEv>; times: Map<number, number>; carryChord?: string };

const splitWords = (t: string) => t.trim().split(/\s+/).filter(Boolean);
const samePos = (a: Pos | null, b: Pos) => !!a && a.s === b.s && a.l === b.l && a.wi === b.wi;
const BAR_DOCK_KEY = "gk-editor-bar-dock";
/* e.code تا میانبرها با کیبورد فارسی هم کار کنند (Ctrl+ز = Ctrl+Z) */
const isKey = (e: { code?: string; key: string }, code: string, key: string) =>
  e.code === code || e.key.toLowerCase() === key;
const isAltChord = (e: { code?: string; key: string; altKey: boolean; ctrlKey: boolean; metaKey: boolean }) =>
  e.altKey && !e.ctrlKey && !e.metaKey && isKey(e, "KeyC", "c");
const posValid = (sections: SheetSection[], pos: Pos | null): pos is Pos =>
  !!pos && !!sections[pos.s]?.lines[pos.l] &&
  pos.wi >= 0 && pos.wi < Math.max(parseLine(sections[pos.s].lines[pos.l]).words.length, 1);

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

/* لنگرها (آکورد/زمان) وقتی متن خط عوض می‌شود روی همان کلمه
   می‌مانند: پیشوند و پسوند مشترک ثابت است، کلمه ویرایش‌شده
   آکوردش را نگه می‌دارد و کلمه حذف‌شده آکوردش را با خودش می‌برد. */
function remapIndex(oldWords: string[], newWords: string[], i: number): number {
  const min = Math.min(oldWords.length, newWords.length);
  let p = 0; while (p < min && oldWords[p] === newWords[p]) p++;
  let s = 0; while (s < min - p && oldWords[oldWords.length - 1 - s] === newWords[newWords.length - 1 - s]) s++;
  if (i < p) return i;
  if (i >= oldWords.length - s) return i + (newWords.length - oldWords.length);
  return i === p && newWords.length - s > p ? p : -1;
}
function remapModel(m: LineModel, newWords: string[]): LineModel {
  const chords = new Map<number, ChordEv>(); const times = new Map<number, number>();
  m.chords.forEach((ev, i) => { const j = remapIndex(m.words, newWords, i); if (j >= 0 && !chords.has(j)) chords.set(j, ev); });
  m.times.forEach((t, i) => { const j = remapIndex(m.words, newWords, i); if (j >= 0 && !times.has(j)) times.set(j, t); });
  return { words: newWords, chords, times, carryChord: m.carryChord };
}

/* متن تازه کل خط را جایگزین می‌کند؛ خط خالی یعنی حذف خود خط. */
function replaceLineText(sections: SheetSection[], pos: LinePos, text: string, fallback: string): SheetSection[] {
  const old = parseLine(sections[pos.s]?.lines[pos.l] ?? []);
  const fresh = splitWords(text);
  /* خط خالیِ از قبل موجود هم باید حذف شود، نه اینکه چون متن
     عوض نشده سر جایش بماند (خط فاصله‌ای که بعداً پاک نمی‌شد) */
  if (fresh.length && text.trim() === old.words.join(" ")) return sections;
  const d = structuredClone(sections);
  if (!fresh.length) { d[pos.s].lines.splice(pos.l, 1); return d; }
  d[pos.s].lines[pos.l] = buildLine(remapModel(old, fresh), fallback);
  return d;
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

/* نرمال‌سازی و اعتبارسنجی آکورد دستی: c#m و C♯m و Cmaj7 همه
   به شکل استاندارد می‌شوند؛ برچسب‌های قدیمی داده (TAB و مانندش)
   دست نمی‌خورند و فقط ورودی تازه چک می‌شود. */
export function normalizeChord(raw: string): string {
  let v = raw.replace(/\s+/g, "").replace(/♯/g, "#").replace(/♭/g, "b").replace(/−/g, "-");
  v = v.replace(/^([a-g])/, (m) => m.toUpperCase());
  v = v.replace(/\/([a-g])/g, (_m, m: string) => "/" + m.toUpperCase());
  v = v.replace(/MAJ/g, "maj").replace(/Maj/g, "maj").replace(/MIN/g, "m").replace(/Min/g, "m")
       .replace(/DIM/g, "dim").replace(/Dim/g, "dim").replace(/AUG/g, "aug").replace(/Aug/g, "aug")
       .replace(/SUS/g, "sus").replace(/Sus/g, "sus").replace(/ADD/g, "add").replace(/Add/g, "add");
  return v;
}
export function isValidChord(raw: string): boolean {
  const v = normalizeChord(raw);
  if (!v) return true;
  return /^[A-G](#|b)?(m|min|maj|dim|aug|sus2|sus4|add9|add11|5|6|7|9|11|13|m6|m7|m9|m11|maj7|maj9|7sus4|7b5|7#5|7b9|7#9|m7b5|dim7|aug7|6\/9)*(\/[A-G](#|b)?)?$/.test(v);
}
const NOTE_IDX: Record<string, number> = { C:0, "C#":1, Db:1, D:2, "D#":3, Eb:3, E:4, F:5, "F#":6, Gb:6, G:7, "G#":8, Ab:8, A:9, "A#":10, Bb:10, B:11 };
const SHARPS = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const FLATS = ["C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"];
export function transposeChord(chord: string, semis: number): string {
  return chord.split("/").map((part) => {
    const m = part.match(/^([A-G](?:#|b)?)(.*)$/);
    if (!m || NOTE_IDX[m[1]] === undefined) return part;
    const table = m[1].includes("b") ? FLATS : SHARPS;
    return table[(NOTE_IDX[m[1]] + semis + 120) % 12] + m[2];
  }).join("/");
}

const txtBtn = "px-2 py-1 text-sm font-bold text-white/80 transition hover:text-primary disabled:opacity-30";

export function SheetEditor({ song, en, onClose, onSubmitSections, canEditText: canEditTextProp }: { song: SongEntry; en: boolean; onClose: () => void; onSubmitSections?: (sections: SheetSection[]) => string; canEditText?: boolean }) {
  /* متن آهنگ فقط دست مدیر است تا دنبال‌کننده همگام به هم نریزد؛
     نویسنده فقط آکوردها و جای مصرع (بالا/پایین) را عوض می‌کند. */
  const [canEditText] = useState(() => {
    /* Lyric text is admin-only, and only for a server-verified
       admin in this page load (audit 2026-12-22): localStorage
       role flags alone never unlock lyric editing. In writer
       preview the text stays locked for the admin too. */
    const verifiedAdmin = hasWriterAccess() && cloudWriter()?.role === "admin";
    if (canEditTextProp !== undefined) return canEditTextProp && verifiedAdmin;
    const st = loadWriterState();
    return verifiedAdmin && effectiveWriterRole(st.users.find((u) => u.id === st.sessionUserId) ?? null) === "admin";
  });
  const draftKey = song.slug && song.slug !== "new-song" ? `gk-editor-draft-${song.slug}` : null;
  const [restoredDraft] = useState(() => {
    if (!draftKey) return null;
    try { const raw = window.localStorage.getItem(draftKey); if (!raw) return null;
      const parsed = JSON.parse(raw) as SheetSection[];
      return Array.isArray(parsed) && JSON.stringify(parsed) !== JSON.stringify(song.sections) ? parsed : null;
    } catch { return null; }
  });
  const [sections, setSections] = useState<SheetSection[]>(() => structuredClone(restoredDraft ?? song.sections));
  const [past, setPast] = useState<SheetSection[][]>([]);
  const [future, setFuture] = useState<SheetSection[][]>([]);
  const [sel, setSel] = useState<Pos | null>(null);
  const [selRow, setSelRow] = useState<"chord" | "text">("text");
  const [editing, setEditing] = useState<LinePos | null>(null);
  const [draft, setDraft] = useState("");
  /* عکس کلمه‌های خط در لحظه شروع ویرایش: DOM ویرایش با همین
     ساخته می‌شود تا کلیک و رها کردن هیچ جابه‌جایی‌ای نسازد */
  const [editWords, setEditWords] = useState<string[]>([]);
  /* تاریخچه تایپ داخل خط: Ctrl+Z وسط نوشتن باید خود متن را
     برگرداند، نه برگه ثبت‌شده را */
  const [editEpoch, setEditEpoch] = useState(0);
  const draftPastRef = useRef<{ text: string; caret: number }[]>([]);
  const draftFutureRef = useRef<{ text: string; caret: number }[]>([]);
  const lastSnapRef = useRef(0);
  const chordInputRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState(() => restoredDraft ? tx(en, "پیش‌نویس ذخیره‌نشده قبلی برگشت؛ ذخیره کن یا برگردان تا پاک شود.", "Restored your unsaved draft; save it or undo to discard.") : "");
  const [saved, setSaved] = useState(false);
  const [chordEdit, setChordEdit] = useState<Pos | null>(null);
  const [chordDraft, setChordDraft] = useState("");
  const inlineChordRef = useRef<HTMLInputElement>(null);
  const inlineDoneRef = useRef(false);
  const caretBeforeChordRef = useRef<number | null>(null);
  const transientBaseRef = useRef<SheetSection[] | null>(null);
  const savedSnapshotRef = useRef<string | null>(null);
  const [drag, setDrag] = useState<{ label: string; x: number; y: number; target: Pos | null } | null>(null);
  const [dock, setDock] = useState<"top" | "bottom">("bottom");
  const [dragY, setDragY] = useState<number | null>(null);
  const [barH, setBarH] = useState(48);
  const [vh, setVh] = useState(800);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lineInputRef = useRef<HTMLDivElement>(null);
  const pendingCaretRef = useRef<number | null>(null);
  const suppressBlurRef = useRef(false);
  const barDragRef = useRef<{ startClientY: number; startTop: number; moved: boolean } | null>(null);
  const fallback = song.key || "Am";
  const dirty = useMemo(() => JSON.stringify(sections) !== JSON.stringify(song.sections), [sections, song]);
  const draftDirty = !!editing && draft.trim() !== parseLine(sections[editing.s]?.lines[editing.l] ?? []).words.join(" ");
  /* ذخیره خودکار پیش‌نویس: بستن اشتباهی یا رفرش، کار را نمی‌پراند */
  useEffect(() => {
    if (!draftKey) return;
    try {
      if (dirty) window.localStorage.setItem(draftKey, JSON.stringify(sections));
      else window.localStorage.removeItem(draftKey);
    } catch {}
  }, [sections, dirty, draftKey]);
  const requestClose = useCallback(() => {
    if ((dirty || draftDirty) && !window.confirm(tx(en, "تغییرات ذخیره نشده‌اند. ببندم؟ پیش‌نویس روی همین مرورگر می‌ماند.", "Unsaved changes. Close anyway? The draft stays in this browser."))) return;
    onClose();
  }, [dirty, draftDirty, en, onClose]);

  const commit = useCallback((next: SheetSection[]) => {
    setPast((p) => [...p.slice(-49), sections]); setFuture([]); setSections(next); setSaved(false);
  }, [sections]);
  const edit = useCallback((fn: (d: SheetSection[]) => void) => {
    const d = structuredClone(sections); fn(d); commit(d);
  }, [sections, commit]);
  const undo = useCallback(() => {
    const prev = past[past.length - 1]; if (!prev) return;
    transientBaseRef.current = null;
    setPast(past.slice(0, -1)); setFuture([sections, ...future]); setSections(prev); setSaved(false);
    setChordEdit(null); setSel((cur) => (posValid(prev, cur) ? cur : null));
  }, [past, future, sections]);
  const redo = useCallback(() => {
    const next = future[0]; if (!next) return;
    transientBaseRef.current = null;
    setFuture(future.slice(1)); setPast([...past, sections]); setSections(next); setSaved(false);
    setChordEdit(null); setSel((cur) => (posValid(next, cur) ? cur : null));
  }, [past, future, sections]);

  /* مدل مؤثر خط انتخاب‌شده؛ وسط ویرایش خط، کلمه‌های پیش‌نویس و
     لنگرهای جابه‌جا شده با همان‌ها حساب می‌شوند. */
  const selModel = useMemo(() => {
    if (!sel) return null;
    const m = parseLine(sections[sel.s]?.lines[sel.l] ?? []);
    return editing && editing.s === sel.s && editing.l === sel.l ? remapModel(m, splitWords(draft)) : m;
  }, [sel, sections, editing, draft]);
  const selChord = sel && selModel ? selModel.chords.get(sel.wi) : undefined;
  const selWord = sel && selModel ? selModel.words[sel.wi] : undefined;

  const flushDraft = useCallback(
    () => (editing ? replaceLineText(sections, editing, draft, fallback) : sections),
    [editing, sections, draft, fallback],
  );

  const submit = useCallback(() => {
    const secs = flushDraft();
    if (editing) { suppressBlurRef.current = true; setEditing(null); }
    if (secs !== sections) commit(secs);
    const isDirty = JSON.stringify(secs) !== JSON.stringify(song.sections);
    const badChord = secs.flatMap((sec) => sec.lines.flat()).map((seg) => seg.chord)
      .find((c) => !["TAB", "—", "↻", "♪"].includes(c) && !isValidChord(c));
    if (badChord) { setSaved(false);
      setMsg(tx(en, `آکورد «${badChord}» درست نیست؛ مثل C#m یا G7 بنویس.`, `Chord "${badChord}" is not valid; write e.g. C#m or G7.`)); return; }
    if (savedSnapshotRef.current === JSON.stringify(secs)) {
      setMsg(tx(en, "همین نسخه قبلاً ذخیره شده است.", "This version is already saved.")); return; }
    if (!canEditText) {
      const lyricLines = (x: SheetSection[]) => x.flatMap((sec) => sec.lines.map((line) => parseLine(line).words.join(" "))).sort();
      if (JSON.stringify(lyricLines(secs)) !== JSON.stringify(lyricLines(song.sections))) {
        setMsg(tx(en, "نویسنده نمی‌تواند متن آهنگ را ویرایش یا حذف کند؛ فقط آکورد و جای مصرع.", "Writers cannot edit or delete lyrics; chords and line order only."));
        return;
      }
    }
    if (!hasWriterAccess() || !cloudWriter()) {
      setMsg(tx(en, "برای فرستادن ویرایش اول در پنل نویسندگی ثبت‌نام کن و دسترسی نویسندگی بگیر.",
                   "Register in the writer panel and get authorship before sending edits."));
      return;
    }
    if (onSubmitSections) { setMsg(onSubmitSections(secs)); setSaved(true); savedSnapshotRef.current = JSON.stringify(secs); if (draftKey) try { window.localStorage.removeItem(draftKey); } catch {} return; }
    const st = loadWriterState();
    const me = st.users.find((u) => u.id === st.sessionUserId);
    const verified = cloudWriter();
    if (!me || !hasWriterAccess() || !verified || verified.email !== me.email || verified.role !== me.role) {
      setMsg(tx(en, "برای فرستادن ویرایش اول در پنل نویسندگی ثبت‌نام کن و دسترسی نویسندگی بگیر.",
                   "Register in the writer panel and get authorship before sending edits."));
      return;
    }
    if (!isDirty) { setMsg(tx(en, "هنوز چیزی عوض نشده است.", "Nothing changed yet.")); return; }
    st.proposals.push({ id: newId(), userId: me.id, songSlug: song.slug, songTitle: song.title, artist: song.artist,
      field: "chord", current: tx(en, "برگه فعلی سایت", "Current site sheet"),
      proposed: JSON.stringify(secs), reason: tx(en, "ویرایش کامل برگه از ویرایشگر آهنگ", "Full sheet edit from the song editor"),
      status: "pending", pointsAwarded: 0, createdAt: Date.now() });
    saveWriterState(st);
    savedSnapshotRef.current = JSON.stringify(secs);
    if (draftKey) try { window.localStorage.removeItem(draftKey); } catch {}
    if (verified.role === "admin" && canEditText) {
      try { const raw = window.localStorage.getItem("gk-sheet-overrides"); const all = raw ? JSON.parse(raw) : {};
        all[song.slug] = secs; window.localStorage.setItem("gk-sheet-overrides", JSON.stringify(all));
        window.dispatchEvent(new Event("gk-sheet-saved")); } catch {}
      setSaved(true);
      setMsg(tx(en, "✓ ذخیره و روی همین آهنگ اعمال شد.", "✓ Saved and applied to this song."));
      window.setTimeout(onClose, 700);
    } else {
      setSaved(true);
      setMsg(tx(en, "✓ ذخیره شد و به‌صورت پیشنهاد برای مدیر فرستاده شد؛ با تأییدش روی سایت اعمال می‌شود.",
                   "✓ Saved and sent to the admin; it applies on the site after approval."));
    }
  }, [flushDraft, editing, sections, commit, en, song, onSubmitSections, canEditText, draftKey]);

  const nudge = useCallback((dir: 1 | -1) => {
    if (!posValid(sections, sel)) return;
    const lineLen = parseLine(sections[sel.s].lines[sel.l]).words.length;
    const wi = sel.wi + dir;
    if (wi < 0 || wi >= lineLen) return;
    if (!selChord) { setSel({ ...sel, wi }); return; }
    const next = moveChord(sections, sel, { ...sel, wi }, fallback);
    if (next) { commit(next); setSel({ ...sel, wi }); }
  }, [sel, selChord, sections, commit, fallback]);

  /* پایان ویرایش خط با کلیک بیرون: متن ثبت می‌شود، خط خالی حذف. */
  const commitLineEdit = useCallback(() => {
    if (suppressBlurRef.current) { suppressBlurRef.current = false; return; }
    if (!editing) return;
    const next = flushDraft();
    setEditing(null);
    if (next !== sections) commit(next);
  }, [editing, flushDraft, sections, commit]);

  const startLineEdit = (pos: LinePos, words: string[], caret: number, wi: number) => {
    if (!canEditText) { setSel({ ...pos, wi }); return; }
    suppressBlurRef.current = false;
    draftPastRef.current = []; draftFutureRef.current = []; lastSnapRef.current = 0;
    pendingCaretRef.current = caret;
    setChordEdit(null);
    setSel({ ...pos, wi });
    setDraft(words.join(" "));
    setEditWords(words.length ? words : [""]);
    setEditing(pos);
  };

  /* فوکوس و جای نشانگر وقتی ویرایش خطی شروع یا به خط دیگری می‌رود */
  useEffect(() => {
    if (!editing) return;
    const el = lineInputRef.current;
    if (!el) return;
    el.focus();
    const spans = el.querySelectorAll<HTMLElement>("[data-edit-word]");
    let c = pendingCaretRef.current ?? draft.length;
    pendingCaretRef.current = null;
    let placed = false;
    spans.forEach((span) => {
      if (placed) return;
      const len = span.textContent?.length ?? 0;
      if (c <= len) {
        const node = span.firstChild;
        const range = document.createRange();
        if (node) range.setStart(node, Math.min(c, node.textContent?.length ?? 0));
        else range.setStart(span, 0);
        range.collapse(true);
        const selObj = window.getSelection();
        selObj?.removeAllRanges(); selObj?.addRange(range);
        placed = true;
      } else c -= len + 1;
    });
    if (!placed && spans.length) {
      const span = spans[spans.length - 1];
      const range = document.createRange();
      range.selectNodeContents(span); range.collapse(false);
      const selObj = window.getSelection();
      selObj?.removeAllRanges(); selObj?.addRange(range);
    }
    const timer = setTimeout(() => { suppressBlurRef.current = false; }, 60);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing, editEpoch]);

  /* Alt+C وسط تایپ متن: ویرایش آکورد درجا بالای همان کلمه.
     Ctrl+K عمداً نیست؛ مال خود مرورگر است و سرچ باز می‌کند. */
  const caretWordIndex = useCallback(() => {
    const words = splitWords(draft);
    const el = lineInputRef.current;
    const selObj = window.getSelection();
    let caret = draft.length;
    if (el && selObj?.rangeCount) {
      const range = selObj.getRangeAt(0);
      let acc = 0;
      for (const span of el.querySelectorAll<HTMLElement>("[data-edit-word]")) {
        if (span.contains(range.startContainer)) {
          const pre = document.createRange();
          pre.selectNodeContents(span); pre.setEnd(range.startContainer, range.startOffset);
          caret = acc + pre.toString().length; break;
        }
        acc += (span.textContent?.length ?? 0) + 1;
      }
    }
    caretBeforeChordRef.current = caret;
    let wi = 0, acc = 0;
    for (let i = 0; i < words.length; i++) {
      wi = i;
      if (caret <= acc + words[i].length) break;
      acc += words[i].length + 1;
    }
    return wi;
  }, [draft]);
  const startInlineChord = useCallback((pos: Pos) => {
    if (!posValid(sections, pos)) return;
    const base = editing && editing.s===pos.s && editing.l===pos.l ? remapModel(parseLine(sections[pos.s]?.lines[pos.l] ?? []), splitWords(draft)) : parseLine(sections[pos.s]?.lines[pos.l] ?? []);
    /* فوکوس اینپوت آکورد نباید ویرایش خط را ببندد؛ بعد از ثبت
       نشانگر به همان جای تایپ برمی‌گردد */
    if (editing) suppressBlurRef.current = true;
    if (!editing || editing.s !== pos.s || editing.l !== pos.l) caretBeforeChordRef.current = null;
    inlineDoneRef.current = false;
    setSel(pos); setChordDraft(base.chords.get(pos.wi)?.chord ?? ""); setChordEdit(pos);
    window.setTimeout(() => { inlineChordRef.current?.focus(); inlineChordRef.current?.select(); }, 40);
  }, [editing, sections, draft]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const inInput = t?.tagName === "INPUT" || t?.tagName === "TEXTAREA" || t?.tagName === "SELECT";
      if (isAltChord(e)) {
        if (chordEdit || inInput) return;
        e.preventDefault();
        if (editing) startInlineChord({ ...editing, wi: caretWordIndex() });
        else if (sel) startInlineChord(sel);
        else {
          const s0 = sections.findIndex((sec) => sec.lines.some((line) => parseLine(line).words.length));
          if (s0 >= 0) {
            const l0 = sections[s0].lines.findIndex((line) => parseLine(line).words.length);
            startInlineChord({ s: s0, l: l0, wi: 0 });
          }
        }
        return;
      }
      /* Ctrl+بالا/پایین: مستقیم ویرایش آکورد همان کلمه (Bm یا + بالای متن) */
      if ((e.ctrlKey || e.metaKey) && (e.code === "ArrowUp" || e.code === "ArrowDown" || e.key === "ArrowUp" || e.key === "ArrowDown")) {
        if (chordEdit) return;
        e.preventDefault(); e.stopPropagation();
        setSelRow("chord");
        if (editing) startInlineChord({ ...editing, wi: caretWordIndex() });
        else if (sel) startInlineChord(sel);
        else {
          const s0 = sections.findIndex((sec) => sec.lines.some((line) => parseLine(line).words.length));
          if (s0 >= 0) { const l0 = sections[s0].lines.findIndex((line) => parseLine(line).words.length);
            startInlineChord({ s: s0, l: l0, wi: 0 }); }
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyS", "s")) { e.preventDefault(); submit(); return; }
      /* وسط تایپ خط یا اینپوت‌ها هیچ کلیدی مال برگه نیست: قبلاً
         بک‌اسپیس/جهت‌نما همین‌جا آکورد را پاک/جابه‌جا می‌کرد و
         Ctrl+Z هم دوبار پردازش می‌شد و گیر می‌کرد */
      if (editing || chordEdit || inInput || t?.isContentEditable) return;
      if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyZ", "z")) { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
      if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyY", "y")) { e.preventDefault(); redo(); return; }
      if (e.key === "Escape") { sel ? setSel(null) : requestClose(); return; }
      if (e.key.startsWith("Arrow")) {
        e.preventDefault(); e.stopPropagation();
        if (!sel) {
          const s0 = sections.findIndex((sec) => sec.lines.some((line) => parseLine(line).words.length));
          if (s0 >= 0) { const l0 = sections[s0].lines.findIndex((line) => parseLine(line).words.length);
            setSel({ s: s0, l: l0, wi: 0 }); setSelRow("text"); }
          return;
        }
        const lineAt = (dir: 1 | -1): LinePos | null => {
          let s = sel.s, l = sel.l;
          for (;;) {
            l += dir;
            if (l < 0) { s--; if (s < 0) return null; l = sections[s].lines.length - 1; continue; }
            if (l >= sections[s].lines.length) { s++; if (s >= sections.length) return null; l = 0; continue; }
            if (parseLine(sections[s].lines[l]).words.length) return { s, l };
          }
        };
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          /* بالا/پایین: اول بین ردیف آکورد و متن همان کلمه، بعد مصرع بعد/قبل */
          if (e.key === "ArrowUp" && selRow === "text") { setSelRow("chord"); return; }
          if (e.key === "ArrowDown" && selRow === "chord") { setSelRow("text"); return; }
          const t = lineAt(e.key === "ArrowDown" ? 1 : -1);
          if (t) { const len = parseLine(sections[t.s].lines[t.l]).words.length;
            setSel({ ...t, wi: Math.min(sel.wi, Math.max(len - 1, 0)) }); }
          return;
        }
        /* چپ/راست روی کلمه‌ها حرکت می‌کند (RTL: چپ=کلمه بعد)؛
           با Alt خود آکورد جابه‌جا می‌شود */
        const dir = (e.key === "ArrowLeft") === !en ? 1 : -1;
        if (e.altKey) { nudge(dir as 1 | -1); return; }
        const len = parseLine(sections[sel.s].lines[sel.l]).words.length;
        const wi = sel.wi + dir;
        if (wi >= 0 && wi < len) setSel({ ...sel, wi });
        else { const t = lineAt(dir as 1 | -1);
          if (t) { const tl = parseLine(sections[t.s].lines[t.l]).words.length;
            setSel({ ...t, wi: dir === 1 ? 0 : Math.max(tl - 1, 0) }); } }
        return;
      }
      if (e.key === "Enter" && sel && selRow === "chord") { e.preventDefault(); startInlineChord(sel); return; }
      else if ((e.key === "Delete" || e.key === "Backspace") && sel && selChord && posValid(sections, sel)) {
        e.preventDefault();
        edit((d) => { const m = parseLine(d[sel.s].lines[sel.l]); m.chords.delete(sel.wi);
          d[sel.s].lines[sel.l] = buildLine(m, fallback); });
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [undo, redo, submit, nudge, sel, selRow, selChord, edit, en, fallback, requestClose, editing, chordEdit, sections, startInlineChord, caretWordIndex]);

  /* تولبار شناور مثل مینی‌پلیر: جای قبلی یادش می‌ماند، با درگ
     عمودی جابه‌جا و بالا یا پایین می‌نشیند. */
  useEffect(() => {
    try { if (window.localStorage.getItem(BAR_DOCK_KEY) === "top") setDock("top"); } catch {}
    const measure = () => { setVh(window.visualViewport?.height ?? window.innerHeight); if (barRef.current) setBarH(barRef.current.offsetHeight || 48); };
    measure();
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("scroll", measure);
    return () => { window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("scroll", measure); };
  }, [sel]);
  const dockTop = dock === "top" ? 12 : Math.max(12, vh - barH - 16);
  const clampBarTop = (y: number) => Math.min(Math.max(y, 12), Math.max(12, vh - barH - 16));
  const barPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button,input")) return;
    barDragRef.current = { startClientY: e.clientY, startTop: dragY ?? dockTop, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const barPointerMove = (e: React.PointerEvent) => {
    const d = barDragRef.current;
    if (!d) return;
    const dy = e.clientY - d.startClientY;
    if (Math.abs(dy) > 6) d.moved = true;
    if (d.moved) setDragY(clampBarTop(d.startTop + dy));
  };
  const barPointerUp = () => {
    const d = barDragRef.current;
    barDragRef.current = null;
    if (!d || !d.moved) { setDragY(null); return; }
    const mid = (dragY ?? dockTop) + barH / 2;
    const next: "top" | "bottom" = mid > vh / 2 ? "bottom" : "top";
    setDock(next);
    try { window.localStorage.setItem(BAR_DOCK_KEY, next); } catch {}
    setDragY(null);
  };

  /* مقصد درگ = نزدیک‌ترین کلمه به اشاره‌گر، نه فقط کلمه‌ای که
     دقیقاً زیر آن است؛ کلمه کوتاه «تو» هم راحت گرفته می‌شود. */
  const targetAt = useCallback((x: number, y: number): Pos | null => {
    const els = rootRef.current?.querySelectorAll<HTMLElement>("[data-drop]");
    if (!els) return null;
    let best: Pos | null = null; let bestScore = Infinity;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dy = Math.abs(y - cy);
      if (dy > 44) return;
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
      if (!active) { setSel(src); setSelRow("chord"); return; }
      const dst = targetAt(ev.clientX, ev.clientY);
      if (dst && !samePos(src, dst)) {
        /* وسط ویرایش خط، اول متن ثبت می‌شود تا لنگرها گم نشوند */
        const base = flushDraft();
        const next = moveChord(base, src, dst, fallback);
        if (next) {
          if (editing) { suppressBlurRef.current = true; setEditing(null); }
          commit(next); setSel(dst); return;
        }
      }
      setSel(src);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const beginTransient = () => { if (!transientBaseRef.current) transientBaseRef.current = sections; };
  const endTransient = () => {
    const base = transientBaseRef.current; transientBaseRef.current = null;
    if (base && JSON.stringify(base) !== JSON.stringify(sections)) {
      setPast((p) => [...p.slice(-49), base]); setFuture([]);
    }
  };
  const setChordAt = (fn: (m: LineModel) => void, transient = false) => {
    if (!posValid(sections, sel)) return;
    /* وسط ویرایش خط اول متن ثبت می‌شود تا آکورد دستی روی همان
       کلمه‌ای بنشیند که کاربر می‌بیند، نه متن قدیمی */
    const base = flushDraft();
    const d = structuredClone(base);
    const line = d[sel.s]?.lines[sel.l];
    if (!line) return;
    const m = parseLine(line); fn(m);
    d[sel.s].lines[sel.l] = buildLine(m, fallback);
    if (transient) { setSections(d); setSaved(false); } else commit(d);
    if (editing && editing.s === sel.s && editing.l === sel.l) {
      setDraft(m.words.join(" ")); setEditWords(m.words.length ? m.words : [""]);
    }
  };
  const finishInlineChord = (apply: boolean, moveDir: 0 | 1 | -1 = 0) => {
    /* Enter/Esc بعدش blur هم می‌آید؛ بدون این گارد Esc لغو نمی‌کرد
       و Enter دوبار ثبت می‌کرد */
    if (inlineDoneRef.current) return;
    inlineDoneRef.current = true;
    const pos = chordEdit; setChordEdit(null);
    if (apply && pos && posValid(sections, pos)) { const v = normalizeChord(chordDraft);
      setSel(pos);
      const base = flushDraft(); const d = structuredClone(base); const line=d[pos.s]?.lines[pos.l];
      if (line) { const m=parseLine(line); if(v) m.chords.set(pos.wi,{chord:v,one:m.chords.get(pos.wi)?.one}); else m.chords.delete(pos.wi);
        d[pos.s].lines[pos.l]=buildLine(m,fallback); commit(d); setSaved(false); }
    }
    if (moveDir && pos) {
      /* Tab: ثبت و پرش به کلمه بعدی/قبلی برای ورود سریع آکوردها */
      const words = parseLine(sections[pos.s]?.lines[pos.l] ?? []).words;
      let next: Pos | null = null;
      if (pos.wi + moveDir >= 0 && pos.wi + moveDir < words.length) next = { ...pos, wi: pos.wi + moveDir };
      else if (moveDir === 1 && sections[pos.s]?.lines[pos.l + 1]) next = { s: pos.s, l: pos.l + 1, wi: 0 };
      else if (moveDir === -1 && pos.l > 0) next = { s: pos.s, l: pos.l - 1, wi: Math.max(parseLine(sections[pos.s].lines[pos.l - 1]).words.length - 1, 0) };
      if (next) { window.setTimeout(() => startInlineChord(next as Pos), 30); return; }
    }
    if (editing) {
      pendingCaretRef.current = caretBeforeChordRef.current ?? draft.length;
      setEditEpoch((n) => n + 1); /* فوکوس و نشانگر برگردد به تایپ */
    }
  };
  const focusChordInput = () => {
    window.setTimeout(() => { chordInputRef.current?.focus(); chordInputRef.current?.select(); }, 60);
  };

  /* بک‌اسپیس اول خط: خط به خط قبلی می‌چسبد و نشانگر همان‌جا
     می‌ایستد تا پاک کردن در خط قبلی ادامه پیدا کند. خط خالی
     فقط حذف می‌شود و نشانگر آخر خط قبلی می‌رود. */
  const mergeWithPrev = () => {
    if (!editing) return;
    const base = flushDraft();
    const empty = !splitWords(draft).length;
    let prev: LinePos | null = null;
    if (editing.l > 0) prev = { s: editing.s, l: editing.l - 1 };
    else if (editing.s > 0 && base[editing.s - 1].lines.length)
      prev = { s: editing.s - 1, l: base[editing.s - 1].lines.length - 1 };
    if (!prev) {
      /* خط خالی اول برگه هم با بک‌اسپیس پاک می‌شود */
      if (empty) { suppressBlurRef.current = true; commit(base); setEditing(null); }
      return;
    }
    const prevModel = parseLine(base[prev.s].lines[prev.l]);
    const prevText = prevModel.words.join(" ");
    suppressBlurRef.current = true;
    if (empty) {
      commit(base);
      pendingCaretRef.current = prevText.length;
      setDraft(prevText); setEditWords(prevModel.words.length?prevModel.words:[""]);
      setSel({ ...prev, wi: Math.max(prevModel.words.length - 1, 0) });
      setEditing(prev);
      return;
    }
    const curModel = parseLine(base[editing.s].lines[editing.l]);
    const merged: LineModel = {
      words: [...prevModel.words, ...curModel.words],
      chords: new Map(prevModel.chords),
      times: new Map(prevModel.times),
      carryChord: prevModel.carryChord,
    };
    curModel.chords.forEach((ev, i) => merged.chords.set(i + prevModel.words.length, ev));
    curModel.times.forEach((t, i) => merged.times.set(i + prevModel.words.length, t));
    const d = structuredClone(base);
    d[prev.s].lines[prev.l] = buildLine(merged, fallback);
    d[editing.s].lines.splice(editing.l, 1);
    if (editing.s !== prev.s && !d[editing.s].lines.length) d.splice(editing.s, 1);
    commit(d);
    pendingCaretRef.current = prevText.length;
    setDraft(merged.words.join(" ")); setEditWords(merged.words.length?merged.words:[""]);
    setSel({ ...prev, wi: Math.max(prevModel.words.length - 1, 0) });
    setEditing(prev);
  };

  /* Delete آخر خط: خط بعدی به این خط می‌چسبد، مثل چت. */
  const mergeWithNext = () => {
    if (!editing) return;
    const base = flushDraft();
    const empty = !splitWords(draft).length;
    if (empty) {
      const nextLine = base[editing.s]?.lines[editing.l];
      if (!nextLine) { suppressBlurRef.current = true; commit(base); setEditing(null); return; }
      const nextText = parseLine(nextLine).words.join(" ");
      suppressBlurRef.current = true;
      commit(base);
      pendingCaretRef.current = 0;
      setDraft(nextText); setEditWords(splitWords(nextText).length?splitWords(nextText):[""]);
      setSel({ ...editing, wi: 0 });
      setEditing({ ...editing });
      return;
    }
    let next: LinePos | null = null;
    if (editing.l + 1 < base[editing.s].lines.length) next = { s: editing.s, l: editing.l + 1 };
    else if (editing.s + 1 < base.length && base[editing.s + 1].lines.length) next = { s: editing.s + 1, l: 0 };
    if (!next) return;
    const curModel = parseLine(base[editing.s].lines[editing.l]);
    const nextModel = parseLine(base[next.s].lines[next.l]);
    const merged: LineModel = {
      words: [...curModel.words, ...nextModel.words],
      chords: new Map(curModel.chords),
      times: new Map(curModel.times),
      carryChord: curModel.carryChord,
    };
    nextModel.chords.forEach((ev, i) => merged.chords.set(i + curModel.words.length, ev));
    nextModel.times.forEach((t, i) => merged.times.set(i + curModel.words.length, t));
    const d = structuredClone(base);
    d[editing.s].lines[editing.l] = buildLine(merged, fallback);
    d[next.s].lines.splice(next.l, 1);
    if (next.s !== editing.s && !d[next.s].lines.length) d.splice(next.s, 1);
    suppressBlurRef.current = true;
    commit(d);
    pendingCaretRef.current = curModel.words.join(" ").length;
    setDraft(merged.words.join(" ")); setEditWords(merged.words.length?merged.words:[""]);
    setEditing({ ...editing });
  };

  /* Enter: خط از جای نشانگر دوتا می‌شود و آکوردهای نیمه دوم
     همراهش می‌روند. */
  const splitLineAt = (caret: number) => {
    if (!editing) return;
    if (!splitWords(draft).length) {
      const d = structuredClone(sections);
      d[editing.s].lines.splice(editing.l + 1, 0, []);
      suppressBlurRef.current = true;
      commit(d);
      pendingCaretRef.current = 0;
      setDraft(""); setEditWords([""]);
      setSel({ s: editing.s, l: editing.l + 1, wi: 0 });
      setEditing({ s: editing.s, l: editing.l + 1 });
      return;
    }
    const base = flushDraft();
    const leftText = draft.slice(0, caret).trim();
    const rightText = draft.slice(caret).trim();
    const leftWords = splitWords(leftText);
    const rightWords = splitWords(rightText);
    const curModel = parseLine(base[editing.s]?.lines[editing.l] ?? []);
    const left: LineModel = { words: leftWords, chords: new Map(), times: new Map(), carryChord: curModel.carryChord };
    const right: LineModel = { words: rightWords, chords: new Map(), times: new Map() };
    curModel.chords.forEach((ev, i) => {
      if (i < leftWords.length) left.chords.set(i, ev);
      else right.chords.set(i - leftWords.length, ev);
    });
    curModel.times.forEach((t, i) => {
      if (i < leftWords.length) left.times.set(i, t);
      else right.times.set(i - leftWords.length, t);
    });
    const d = structuredClone(base);
    if (!d[editing.s].lines[editing.l] && !leftWords.length && !rightWords.length) return;
    d[editing.s].lines[editing.l] = buildLine(left, fallback);
    d[editing.s].lines.splice(editing.l + 1, 0, buildLine(right, fallback));
    suppressBlurRef.current = true;
    commit(d);
    pendingCaretRef.current = 0;
    setDraft(rightText); setEditWords(rightWords.length?rightWords:[""]);
    setSel({ s: editing.s, l: editing.l + 1, wi: 0 });
    setEditing({ s: editing.s, l: editing.l + 1 });
  };

  /* جای نشانگر در متن خط (بدون برچسب آکوردها) */
  const caretOffset = (): { caret: number; collapsed: boolean } => {
    const el = lineInputRef.current;
    const selObj = window.getSelection();
    if (!el || !selObj?.rangeCount) return { caret: draft.length, collapsed: true };
    const range = selObj.getRangeAt(0);
    const spans = [...el.querySelectorAll<HTMLElement>("[data-edit-word]")];
    let caret = 0;
    for (const span of spans) {
      if (span.contains(range.startContainer)) {
        const pre = document.createRange();
        pre.selectNodeContents(span);
        pre.setEnd(range.startContainer, range.startOffset);
        return { caret: caret + pre.toString().length, collapsed: range.collapsed };
      }
      caret += (span.textContent?.length ?? 0) + 1;
    }
    return { caret: Math.max(caret - 1, 0), collapsed: range.collapsed };
  };
  const readDraftFromDom = () => {
    const el = lineInputRef.current;
    if (!el) return;
    const words = [...el.querySelectorAll<HTMLElement>("[data-edit-word]")]
      .map((span) => span.textContent ?? "");
    setDraft(words.join(" "));
  };

  /* عکس متن پیش از هر دسته تایپ؛ Ctrl+Z وسط نوشتن همین را برمی‌گرداند */
  const snapDraft = (force = false) => {
    const now = Date.now();
    if (!force && now - lastSnapRef.current < 700) return;
    lastSnapRef.current = now;
    const top = draftPastRef.current[draftPastRef.current.length - 1];
    if (top && top.text === draft) return;
    draftPastRef.current = [...draftPastRef.current.slice(-99), { text: draft, caret: caretOffset().caret }];
    draftFutureRef.current = [];
  };
  const restoreDraft = (snap: { text: string; caret: number }) => {
    pendingCaretRef.current = snap.caret;
    setDraft(snap.text);
    setEditWords(splitWords(snap.text).length ? splitWords(snap.text) : [""]);
    setEditEpoch((n) => n + 1); /* بازسازی DOM تا متن برگشتی دیده شود */
  };
  const draftUndo = (): boolean => {
    const prev = draftPastRef.current[draftPastRef.current.length - 1];
    if (!prev) return false;
    draftPastRef.current = draftPastRef.current.slice(0, -1);
    draftFutureRef.current = [{ text: draft, caret: caretOffset().caret }, ...draftFutureRef.current];
    lastSnapRef.current = 0;
    restoreDraft(prev);
    return true;
  };
  const draftRedo = (): boolean => {
    const next = draftFutureRef.current[0];
    if (!next) return false;
    draftFutureRef.current = draftFutureRef.current.slice(1);
    draftPastRef.current = [...draftPastRef.current, { text: draft, caret: caretOffset().caret }];
    lastSnapRef.current = 0;
    restoreDraft(next);
    return true;
  };

  /* Ctrl+Z نباید گیر کند: اول تایپ، بعد خود خط، بعد کل برگه */
  const undoAction = () => {
    if (editing) {
      if (draftUndo()) return;
      const original = parseLine(sections[editing.s]?.lines[editing.l] ?? []).words.join(" ");
      if (draft.trim() !== original) {
        draftFutureRef.current = [{ text: draft, caret: caretOffset().caret }, ...draftFutureRef.current];
        restoreDraft({ text: original, caret: Math.min(caretOffset().caret, original.length) });
        return;
      }
      suppressBlurRef.current = true; setEditing(null);
    }
    undo();
  };
  const redoAction = () => {
    if (editing) {
      if (draftRedo()) return;
      suppressBlurRef.current = true; setEditing(null);
    }
    redo();
  };

  const lineKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const { caret, collapsed } = caretOffset();
    /* هیچ کلید تایپ به هندلر سراسری برگه نمی‌رسد */
    e.stopPropagation();
    if (isAltChord(e)) {
      e.preventDefault();
      if (editing) startInlineChord({ ...editing, wi: caretWordIndex() });
      return;
    }
    if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyS", "s")) {
      e.preventDefault(); submit(); return;
    }
    if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyZ", "z")) {
      e.preventDefault();
      if (e.shiftKey) redoAction(); else undoAction();
    } else if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyY", "y")) {
      e.preventDefault();
      redoAction();
    } else if ((e.ctrlKey || e.metaKey) && isKey(e, "KeyA", "a")) {
      e.preventDefault();
      const spans = el.querySelectorAll<HTMLElement>("[data-edit-word]");
      if (spans.length) {
        const range = document.createRange();
        range.setStart(spans[0], 0);
        range.setEnd(spans[spans.length - 1], spans[spans.length - 1].childNodes.length);
        const selObj = window.getSelection();
        selObj?.removeAllRanges(); selObj?.addRange(range);
      }
    } else if ((e.key === "Backspace" || e.key === "Delete") && !collapsed) {
      /* حذف انتخاب چندکلمه‌ای/کل خط: مرورگر روی ستون‌های فلکس
         و برچسب‌های غیرقابل‌ویرایش گیر می‌کند، دستی پاک می‌کنیم */
      const selObj = window.getSelection();
      if (selObj?.rangeCount) {
        e.preventDefault();
        snapDraft(true);
        const range = selObj.getRangeAt(0);
        const spans = [...el.querySelectorAll<HTMLElement>("[data-edit-word]")];
        let firstHit: { span: HTMLElement; offset: number } | null = null;
        spans.forEach((span) => {
          if (!range.intersectsNode(span)) return;
          const text = span.textContent ?? "";
          let from = 0, to = text.length;
          if (span.contains(range.startContainer)) {
            const pre = document.createRange();
            pre.selectNodeContents(span); pre.setEnd(range.startContainer, range.startOffset);
            from = pre.toString().length;
          }
          if (span.contains(range.endContainer)) {
            const pre = document.createRange();
            pre.selectNodeContents(span); pre.setEnd(range.endContainer, range.endOffset);
            to = pre.toString().length;
          }
          if (!firstHit) firstHit = { span, offset: from };
          span.textContent = text.slice(0, from) + text.slice(to);
        });
        readDraftFromDom();
        if (firstHit) {
          const { span, offset } = firstHit as { span: HTMLElement; offset: number };
          const r = document.createRange();
          if (span.firstChild) r.setStart(span.firstChild, Math.min(offset, span.textContent?.length ?? 0));
          else r.setStart(span, 0);
          r.collapse(true);
          selObj.removeAllRanges(); selObj.addRange(r);
        }
      }
    } else if (!e.ctrlKey && !e.metaKey && (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete")) {
      snapDraft(e.key === " ");
    }
    if (e.key === "Escape") {
      e.preventDefault();
      suppressBlurRef.current = true;
      setEditing(null);
      el.blur();
    } else if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      splitLineAt(caret);
    } else if (e.key === "Backspace" && collapsed && caret === 0) {
      e.preventDefault();
      mergeWithPrev();
    } else if (e.key === "Delete" && collapsed && caret >= draft.length) {
      e.preventDefault();
      mergeWithNext();
    }
  };

  /* انتخاب تولبار با نشانگر حرکت می‌کند تا آکورد همان کلمه را نشان دهد */
  const syncSelFromCaret = () => {
    if (!editing) return;
    const selObj = window.getSelection();
    const node = selObj?.anchorNode;
    const span = node instanceof Element ? node.closest("[data-edit-word]") : node?.parentElement?.closest("[data-edit-word]");
    if (!span) return;
    const wi = Number((span as HTMLElement).dataset.editWord);
    if (Number.isNaN(wi)) return;
    setSel((prev) => (prev && prev.s === editing.s && prev.l === editing.l && prev.wi === wi ? prev : { ...editing, wi }));
  };

  /* جابه‌جایی مصرع بالا/پایین بدون دست خوردن متن و زمان‌هایش */
  const moveLine = (pos: LinePos, dir: 1 | -1) => {
    if (editing) return;
    const d = structuredClone(sections);
    let target: LinePos | null = null;
    if (d[pos.s].lines[pos.l + dir]) target = { s: pos.s, l: pos.l + dir };
    else if (dir === -1 && pos.s > 0 && d[pos.s - 1].lines.length) target = { s: pos.s - 1, l: d[pos.s - 1].lines.length - 1 };
    else if (dir === 1 && pos.s + 1 < d.length && d[pos.s + 1].lines.length) target = { s: pos.s + 1, l: 0 };
    if (!target) return;
    const line = d[pos.s].lines[pos.l];
    d[pos.s].lines[pos.l] = d[target.s].lines[target.l];
    d[target.s].lines[target.l] = line;
    commit(d);
    setSel((prev) => prev && prev.s === pos.s && prev.l === pos.l ? { ...target, wi: prev.wi } : prev);
  };

  const chordButton = (pos: Pos, ev: ChordEv) => {
    const isSel = samePos(sel, pos);
    return (
      <button type="button" dir="ltr" aria-pressed={isSel} contentEditable={false} data-chord-label
        aria-label={`${ev.chord} — ${tx(en, "بکش تا جابه‌جا شود", "drag to move")}`}
        title={tx(en, "بکش تا روی کلمه دیگری بنشیند", "Drag onto another word")}
        onPointerDown={(e) => startDrag(e, pos, `${ev.chord}${ev.one ? "-" : ""}`)}
        onDoubleClick={() => startInlineChord(pos)}
        className={`chord-latin pointer-events-auto h-6 cursor-grab touch-none select-none whitespace-nowrap text-[1.06em] font-black leading-6 tracking-wide transition active:cursor-grabbing ${
          isSel && selRow === "chord" ? "text-cyan-300 underline decoration-cyan-300 decoration-2 underline-offset-4" : "text-primary/70 hover:text-primary"}`}>
        {ev.chord}{ev.one ? "-" : ""}
      </button>
    );
  };

  return createPortal(
    <>
    <div ref={rootRef} className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 backdrop-blur-sm" role="dialog" aria-modal="true"
      aria-label={tx(en, "ویرایش برگه آکورد", "Edit chord sheet")}>
      <div className={`mx-auto my-6 w-[min(96vw,56rem)] px-2 pt-2 text-white transition-[padding] duration-300 sm:my-10 ${dock === "top" ? "pb-10 pt-16" : "pb-32"}`}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="font-fantasy text-3xl">{tx(en, "ویرایش برگه", "Edit sheet")}</h2>
          <span className="text-sm text-white/60">{song.artist} / {song.title}</span>
          {(dirty || draftDirty) && <span className="flex items-center gap-1 text-xs font-bold text-amber-300"><i className="h-1.5 w-1.5 rounded-full bg-amber-300" />{tx(en, "ذخیره نشده", "Unsaved")}</span>}
          <button onClick={requestClose} className="ms-auto flex items-center gap-1 text-sm font-bold text-white/70 transition hover:text-primary">
            <X className="h-4 w-4" />{tx(en, "بستن", "Close")}
          </button>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm leading-7 text-white/60">
          <Pencil className="h-4 w-4 shrink-0 text-primary" />
          {canEditText
            ? tx(en, "روی هر خط بزن تا مثل چت ویرایش شود؛ Ctrl+Z تایپ را برمی‌گرداند و بک‌اسپیس خط خالی را پاک می‌کند. وسط تایپ Alt+C یا Ctrl+بالا/پایین بزن تا آکورد درجا بالای همان کلمه ویرایش شود؛ بالای هر کلمه هم می‌توانی بزنی، یا آکورد را بکش و روی کلمه درست رها کن.",
                     "Tap any line to edit it like a chat; Ctrl+Z undoes typing and Backspace deletes an empty line. Press Alt+C or Ctrl+Up/Down while typing to edit the chord inline above the word, tap above a word, or drag a chord onto the right word.")
            : tx(en, "متن آهنگ قفل است تا دنبال‌کننده همگام به هم نریزد؛ فقط آکوردها را جابه‌جا یا با Alt+C دستی بنویس و مصرع را با ↑↓ بالا و پایین ببر.",
                     "Lyrics are locked so synced playback stays intact; move chords, type them with Alt+C, and use ↑↓ to move a line.")}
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
                  {canEditText ? (
                    <input value={sec.label} aria-label={tx(en, "اسم بخش", "Section name")}
                      onFocus={beginTransient} onBlur={endTransient}
                      onChange={(e) => { const d = structuredClone(sections); d[si].label = e.target.value; setSections(d); setSaved(false); }}
                      className="w-24 bg-transparent text-center outline-none transition focus:text-primary" />
                  ) : <span className="w-24 text-center">{sec.label}</span>}
                  <i className="h-1.5 w-1.5 rotate-45 bg-primary/70" />
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/35 to-primary/5" />
              </div>
              {sec.lines.map((line, li) => {
                const m = parseLine(line);
                const isEditingLine = !!editing && editing.s === si && editing.l === li;
                /* فونت و چیدمان از متن ذخیره‌شده حساب می‌شود، نه پیش‌نویس:
                   کلیک ویرایش و رها کردن هیچ جابه‌جایی‌ای نمی‌سازد */
                const rowChars = m.words.join(" ").length + 1;
                const rowFont = `min(18px, ${(94 / Math.max(rowChars * 0.52, 1)).toFixed(2)}vw)`;
                const column = (w: string, wi: number, editingWord: boolean) => {
                  const ev = m.chords.get(wi);
                  const pos = { s: si, l: li, wi };
                  const isSel = samePos(sel, pos);
                  const isTarget = !!drag && samePos(drag.target, pos);
                  return (
                    <span key={wi} data-drop={`${si},${li},${wi}`}
                      className="relative inline-flex min-w-0 flex-col items-start px-0.5">
                      {samePos(chordEdit, pos) ? (
                        <input ref={inlineChordRef} value={chordDraft} dir="ltr" contentEditable={false}
                          placeholder={fallback} aria-label={tx(en,"آکورد بالای کلمه","Chord above word")}
                          onChange={(e)=>setChordDraft(e.target.value.replace(/\s+/g,""))}
                          onKeyDown={(e)=>{ e.stopPropagation(); if(e.key==="Enter"){e.preventDefault();finishInlineChord(true);} else if(e.key==="Tab"){e.preventDefault();finishInlineChord(true, e.shiftKey ? -1 : 1);} else if(e.key==="Escape"){e.preventDefault();finishInlineChord(false);} }}
                          onBlur={()=>finishInlineChord(true)}
                          style={{ width: `${Math.max(4, chordDraft.length + 2)}ch` }}
                          className={`chord-latin h-6 rounded-full bg-black/70 px-2 text-center text-[1.06em] font-black leading-6 outline-none ring-1 ${isValidChord(chordDraft) ? "text-primary ring-primary/70" : "text-red-400 ring-red-400/80"}`} />
                      ) : ev ? chordButton(pos, ev) : (
                        <button type="button" contentEditable={false}
                          aria-label={tx(en, "آکورد دستی بنویس", "Type a chord")}
                          title={tx(en, "بزن و آکورد را دستی بنویس (Alt+C)", "Tap and type the chord (Alt+C)")}
                          onClick={() => startInlineChord(pos)}
                          className={`h-6 select-none whitespace-nowrap text-[1.06em] font-black leading-6 transition ${isSel && selRow === "chord" ? "text-cyan-300 underline decoration-cyan-300 decoration-2 underline-offset-4" : isSel ? "text-primary/70" : "text-white/0 hover:text-primary/60"}`}>
                          +
                        </button>
                      )}
                      {isTarget && drag && !ev && (
                        <span dir="ltr" aria-hidden
                          className="chord-latin pointer-events-none absolute right-0.5 top-0 whitespace-nowrap text-[1.06em] font-black leading-6 tracking-wide text-primary/50">
                          {drag.label}
                        </span>
                      )}
                      {editingWord ? (
                        <span data-edit-word={wi} suppressContentEditableWarning
                          className={`min-w-[0.5em] whitespace-nowrap text-[1em] font-medium leading-7 ${isSel && selRow === "text" ? "text-cyan-300" : "text-white/90"}`}>
                          {w}
                        </span>
                      ) : (
                        <button type="button"
                          onClick={(e) => {
                            const r = e.currentTarget.getBoundingClientRect();
                            const ratio = r.width ? (e.clientX - r.left) / r.width : 0.5;
                            const inWord = Math.round((1 - ratio) * w.length);
                            const prefix = m.words.slice(0, wi).join(" ").length + (wi ? 1 : 0);
                            startLineEdit({ s: si, l: li }, m.words, prefix + inWord, wi);
                          }}
                          title={canEditText ? tx(en, "بزن تا این خط ویرایش شود", "Tap to edit this line") : tx(en, "متن قفل است؛ فقط آکورد", "Lyrics locked; chords only")}
                          className={`whitespace-nowrap text-[1em] font-medium leading-7 transition ${
                            isTarget
                              ? "rounded bg-primary/30 text-white underline decoration-primary decoration-2 underline-offset-4"
                              : isSel && selRow === "text"
                                ? "text-cyan-300 underline decoration-cyan-300 decoration-2 underline-offset-4"
                                : "text-white/90 hover:text-white"}`}>
                          {w}
                        </button>
                      )}
                    </span>
                  );
                };
                if (isEditingLine) {
                  return (
                    <div key={`${li}-${editEpoch}`} ref={lineInputRef} contentEditable suppressContentEditableWarning
                      role="textbox" aria-label={tx(en, "ویرایش خط", "Edit line")}
                      style={{ fontSize: rowFont, outline: "none", boxShadow: "none" }}
                      onBeforeInput={(e) => {
                        const t = (e.nativeEvent as InputEvent).inputType ?? "";
                        if (t.startsWith("insert") || t.startsWith("delete")) snapDraft(/\s/.test((e.nativeEvent as InputEvent).data ?? ""));
                      }}
                      onInput={() => { readDraftFromDom(); syncSelFromCaret(); }}
                      onKeyDown={lineKeyDown}
                      onKeyUp={syncSelFromCaret}
                      onClick={syncSelFromCaret}
                      onBlur={commitLineEdit}
                      onPaste={(e) => { e.preventDefault();
                        document.execCommand("insertText", false, e.clipboardData.getData("text/plain").replace(/\s+/g, " ")); }}
                      className={`relative flex cursor-text flex-nowrap justify-center gap-x-1 px-1 pb-0 caret-primary selection:bg-primary/30 sm:gap-x-2 ${li > 0 ? "mt-1.5" : ""}`}>
                      {editWords.map((w, wi) => column(w, wi, true))}
                    </div>
                  );
                }
                return (
                  <div key={li} style={{ fontSize: rowFont }}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest("button")) return;
                      const text = m.words.join(" ");
                      const r = e.currentTarget.getBoundingClientRect();
                      const caret = e.clientX > r.left + r.width / 2 ? 0 : text.length;
                      startLineEdit({ s: si, l: li }, m.words, caret, caret === 0 ? 0 : Math.max(m.words.length - 1, 0));
                    }}
                    className={`relative flex flex-nowrap justify-center gap-x-1 px-1 pb-0 sm:gap-x-2 ${canEditText ? "cursor-text" : ""} ${li > 0 ? "mt-1.5" : ""}`}>
                    <span className="absolute -start-1 top-5 flex flex-col text-white/35 sm:-start-4">
                      <button type="button" aria-label={tx(en, "مصرع بالا", "Move line up")} title={tx(en, "مصرع بالا", "Move line up")}
                        onClick={(e) => { e.stopPropagation(); moveLine({ s: si, l: li }, -1); }} className="transition hover:text-primary"><ChevronUp className="h-4 w-4" /></button>
                      <button type="button" aria-label={tx(en, "مصرع پایین", "Move line down")} title={tx(en, "مصرع پایین", "Move line down")}
                        onClick={(e) => { e.stopPropagation(); moveLine({ s: si, l: li }, 1); }} className="transition hover:text-primary"><ChevronDown className="h-4 w-4" /></button>
                    </span>
                    {m.words.map((w, wi) => column(w, wi, false))}
                    {m.words.length === 0 && (
                      canEditText ? (
                        <button type="button" onClick={() => startLineEdit({ s: si, l: li }, [], 0, 0)}
                          className="text-sm text-white/40 transition hover:text-white">
                          {tx(en, "خط خالی — بزن و بنویس", "Empty line — tap and type")}
                        </button>
                      ) : <span className="text-sm text-white/30">—</span>
                    )}
                  </div>
                );
              })}
              {canEditText && <div className="mt-1 text-center">
                <button className="text-xs font-bold text-white/40 transition hover:text-primary"
                  onClick={() => edit((d) => { d[si].lines.push([{ chord: fallback, text: tx(en, "متن تازه", "new text") }]); })}>
                  + {tx(en, "خط", "Line")}
                </button>
              </div>}
            </div>
          ))}
        </div>
        {canEditText && <button className="mt-4 text-sm font-bold text-white/40 transition hover:text-primary"
          onClick={() => edit((d) => { d.push({ label: tx(en, "بخش تازه", "New section"), lines: [[{ chord: fallback, text: tx(en, "متن تازه", "new text") }]] }); })}>
          + {tx(en, "بخش تازه", "New section")}
        </button>}
      </div>
    </div>

      {drag && (
        <span dir="ltr" style={{ left: drag.x, top: drag.y }}
          className="chord-latin pointer-events-none fixed z-[90] -translate-x-1/2 -translate-y-[180%] rounded-full bg-black/70 px-3 py-1 text-sm font-black text-primary ring-1 ring-primary/50 backdrop-blur">
          {drag.label}
        </span>
      )}

      {/* تولبار شناور مثل مینی‌پلیر: از هر جایش بکش بالا یا پایین */}
      <div ref={barRef}
        onPointerDown={barPointerDown} onPointerMove={barPointerMove}
        onPointerUp={barPointerUp} onPointerCancel={barPointerUp}
        title={tx(en, "بکش بالا یا پایین تا جاش عوض بشه", "Drag up or down to move the toolbar")}
        style={{ top: dragY ?? dockTop, transition: dragY === null ? "top .45s cubic-bezier(.22,1,.36,1)" : "none" }}
        className={`fixed left-1/2 z-[80] flex max-w-[96vw] -translate-x-1/2 touch-none select-none items-center gap-x-1 overflow-x-auto whitespace-nowrap rounded-full bg-black/60 px-3 py-1.5 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl ${dragY !== null ? "cursor-grabbing" : "cursor-grab"}`}>
        <span className="-my-1 shrink-0 cursor-grab px-2 py-2" aria-hidden><GripHorizontal className="h-4 w-4 text-white/40" /></span>
        {/* کلیک دکمه‌های تولبار نباید ویرایش خط را با blur ببندد */}
        <span className="contents" onMouseDown={(e) => { if ((e.target as HTMLElement).closest("button")) e.preventDefault(); }}>
        {sel && selWord !== undefined ? (
          <>
            <input ref={chordInputRef} value={selChord?.chord ?? ""} dir="ltr"
              placeholder={fallback} aria-label={tx(en, "اسم آکورد — دستی بنویس", "Chord name — type it")}
              title={tx(en, "آکورد را دستی بنویس، مثلاً C#m (Alt+C درجا)", "Type the chord, e.g. C#m (Alt+C inline)")}
              onFocus={beginTransient} onBlur={() => { const v = normalizeChord(selChord?.chord ?? "");
                if (v && v !== selChord?.chord) setChordAt((m) => { m.chords.set(sel.wi, { chord: v, one: m.chords.get(sel.wi)?.one }); }, true);
                endTransient(); }}
              onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
              onChange={(e) => { const v = e.target.value.replace(/\s+/g, "");
                setChordAt((m) => { if (v) m.chords.set(sel.wi, { chord: v, one: m.chords.get(sel.wi)?.one });
                  else m.chords.delete(sel.wi); }, true); }}
              className={`chord-latin w-16 bg-transparent text-center text-base font-black outline-none placeholder:text-white/30 ${isValidChord(selChord?.chord ?? "") ? "text-primary" : "text-red-400"}`} />
            {selChord && (
              <>
                <button onClick={() => setChordAt((m) => { const ev = m.chords.get(sel.wi); if (ev) ev.one = !ev.one; })}
                  aria-pressed={!!selChord.one}
                  className={`border-b-2 px-1 pb-0.5 text-sm font-black transition ${selChord.one ? "border-primary text-primary" : "border-transparent text-white/70 hover:text-white"}`}>
                  {tx(en, "تک‌ضرب", "One beat")}
                </button>
                <button onClick={() => setChordAt((m) => { m.chords.delete(sel.wi); })}
                  className={`${txtBtn} hover:text-red-400`}>{tx(en, "حذف آکورد", "Remove")}</button>
              </>
            )}
          </>
        ) : (
          <span className="px-2 text-sm text-white/60">
            {canEditText ? tx(en, "روی خط بزن یا آکورد را بکش", "Tap a line or drag a chord") : tx(en, "آکورد را بکش یا مصرع را جابه‌جا کن", "Drag a chord or move a line")}
          </span>
        )}
        <span className="h-5 w-px shrink-0 bg-white/15" aria-hidden />
        <span className="flex items-center" title={tx(en, "ترانسپوز کل برگه (نیم‌پرده)", "Transpose whole sheet (semitone)")}>
          <button aria-label={tx(en, "نیم‌پرده پایین", "Semitone down")} className={txtBtn}
            onClick={() => { const base = flushDraft(); commit(base.map((sec) => ({ ...sec, lines: sec.lines.map((line) => line.map((seg) => ({ ...seg, chord: transposeChord(seg.chord, -1) }))) }))); }}>−</button>
          <span className="text-xs font-bold text-white/50">{tx(en, "ترانسپوز", "Transpose")}</span>
          <button aria-label={tx(en, "نیم‌پرده بالا", "Semitone up")} className={txtBtn}
            onClick={() => { const base = flushDraft(); commit(base.map((sec) => ({ ...sec, lines: sec.lines.map((line) => line.map((seg) => ({ ...seg, chord: transposeChord(seg.chord, 1) }))) }))); }}>+</button>
        </span>
        {canEditText && sel && (
          <>
            <button aria-label={tx(en, "تکثیر مصرع", "Duplicate line")} title={tx(en, "تکثیر مصرع", "Duplicate line")} className={txtBtn}
              onClick={() => { const d = structuredClone(flushDraft()); if (editing) { suppressBlurRef.current = true; setEditing(null); } d[sel.s].lines.splice(sel.l + 1, 0, structuredClone(d[sel.s].lines[sel.l])); commit(d); }}>
              <Copy className="h-4 w-4" /></button>
            <button aria-label={tx(en, "حذف مصرع", "Delete line")} title={tx(en, "حذف مصرع", "Delete line")} className={`${txtBtn} hover:text-red-400`}
              onClick={() => { const d = structuredClone(flushDraft()); if (editing) { suppressBlurRef.current = true; setEditing(null); } d[sel.s].lines.splice(sel.l, 1); commit(d); setSel(null); }}>
              <Trash2 className="h-4 w-4" /></button>
          </>
        )}
        <span className="h-5 w-px shrink-0 bg-white/15" aria-hidden />
        <button onClick={undoAction} disabled={!past.length && !editing} className={txtBtn} aria-label={tx(en, "برگردان", "Undo")}>
          <Undo2 className="h-4 w-4" /></button>
        <button onClick={redoAction} disabled={!future.length && !editing} className={txtBtn} aria-label={tx(en, "دوباره", "Redo")}>
          <Redo2 className="h-4 w-4" /></button>
        <span className="h-5 w-px shrink-0 bg-white/15" aria-hidden />
        <button onClick={submit}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-black transition hover:brightness-125 ${saved ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50" : "bg-primary/20 text-primary ring-1 ring-primary/50"}`}>
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          {saved ? tx(en, "ذخیره شد ✓", "Saved ✓") : tx(en, "ذخیره تغییرات", "Save changes")}
        </button>
        </span>
      </div>
    </>,
    document.body,
  );
}
