/* Renders Guitar King chord sheets as A4 PNG page(s) on a canvas.
   A4 + single tidy column (Mohammad, 2026-12-17): every page is exact
   A4 (1240x1754 logical, rendered 2x = 2480x3508, ~300dpi print).
   Lyrics never split into magazine columns, but two consecutive مصرع
   share one بیت row (small diamond between them) whenever the pair
   fits the column at a readable size — Mohammad asked for this so a
   song lands on ONE A4 page when it can. A pair that is too wide
   (e.g. تقاص, whose lines are already full بیت) stays one مصرع per
   row. Type stays readable: the largest size that fits one page wins;
   a longer song flows onto further A4 pages (…-p1.png, …-p2.png)
   instead of shrinking below the floor.
   Instrumental sections print as one compact progression line, not a
   row of dashes. No section captions — one continuous piece.
   Paper look: warm white, ink+wood double frame, watermark emblem,
   chords above lyrics, guitarking.ir credit at the foot.
   Repeats are written once, like on the page (src/lib/sheet-fold.ts):
   a block played twice in a row gets "↻ ×۲", a later repeat is one
   line "↻ تکرار «همخوان» Am Em7 Dm". A chord label is drawn only where
   the chord changes (not over an in-line repeat or a carried pickup). */

import type { AnalysisResult, ChordSegment } from "./types";
import type { SheetSeg, SongEntry } from "./songs";
import { chordLabel, faNum, foldSections, hidesChord, isSilent, lastDrawnChord, runChords } from "./sheet-fold";
import { transposeChord } from "./transpose";
import { fmtTime, keyLabelLatin } from "./format";

/* ── palette (mirrors the site theme) ── */
const INK = "#2e2924";
const INK_SOFT = "#3d3730";
const MUTED = "#7a7264";
const RED = "#c13b32";
const WOOD = "#b17f4e";
const PAPER = "#fdfcf7";
const LINE = "#e6dfd2";

/* A4 portrait: 1240x1754 logical, rendered at SCALE=2 -> 2480x3508 */
const W = 1240;
const H = 1754;
const SCALE = 2;
const M = 88; // page margin
const CW = W - M * 2; // content width

const F_BODY = 'Vazirmatn, "Segoe UI", Tahoma, sans-serif';
const F_TITLE = 'Gulzar, Vazirmatn, serif'; // same as homepage .font-fantasy headings (Mohammad)
const F_BRAND = '"Cinzel Decorative", Vazirmatn, serif';

export const SHEET_CREDIT = "GuitarKing · gitarking.ir";

type Ctx = CanvasRenderingContext2D;

/* ── low-level helpers ──────────────────────────────────────────────────────────────── */

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error("image load failed"));
    im.src = src;
  });
}

async function loadEmblem(): Promise<HTMLImageElement | null> {
  try {
    return await loadImage("/emblem.svg");
  } catch {
    return null;
  }
}

