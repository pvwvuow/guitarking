"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { primaryArtist } from "@/lib/artist-credits";
import { artistUrl, goArtist, gkGo } from "@/lib/nav";
import {
  ArrowRight,
  Bot,
  ExternalLink,
  ImageDown,
  Loader2,
  LocateFixed,
  Minus,
  Plus,
  Pause,
  Play,
  Repeat,
  Share2,
  Heart,
  Check,
  Sparkles,
  PenLine,
  MoreVertical,
  Flag,
} from "lucide-react";
import type { SheetSeg, SongEntry } from "@/lib/songs";
import { songChords } from "@/lib/songs";
import { EN_NAMES } from "@/lib/songs-meta";
import { artistProfile, songPoster } from "@/lib/artists";
import { setGkDrag } from "@/lib/library";
import { transposeChord } from "@/lib/transpose";
import { downloadSongSheetImage } from "@/lib/sheet-image";
import { VISUAL_LEAD } from "@/lib/use-audio-clock";
import {
  playerSeek,
  playerSetVolume,
  playerCycleRate,
  playerToggleMute,
  playerToggleSong,
  usePlayer,
} from "@/lib/player-store";
import {
  beatPositions,
  beatState,
  beatsBetween,
  lastAtOrBefore,
  wordTimes,
} from "@/lib/sheet-sync";
import {
  faNum,
  foldSections,
  hidesChord,
  chordLabel,
  lastDrawnChord,
  isSilent,
  mapChord,
  mapWord,
  runChords,
  runPreview,
  segWords,
  wordOffsets,
  type SectionView,
} from "@/lib/sheet-fold";
import { pickChordHighlight, pickChordPreview } from "@/lib/follower-chord";
import { ChordDiagram } from "./chord-diagram";
import { SheetEditor } from "./sheet-editor";
import { hasWriterAccess, verifyCloudWriter } from "@/lib/writer-db";
import { PlayerCard } from "./player-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { homeEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { useMobileWallpaper } from "@/lib/wallpaper-mode";
import { tx, genreEn } from "@/lib/ui-text";

interface Props {
  song: SongEntry;
  onBack: () => void;
  onOpenGenre?: (genre: string) => void;
  onPlayDemo?: () => void;
  liked?: boolean;
  onLike?: () => void;
}

const SEG_NOTE =
  "متن‌های داخل برگه برای نمایش چیدمان اکورد نمونه‌سازی شده‌اند و به‌زودی با متن رسمی ترانه جایگزین می‌شوند.";

const SEG_NOTE_EN =
  "The lyrics in this sheet are placeholders for the chord layout and will soon be replaced with the official lyrics.";

/** Section labels are UI terms (بند/همخوان/پل…), so EN mode translates
    them; quoted lyric fragments inside a label stay Persian. */
const SECTION_EN: Record<string, string> = {
  "بند پایانی": "Final verse",
  "همخوان پایانی": "Final chorus",
  "پرسش و پاسخ": "Call and response",
};
function sectionLabelEn(label: string): string {
  if (SECTION_EN[label]) return SECTION_EN[label];
  let s = label
    .replace(/\u200c/g, "")
    .replace(/،/g, ",")
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)));
  const rep: [RegExp, string][] = [
    [/مصرع پایانی بند/g, "final line of verse"],
    [/مصرع اول تکرار/g, "first line repeats"],
    [/مصرع اول/g, "first line"],
    [/بین بندها/g, "between verses"],
    [/بعد از هر بند/g, "after each verse"],
    [/در پایان/g, "at the end"],
    [/در اجرا/g, "in performance"],
    [/تکرار میشود/g, "repeats"],
    [/پیشهمخوان/g, "pre-chorus"],
    [/ترجیعبند/g, "chorus"],
    [/همخوان/g, "chorus"],
    [/بندها/g, "verses"],
    [/بند/g, "verse"],
    [/ورس/g, "verse"],
    [/بریج/g, "bridge"],
    [/پل/g, "bridge"],
    [/کراس/g, "chorus"],
    [/سولو|سلو/g, "solo"],
    [/اینترو/g, "intro"],
    [/اوترو/g, "outro"],
    [/پایان/g, "ending"],
    [/پایانی/g, "final"],
    [/مصرع/g, "line"],
    [/تکرار/g, "repeat"],
    [/سپس/g, "then"],
    [/اول/g, "1"],
    [/دوم/g, "2"],
    [/سوم/g, "3"],
    [/چهارم/g, "4"],
    [/پنجم/g, "5"],
    [/ششم/g, "6"],
    [/ و /g, " and "],
  ];
  for (const [re, to] of rep) s = s.replace(re, to);
  return s.replace(/\s+/g, " ").trim().replace(/[a-z]/, (c) => c.toUpperCase());
}


const SUNG = "text-[oklch(0.545_0.212_26)]";
const OFFSET_KEY = "gk-sync-offset";
const FOLLOW_PAUSE_MS = 4000;

interface TimedSeg {
  li: number;
  si: number;
  /** lyric start */
  t: number;
  /** chord start (beat-exact when the sheet was synced) */
  ct: number;
  chord: string;
  text: string;
  w?: number[];
  /** no new chord here: the same chord as the piece before it in the
      line, or the previous line's chord (carry) */
  cont: boolean;
}

/** flat timed entries of a sheet: one per segment that carries a time.
    li must be the index in the FLATTENED line list (same as render). */
function buildTimed(song: SongEntry): TimedSeg[] {
  const out: TimedSeg[] = [];
  let li = 0;
  let prevChord: string | undefined;
  const flat = song.sections.flatMap((sec) => sec.lines);
  song.sections.forEach((sec) => {
    sec.lines.forEach((line) => {
      line.forEach((seg, si) => {
        if (typeof seg.t === "number")
          out.push({
            li,
            si,
            t: seg.t,
            ct: typeof seg.ct === "number" ? seg.ct : seg.t,
            chord: seg.chord,
            text: seg.text,
            w: seg.w,
            cont: hidesChord(line, si, prevChord, flat[li + 1]),
          });
      });
      prevChord = lastDrawnChord(line, prevChord, flat[li + 1]);
      li++;
    });
  });
  return out.sort((a, b) => a.t - b.t);
}

type RepeatView = Extract<SectionView, { kind: "repeat" }>;

type SheetItem =
  | {
      type: "row";
      key: string;
      newSection: boolean;
      vi: number;
      lines: { li: number; line: SheetSeg[] }[];
      /** last row of a block that is played several times in a row */
      times?: number;
      label?: string;
    }
  | {
      type: "card";
      key: string;
      newSection: boolean;
      vi: number;
      view: RepeatView;
      label: string;
      lines: SheetSeg[][];
      seekT: number | null;
    };

/** «تکرار بند دوم» -> «بند دوم» (the card already says "repeat") */
function cardLabel(label: string) {
  return label.replace(/^تکرار\s+/, "").trim() || label;
}

