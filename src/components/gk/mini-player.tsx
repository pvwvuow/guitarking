"use client";

/** Floating mini-player: fixed overlay, NO band/strip behind it and it
    takes no space in the page flow (content is never pushed down).
    Drag it vertically (pointer/touch, anywhere on the pill except the
    controls): pull it down and release and it drops/snaps floating at
    the bottom; pull it up and it snaps back under the header. The
    chosen dock persists in localStorage. Audio lives in the global
    player store, so it survives scrolling and page changes. Poster
    carries play/pause; clicking the bar elsewhere opens the song. */

import { useEffect, useId, useRef, useState } from "react";
import { songPath } from "@/lib/song-paths";
import { ChevronUp, Pause, Play, Volume1, Volume2, VolumeX, X } from "lucide-react";
import {
  playerClose,
  playerSeek,
  playerSetVolume,
  playerToggle,
  playerToggleMute,
  usePlayer,
} from "@/lib/player-store";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { fmtTime } from "@/lib/format";
import { SeekBar } from "./seek-bar";
import { Slider } from "@/components/ui/slider";
import { goSong } from "@/lib/nav";
import { getPlayerDockMode, isDesktopViewport, PLAYER_DESKTOP_MIN, setPlayerDockMode, setPlayerReveal, usePlayerDockMode, usePlayerReveal, type PlayerDockMode } from "@/lib/player-dock";

const DOCK_KEY = "gk-mini-dock";
const SEMI_MS = 3200; // semi-docked branch shows a few seconds, then merges into the nav
const TOP_OFFSET = 72; // just under the 64px header