async function ensureFonts(): Promise<void> {
  const wanted = [
    '400 27px Vazirmatn',
    '500 28px Vazirmatn',
    '700 22px Vazirmatn',
    '800 29px Vazirmatn',
    '700 24px "Cinzel Decorative"',
    '400 58px Gulzar',
    '400 34px Gulzar',
  ];
  try {
    await Promise.all(
      wanted.map((f) => document.fonts.load(f).catch(() => undefined))
    );
    await document.fonts.ready;
  } catch {
    /* fonts unavailable — system fallback still renders */
  }
}

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  const rad = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function diamond(ctx: Ctx, cx: number, cy: number, s: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.lineTo(cx + s, cy);
  ctx.lineTo(cx, cy + s);
  ctx.lineTo(cx - s, cy);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** set latin (LTR) text mode */
function latin(ctx: Ctx) {
  ctx.direction = "ltr";
  try { (ctx as Ctx & { letterSpacing: string }).letterSpacing = "0px"; } catch { /* noop */ }
}
/** set persian (RTL) text mode */
function fa(ctx: Ctx) {
  ctx.direction = "rtl";
  try { (ctx as Ctx & { letterSpacing: string }).letterSpacing = "0px"; } catch { /* noop */ }
}

/* ── page furniture ───────────────────────────────────────────────────── */

function drawFrame(ctx: Ctx) {
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  // outer ink frame
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  // inner wood frame
  ctx.strokeStyle = WOOD;
  ctx.lineWidth = 1.4;
  ctx.globalAlpha = 0.75;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.globalAlpha = 1;
  // corner diamonds (inner frame corners)
  const c = 36;
  const s = 5;
  diamond(ctx, c, c, s, WOOD);
  diamond(ctx, W - c, c, s, WOOD);
  diamond(ctx, c, H - c, s, WOOD);
  diamond(ctx, W - c, H - c, s, WOOD);
  ctx.restore();
}

function brandRow(ctx: Ctx, y: number): number {
  // centered: ✦ GUITAR KING ✦
  latin(ctx);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.save();
  try {
    (ctx as Ctx & { letterSpacing: string }).letterSpacing = "5px";
  } catch {
    /* older browsers */
  }
  ctx.font = `700 22px ${F_BRAND}`;
  ctx.fillStyle = INK;
  ctx.fillText("GUITAR KING", W / 2, y);
  ctx.restore();
  const brandW = Math.max(ctx.measureText("GUITAR KING").width + 30, 190);
  diamond(ctx, W / 2 - brandW / 2 - 20, y - 8, 4.5, RED);
  diamond(ctx, W / 2 + brandW / 2 + 20, y - 8, 4.5, RED);
  return y;
}

function ornamentRule(ctx: Ctx, y: number): number {
  ctx.save();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(M, y);
  ctx.lineTo(W - M, y);
  ctx.stroke();
  diamond(ctx, W / 2, y, 5, WOOD);
  ctx.restore();
  return y;
}

function drawWatermark(ctx: Ctx, img: HTMLImageElement | null, cy: number) {
  if (!img) return;
  const h = 700;
  const w = (img.width / img.height) * h;
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.drawImage(img, W / 2 - w / 2, cy - h / 2, w, h);
  ctx.restore();
}

function footer(ctx: Ctx, y: number, pageLabel?: string, credit?: string): number {
  ornamentRule(ctx, y);
  if (pageLabel) {
    fa(ctx);
    ctx.textAlign = "left";
    ctx.font = `500 19px ${F_BODY}`;
    ctx.fillStyle = MUTED;
    ctx.fillText(pageLabel, M, y + 42);
  }
  latin(ctx);
  ctx.textAlign = "center";
  ctx.save();
  try {
    (ctx as Ctx & { letterSpacing: string }).letterSpacing = "2px";
  } catch {
    /* noop */
  }
  ctx.font = `700 21px ${F_BRAND}`;
  ctx.fillStyle = INK_SOFT;
  ctx.fillText(credit ? `${SHEET_CREDIT}  ·  ${credit}` : SHEET_CREDIT, W / 2, y + 42);
  ctx.restore();
  return y + 42;
}

/** centered meta line: parts separated by small red diamonds */
function metaLine(ctx: Ctx, parts: string[], y: number): number {
  fa(ctx);
  ctx.font = `500 21px ${F_BODY}`;
  ctx.fillStyle = INK_SOFT;
  const gap = 26;
  const widths = parts.map((p) => ctx.measureText(p).width);
  const total =
    widths.reduce((a, b) => a + b, 0) + gap * 2 * (parts.length - 1);
  let x = W / 2 - total / 2;
  parts.forEach((p, i) => {
    ctx.textAlign = "left";
    ctx.fillText(p, x, y);
    x += widths[i] + gap;
    if (i < parts.length - 1) {
      diamond(ctx, x, y - 7, 4, RED);
      x += gap;
    }
  });
  return y;
}

/* ── download ─────────────────────────────────────────────────────────────────── */

async function savePng(canvas: HTMLCanvasElement, name: string) {
  const blob = await new Promise<Blob | null>((res) =>
    canvas.toBlob(res, "image/png")
  );
  if (!blob) throw new Error("export failed");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/* ── single-sheet fitting engine ──────────────────────────────────────
   One continuous flow of rows. For a candidate type size and column
   count we measure every row, then greedily fill the columns top-down
   (right to left, RTL). The first (size, columns) pair that fits wins;
   sizes step down only after 3 columns still overflow. */

interface Row {
  h: number;
  /** pure air between sections — dropped at the top of a page */
  spacer?: boolean;
  paint: (ctx: Ctx, colRight: number, colW: number, y: number) => void;
}

/** pack rows into A4 pages; first page body is shorter (full header) */
function paginate(rows: Row[], firstBodyH: number, restBodyH: number): Row[][] {
  const pages: Row[][] = [[]];
  let cap = firstBodyH;
  let used = 0;
  for (const r of rows) {
    if (r.spacer && used === 0) continue;
    if (used + r.h > cap && used > 0) {
      pages.push([]);
      cap = restBodyH;
      used = 0;
      if (r.spacer) continue;
    }
    pages[pages.length - 1].push(r);
    used += r.h;
  }
  return pages.filter((pg) => pg.length);
}

const COL_GAP = 46;

/** greedy pack rows into `cols` columns of height `ch`; false if overflow */
function packRows(rows: Row[], ch: number, cols: number): boolean {
  let used = 0;
  let col = 0;
  for (const r of rows) {
    if (used + r.h > ch) {
      col += 1;
      used = 0;
      if (col >= cols) return false;
    }
    used += r.h;
  }
  return true;
}

/** columns flow right→left (RTL); returns left x of column c */
function colLeft(c: number, colW: number, cols: number): number {
  return W - M - colW - c * (colW + COL_GAP);
}

/* ── song sheet (archive entries, with lyrics) ──────────────────────── */

interface Seg {
  chord: string;
  text: string;
  /** width of the whole segment box at current size */
  w: number;
  /** local shrink factor for over-wide segments (rare) */
  k: number;
  /** lyric text width + first-word width: the chord anchors above the
      FIRST word of its segment (where the change happens), never the
      middle of a long segment */
  tw?: number;
  fw?: number;
  /** the small diamond between the two halves of a beyt */
  spacer?: boolean;
}

function layoutSongRows(
  ctx: Ctx,
  song: SongEntry,
  semi: number,
  F: number,
  colW: number,
  folded = true
): Row[] {
  const t = (c: string) => transposeChord(c, semi);
  const chordFont = (k = 1) => `800 ${Math.max(13, (F + 2) * k)}px ${F_BODY}`;
  const textFont = (k = 1) => `400 ${Math.max(12, F * k)}px ${F_BODY}`;
  /* vertical rhythm: compact chord↔lyric pairing — the user asked to
     kill the dead air between a chord and its word; rows still breathe
     enough that a chord can't be misread as belonging to the line above */
  const chordOff = F * 0.88; // chord baseline from row top
  const lyricOff = chordOff + F * 1.0; // lyric baseline
  const rowH = lyricOff + F * 0.28; // room for descenders
  const rowGap = F * 0.72; // air between rows (tight enough for بیت rows)
  const segPad = 4;
  const segGap = Math.max(8, F * 0.32);

  fa(ctx);
  ctx.font = textFont();
  const textW = (s: string, k = 1) => {
    ctx.font = textFont(k);
    return ctx.measureText(s).width;
  };
  latin(ctx);
  const chordW = (s: string, k = 1) => {
    ctx.font = chordFont(k);
    return ctx.measureText(s).width;
  };

  const rows: Row[] = [];
  const fold = foldSections(song.sections, folded);
  const noteH = F * 1.25;
  /** one muted note line: "↻ …" (Persian) + chords (Latin, red) */
  const noteRow = (label: string, chords: string[]) =>
    rows.push({
      h: noteH + rowGap * 0.6,
      paint: (c2, colRight, cw, y) => {
        const base = y + F * 0.55;
        fa(c2);
        c2.font = `500 ${Math.max(12, F * 0.82)}px ${F_BODY}`;
        const lw = c2.measureText(label).width;
        let chw = 0;
        if (chords.length) {
          latin(c2);
          c2.font = `800 ${Math.max(12, F * 0.82)}px ${F_BODY}`;
          chw = c2.measureText(chords.map(t).join("   ")).width + F * 0.6;
        }
        // centered on the page, like the lyric rows
        const right = colRight - Math.max(0, (cw - (lw + chw)) / 2);
        fa(c2);
        c2.textAlign = "right";
        c2.font = `500 ${Math.max(12, F * 0.82)}px ${F_BODY}`;
        c2.fillStyle = MUTED;
        c2.fillText(label, right, base);
        if (chords.length) {
          latin(c2);
          c2.textAlign = "right";
          c2.font = `800 ${Math.max(12, F * 0.82)}px ${F_BODY}`;
          c2.fillStyle = RED;
          c2.fillText(chords.map(t).join("   "), right - lw - F * 0.6, base);
        }
      },
    });

  let prevChord: string | undefined;
  for (const view of fold.views) {
    if (view.kind === "again") continue;
    const sec = song.sections[view.s];
    // a little more air between sections (verse / chorus), like the page
    if (rows.length) rows.push({ h: F * 0.5, spacer: true, paint: () => {} });
    if (view.kind === "repeat") {
      const src = song.sections[view.of];
      const name = src.label.replace(/^تکرار\s+/, "").trim() || src.label;
      const part = view.count < src.lines.length ? ` (${faNum(view.count)} خط)` : "";
      const times = view.times > 1 ? ` ×${faNum(view.times)}` : "";
      noteRow(
        `↻ تکرار «${name}»${part}${times}`,
        runChords(src.lines.slice(view.from, view.from + view.count))
      );
      continue;
    }
    // instrumental section (no sung words): one compact progression
    // line — consecutive duplicates and whole-cycle repeats compressed
    const sung = sec.lines.flat().filter((g) => g.text.trim() && g.text.trim() !== "—" && !g.text.includes("بداهه") && !g.text.includes("سولو"));
    if (!sung.length) {
      let prog: string[] = [];
      for (const g of sec.lines.flat())
        if (g.chord && prog[prog.length - 1] !== g.chord) prog.push(g.chord);
      let times = 1;
      for (let period = 3; period <= prog.length / 2; period++) {
        const cyc = prog.slice(0, period);
        let n = 0;
        while (prog.slice(n * period, (n + 1) * period).join() === cyc.join()) n++;
        const rest = prog.slice(n * period);
        if (n >= 2 && rest.every((c, i) => c === cyc[i])) {
          prog = cyc;
          times = n;
          break;
        }
      }
      noteRow(
        `بداهه‌ی گیتار${times > 1 ? ` ↻ ×${faNum(times)}` : ""}`,
        prog
      );
      if (prog.length) prevChord = prog[prog.length - 1];
      continue;
    }
    /* بیت rows (Mohammad, 2026-12-17): pair two consecutive مصرع into
       one row when the pair fits the column at this size, so the sheet
       can land on one A4 page. Pairs keep بیت alignment (0+1, 2+3…);
       a pair too wide for the column stays one مصرع per row, and an
       odd last مصرع sits alone. Chords keep their exact anchor words. */
    const dividerW = F * 0.9;
    const prevOf: (string | undefined)[] = [];
    {
      let p = prevChord;
      sec.lines.forEach((ln, i) => {
        prevOf.push(p);
        p = lastDrawnChord(ln, p, sec.lines[i + 1] ?? song.sections[view.s + 1]?.lines[0]);
      });
      prevChord = p;
    }
    const lineWidth = (i: number) => {
      let w = 0;
      sec.lines[i].forEach((sg, si) => {
        const chord = hidesChord(sec.lines[i], si, prevOf[i], sec.lines[i + 1] ?? song.sections[view.s + 1]?.lines[0]) ? "" : chordLabel(sg, sg.chord, sec.lines[i], si);
        w += Math.max(textW(sg.text), chord ? chordW(t(chord)) : 0) + segPad * 2 + segGap;
      });
      return w - segGap;
    };
    const groups: number[][] = [];
    for (let i = 0; i < sec.lines.length; i += 2) {
      if (
        i + 1 < sec.lines.length &&
        lineWidth(i) + dividerW + segGap + lineWidth(i + 1) <= colW
      ) {
        groups.push([i, i + 1]);
      } else {
        groups.push([i]);
        if (i + 1 < sec.lines.length) groups.push([i + 1]);
      }
    }
    for (const grp of groups) {
      const line: (SheetSeg | null)[] = [];
      grp.forEach((i, n) => {
        if (n > 0) line.push(null);
        sec.lines[i].forEach((sg, si) => {
          const hide = hidesChord(sec.lines[i], si, prevOf[i], sec.lines[i + 1] ?? song.sections[view.s + 1]?.lines[0]);
          if (hide && isSilent(sg.text)) return; // no pointless dash
          line.push({ ...sg, text: isSilent(sg.text) ? "" : sg.text, chord: hide ? "" : chordLabel(sg, sg.chord, sec.lines[i], si) });
        });
      });
      // measure segments; wrap into visual lines within colW
      let cur: Seg[] = [];
      let curW = 0;
      const flush = () => {
        if (!cur.length) return;
        const segs = cur;
        rows.push({
          h: rowH + rowGap,
          paint: (c2, colRight, cw, y) => {
            // lyric column centered on the page (Mohammad 2026-12-17):
            // RTL flow, but the whole row is centered, not right-aligned
            const totalW =
              segs.reduce((acc, sg) => acc + sg.w, 0) +
              segGap * Math.max(0, segs.length - 1);
            let x = colRight - Math.max(0, (cw - totalW) / 2);
            for (const sg of segs) {
              const cx = x - sg.w / 2;
              const k = sg.k;
              if (sg.spacer) {
                diamond(c2, cx, y + lyricOff - F * 0.35, Math.max(2.5, F * 0.12), WOOD);
                x -= sg.w + segGap;
                continue;
              }
              // chord (none over an in-line repeat / a carried pickup)
              if (sg.chord) {
                latin(c2);
                c2.textAlign = "center";
                c2.font = chordFont(k);
                c2.fillStyle = RED;
                // anchor above the first word (RTL: right edge of the text)
                const textRight = cx + ((sg.tw ?? sg.w) * k) / 2;
                const anchor = textRight - ((sg.fw ?? sg.tw ?? sg.w) * k) / 2;
                c2.fillText(t(sg.chord), anchor, y + chordOff);
              }
              // lyric
              fa(c2);
              c2.textAlign = "center";
              c2.font = textFont(k);
              c2.fillStyle = INK_SOFT;
              c2.fillText(sg.text, cx, y + lyricOff);
              x -= sg.w + segGap;
            }
          },
        });
        cur = [];
        curW = 0;
      };
      for (const seg of line) {
        if (!seg) {
          // the beyt divider; dropped when the row wraps right here
          const w = dividerW;
          if (cur.length && curW + w <= colW) {
            cur.push({ chord: "", text: "", w, k: 1, spacer: true });
            curW += w + segGap;
          }
          continue;
        }
        const tw = textW(seg.text);
        const chw = seg.chord ? chordW(t(seg.chord)) : 0;
        let w = Math.max(tw, chw) + segPad * 2;
        let k = 1;
        if (w > colW) {
          // over-wide segment: shrink locally (floor 0.55)
          k = Math.max(0.55, (colW - segPad * 2) / w);
          w = colW;
        }
        if (curW + w > colW && cur.length) flush();
        cur.push({ chord: seg.chord, text: seg.text, w, k, tw, fw: textW(seg.text.split(/\s+/)[0] || seg.text) });
        curW += w + segGap;
      }
      flush();
    }
    if (view.times > 1) noteRow(`↻ ×${faNum(view.times)}`, []);
  }
  return rows;
}

/* header: brand, title, artist, meta line; returns body top y */
function paintSongHeader(ctx: Ctx, song: SongEntry, semi: number): number {
  let y = brandRow(ctx, 88) + 24;
  ornamentRule(ctx, y);
  y += 78;

  fa(ctx);
  ctx.textAlign = "center";
  ctx.font = `400 58px ${F_TITLE}`;
  ctx.fillStyle = INK;
  let title = song.title;
  while (ctx.measureText(title).width > CW && title.length > 4)
    title = title.slice(0, -2);
  ctx.fillText(title, W / 2, y);
  y += 66;

  ctx.font = `500 27px ${F_BODY}`;
  ctx.fillStyle = MUTED;
  ctx.fillText(song.artist, W / 2, y);
  y += 46;

  const parts = [song.genre, `گام ${transposeChord(song.key, semi)}`];
  if (song.tempo) parts.push(`تمپو ${song.tempo}`);
  parts.push(`سطح ${song.difficulty}`);
  if (semi !== 0)
    parts.push(`تغییر ${semi > 0 ? "+" : ""}${semi} نیم‌پرده`);
  metaLine(ctx, parts, y);
  y += 28;
  ornamentRule(ctx, y);
  y += 56;
  return y;
}

/** slim header for pages 2+: brand + «title — artist (ادامه)» */
function paintContinuationHeader(ctx: Ctx, song: SongEntry): number {
  let y = brandRow(ctx, 88) + 24;
  ornamentRule(ctx, y);
  y += 52;
  fa(ctx);
  ctx.textAlign = "center";
  ctx.font = `400 34px ${F_TITLE}`;
  ctx.fillStyle = INK;
  ctx.fillText(`${song.title} — ${song.artist} (ادامه)`, W / 2, y);
  y += 34;
  ornamentRule(ctx, y);
  return y + 48;
}

export async function downloadSongSheetImage(
  song: SongEntry,
  semi: number,
  folded = true
): Promise<void> {
  await ensureFonts();
  const emblem = await loadEmblem();

  const scratch = document.createElement("canvas");
  const sctx = scratch.getContext("2d");
  if (!sctx) throw new Error("canvas unavailable");

  const bodyTop = paintSongHeader(sctx, song, semi);
  const contTop = paintContinuationHeader(sctx, song);
  const footTop = H - 118;
  const firstBodyH = footTop - bodyTop - 20;
  const restBodyH = footTop - contTop - 20;

  /* largest readable size that fits ONE A4 page (بیت pairing kicks in
     as the size steps down and pairs start fitting the column); if
     none does, paginate at the readable floor — never cramp below it,
     never magazine columns */
  let pages: Row[][] | null = null;
  for (const F of [28, 27, 26, 25, 24, 23, 22]) {
    const rows = layoutSongRows(sctx, song, semi, F, CW, folded);
    const packed = paginate(rows, firstBodyH, restBodyH);
    if (packed.length === 1) {
      pages = packed;
      break;
    }
    if (F === 22) pages = packed; // long song: paginate at the floor
  }
  if (!pages) pages = [[]];

  for (let i = 0; i < pages.length; i++) {
    const canvas = document.createElement("canvas");
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas unavailable");
    ctx.scale(SCALE, SCALE);
    drawFrame(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(44, 44, W - 88, H - 88);
    ctx.clip();
    const top = i === 0 ? paintSongHeader(ctx, song, semi) : paintContinuationHeader(ctx, song);
    const bodyH = pages[i].reduce((acc, r) => acc + r.h, 0);
    drawWatermark(ctx, emblem, top + bodyH / 2);
    let used = 0;
    for (const r of pages[i]) {
      r.paint(ctx, W - M, CW, top + used);
      used += r.h;
    }
    ctx.restore();
    footer(
      ctx,
      footTop,
      pages.length > 1 ? `صفحه‌ی ${faNum(i + 1)} از ${faNum(pages.length)}` : undefined,
      song.credit?.name
    );
    const suffix = pages.length > 1 ? `-p${i + 1}` : "";
    await savePng(canvas, `guitarking-${song.slug}-chords${suffix}.png`);
    if (i + 1 < pages.length)
      await new Promise((res) => setTimeout(res, 350));
  }
}

/* ── bot analysis sheet (uploaded songs, no lyrics) ───────────────── */

interface BotSeg {
  chord: string;
  dim: boolean;
}

function layoutBotRows(
  ctx: Ctx,
  sections: { segments: ChordSegment[] }[],
  perRow: number,
  colW: number
): Row[] {
  const flat: BotSeg[] = [];
  for (const sec of sections)
    for (const sg of sec.segments)
      flat.push({ chord: sg.chord === "N" ? "—" : sg.chord, dim: sg.chord === "N" });

  const gap = 12;
  const chipW = (colW - gap * (perRow - 1)) / perRow;
  const chipH = 46;
  const rowGap = 14;
  const rows: Row[] = [];
  for (let i = 0; i < flat.length; i += perRow) {
    const segs = flat.slice(i, i + perRow);
    rows.push({
      h: chipH + rowGap,
      paint: (c2, colRight, _cw, y) => {
        segs.forEach((sg, j) => {
          const x = colRight - chipW - j * (chipW + gap); // RTL flow
          rr(c2, x, y - chipH + 12, chipW, chipH, 10);
          c2.fillStyle = sg.dim ? "#f5f1e8" : "#ffffff";
          c2.fill();
          c2.strokeStyle = sg.dim ? LINE : WOOD;
          c2.lineWidth = 1.2;
          c2.stroke();
          latin(c2);
          c2.textAlign = "center";
          c2.font = `700 21px ${F_BODY}`;
          c2.fillStyle = sg.dim ? MUTED : RED;
          c2.fillText(sg.chord, x + chipW / 2, y - chipH / 2 + 17);
        });
      },
    });
  }
  return rows;
}

function paintBotHeader(
  ctx: Ctx,
  fileName: string,
  r: AnalysisResult
): number {
  let y = brandRow(ctx, 96) + 26;
  ornamentRule(ctx, y);
  y += 72;

  // title (file name, LTR, shrink to fit)
  latin(ctx);
  ctx.textAlign = "center";
  ctx.font = `700 40px ${F_BODY}`;
  ctx.fillStyle = INK;
  let title = fileName.replace(/\.[^.]+$/, "") || "Untitled";
  while (ctx.measureText(title).width > CW && title.length > 4)
    title = title.slice(0, -2);
  ctx.fillText(title, W / 2, y);
  y += 66;

  fa(ctx);
  ctx.font = `500 24px ${F_BODY}`;
  ctx.fillStyle = MUTED;
  ctx.fillText("برگه‌ی اکوردِ شنیده‌شده توسط گیتارکینگ", W / 2, y);
  y += 48;

  metaLine(
    ctx,
    [
      `کلید ${keyLabelLatin(r.key)}`,
      `تمپو ${Math.round(r.tempo)}`,
      `مدت ${fmtTime(r.duration)}`,
      `اطمینان ${Math.round(r.confidence * 100)}٪`,
    ],
    y
  );
  y += 30;
  ornamentRule(ctx, y);
  y += 64;
  return y;
}

export async function downloadAnalysisSheetImage(
  fileName: string,
  r: AnalysisResult
): Promise<void> {
  await ensureFonts();
  const emblem = await loadEmblem();

  const scratch = document.createElement("canvas");
  const sctx = scratch.getContext("2d");
  if (!sctx) throw new Error("canvas unavailable");

  const bodyTop = paintBotHeader(sctx, fileName, r);
  const footTop = H - 118;
  const firstBodyH = footTop - bodyTop - 20;
  const restBodyH = footTop - 150 - 20;

  /* single column of chips on A4 pages — paginate, never squeeze */
  const rows = layoutBotRows(sctx, r.sections, 6, CW);
  const pages = paginate(rows, firstBodyH, restBodyH);

  for (let i = 0; i < pages.length; i++) {
    const canvas = document.createElement("canvas");
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas unavailable");
    ctx.scale(SCALE, SCALE);
    drawFrame(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(44, 44, W - 88, H - 88);
    ctx.clip();
    const top = i === 0 ? paintBotHeader(ctx, fileName, r) : 150;
    if (i > 0) brandRow(ctx, 88);
    drawWatermark(ctx, emblem, top + (footTop - top) / 2);
    let used = 0;
    for (const row of pages[i]) {
      row.paint(ctx, W - M, CW, top + used);
      used += row.h;
    }
    ctx.restore();
    footer(
      ctx,
      footTop,
      pages.length > 1 ? `صفحه‌ی ${faNum(i + 1)} از ${faNum(pages.length)}` : undefined
    );
    const safe =
      fileName.replace(/[^\w-]+/g, "-").replace(/-+/g, "-").slice(0, 40) ||
      "chords";
    const suffix = pages.length > 1 ? `-p${i + 1}` : "";
    await savePng(canvas, `guitarking-${safe}${suffix}.png`);
    if (i + 1 < pages.length)
      await new Promise((res) => setTimeout(res, 350));
  }
}