export function SongSheet({ song: baseSong, onBack, onOpenGenre, onPlayDemo, liked, onLike }: Props) {
  const [overrideTick, setOverrideTick] = useState(0);
  useEffect(() => { const f=()=>setOverrideTick(n=>n+1); window.addEventListener("gk-sheet-saved",f); return ()=>window.removeEventListener("gk-sheet-saved",f); },[]);
  const song = useMemo(() => { void overrideTick; try { const raw=window.localStorage.getItem("gk-sheet-overrides"); const secs=raw?JSON.parse(raw)[baseSong.slug]:null;
    return secs ? { ...baseSong, sections: secs } : baseSong; } catch { return baseSong; } }, [baseSong, overrideTick]);
  const [editing, setEditing] = useState(false);
  /* دکمه ویرایش آکورد فقط برای کاربری است که مدیر دسترسی
     نویسندگی داده؛ بقیه اصلاً نمی‌بینندش. hasWriterAccess فقط
     نمایش دکمه است؛ باز شدن ویرایشگر مثل پنل نویسندگی اول از
     سرور تأیید می‌شود (verifyCloudWriter) تا پرچم کهنه کافی نباشد. */
  const [canEdit, setCanEdit] = useState(false);
  useEffect(() => {
    const check = () => setCanEdit(hasWriterAccess());
    check();
    if (localStorage.getItem("gk-token")) verifyCloudWriter().then(check).catch(() => {});
    window.addEventListener("gk-writer-change", check);
    return () => window.removeEventListener("gk-writer-change", check);
  }, []);
  const enMode = useEnNames(); const en = homeEn(song);
  const mobileWallpaper = useMobileWallpaper();
  const num = (n: number) => (enMode ? String(n) : faNum(n));
  const [semi, setSemi] = useState(() => {
    try {
      const q = window.location.search.slice(1) || window.location.hash.split("?")[1] || "";
      const tr = Number(new URLSearchParams(q).get("transpose"));
      return Number.isFinite(tr) ? Math.max(-6, Math.min(6, Math.trunc(tr))) : 0;
    } catch { return 0; }
  });
  const [exporting, setExporting] = useState(false);
  const [exportErr, setExportErr] = useState(false);
  const [shared, setShared] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); document.getElementById("gk-song-menu-btn")?.focus(); }
    };
    const onDown = (e: PointerEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false); };
    window.addEventListener("keydown", onEsc);
    document.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onEsc); document.removeEventListener("pointerdown", onDown); };
  }, [menuOpen]);
  const [folded, setFolded] = useState(true);
  const [follow, setFollow] = useState(true);
  const [syncOffset, setSyncOffset] = useState(0);
  const t = useMemo(() => (c: string) => transposeChord(c, semi), [semi]);
  const currentKey = t(song.key);
  const diagrams = useMemo(() => songChords(song).map(t), [song, t]);

  // ---- play-along (karaoke) state: the global player owns the audio
  // element, so playback survives navigation; this sheet only reads it
  const player = usePlayer();
  const isCurrent = player.song?.slug === song.slug;
  const playing = isCurrent && player.playing;
  const clock = isCurrent ? player.time : 0;
  const volume = player.volume;
  const audioErr = isCurrent && player.error;
  // duration for display before first play: metadata probe only,
  // never plays and never touches the global player
  const [probeDuration, setProbeDuration] = useState(0);
  useEffect(() => {
    if (!song.audio) return;
    const probe = new Audio();
    probe.preload = "metadata";
    const onMeta = () =>
      setProbeDuration(Number.isFinite(probe.duration) ? probe.duration : 0);
    probe.addEventListener("loadedmetadata", onMeta);
    probe.src = song.audio;
    return () => {
      probe.removeEventListener("loadedmetadata", onMeta);
      probe.removeAttribute("src");
      probe.load();
    };
  }, [song.audio]);
  const duration = isCurrent && player.duration ? player.duration : probeDuration;
  // the user's own latency fix (wireless headphones) on top of the lead
  const time = clock + VISUAL_LEAD + syncOffset;
  const timed = useMemo(() => buildTimed(song), [song]);
  const hasSync = !!song.audio && timed.length > 1;

  useEffect(() => {
    try {
      const v = Number(window.localStorage.getItem(OFFSET_KEY));
      if (Number.isFinite(v) && Math.abs(v) <= 0.5) setSyncOffset(v);
    } catch {
      /* private mode */
    }
  }, []);
  const changeOffset = (v: number) => {
    const c = Math.max(-0.5, Math.min(0.5, Math.round(v * 100) / 100));
    setSyncOffset(c);
    try {
      window.localStorage.setItem(OFFSET_KEY, String(c));
    } catch {
      /* private mode */
    }
  };

  const changeVolume = (v: number) => playerSetVolume(v);

  // repeats written once (src/lib/sheet-fold.ts)
  const fold = useMemo(() => foldSections(song.sections, folded), [song, folded]);
  const canFold = useMemo(
    () => foldSections(song.sections, true).views.some((v) => v.kind !== "full"),
    [song]
  );
  const flatLines = useMemo(() => song.sections.flatMap((sec) => sec.lines), [song]);
  const sectionOfLine = useMemo(() => {
    const out: number[] = [];
    song.sections.forEach((sec, s) => sec.lines.forEach(() => out.push(s)));
    return out;
  }, [song]);

  // lyric clock (t) and chord clock (ct) are separate: singers push or
  // delay a syllable, the band changes chord on the beat
  // Follower: silent segments inside a sung مصرع (trailing dash) must
  // not steal the highlight, but a fully silent line IS the interlude
  // (میان‌نوازی/اینترو/اوترو) — after «هرجا» the follower must land on
  // it, not stay stuck on the last sung word (Mohammad 2026-12-20)
  const lyricTimed = useMemo(
    () => timed.filter((e) => !isSilent(e.text) || flatLines[e.li]?.every((sg) => isSilent(sg.text))),
    [timed, flatLines]
  );
  const lyricStarts = useMemo(() => lyricTimed.map((e) => e.t), [lyricTimed]);
  const byChord = useMemo(
    () => timed.filter((e) => !e.cont).sort((a, b) => a.ct - b.ct),
    [timed]
  );
  const hasAuto = useMemo(
    () => song.sections.some((sec) => sec.lines.some((ln) => ln.some((sg) => sg.auto))),
    [song]
  );
  const chordStarts = useMemo(() => byChord.map((e) => e.ct), [byChord]);

  // beat grid (engine), for the pulse and the "next chord" countdown
  const beats = useMemo(() => song.beats ?? [], [song.beats]);
  const bpb = song.bpb ?? 4;
  const period = useMemo(() => {
    if (beats.length > 2) {
      const d = beats
        .slice(1)
        .map((x, i) => x - beats[i])
        .sort((a, b) => a - b);
      return d[d.length >> 1] || 0.5;
    }
    return song.tempo ? 60 / song.tempo : 0.5;
  }, [beats, song.tempo]);

  const toggle = () => {
    if (!song.audio) return;
    playerToggleSong({
      slug: song.slug,
      title: song.title,
      artist: song.artist,
      titleEn: en.title,
      artistEn: en.artist,
      poster: songPoster(song),
      audio: song.audio,
    });
  };

  const seek = (sec: number) => {
    if (!isCurrent || !duration) return;
    playerSeek(Math.min(Math.max(sec, 0), duration - 0.2));
  };
  /** jump so that the sheet lights up exactly at lyric time `lt` */
  const seekLyric = (lt: number) => seek(lt + 0.01 - VISUAL_LEAD - syncOffset);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input,textarea,select,[contenteditable]")) return;
      if (menuOpen || editing || document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      /* Space/arrows belong to the focused control (button/slider) */
      if (el.closest("button,a,[role='slider']") && ["Space","ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(e.code)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.code === "Space" || e.code === "KeyK") && song.audio) { e.preventDefault(); toggle(); }
      else if (e.code === "ArrowRight") { e.preventDefault(); seek(clock + 5); }
      else if (e.code === "ArrowLeft") { e.preventDefault(); seek(clock - 5); }
      else if (e.code === "KeyL") seek(clock + 10);
      else if (e.code === "KeyJ") seek(clock - 10);
      else if (e.code === "ArrowUp") { e.preventDefault(); changeVolume(volume + 0.1); }
      else if (e.code === "ArrowDown") { e.preventDefault(); changeVolume(volume - 0.1); }
      else if (e.code === "KeyM") playerToggleMute();
      else if (e.code === "Equal" || e.code === "NumpadAdd") setSemi(v => Math.min(v + 1, 6));
      else if (e.code === "Minus" || e.code === "NumpadSubtract") setSemi(v => Math.max(v - 1, -6));
      else if (e.code === "Digit0" || e.code === "Numpad0") setSemi(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // which lyric segment is being sung right now?
  const activeIdx = hasSync ? lastAtOrBefore(lyricStarts, time) : -1;
  const active = activeIdx >= 0 ? lyricTimed[activeIdx] : null;

  // which chord is sounding right now (and which one comes next)?
  const chordIdx = hasSync ? lastAtOrBefore(chordStarts, time) : -1;
  const chordNow = chordIdx >= 0 ? byChord[chordIdx] : null;
  let chordNext: TimedSeg | null = null;
  for (let i = chordIdx + 1; i < byChord.length; i++) {
    if (byChord[i].chord !== chordNow?.chord) {
      chordNext = byChord[i];
      break;
    }
  }

  // word-by-word progress inside the active lyric segment
  const karaoke = useMemo(() => {
    if (!active || isSilent(active.text)) return null;
    const next = lyricTimed[activeIdx + 1];
    // cap at the next sung segment, but never stretch words across a
    // long instrumental hole after this segment
    const sungEnd = active.w?.length ? active.w[active.w.length - 1] + 1.5 : active.t + 6;
    const tNext = Math.min(next ? next.t : duration || sungEnd, Math.max(sungEnd, active.t + 0.5));
    return { ...wordTimes(active.text, active.t, tNext, active.w), tNext };
  }, [active, activeIdx, lyricTimed, duration]);
  const wordIdx = karaoke ? lastAtOrBefore(karaoke.starts, time) : -1;
  let wordP = 0;
  if (karaoke && wordIdx >= 0) {
    const s0 = karaoke.starts[wordIdx];
    const s1 =
      karaoke.starts[wordIdx + 1] ??
      Math.min(karaoke.tNext, s0 + Math.max(0.45, karaoke.words[wordIdx].length * 0.13));
    wordP = s1 > s0 ? Math.min(1, Math.max(0, (time - s0) / (s1 - s0))) : 1;
  }

  // instrumental hole after the active segment: stop lighting/scrolling
  // to it instead of stalling there until the next lyric starts
  const inGap =
    !!active &&
    !!karaoke &&
    time > karaoke.starts[karaoke.starts.length - 1] + 2.5 &&
    (lyricTimed[activeIdx + 1]?.t ?? Infinity) - time > 1.5;

  // where that is on the DRAWN sheet (a folded repeat lights its original)
  let liveLi = -1;
  let liveSi = -1;
  let liveG = -1;
  const liveCur = !!karaoke && wordIdx >= 0 && !inGap;
  if (active && !inGap) {
    liveLi = fold.alias[active.li] ?? active.li;
    const m = mapWord(
      flatLines[active.li],
      active.si,
      liveCur ? wordIdx : 0,
      flatLines[liveLi]
    );
    liveSi = m.si;
    liveG = m.g;
  }
  const drawnChord = (e: TimedSeg | null) => {
    if (!e) return { li: -1, si: -1 };
    const li = fold.alias[e.li] ?? e.li;
    return { li, si: mapChord(flatLines[e.li], e.si, flatLines[li]) };
  };
  // sheet highlight switches at the chord's own ct, as the previous
  // line ends and the music falls onto the next line — never waiting
  // for the lyric t (Plan B «میدونم», Mohammad 2026-12-24). Only a
  // same-ct continuation copy must not steal the light early (Sami
  // Beigi «هوامو», 2026-12-20).
  const chordLit = hasSync
    ? pickChordHighlight(timed, { time, active, inGap })
    : null;
  const chordAt = drawnChord(chordLit);
  // sheet preview fill counts down to the next chord's ct and
  // completes exactly into the highlight switch there — never
  // filling then vanishing/backtracking, never waiting for t.
  const preview = hasSync
    ? pickChordPreview(timed, { time, active, inGap, period })
    : null;
  const nextAt = drawnChord(preview?.seg ?? null);
  const nextP = preview?.progress ?? 0;

  // beat pulse (engine beat grid, when the sheet was synced)
  const beatPos = useMemo(
    () => beatPositions(beats, song.downbeats, bpb),
    [beats, song.downbeats, bpb]
  );
  const beatNow = beats.length > 1 ? beatState(beats, beatPos, time) : null;
  const beatsToNext =
    chordNext && beats.length > 1 ? beatsBetween(beats, time, chordNext.ct) : null;

  // the sheet: ONE lyric line per row, single centered column — same
  // tidy order as the A4 image export (Mohammad 2026-12-17) + repeat cards
  const sheetItems = useMemo(() => {
    const out: SheetItem[] = [];
    fold.views.forEach((view, vi) => {
      if (view.kind === "again") return;
      const sec = song.sections[view.s];
      const base = fold.base[view.s];
      if (view.kind === "repeat") {
        const firstT = sec.lines
          .flat()
          .map((sg) => sg.t)
          .find((x): x is number => typeof x === "number");
        out.push({
          type: "card",
          key: `c-${vi}`,
          newSection: out.length > 0,
          vi,
          view,
          label: cardLabel(song.sections[view.of].label),
          lines: song.sections[view.of].lines.slice(view.from, view.from + view.count),
          seekT: firstT ?? null,
        });
        return;
      }
      // بیت rows like the A4 image (Mohammad 2026-12-17): pair two
      // consecutive مصرع into one line when the pair fits; a pair that
      // is already a full بیت (تقاص) stays one مصرع per row
      const lineLen = (i: number) =>
        sec.lines[i].reduce((n, sg) => n + sg.text.length, 0);
      const rows: number[][] = [];
      const silent = (i: number) => sec.lines[i].every((sg) => isSilent(sg.text));
      for (let i = 0; i < sec.lines.length; i++) {
        // one separator enough: skip consecutive blank/dash lines
        if (silent(i) && rows.length && silent(rows[rows.length - 1][0])) continue;
        if (i + 1 < sec.lines.length && lineLen(i) + lineLen(i + 1) <= 82) {
          rows.push([i, i + 1]);
          i++;
        } else rows.push([i]);
      }
      rows.forEach((grp, r) => {
        out.push({
          type: "row",
          key: `${view.s}-${r}`,
          newSection: out.length > 0 && r === 0,
          vi,
          lines: grp.map((i) => ({ li: base + i, line: sec.lines[i] })),
          times: r === rows.length - 1 && view.times > 1 ? view.times : undefined,
          label: r === 0 ? sec.label : undefined,
        });
      });
    });
    return out;
  }, [song, fold]);
  /** last drawn chord before each flat line (cross-line dedupe) */
  const prevChordOfLine = useMemo(() => {
    const m = new Map<number, string | undefined>();
    let prev: string | undefined;
    flatLines.forEach((line, li) => {
      m.set(li, prev);
      prev = lastDrawnChord(line, prev, flatLines[li + 1]);
    });
    return m;
  }, [flatLines]);
  const rowOfLine = useMemo(() => {
    const m = new Map<number, number>();
    sheetItems.forEach((it, ri) => {
      if (it.type === "row") it.lines.forEach((l) => m.set(l.li, ri));
    });
    return m;
  }, [sheetItems]);

  // which pass of a repeated block is playing (×N badges, repeat cards)
  const activeView = active ? fold.viewOfLine[active.li] ?? -1 : -1;
  const liveViewRoot =
    activeView >= 0
      ? (() => {
          const v = fold.views[activeView];
          return v.kind === "again" ? v.view : activeView;
        })()
      : -1;
  const passOf = (vi: number) => {
    if (!active || liveViewRoot !== vi) return 0;
    const secs = [fold.views[vi].s].concat(
      fold.views
        .filter((v): v is Extract<SectionView, { kind: "again" }> => v.kind === "again" && v.view === vi)
        .map((v) => v.s)
    );
    return secs.indexOf(sectionOfLine[active.li]) + 1;
  };

  // keep the active row in view while playing - unless the user is
  // scrolling the page himself (then follow again after a few seconds)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const hold = () => {
      setFollow(false);
      clearTimeout(timer);
      timer = setTimeout(() => setFollow(true), FOLLOW_PAUSE_MS);
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) hold();
    };
    window.addEventListener("wheel", hold, { passive: true });
    window.addEventListener("touchmove", hold, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  const activeRow = liveLi >= 0 ? rowOfLine.get(liveLi) ?? -1 : -1;
  const scrollToRow = (ri: number) =>
    document
      .getElementById(`sheet-row-${ri}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  useEffect(() => {
    if (!playing || !follow || activeRow < 0) return;
    scrollToRow(activeRow);
  }, [activeRow, playing, follow]);

  /* deep link from AI/static pages: /song/<artist>/<title>/?transpose=-2&sheet=1
     sets the key and generates the A4 sheet on demand in the browser
     (no stored sheet image per song/transpose) */
  const autoSheetRef = useRef(false);
  useEffect(() => {
    const q = window.location.search.slice(1) || window.location.hash.split("?")[1];
    if (!q) return;
    const params = new URLSearchParams(q);
    const tr = Number(params.get("transpose"));
    const semi0 = Number.isFinite(tr) ? Math.max(-6, Math.min(6, Math.trunc(tr))) : 0;
    if (params.get("sheet") === "1" && !autoSheetRef.current) {
      autoSheetRef.current = true;
      setExporting(true);
      downloadSongSheetImage(song, semi0)
        .catch(() => setExportErr(true))
        .finally(() => setExporting(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song.slug]);

  const handleExport = async () => {
    setExporting(true);
    setExportErr(false);
    try {
      await downloadSongSheetImage(song, semi);
    } catch {
      setExportErr(true);
    } finally {
      setExporting(false);
    }
  };

  /** one lyric word; the word being sung fills from right to left */
  const renderWord = (w: string, gi: number, last: boolean, live: boolean) => {
    const sp = last ? "" : " ";
    if (!live || gi > liveG || (gi === liveG && !liveCur)) {
      return (
        <Fragment key={gi}>
          <span className="text-foreground/90 transition-colors duration-100">{w}</span>
          {sp}
        </Fragment>
      );
    }
    if (gi < liveG) {
      return (
        <Fragment key={gi}>
          <span className={SUNG}>{w}</span>
          {sp}
        </Fragment>
      );
    }
    return (
      <Fragment key={gi}>
        <span className="relative inline-block">
          <span className="text-foreground/90">{w}</span>
          <span
            aria-hidden
            className={`absolute inset-0 ${SUNG} underline decoration-2 underline-offset-[6px]`}
            style={{ clipPath: `inset(0 0 0 ${Math.round((1 - wordP) * 100)}%)` }}
          >
            {w}
          </span>
        </span>
        {sp}
      </Fragment>
    );
  };

  return (
    <div className="relative isolate overflow-x-clip pb-16">
      {editing && <SheetEditor song={song} en={enMode} onClose={() => setEditing(false)} />}
      {/* singer wallpaper covers the whole song page and always
          stretches up behind the header/mini-player area, playing or
          idle, so no black strip ever sits above it (Mohammad
          2026-12-18) */}
      <img src={(artistProfile(song.artist) ?? artistProfile(primaryArtist(song.artist)))?.background ?? songPoster(song)} alt="" aria-hidden className={(mobileWallpaper?"":"hidden lg:block ")+"pointer-events-none absolute inset-x-0 -z-10 w-full gk-wall-img object-cover object-[center_18%] opacity-90 -top-16 h-[calc(64vh+4rem)] min-h-[560px]"} />
      <div aria-hidden className={(mobileWallpaper?"":"hidden lg:block ")+"gk-wall-scrim pointer-events-none absolute inset-x-0 -z-10 -top-16 h-[calc(64vh+4rem)] min-h-[560px]"} />
      <div className="relative mx-auto w-full max-w-5xl px-4">
      {/* back */}
      <nav aria-label={tx(enMode, "مسیر", "Breadcrumb")} className={cn("gk-breadcrumb mt-4 flex flex-wrap items-center gap-2",mobileWallpaper?"text-white/80":"text-muted-foreground lg:text-white/80")}>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
        <button type="button" onClick={onBack} className={cn("transition-colors hover:underline",mobileWallpaper?"hover:text-white":"hover:text-foreground lg:hover:text-white")}>{tx(enMode, "آکوردها", "Chords")}</button>
        <span aria-hidden className="opacity-50">/</span>
        <a href={artistUrl(song.artist)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();goArtist(song.artist);}} draggable title={tx(enMode,"بکش و بنداز تو کتابخانه","Drag into your library")} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:primaryArtist(song.artist)})} className={cn("cursor-grab transition-colors hover:underline",mobileWallpaper?"hover:text-white":"hover:text-foreground lg:hover:text-white")}>{enMode?en.artist:song.artist}</a>
        <span aria-hidden className="opacity-50">/</span>
        <span aria-current="page" draggable title={tx(enMode,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} className={cn("cursor-grab",mobileWallpaper?"text-white":"text-foreground lg:text-white")}>{enMode?en.title:song.title}</span>
      {/* three-dot menu, top-right of the page on every surface
          (Mohammad 2026-12-25): Share / Edit / Report problem */}
      <div ref={menuRef} className="relative z-20 ms-auto flex shrink-0 items-center" dir={enMode ? "ltr" : "rtl"}>
        <button type="button" id="gk-song-menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-haspopup="menu" aria-expanded={menuOpen}
          onKeyDown={(e) => { if (e.key === "Escape" && menuOpen) { setMenuOpen(false); } }}
          aria-label={tx(enMode, "گزینه‌های بیشتر", "More options")} title={tx(enMode, "گزینه‌های بیشتر", "More options")}
          className={"flex h-6 w-6 items-center justify-center transition hover:opacity-70 active:scale-95 " + (mobileWallpaper ? "text-white" : "text-foreground lg:text-white")}>
          <MoreVertical className="h-5 w-5" aria-hidden />
        </button>
        {menuOpen && (
          <>
            <div role="menu" className="gk-menu-panel absolute end-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-3xl p-1.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,.55)]">
              <button type="button" role="menuitem" onClick={async () => { setMenuOpen(false); const url = (() => { const u = new URL(window.location.href); if (semi !== 0) u.searchParams.set("transpose", String(semi)); else u.searchParams.delete("transpose"); return u.toString(); })(); try { if (navigator.share) { await navigator.share({ title: enMode ? `${en.artist} / ${en.title}` : `${song.artist} / ${song.title}`, url }); } else { throw new Error("no-share"); } } catch (err) { if ((err as Error)?.name === "AbortError") return; try { await navigator.clipboard.writeText(url); setShared(true); setTimeout(() => setShared(false), 2000); } catch {} } }}
                className="flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-start text-sm font-bold transition hover:bg-foreground/10">
                {shared ? <Check className="h-4.5 w-4.5 gk-ok" /> : <Share2 className="h-4.5 w-4.5" />}
                {shared ? tx(enMode, "لینک کپی شد", "Link copied") : tx(enMode, "اشتراک‌گذاری", "Share")}
              </button>
              {canEdit && (
                <button type="button" role="menuitem" onClick={async () => { setMenuOpen(false); const u = await verifyCloudWriter(); if (u) setEditing(true); else setCanEdit(false); }}
                  className="flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-start text-sm font-bold transition hover:bg-foreground/10">
                  <PenLine className="h-4.5 w-4.5" />{tx(enMode, "ویرایش آکورد", "Edit chords")}
                </button>
              )}
              <a role="menuitem" href="/contact/" onClick={(e) => { setMenuOpen(false); if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; e.preventDefault(); gkGo("/contact/"); }}
                className="flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-start text-sm font-bold transition hover:bg-foreground/10">
                <Flag className="h-4.5 w-4.5" />{tx(enMode, "گزارش مشکل", "Report a problem")}
              </a>
            </div>
          </>
        )}
      </div>
      </nav>

      <header className={cn("relative mt-6",mobileWallpaper?"text-white":"text-foreground lg:text-white")}>
        {/* corner header (Mohammad 2026-12-17): poster at the side,
            English artist / title / key beside it, actions underneath */}
        <div dir={enMode?"ltr":"rtl"} className="flex items-end gap-5 sm:gap-7">
          <div draggable title={tx(enMode,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} className="relative aspect-square h-28 w-28 shrink-0 cursor-grab active:cursor-grabbing sm:h-32 sm:w-32">
            <img draggable={false} src={songPoster(song)} alt={tx(enMode, `پوستر ${song.title}`, `Poster for ${en.title}`)} className="relative block h-full w-full rounded-xl object-cover ring-1 ring-white/25" />
          </div>
          <div className="min-w-0 pb-1 text-start">
            <a href={artistUrl(song.artist)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();goArtist(song.artist);}} draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:primaryArtist(song.artist)})} title={tx(enMode,"بکش و بنداز تو کتابخانه","Drag into your library")} className={(enMode?"font-magazine-artist ":"")+"text-[11px] font-black uppercase tracking-[0.28em] transition hover:underline cursor-grab "+(mobileWallpaper?"text-white/70 drop-shadow hover:text-white":"text-muted-foreground hover:text-foreground lg:text-white/70 lg:drop-shadow lg:hover:text-white")+""}>{enMode ? en.artist : song.artist}</a>
            <h1 draggable title={tx(enMode,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} className={(enMode?"font-magazine italic ":"")+"mt-1 cursor-grab break-words text-[1.7rem] font-black leading-tight sm:text-6xl "+(mobileWallpaper?"drop-shadow-[0_4px_24px_rgba(0,0,0,.8)]":"lg:drop-shadow-[0_4px_24px_rgba(0,0,0,.8)]")+""}><span className="sr-only">{tx(enMode,"آکورد آهنگ ","Chords: ")}</span>{enMode ? en.title : song.title}<span className="sr-only">{tx(enMode,` از ${song.artist}`,` by ${en.artist}`)}</span></h1>
            <p className={"mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-bold uppercase tracking-[0.18em] "+(mobileWallpaper?"text-white/70":"text-muted-foreground lg:text-white/70")}>
              <span>{tx(enMode,"کلید","Key")} <b className={"chord-latin text-sm normal-case tracking-normal "+(mobileWallpaper?"text-white":"text-foreground lg:text-white")}>{currentKey}</b></span>
              {song.tempo ? <><i aria-hidden className="h-1 w-1 rotate-45 bg-primary" /><span><b className={"chord-latin text-sm tracking-normal "+(mobileWallpaper?"text-white":"text-foreground lg:text-white")}>{song.tempo}</b> BPM</span></> : null}
              {song.genre ? <><i aria-hidden className="h-1 w-1 rotate-45 bg-primary" />{onOpenGenre ? <button type="button" onClick={() => onOpenGenre(song.genre!)} className={cn("transition hover:underline",mobileWallpaper?"hover:text-white":"hover:text-foreground lg:hover:text-white")}>{enMode ? genreEn(song.genre) : song.genre}</button> : <span>{enMode ? genreEn(song.genre) : song.genre}</span>}</> : null}
            </p>
            {exportErr && <p className="mt-2 text-xs font-bold gk-err">{tx(enMode, "ساخت عکس ناموفق بود، دوباره امتحان کن", "Image export failed, try again")}</p>}
            {audioErr && <p className="mt-2 text-xs font-bold gk-err">{tx(enMode, "فایل صوتی لود نشد؛ اتصال اینترنت را چک کن و دوباره پخش را بزن", "The audio file did not load; check your connection and press play again")}</p>}
          </div>
        </div>
            {/* actions sit at the poster's side (left in EN, right in FA),
                starting under the poster itself — the page container is RTL,
                so EN needs explicit physical margins or the pill sticks right */}
            <div dir={enMode?"ltr":"rtl"} className="gk-nav-material gk-action-bar gk-noscroll relative z-10 mx-auto mt-4 flex w-fit max-w-full items-center gap-1 overflow-x-auto whitespace-nowrap rounded-full p-1 lg:ms-0 lg:me-auto">
              {song.audio && (
                <button type="button" onClick={toggle} aria-label={playing ? tx(enMode, "توقف", "Stop") : tx(enMode, "پخش و دنبال کردن برگه", "Play and follow the sheet")} title="Space" className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 sm:px-4 text-sm font-bold leading-none transition-colors">
                  {playing ? <Pause className="h-[18px] w-[18px] fill-current" /> : <Play className="h-[18px] w-[18px] fill-current" />}
                  {playing ? tx(enMode, "توقف", "Stop") : <><span className="sm:hidden">{tx(enMode, "پخش", "Play")}</span><span className="hidden sm:inline">{tx(enMode, "پخش و دنبال کردن", "Play and follow")}</span></>}
                </button>
              )}
              <button type="button" onClick={handleExport} disabled={exporting} className="flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm sm:px-4 font-bold transition-colors disabled:opacity-60">
                {exporting ? <Loader2 className="h-4.5 w-4.5 animate-spin" /> : <ImageDown className="h-4.5 w-4.5" />}
                {exporting ? tx(enMode, "در حال ساخت…", "Making…") : <><span className="sm:hidden">{tx(enMode, "دانلود عکس", "Download")}</span><span className="hidden sm:inline">{tx(enMode, "دانلود عکس آکورد", "Download chord image")}</span></>}
              </button>
              {song.audio && <button type="button" onClick={playerCycleRate} aria-label={tx(enMode, "سرعت پخش", "Playback speed")} title={tx(enMode, "سرعت پخش برای تمرین", "Playback speed for practice")} className="chord-latin flex h-10 min-w-11 items-center justify-center rounded-full px-1 text-sm font-black transition-colors">{player.rate}×</button>}
              {onLike && <button type="button" aria-pressed={!!liked} aria-label={liked ? tx(enMode, `حذف ${song.title} از پسندیده‌ها`, `Remove ${en.title} from liked songs`) : tx(enMode, `پسندیدن ${song.title}`, `Like ${en.title}`)} title={liked ? tx(enMode, "پسندیدی", "Liked") : tx(enMode, "پسندیدن", "Like")} onClick={(e) => { onLike(); if (e.detail > 0) e.currentTarget.blur(); }} className="flex h-10 w-10 items-center justify-center rounded-full transition-colors"><Heart className={cn("h-5 w-5", liked && "fill-primary text-primary")} /></button>}
              <div className="flex h-10 items-center gap-0.5 gk-action-divider border-s ps-1.5" title={tx(enMode, "تغییر گام (+ / −)", "Transpose (+ / −)")}>
                <button type="button" disabled={semi <= -6} aria-label={tx(enMode, `نیم‌پرده پایین، گام فعلی ${currentKey}`, `Half step down, current key ${currentKey}`)} onClick={(e) => { setSemi((v) => Math.max(v - 1, -6)); if (e.detail > 0) e.currentTarget.blur(); }} className="flex h-8 w-8 items-center justify-center rounded-full opacity-80 transition hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                <button type="button" onClick={(e) => { setSemi(0); if (e.detail > 0) e.currentTarget.blur(); }} aria-label={tx(enMode, `گام فعلی ${currentKey}، برگشت به گام اصلی ${song.key}`, `Current key ${currentKey}, reset to original key ${song.key}`)} title={tx(enMode, "گام اصلی (0)", "Original key (0)")} className="chord-latin min-w-9 text-center sm:min-w-11 text-base font-black rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"><span aria-live="polite">{currentKey}</span></button>
                <button type="button" disabled={semi >= 6} aria-label={tx(enMode, `نیم‌پرده بالا، گام فعلی ${currentKey}`, `Half step up, current key ${currentKey}`)} onClick={(e) => { setSemi((v) => Math.min(v + 1, 6)); if (e.detail > 0) e.currentTarget.blur(); }} className="flex h-8 w-8 items-center justify-center rounded-full opacity-80 transition hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current disabled:opacity-30"><Plus className="h-4 w-4" /></button>
              </div>
            </div>
      </header>

      <section id="chord-sheet" className="relative mt-16 scroll-mt-24 sm:mt-20">
        {canFold && (
          <button
            type="button"
            onClick={() => setFolded((f) => !f)}
            className="mx-auto mb-2 flex items-center gap-1.5 rounded-full bg-background/70 px-3 py-1.5 text-xs font-bold text-muted-foreground backdrop-blur transition-colors hover:text-primary"
          >
            <Repeat className="w-3.5 h-3.5" aria-hidden />
            {folded
              ? tx(enMode, "بخش‌های تکراری با همان اکوردها یک بار نوشته شده‌اند · نمایش کامل", "Repeated sections are written once with the same chords · Show all")
              : tx(enMode, "جمع کردن بخش‌های تکراری", "Fold repeated sections")}
          </button>
        )}
        <div className="relative">
          <img src="/emblem.svg" alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-24 w-72 -translate-x-1/2 select-none opacity-[0.045] sm:w-96" />
          <div dir="rtl" className="relative px-1 py-2 sm:px-6">
            {sheetItems.map((item, ri) => {
              const gap = ri > 0 && (item.newSection ? "mt-4" : "mt-1.5");
              if (item.type === "card") {
                const live = liveViewRoot === item.vi;
                const pass = passOf(item.vi);
                const chords = runChords(item.lines);
                return (
                  <button
                    key={item.key}
                    id={`sheet-row-${ri}`}
                    type="button"
                    onClick={
                      hasSync && item.seekT !== null
                        ? () => seekLyric(item.seekT as number)
                        : undefined
                    }
                    className={cn(
                      "group mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-x-3 gap-y-1 scroll-mt-32 py-1.5 text-center transition-opacity",
                      gap,
                      live && playing ? "opacity-100" : "opacity-75 hover:opacity-100"
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                      <Repeat className="w-4 h-4 text-primary" aria-hidden />
                      {tx(enMode, `تکرار «${item.label}»`, `Repeat “${sectionLabelEn(item.label)}”`)}
                      {item.view.count < song.sections[item.view.of].lines.length && (
                        <span className="font-normal text-xs text-muted-foreground">
                          ({num(item.view.count)} {tx(enMode, "خط", item.view.count === 1 ? "line" : "lines")})
                        </span>
                      )}
                    </span>
                    {item.view.times > 1 && (
                      <span className="rounded-full bg-primary text-primary-foreground text-[11px] px-2 py-0.5">
                        {live && pass > 0
                          ? tx(enMode, `دور ${faNum(pass)} از ${faNum(item.view.times)}`, `Round ${pass} of ${item.view.times}`)
                          : tx(enMode, `${faNum(item.view.times)} بار`, `${item.view.times} times`)}
                      </span>
                    )}
                    {live && playing && (
                      <span className="text-[11px] text-primary">{tx(enMode, "در حال پخش، همان بالا را بخوان", "Playing now — read it up above")}</span>
                    )}
                    <span className="flex flex-wrap gap-1" dir="ltr">
                      {chords.map((c, i) => (
                        <span
                          key={`${c}-${i}`}
                          className="chord-latin text-xs font-black text-primary/80"
                        >
                          {t(c)}
                        </span>
                      ))}
                    </span>
                    <span className="w-full truncate text-xs text-muted-foreground/80">
                      {runPreview(item.lines)}
                    </span>
                  </button>
                );
              }
              const rowLive = playing && item.lines.some((l) => l.li === liveLi);
              const chordOnly = item.lines.every((l) => l.line.every((sg) => isSilent(sg.text)));
              const prev = sheetItems[ri - 1];
              const prevChordOnly = !!prev && prev.type !== "card" && prev.lines.every((l) => l.line.every((sg) => isSilent(sg.text)));
              const rowChars = item.lines.reduce((n, l) => n + l.line.reduce((m, sg) => m + sg.text.length + 1, 0), 0);
              /* Readable, near-uniform size on every row (Mohammad
                 2026-12-19): the old formula shrank a long بیت to
                 ~9px on a phone while short rows stayed 18px, and
                 nowrap words overlapped. Now the size only eases
                 between 15px and 18px; a row that still does not
                 fit wraps to a second visual line (flex-wrap below)
                 instead of shrinking or overlapping. */
              const rowFont = `clamp(15px, ${(94 / Math.max(rowChars * 0.52, 1)).toFixed(2)}vw, 18px)`;
              const pass = item.times ? passOf(item.vi) : 0;
              return (
                <Fragment key={item.key}>
                {item.label && (
                  <div aria-hidden className={cn("flex items-center gap-4", chordOnly ? "mb-1" : "mb-2.5", ri > 0 && (chordOnly || prevChordOnly ? "mt-3" : "mt-7"))}>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/35 to-primary/5" />
                    <span className="flex items-center gap-2 text-[11px] font-black tracking-wide text-muted-foreground">
                      <i className="h-1.5 w-1.5 rotate-45 bg-primary/70" />{tx(enMode, item.label, sectionLabelEn(item.label))}<i className="h-1.5 w-1.5 rotate-45 bg-primary/70" />
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/35 to-primary/5" />
                  </div>
                )}
                <div
                  key={item.key}
                  id={`sheet-row-${ri}`}
                  style={{ fontSize: rowFont }}
                  className={cn(
                    "relative flex flex-wrap justify-center gap-x-1 gap-y-1 px-1 py-0 scroll-mt-32 transition-all duration-500 sm:gap-x-2",
                    ri > 0 && !item.label && "mt-1.5",
                    rowLive && "scale-[1.015]"
                  )}
                >
                  {item.lines.map(({ li, line }, k) => {
                    const off = wordOffsets(line);
                    const isLiveLine = li === liveLi;
                    return (
                      <Fragment key={li}>
                        {k > 0 && (
                          <i
                            aria-hidden
                            className="self-center shrink-0 w-1.5 h-1.5 border border-primary/40 rotate-45 inline-block"
                          />
                        )}
                        {line.map((seg, si) => {
                          const isNow = isLiveLine && si === liveSi;
                          const isChordNow = li === chordAt.li && si === chordAt.si;
                          const isChordNext =
                            nextP > 0 && li === nextAt.li && si === nextAt.si && !isChordNow;
                          const seekable = typeof seg.t === "number" && hasSync;
                          const hide = hidesChord(line, si, prevChordOfLine.get(li), flatLines[li + 1]);
                          const words = segWords(seg);
                          // pointless dash: a hidden silent segment
                          // (e.g. Bmaj7 — after «صافه», same chord opens
                          // next مصرع) draws nothing at all
                          if (hide && isSilent(seg.text)) return null;
                          return (
                            <button
                              key={si}
                              type="button"
                              onClick={
                                seekable
                                  ? () => {
                                      seekLyric(seg.t!);
                                      setFollow(true);
                                      scrollToRow(ri);
                                    }
                                  : undefined
                              }
                              disabled={!seekable}
                              className={cn(
                                /* shrink-0: a segment is as wide as its
                                   widest of chord/lyric, never squeezed
                                   under its own nowrap text (overlap) */
                                "inline-flex shrink-0 flex-col items-start px-0.5 py-0 text-start",
                                seekable && "cursor-pointer",
                                isNow && "[text-shadow:0_0_22px_oklch(0.545_0.212_26/.45)]"
                              )}
                            >
                              <b
                                className={cn(
                                  /* chords bigger than the lyric: there is
                                     room above the words, and the segment
                                     widens to the chord when needed */
                                  "relative inline-block origin-right chord-latin text-[1.22em] font-black leading-6 tracking-wide transition-[color,transform] duration-150",
                                  isChordNow
                                    ? "text-primary scale-110"
                                    : isChordNext
                                      ? "text-primary/85"
                                      : "text-primary/60",
                                  seg.auto &&
                                    !hide &&
                                    "underline decoration-dotted decoration-1 underline-offset-4"
                                )}
                                title={
                                  seg.auto && !hide
                                    ? tx(enMode, "این اکورد را موتور گیتارکینگ وسط خط شنیده", "GuitarKing's engine heard this chord mid-line")
                                    : undefined
                                }
                                aria-hidden={hide || undefined}
                              >
                                {hide ? "\u00a0" : chordLabel(seg, t(seg.chord), line, si)}
                                {isChordNext && !hide && (
                                  <i
                                    aria-hidden
                                    className="absolute -bottom-0.5 right-0 h-0.5 rounded-full bg-primary/70"
                                    style={{ width: `${Math.round(nextP * 100)}%` }}
                                  />
                                )}
                              </b>
                              {chordOnly ? null : isLiveLine && words.length ? (
                                <span className="whitespace-nowrap text-[1em] font-medium leading-7">
                                  {words.map((w, wi) =>
                                    renderWord(w, off[si] + wi, wi === words.length - 1, true)
                                  )}
                                </span>
                              ) : (
                                <span
                                  className={cn(
                                    "whitespace-nowrap text-[1em] font-medium leading-7 transition-colors duration-200",
                                    isNow ? SUNG : "text-foreground/90"
                                  )}
                                >
                                  {isSilent(seg.text) ? "\u00a0" : seg.text}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </Fragment>
                    );
                  })}
                  {item.times && (
                    <span
                      className={cn(
                        "self-end shrink-0 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] transition-colors",
                        pass > 0 && playing
                          ? "border-primary/50 text-primary"
                          : "text-muted-foreground"
                      )}
                    >
                      <Repeat className="w-3 h-3" aria-hidden />
                      {pass > 0 && playing
                        ? tx(enMode, `دور ${faNum(pass)} از ${faNum(item.times)}`, `Round ${pass} of ${item.times}`)
                        : tx(enMode, `${faNum(item.times)} بار`, `${item.times} times`)}
                    </span>
                  )}
                </div>
                </Fragment>
              );
            })}
          </div>
        </div>
        <p className="mt-8 text-center text-[11px] leading-6 text-muted-foreground">
          {song.source === "bot"
            ? tx(enMode, "آکوردها بر پایه‌ی شنیده‌ی گیتارکینگ است. ", "Chords are based on what GuitarKing heard. ")
            : tx(enMode, "آکوردها توسط گیتارکینگ نوشته شده. ", "Chords written by GuitarKing. ")}
          {!song.officialLyrics && tx(enMode, SEG_NOTE, SEG_NOTE_EN)}
        </p>
        {song.credit && (
          <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[12px] font-bold text-muted-foreground">
            <Bot className="w-4 h-4 text-primary" aria-hidden />
            {song.credit.profile ? (
              <a href={song.credit.profile.replace("#/post/guitareman","/blog/guitareman/")} className="text-primary hover:underline">{song.credit.name}</a>
            ) : (
              <span className="text-primary">{song.credit.name}</span>
            )}
            {song.credit.url && (
              <a href={song.credit.url} target="_blank" rel="noopener noreferrer" aria-label={tx(enMode, "برگه‌ی اصلی در گیتارمن", "Original sheet at GuitareMan")} className="inline-flex items-center text-muted-foreground transition hover:text-primary">
                <ExternalLink className="w-3 h-3" aria-hidden />
              </a>
            )}
          </p>
        )}
        {song.sourceRef && (
          <p className="mt-1.5 text-center text-[11px] text-muted-foreground">
            {tx(enMode, "منبع متن و آهنگ:", "Lyrics and song source:")}{" "}
            <a
              href={song.sourceRef.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              {song.sourceRef.name}
              <ExternalLink className="w-3 h-3" aria-hidden />
            </a>
          </p>
        )}
      </section>

      {/* chord diagrams */}
      <section className="mt-8">
        <SectionTitle>{tx(enMode, "دیاگرام اکوردهای این برگه", "Chord diagrams for this sheet")}</SectionTitle>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-3" dir="ltr">
          {diagrams.map((c, i) => (
            <ChordDiagram key={`${c}-${i}`} chord={c} />
          ))}
        </div>
      </section>

      {/* play-along player — follows the sheet word by word, chords on the beat */}
      {hasSync && (
        <section className="mt-8">
          <SectionTitle>{tx(enMode, "پخش همراه برگه", "Play along with the sheet")}</SectionTitle>
          <PlayerCard
            playing={playing}
            time={clock}
            duration={duration}
            currentChord={chordNow ? t(chordNow.chord) : "N"}
            onToggle={toggle}
            onSeek={seek}
            nextChord={chordNext ? t(chordNext.chord) : null}
            beatsToNext={beatsToNext}
            beatInBar={beatNow ? beatNow.inBar : null}
            bpb={beats.length > 1 ? bpb : undefined}
            syncOffset={syncOffset}
            onSyncOffset={changeOffset}
            hideTransport
          />
        </section>
      )}

      {/* back to the line that is playing (after the user scrolled away) */}
      {hasSync && playing && !follow && activeRow >= 0 && (
        <button
          type="button"
          onClick={() => {
            setFollow(true);
            scrollToRow(activeRow);
          }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-1.5 gk-glass rounded-full px-4 py-2 text-xs shadow-lg"
        >
          <LocateFixed className="w-4 h-4" aria-hidden />
          {tx(enMode, "برگرد به خطی که پخش می‌شود", "Back to the playing line")}
        </button>
      )}

      {/* bot analysis card */}
      {song.bot && (
        <section className="mx-auto mt-12 max-w-2xl">
          <p className="flex items-center gap-2 font-extrabold">
            <Sparkles className="w-4.5 h-4.5 text-primary" aria-hidden />
            {tx(enMode, "تحلیل خودکار گیتارکینگ", "GuitarKing auto analysis")}
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {song.bot.duration ? (
              <Chip>{tx(enMode, "مدت:", "Duration:")} <b className="chord-latin">{song.bot.duration}</b></Chip>
            ) : null}
            <Chip>{tx(enMode, "تمپو:", "Tempo:")} <b>{song.bot.tempo}</b></Chip>
            <Chip>{tx(enMode, "کلید:", "Key:")} <b className="chord-latin">{song.bot.key}</b></Chip>
            <Chip>
              {tx(enMode, "اطمینان:", "Confidence:")}{" "}
              <b>
                {botConfidence(song.bot.confidence)}
                {tx(enMode, "٪", "%")}
              </b>
            </Chip>
          </div>
          <div className="mt-4 space-y-2">
            {song.bot.sections.map((bs, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-2.5 border-b border-foreground/[0.07] px-1 py-2.5 last:border-0"
              >
                <span className="chord-latin min-w-6 h-6 px-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-black flex items-center justify-center whitespace-nowrap">
                  {bs.label}
                </span>
                <span className="chord-latin text-xs text-muted-foreground" dir="ltr">
                  {bs.time}
                </span>
                <span className="flex flex-wrap gap-1.5" dir="ltr">
                  {bs.chords.map((c, ci) => (
                    <span
                      key={`${c}-${ci}`}
                      className="chord-latin text-xs font-black text-primary/80"
                    >
                      {t(c)}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
          {onPlayDemo && song.slug === "koo-beheshtemoon-amin-ghobad" && (
            <Button className="mt-5 gk-btn gk-btn-red" onClick={onPlayDemo}>
              {tx(enMode, "پخش و تحلیل کامل این آهنگ", "Play and fully analyze this song")}
            </Button>
          )}
        </section>
      )}
      </div>
    </div>
  );
}

/** engine confidence as a whole percent (data may carry 0-1 or 0-100) */
function botConfidence(v: unknown): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(n <= 1 ? n * 100 : n);
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground [&_b]:text-foreground">
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center justify-center gap-4 font-fantasy text-3xl">
      <span aria-hidden className="h-px w-14 bg-gradient-to-l from-transparent to-primary/50" />
      {children}
      <span aria-hidden className="h-px w-14 bg-gradient-to-r from-transparent to-primary/50" />
    </h2>
  );
}