export function MiniPlayer({ currentSlug }: { currentSlug: string | null }) {
  const enMode = useEnNames();
  const { song, playing, time, duration, volume, muted, error, loading } = usePlayer();
  const rawMode = usePlayerDockMode();
  /* Desktop (>= lg) never docks: no semi branch, no merged nav, no
     curved morph — the bar only floats and drags up/down. Track the
     breakpoint live so resizing/zooming from the mobile layout to
     desktop while semi/merged drops straight back to floating
     instead of keeping the mobile docked shape on desktop. */
  const [isDesktop, setIsDesktop] = useState(isDesktopViewport);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${PLAYER_DESKTOP_MIN}px)`);
    const apply = () => {
      setIsDesktop(mq.matches);
      if (mq.matches && (getPlayerDockMode() === "semi" || getPlayerDockMode() === "merged")) {
        setPlayerDockMode("float-bottom");
        setPlayerReveal(0, false);
        try { window.localStorage.setItem(DOCK_KEY, "bottom"); } catch {}
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const mode: PlayerDockMode = isDesktop && (rawMode === "semi" || rawMode === "merged") ? "float-bottom" : rawMode;
  const { reveal, active: revealActive } = usePlayerReveal();
  const setMode = (next: PlayerDockMode) => {
    setPlayerDockMode(next);
    try { window.localStorage.setItem(DOCK_KEY, next === "float-top" ? "top" : "bottom"); } catch {}
  };
  // first mount: restore the saved dock (bottom on mobile starts semi, then merges)
  useEffect(() => {
    let saved = "top";
    try { saved = window.localStorage.getItem(DOCK_KEY) || "top"; } catch {}
    if (saved === "bottom") setPlayerDockMode(window.innerWidth < 1024 ? "semi" : "float-bottom");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [dragY, setDragY] = useState<number | null>(null); // live top px while dragging
  const [bounds, setBounds] = useState<{ left: number; width: number; top: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startClientY: number; startTop: number; moved: boolean; pointerId: number; captured: boolean } | null>(null);
  const suppressClickRef = useRef(false);


  // keep the floating bar aligned with the app panel (not the sidebar)
  // and recompute its docked top on resize
  useEffect(() => {
    if (!song) return;
    const measure = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const panel = wrap.parentElement?.getBoundingClientRect();
      const h = wrap.offsetHeight || 56;
      const navH = document.querySelector(".gk-bottom-nav")?.getBoundingClientRect().height || 72;
      // Merge moment restored (Mohammad 2026-12-26: «فقط اون لحظه
      // ادغام رو به آخرین نسخه برگردون»): semi, the player bar ITSELF
      // descends and attaches — its flared base overlaps 26px INTO
      // the nav pill, no gap, no separate neck piece (gk-v110 morph,
      // gk-v124 grey-rectangle fix). float-bottom keeps a clear gap.
      const bottomGap = !isDesktop
        ? 16 + navH + (mode === "float-bottom" ? 14 : -26)
        : 14;
      const top =
        mode === "float-top" ? TOP_OFFSET : Math.max(TOP_OFFSET, window.innerHeight - h - bottomGap);
      setBounds({
        left: panel ? panel.left : 0,
        width: panel ? panel.width : window.innerWidth,
        top,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [song, mode, isDesktop]);

  // semi-docked for a few seconds, then fully merge into the nav.
  // Any touch on the branch restarts the countdown (see onPointerDown).
  const [semiTick, setSemiTick] = useState(0);
  useEffect(() => {
    if (mode !== "semi" || !song || dragY !== null) return;
    if (window.innerWidth >= 1024) { setPlayerDockMode("float-bottom"); return; }
    const t = window.setTimeout(() => setPlayerDockMode("merged"), SEMI_MS);
    return () => window.clearTimeout(t);
  }, [mode, song, dragY, semiTick]);
  useEffect(() => { if (!song && mode === "merged") setPlayerDockMode("float-bottom"); }, [song, mode]);
  useEffect(() => { if (mode !== "merged") setPlayerReveal(0, false); }, [mode]);

  if (!song) return null;

  const merged = mode === "merged" && dragY === null;
  // gradual morph: 0 floating -> 1 docked branch, as it nears the nav
  const navTop = typeof window !== "undefined" ? window.innerHeight - 16 - (document.querySelector(".gk-bottom-nav")?.getBoundingClientRect().height || 72) : 0;
  const curTop = dragY ?? bounds?.top ?? TOP_OFFSET;
  const curH = wrapRef.current?.offsetHeight || 52;
  const gap = navTop - (curTop + curH) + 4; // px until tucked position
  const attachRaw = typeof window !== "undefined" && window.innerWidth < 1024 ? Math.min(1, Math.max(0, 1 - gap / 130)) : 0;
  // settled floating = full pill; settled semi/merged = branch; dragging morphs by proximity
  // desktop: attach is always 0 — plain floating pill, no dock morph at all
  const attach = isDesktop ? 0 : dragY !== null ? attachRaw : mode === "semi" || mode === "merged" ? 1 : 0;
  const ease = attach * attach * (3 - 2 * attach);
  const vw = typeof window !== "undefined" ? window.innerWidth : 400;
  const branchW = Math.min(324, vw - 56);
  const navW = Math.min(448, vw - 32); // bottom nav pill width (inset-x-4, max-w-md)
  const floatW = Math.min(1024, vw - 24);
  // The player element ITSELF morphs at the merge moment: its box
  // widens to nav width while its top stays branch-narrow, and a
  // clip-path on the bar flares its own underside out in concave
  // liquid curves to the full nav width at the base. No separate
  // skirt/neck/ghost piece between the bars.
  const boxW = floatW + (navW - floatW) * ease;
  const topW = floatW + (branchW - floatW) * ease;
  const inset = Math.max(0, (boxW - topW) / 2);
  // Floating height stays exactly the current pill (56px; desktop
  // ease is always 0, so fixed dimensions top and bottom); only the
  // attached branch grows taller as it melts into the nav.
  const barH = 56 + 22 * ease;
  const r = 28 - 4 * ease;
  /* Bottom corners round with the SAME radius while floating (ease 0
     = a true pill; the gk-v110 clip only rounded the top and cut the
     bottom corners square — the grey rectangle) and flatten to
     nothing as the base flares into the nav (ease 1). */
  const br = r * (1 - ease);
  const clip = `path('M ${inset + r} 0 L ${boxW - inset - r} 0 Q ${boxW - inset} 0 ${boxW - inset} ${r} C ${boxW - inset} ${barH - 20 * ease - br}, ${boxW - 4 * ease} ${barH - 10 * ease - br}, ${boxW} ${barH - br} Q ${boxW} ${barH} ${boxW - br} ${barH} L ${br} ${barH} Q 0 ${barH} 0 ${barH - br} C ${4 * ease} ${barH - 10 * ease - br}, ${inset} ${barH - 20 * ease - br}, ${inset} ${r} Q ${inset} 0 ${inset + r} 0 Z')`;
  const onThisSong = currentSlug === song.slug;
  const openSong = () => {
    if (!onThisSong) goSong(song.slug);
  };

  const clampTop = (y: number) => {
    const h = wrapRef.current?.offsetHeight || 56;
    const bottomGap = !isDesktop ? 16 + (document.querySelector(".gk-bottom-nav")?.getBoundingClientRect().height || 72) - 26 : 14;
    return Math.min(Math.max(y, TOP_OFFSET), Math.max(TOP_OFFSET, window.innerHeight - h - bottomGap));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (mode === "semi") setSemiTick((n) => n + 1);
    /* poster button included: a swipe starting on it drags the player
       and its click is suppressed on release (see endDrag), so a
       swipe-up never pauses the song; other controls stay excluded */
    const btn = (e.target as HTMLElement).closest("button,input,[role='slider']");
    if (btn && !btn.hasAttribute("data-gk-poster")) return;
    dragRef.current = {
      startClientY: e.clientY,
      startTop: dragY ?? bounds?.top ?? TOP_OFFSET,
      moved: false,
      pointerId: e.pointerId,
      captured: false,
    };
    /* Do NOT capture yet: capturing on pointerdown retargets the
       click to this container, so a tap on the poster (the
       play/pause button) never reached the button and pause did
       nothing (Mohammad 2026-12-25). Capture only once a real
       drag starts, below. */
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = e.clientY - d.startClientY;
    if (!d.moved && Math.abs(dy) > 6) {
      d.moved = true;
      try { (e.currentTarget as HTMLElement).setPointerCapture?.(d.pointerId); d.captured = true; } catch {}
    }
    if (d.moved) setDragY(clampTop(d.startTop + dy));
  };
  const endDrag = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d || !d.moved) {
      setDragY(null);
      return;
    }
    suppressClickRef.current = true;
    const h = wrapRef.current?.offsetHeight || 56;
    const dy = (dragY ?? d.startTop) - d.startTop;
    const mid = (dragY ?? TOP_OFFSET) + h / 2;
    const mobile = !isDesktop;
    if (mode === "semi" && dy < -60) {
      setMode("float-bottom"); // dragged up further: fully floating again
    } else if (mid > window.innerHeight / 2) {
      setMode(mobile ? "semi" : "float-bottom"); // dropped down: semi, then auto-merge
      setSemiTick((n) => n + 1);
    } else {
      setMode("float-top");
    }
    setDragY(null); // transition animates the drop/snap to the dock
  };

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed z-[45] bg-transparent px-3 sm:px-4"
      dir={enMode ? "ltr" : "rtl"}
      style={{
        left: bounds?.left ?? 0,
        width: bounds?.width ?? "100%",
        top: dragY ?? bounds?.top ?? TOP_OFFSET,
        zIndex: 45,
        transition: dragY === null ? "top .5s cubic-bezier(.22,1,.36,1)" : "none",
      }}
    >
      <div
        key={song.slug}
        role={onThisSong ? undefined : "button"}
        tabIndex={onThisSong ? undefined : 0}
        aria-label={
          onThisSong
            ? undefined
            : tx(enMode, `رفتن به برگه‌ی آکورد ${song.title}`, `Open the chord sheet for ${song.titleEn}`)
        }
        title={tx(enMode, "بکش بالا یا پایین تا جاش عوض بشه", "Drag up or down to move the player")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={(e) => {
          if (suppressClickRef.current) {
            suppressClickRef.current = false;
            return;
          }
          if ((e.target as HTMLElement).closest("button,input,[role='slider']")) return;
          openSong();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.target === e.currentTarget) openSong();
        }}
        style={{
          maxWidth: boxW,
          height: barH,
          clipPath: clip,
          // ONE material in EVERY state (Mohammad 2026-12-27: merged
          // is correct, floating must look exactly the same — brought
          // down or floating, mobile or desktop, its appearance must
          // not change). The merged/attached form is the reference:
          // near-opaque 94% glass (gk-v110/v124, so the 26px overlap
          // into the nav shows no seam/ghost band), inset ring +
          // top highlight. Floating used to render
          // 65% with its own drop-shadow, so over a dark page the
          // pill dissolved and only the controls floated.
          background: "color-mix(in oklab, var(--background) 94%, transparent)",
          boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--foreground) 14%, transparent), inset 0 1px 0 rgba(255,255,255,.12)",
          // The nav pill reads as a pill because of its two-layer
          // drop shadow; clip-path clips box-shadow, so the floating
          // player carries the same shadow as drop-shadow filters.
          // It fades out only as the branch melts into the nav, so
          // the approved merged state is untouched.
          filter: `drop-shadow(0 ${18 * (1 - ease)}px ${22 * (1 - ease)}px rgba(0,0,0,${0.5 * (1 - ease)})) drop-shadow(0 ${4 * (1 - ease)}px ${7 * (1 - ease)}px rgba(0,0,0,${0.28 * (1 - ease)}))`,
          gap: 10 - 4 * ease,
          paddingTop: 6 - 1 * ease,
          paddingBottom: 6 + 20 * ease,
          paddingInlineStart: 6 + inset,
          paddingInlineEnd: 8 + inset,
          // merged: sunk into the nav; while the finger drags up on the
          // nav, `reveal` grows it back out progressively, finger-linked
          transform: merged
            ? `translateY(${46 * (1 - reveal)}px) scale(${0.82 + 0.18 * reveal})`
            : "translateY(0px)",
          opacity: merged ? reveal : 1,
          pointerEvents: merged ? "none" : undefined,
          transition: dragY === null && !revealActive ? "max-width .55s cubic-bezier(.22,1,.36,1),height .55s cubic-bezier(.22,1,.36,1),clip-path .55s cubic-bezier(.22,1,.36,1),padding .55s cubic-bezier(.22,1,.36,1),transform .55s cubic-bezier(.22,1,.36,1),opacity .45s ease,filter .55s ease" : "none",
        }}
        className={
          // Bottom-nav glass family (shared class: blur/saturate);
          // the inline material above is constant in every state.
          "gk-mini-pop gk-nav-material isolate pointer-events-auto relative mx-auto flex w-full touch-none select-none items-center gap-2.5 py-1.5 pe-2 ps-1.5 sm:gap-3 sm:pe-3 " +
          (dragY !== null ? "cursor-grabbing " : "cursor-grab ")
        }
      >
        {/* the poster IS the play/pause button (Mohammad 2026-12-25):
            no separate black button; icon sits on the artwork */}
        <button
          type="button"
          data-gk-poster
          onClick={() => { if (suppressClickRef.current) { suppressClickRef.current = false; return; } playerToggle(); }}
          aria-label={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          title={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          style={{width:44-6*ease,height:44-6*ease}}
          className="relative shrink-0 rounded-full ring-1 ring-foreground/15 transition hover:scale-105 active:scale-95"
        >
          <img src={song.poster} alt="" aria-hidden className="h-full w-full rounded-full object-cover" draggable={false} />
          <span aria-hidden className="absolute inset-0 flex items-center justify-center rounded-full bg-black/25 text-white">
            {playing ? <Pause className="h-5 w-5 fill-current drop-shadow" /> : <Play className="h-5 w-5 translate-x-px fill-current drop-shadow" />}
          </span>
          {loading && <span aria-hidden className="gk-load-ring pointer-events-none absolute -inset-[3px] rounded-full" />}
        </button>

        {/* title / artist */}
        <span className="min-w-0 flex-1 basis-24 sm:basis-44">
          <span style={{fontSize:14-0.5*ease}} className={(enMode ? "font-magazine italic " : "") + "block truncate font-black leading-5 text-foreground"}>
            {enMode ? song.titleEn : song.title}
          </span>
          <span className="block truncate text-[11px] font-bold leading-4 text-muted-foreground">
            {error
              ? tx(enMode, "فایل صوتی لود نشد؛ دوباره پخش را بزن", "Audio did not load; press play again")
              : enMode
                ? song.artistEn
                : song.artist}
          </span>
        </span>

        {/* seek */}
        <span style={{opacity:1-ease}} className={(ease>0.6?"hidden ":"")+"chord-latin shrink-0 text-[10px] tabular-nums text-muted-foreground sm:text-[11px]"} dir="ltr">
          {fmtTime(time)} / {fmtTime(duration)}
        </span>
        <div className="min-w-0 overflow-hidden" dir="ltr" style={{ flexGrow: 1 - ease, flexBasis: 0, opacity: 1 - ease, display: ease > 0.85 ? "none" : undefined }}>
          <SeekBar
            time={time}
            duration={duration}
            onSeek={playerSeek}
            label={tx(enMode, "جلو و عقب بردن آهنگ", "Seek through the song")}
            trackClassName="bg-foreground/20"
          />
        </div>

        {/* volume */}
        <div className="hidden shrink-0 items-center gap-1.5 border-s border-foreground/10 ps-2 md:flex">
          <button
            type="button"
            onClick={playerToggleMute}
            aria-label={muted || volume === 0 ? tx(enMode, "صدا را روشن کن", "Unmute") : tx(enMode, "صدا را قطع کن", "Mute")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4.5 w-4.5" aria-hidden />
            ) : volume < 0.5 ? (
              <Volume1 className="h-4.5 w-4.5" aria-hidden />
            ) : (
              <Volume2 className="h-4.5 w-4.5" aria-hidden />
            )}
          </button>
          <div className="w-20" dir="ltr">
            <Slider
              value={[muted ? 0 : volume]}
              max={1}
              step={0.01}
              onValueChange={(v) => playerSetVolume(v[0])}
              aria-label={tx(enMode, "کم و زیاد کردن صدا", "Volume")}
            />
          </div>
        </div>

        {/* close */}
        <button
          type="button"
          onClick={playerClose}
          aria-label={tx(enMode, "بستن پخش‌کننده", "Close player")}
          title={tx(enMode, "بستن پخش‌کننده", "Close player")}
          style={{ width: 32 - 6 * ease, height: 32 - 6 * ease }}
          className="flex shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
        >
          <X className="h-4.5 w-4.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** Merged state, rendered inside the bottom nav (page.tsx). Isolated
    components so the per-frame player clock re-renders only these,
    never the whole page. */

/** The nav pill's top contour IS the seek bar: the track follows the
    pill's own curve, curving down and tapering/fading into the glass at
    both rounded ends — no straight line sitting on top of the nav.
    Drag/tap along the top edge to seek. */
export function MergedSeekBar({ enMode }: { enMode: boolean }) {
  const { time, duration } = usePlayer();
  const pct = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const boxRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(448);
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || 448));
    ro.observe(el); setW(el.clientWidth || 448);
    return () => ro.disconnect();
  }, []);
  /* Pill geometry (page.tsx): h-[72px] rounded-full => radius 36.
     Stroke rides 1.6px inside the pill edge so it reads as part of the
     glass rim, arcing down both ends to the pill's mid-height. */
  const R = 36, r = R - 1.6, arc = (Math.PI / 2) * r, straight = Math.max(0, w - 2 * R);
  const total = 2 * arc + straight;
  const d = (pct / 100) * total;
  let hx = R, hy = R - r;
  if (d < arc) { const a = d / r; hx = R - r * Math.cos(a); hy = R - r * Math.sin(a); }
  else if (d <= arc + straight) { hx = R + (d - arc); hy = R - r; }
  else { const a = (d - arc - straight) / r; hx = w - R + r * Math.sin(a); hy = R - r * Math.cos(a); }
  const path = `M ${R - r} ${R} A ${r} ${r} 0 0 1 ${R} ${R - r} L ${w - R} ${R - r} A ${r} ${r} 0 0 1 ${w - R + r} ${R}`;
  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(rect.width, Math.max(0, e.clientX - rect.left));
    /* Invert the contour: x -> arc-length along the curved top edge. */
    let dist: number;
    if (x < R) dist = r * Math.acos(Math.min(1, Math.max(-1, (R - x) / r)));
    else if (x > w - R) dist = arc + straight + r * Math.asin(Math.min(1, Math.max(-1, (x - (w - R)) / r)));
    else dist = arc + (x - R);
    if (duration > 0) playerSeek(Math.min(1, Math.max(0, dist / total)) * duration);
  };
  return (
    <div ref={boxRef} role="slider" aria-label={tx(enMode, "جلو و عقب بردن آهنگ", "Seek through the song")}
      aria-valuemin={0} aria-valuemax={Math.round(duration || 0)} aria-valuenow={Math.round(time || 0)} tabIndex={0} dir="ltr"
      onKeyDown={(e) => { if (e.key === "ArrowRight") playerSeek(Math.min(duration, time + 5)); if (e.key === "ArrowLeft") playerSeek(Math.max(0, time - 5)); }}
      onPointerDown={(e) => { e.stopPropagation(); (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); seek(e); }}
      onPointerMove={(e) => { if (e.buttons > 0) seek(e); }}
      className="absolute inset-x-0 top-0 z-10 h-[18px] cursor-pointer touch-none">
      <svg aria-hidden className="pointer-events-none absolute left-0 top-0 overflow-visible" width={w} height={2 * R} viewBox={`0 0 ${w} ${2 * R}`}>
        <defs>
          {/* Ends taper into the glass instead of stopping as a line. */}
          <linearGradient id={`gk-seek-fade-${uid}`} x1="0" y1="0" x2={w} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.07" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="0.16" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.84" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.93" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`gk-seek-mask-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={2 * R}>
            <rect x="0" y="0" width={w} height={2 * R} fill={`url(#gk-seek-fade-${uid})`} />
          </mask>
        </defs>
        <g mask={`url(#gk-seek-mask-${uid})`} fill="none" strokeLinecap="round">
          <path d={path} className="stroke-foreground/20" strokeWidth="2.2" />
          <path d={path} className="stroke-primary" strokeWidth="2.2" pathLength={100}
            strokeDasharray={`${pct} 100`} style={{ filter: "drop-shadow(0 0 5px rgba(220,38,38,.45))" }} />
        </g>
        <circle cx={hx} cy={hy} r="3" className="fill-primary" style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,.4))" }} />
      </svg>
    </div>
  );
}

/** Home slot while merged: tap = play/pause, hold (480ms) = go Home. */
export function MergedHomeButton({ enMode, onHome }: { enMode: boolean; onHome: () => void }) {
  const { playing } = usePlayer();
  // brief swipe-up hint written INSIDE the nav pill right after
  // merging (it takes the play label's place for ~2.8s, same type as
  // every nav label, no floating pill above the bar), so the user
  // learns the gesture that brings the player back
  const [hint, setHint] = useState(true);
  useEffect(() => { const t = window.setTimeout(() => setHint(false), 2800); return () => window.clearTimeout(t); }, []);
  const holdRef = useRef<{ timer: number; held: boolean; startY: number; swiped: boolean } | null>(null);
  const Icon = playing ? Pause : Play;
  return (
    <button type="button"
      aria-label={playing ? tx(enMode, "توقف آهنگ (نگه دار برای خانه)", "Pause (hold for Home)") : tx(enMode, "پخش آهنگ (نگه دار برای خانه)", "Play (hold for Home)")}
      title={tx(enMode, "بزن: پخش/توقف — نگه دار: خانه", "Tap: play/pause — hold: Home")}
      onPointerDown={(e) => { const h = { timer: 0, held: false, startY: e.clientY, swiped: false }; holdRef.current = h; h.timer = window.setTimeout(() => { if (!h.swiped) { h.held = true; onHome(); } }, 480); }}
      onPointerMove={(e) => { const h = holdRef.current; if (h && Math.abs(e.clientY - h.startY) > 10) { h.swiped = true; window.clearTimeout(h.timer); } }}
      onPointerUp={() => { const h = holdRef.current; if (h) window.clearTimeout(h.timer); if (h && !h.held && !h.swiped) playerToggle(); holdRef.current = null; }}
      onPointerCancel={() => { const h = holdRef.current; if (h) window.clearTimeout(h.timer); holdRef.current = null; }}
      onPointerLeave={() => { const h = holdRef.current; if (h) window.clearTimeout(h.timer); }}
      onContextMenu={(e) => e.preventDefault()}
      className="relative flex h-[56px] touch-none select-none flex-col items-center justify-center gap-[3px] rounded-full text-[10.5px] font-black leading-none tracking-tight text-primary transition-all duration-300 active:scale-[.96]">
      <Icon className="h-[21px] w-[21px] fill-current" strokeWidth={2.2} />
      {/* label slot inside the nav surface: hint crossfades with the
          play/pause label in place, nothing floats above the bar */}
      <span aria-hidden className="relative block h-[13px] w-full">
        <span className="absolute inset-0 flex items-center justify-center gap-px whitespace-nowrap text-foreground/80 transition-all duration-500" style={{ opacity: hint ? 1 : 0, transform: `translateY(${hint ? 0 : 4}px)` }}>
          <ChevronUp className="h-3 w-3 animate-bounce text-primary" strokeWidth={2.6} />{tx(enMode, "بکش بالا", "Swipe up")}
        </span>
        <span className="absolute inset-0 flex items-center justify-center whitespace-nowrap transition-all duration-500" style={{ opacity: hint ? 0 : 1, transform: `translateY(${hint ? -4 : 0}px)` }}>
          {playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
        </span>
      </span>
    </button>
  );
}
