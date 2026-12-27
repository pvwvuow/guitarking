"use client";

/** Floating mini-player (rebuilt gk-v145, merge fixed gk-v148,
    Mohammad 2026-12-27): ONE fixed pill — 56px tall, 28px radius
    (full semicircles both ends), 94% glass, no shadow — desktop
    top/bottom and mobile floating identical. Mobile brought down
    merges flush into the bottom nav (same measured rect, square
    bottom corners, nav material); dragging it down further (or a
    sideways swipe-off) hides it INTO the nav — nav top edge becomes
    the seek bar and Home becomes play/pause — and a swipe up on the
    nav brings it back. Drag decisions read the pointer ref, never
    stale state, and window-level move/up listeners mean a fast or
    off-element release can never leave it stuck mid-drag.
    Poster carries play/pause; clicking elsewhere opens the song. */

import { useEffect, useId, useRef, useState } from "react";
import { ChevronUp, Pause, Play, Volume1, Volume2, VolumeX, X } from "lucide-react";
import {
  playerClose,
  playerRestore,
  readSavedPlayer,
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
import { getSongMeta } from "@/lib/songs-meta";
import { songPoster } from "@/lib/artists";
import { isDesktopViewport, PLAYER_DESKTOP_MIN, setPlayerDockMode, usePlayerDockMode, type PlayerDockMode } from "@/lib/player-dock";

const DOCK_KEY = "gk-mini-dock";
const TOP_OFFSET = 72; // just under the 64px header
const PILL_H = 56;
const PILL_R = 28; // full semicircles
const DESKTOP_BOTTOM_GAP = 18; // definite: whole pill + shadow visible
const HIDE_OVERSHOOT = 72;
const AUTO_HIDE_MS = 3200; // old semi behaviour: docked player showed a few seconds, then merged into the nav

export function MiniPlayer({ currentSlug }: { currentSlug: string | null }) {
  const enMode = useEnNames();
  const { song, playing, time, duration, volume, muted, error, loading } = usePlayer();
  const rawMode = usePlayerDockMode();
  const [isDesktop, setIsDesktop] = useState(isDesktopViewport);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${PLAYER_DESKTOP_MIN}px)`);
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  /* semi is retired (resolves to the merged dock); merged is the
     REAL hidden-into-nav state again (gk-v148: in v147 it was
     converted straight back to float-bottom, so the player could
     never hide and nav swipe-up was dead code). Desktop has no nav,
     so merged there resolves to the bottom dock. */
  const mode: PlayerDockMode =
    rawMode === "float-top" ? "float-top"
    : rawMode === "merged" && !isDesktop ? "merged"
    : rawMode === "float-above" && !isDesktop ? "float-above"
    : "float-bottom";
  useEffect(() => {
    if (rawMode === "semi" || ((rawMode === "merged" || rawMode === "float-above") && isDesktop) || (!song && rawMode === "merged")) {
      setPlayerDockMode("float-bottom");
    }
  }, [rawMode, isDesktop, song]);
  const setMode = (next: PlayerDockMode) => {
    setPlayerDockMode(next);
    try { window.localStorage.setItem(DOCK_KEY, next === "float-top" ? "top" : "bottom"); } catch {}
  };
  // first mount: restore the saved song + dock (gk-v154). A song
  // that was playing/paused before reload or app close comes back
  // PAUSED behind the nav (merged/hidden: seek bar on the nav edge,
  // Home = play) at its saved position — never autoplay, swipe up
  // or tap play resumes. Desktop has no nav: saved dock as before.
  // A slug no longer in the catalogue is dropped, no broken player.
  useEffect(() => {
    const savedPlayer = readSavedPlayer();
    if (savedPlayer) {
      const meta = getSongMeta(savedPlayer.song.slug);
      if (meta) {
        playerRestore({ ...savedPlayer, song: { ...savedPlayer.song, slug: meta.slug, title: meta.title, artist: meta.artist, poster: songPoster(meta) } });
        if (!isDesktopViewport()) { setPlayerDockMode("merged"); return; }
      } else {
        try { window.localStorage.removeItem("gk-player-state"); } catch {}
      }
    }
    let saved = "top";
    try { saved = window.localStorage.getItem(DOCK_KEY) || "top"; } catch {}
    if (saved === "bottom") setPlayerDockMode("float-bottom");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [drag, setDrag] = useState<{ top: number; x: number } | null>(null);
  const [bounds, setBounds] = useState<{ left: number; width: number; top: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number; startClientX: number; startClientY: number;
    lastClientX: number; lastClientY: number; startTop: number;
    startMode: PlayerDockMode; moved: boolean; captured: boolean; onSeek: boolean; startTime: number;
    samples: { t: number; y: number }[];
    cleanup: () => void;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef(0);

  const navRect = () => document.querySelector(".gk-bottom-nav")?.getBoundingClientRect() ?? null;
  const dockTop = () => {
    if (isDesktop) return Math.max(TOP_OFFSET, window.innerHeight - PILL_H - DESKTOP_BOTTOM_GAP);
    const nav = navRect();
    /* measured nav rect, safe-area included: merged pill bottom is
       EXACTLY the nav top, same left/width — no padding arithmetic
       that can drift off-centre (Mohammad: «مرکز صفحه نیست») */
    return nav ? nav.top - PILL_H : Math.max(TOP_OFFSET, window.innerHeight - PILL_H - 88);
  };

  // position: desktop keeps panel alignment; mobile floating is
  // viewport-centred, merged/hidden copy the nav rect exactly
  useEffect(() => {
    if (!song) return;
    const measure = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      if (isDesktop) {
        const panel = wrap.parentElement?.getBoundingClientRect();
        const width = Math.min(1024, (panel ? panel.width : window.innerWidth) - 24);
        const left = (panel ? panel.left : 0) + ((panel ? panel.width : window.innerWidth) - width) / 2;
        setBounds({ left, width, top: mode === "float-top" ? TOP_OFFSET : dockTop() });
      } else if (mode === "float-top") {
        const width = window.innerWidth - 24;
        setBounds({ left: 12, width, top: TOP_OFFSET });
      } else if (mode === "float-above") {
        /* detached floating pill: same width/left as float-top,
           hovering 10px above the nav, full pill radius, 94% glass */
        const nav = navRect();
        const width = window.innerWidth - 24;
        setBounds({ left: 12, width, top: nav ? nav.top - PILL_H - 10 : dockTop() - 10 });
      } else {
        const nav = navRect();
        if (nav) setBounds({ left: nav.left, width: nav.width, top: nav.top - PILL_H });
        else { const width = Math.min(448, window.innerWidth - 32); setBounds({ left: (window.innerWidth - width) / 2, width, top: dockTop() }); }
      }
    };
    measure();
    /* gk-v149 exact centering: bounds were measured once per
       mode/song change, so a nav that mounted/shifted afterwards
       (fonts, safe-area, URL bar, rotation) left the merged pill
       off-centre on the phone. Keep copying the live nav rect. */
    const navEl = document.querySelector(".gk-bottom-nav");
    const ro = navEl ? new ResizeObserver(measure) : null;
    if (navEl && ro) ro.observe(navEl);
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    window.visualViewport?.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("scroll", measure);
    return () => { cancelAnimationFrame(raf); ro?.disconnect(); window.removeEventListener("resize", measure); window.removeEventListener("orientationchange", measure); window.visualViewport?.removeEventListener("resize", measure); window.visualViewport?.removeEventListener("scroll", measure); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song, mode, isDesktop]);

  /* Restore old hide (pre-v145 semi): brought down to the nav, the
     player shows briefly, then disappears INTO the nav by itself —
     only the seek bar stays on the nav top edge and Home becomes
     play/pause. Any drag cancels/restarts the countdown. */
  useEffect(() => {
    if (isDesktop || !song || mode !== "float-bottom" || drag !== null) return;
    const t = window.setTimeout(() => setPlayerDockMode("merged"), AUTO_HIDE_MS);
    return () => window.clearTimeout(t);
  }, [isDesktop, song, mode, drag]);

  if (!song) return null;

  const hidden = mode === "merged";
  const merged = !isDesktop && (mode === "float-bottom" || mode === "merged") && drag === null;
  const onThisSong = currentSlug === song.slug;
  const openSong = () => { if (!onThisSong) goSong(song.slug); };

  const clampTop = (y: number, startMode: PlayerDockMode) => {
    const max = dockTop() + (!isDesktop ? HIDE_OVERSHOOT : 0); // overshoot allowed from ANY start: one long pull top->past dock hides (Mohammad: brings it down, it sticks, never hides)
    return Math.min(Math.max(y, TOP_OFFSET), Math.max(TOP_OFFSET, max));
  };

  const endDrag = (cancelled = false) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    d.cleanup();
    setDrag(null);
    if (!d.moved) return;
    /* a drag must not turn into a click, but the suppression must
       also never eat the NEXT genuine tap (v147 left the flag set
       when no click followed, so the poster felt stuck) */
    if (d.onSeek) playerSeek(d.startTime); // drag must not scrub
    suppressClickRef.current = true;
    window.clearTimeout(suppressTimerRef.current);
    suppressTimerRef.current = window.setTimeout(() => { suppressClickRef.current = false; }, 350);
    const dx = d.lastClientX - d.startClientX;
    const dy = d.lastClientY - d.startClientY;
    /* gk-v150: a real phone fires pointercancel mid-drag (native
       range/button gesture takeover) — v149 reset to the dock on
       cancel, so hide NEVER happened on the phone even though the
       finger had already pulled past the threshold. A cancelled
       drag that already earned the hide still hides. */
    if (cancelled) {
      /* gk-v153: a cancelled upward pull must still detach — v150
         fixed cancelled-hide but a cancelled detach fell back to the
         dock, which on a real phone read as «جدا نمیشه» */
      if (!isDesktop && (d.startMode === "float-bottom" || d.startMode === "float-above") && dy < -200) { setMode("float-top"); return; }
      if (!isDesktop && d.startMode === "float-bottom" && dy < -32) { setMode("float-above"); return; }
      if (!isDesktop && d.startMode === "float-bottom" && dy > 20) { setMode("merged"); return; }
      if (!isDesktop && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) { setMode("merged"); return; }
      setMode(d.startMode === "merged" ? "float-bottom" : d.startMode); return;
    }
    const now = performance.now();
    const old = d.samples.find((sm) => now - sm.t <= 120) ?? d.samples[0];
    const vy = old && now > old.t ? (d.lastClientY - old.y) / (now - old.t) : 0; // px/ms
    if (!isDesktop && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) { setMode("merged"); return; } // swipe off -> hide into nav
    if (!isDesktop && clampTop(d.startTop + dy, d.startMode) > dockTop() + 28) { setMode("merged"); return; } // pulled past the dock (any start) -> hide
    if (!isDesktop && d.startMode === "float-bottom" && (dy > 28 || (vy > 0.5 && dy > 14))) { setMode("merged"); return; } // pull down from dock -> hide
    /* gk-v153 detach: pull up from the dock separates the pill to
       float-above; only a long pull goes all the way to float-top.
       Before, dy in (-80,-6) hit the mid-screen rule below and
       snapped back docked — no detached state existed. */
    if (!isDesktop && d.startMode === "float-bottom" && (dy < -200 || clampTop(d.startTop + dy, d.startMode) < window.innerHeight * 0.32)) { setMode("float-top"); return; }
    if (!isDesktop && d.startMode === "float-bottom" && (dy < -32 || (vy < -0.5 && dy < -16))) { setMode("float-above"); return; }
    if (!isDesktop && d.startMode === "float-above") {
      if (dy < -80 || (vy < -0.5 && dy < -30)) { setMode("float-top"); return; }
      if (dy > 24 || (vy > 0.5 && dy > 14) || clampTop(d.startTop + dy, d.startMode) >= dockTop() - 4) { setMode("float-bottom"); return; } // released at the dock line -> docks
      setMode("float-above"); return; // small wiggle: stays detached
    }
    if (dy < -80 || (vy < -0.5 && dy < -30)) { setMode("float-top"); return; }
    if (dy > 80 || (vy > 0.5 && dy > 30)) { setMode("float-bottom"); return; }
    const mid = clampTop(d.startTop + dy, d.startMode) + PILL_H / 2;
    setMode(mid > window.innerHeight / 2 ? "float-bottom" : "float-top");
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (hidden || dragRef.current) return;
    /* WHOLE pill is the drag handle (gk-v149): v148 excluded
       button/input, so a touch starting on the seek bar (centre of
       the pill, where a thumb naturally lands) or close button
       never started a drag and hide "did not work" on the phone.
       Tap actions still fire via click; a moved drag suppresses
       the click and restores the seek position. Only the desktop
       volume slider keeps its own gesture. */
    if ((e.target as HTMLElement).closest("[data-gk-volume]")) return;
    const onSeek = !!(e.target as HTMLElement).closest("input[type='range']");
    /* capture immediately (gk-v150): waiting for 6px let the native
       seek range / button claim the touch and cancel the drag.
       Capture to the actual control under the pointer, NOT the pill
       (gk-v155): capturing to the pill retargets pointerup/click to
       the pill, so on desktop (mouse) the poster play/pause and the
       close X onClick never fired — button animation played, nothing
       happened (Mohammad: «دکمه رو می‌زنم انیمیشنش می‌خوره ولی هیچ
       عملی انجام نمی‌ده»). Touch taps still worked, which hid it.
       Window-level move/up tracking below is unaffected. */
    const capEl = (e.target as HTMLElement).closest("button,input,[role='slider']") as HTMLElement | null;
    try { (capEl ?? (e.currentTarget as HTMLElement)).setPointerCapture?.(e.pointerId); } catch {}
    const startTop = bounds?.top ?? TOP_OFFSET;
    const move = (ev: PointerEvent) => {
      const d = dragRef.current;
      if (!d || ev.pointerId !== d.pointerId) return;
      d.lastClientX = ev.clientX; d.lastClientY = ev.clientY;
      const now = performance.now();
      d.samples.push({ t: now, y: ev.clientY });
      while (d.samples.length > 2 && now - d.samples[0].t > 160) d.samples.shift();
      const dx = ev.clientX - d.startClientX, dy = ev.clientY - d.startClientY;
      if (!d.moved && Math.hypot(dx, dy) > 6) {
        d.moved = true;
        try { wrapRef.current?.firstElementChild?.setPointerCapture?.(d.pointerId); d.captured = true; } catch {}
      }
      if (d.moved) {
        ev.preventDefault();
        const sideways = !isDesktop && Math.abs(dx) > Math.abs(dy) * 1.4;
        setDrag({ top: clampTop(d.startTop + dy, d.startMode), x: sideways ? dx : 0 });
      }
    };
    const up = (ev: PointerEvent) => { if (dragRef.current && ev.pointerId === dragRef.current.pointerId) endDrag(false); };
    const cancel = (ev: PointerEvent) => { if (dragRef.current && ev.pointerId === dragRef.current.pointerId) endDrag(true); };
    /* window-level tracking: the finger may leave the pill (or the
       pill may move out from under it) mid-drag; v147 only listened
       on the pill, so fast drags were lost and it stuck («گیر میکنه») */
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    dragRef.current = {
      pointerId: e.pointerId, startClientX: e.clientX, startClientY: e.clientY,
      lastClientX: e.clientX, lastClientY: e.clientY, startTop,
      startMode: mode, moved: false, captured: false, onSeek, startTime: time,
      samples: [{ t: performance.now(), y: e.clientY }],
      cleanup: () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", cancel);
      },
    };
  };

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed z-[45] bg-transparent"
      dir={enMode ? "ltr" : "rtl"}
      aria-hidden={hidden || undefined}
      style={{
        left: bounds?.left ?? 0,
        width: bounds?.width ?? "100%",
        top: drag?.top ?? bounds?.top ?? TOP_OFFSET,
        zIndex: 45,
        /* left/width/top animate together from measured rects, so the
           pill stays centred on the nav through the whole merge */
        transition: drag === null ? "top .5s cubic-bezier(.22,1,.36,1), left .5s cubic-bezier(.22,1,.36,1), width .5s cubic-bezier(.22,1,.36,1)" : "none",
      }}
    >
      {merged && (
        /* Connection filler behind the nav's top curve (gk-v150):
           SIBLING of the player, never its child. Inside the player
           (isolate + its own backdrop-filter) the filler's
           backdrop-filter sampled only the player's backdrop root,
           so page content stayed sharp through the seam — exactly
           Mohammad's «جنس اتصال خرابه» in v149 despite the same
           class. As a sibling in the plain wrapper it blurs the
           page with the identical gk-nav-material as player + nav. */
        <span aria-hidden className="gk-nav-material pointer-events-none absolute inset-x-0 block h-9"
          style={{
            top: PILL_H - 1,
            background: "color-mix(in oklab, var(--background) 65%, transparent)",
            boxShadow: "inset 1px 0 0 color-mix(in oklab, var(--foreground) 14%, transparent), inset -1px 0 0 color-mix(in oklab, var(--foreground) 14%, transparent)",
            /* gk-v152: the filler belongs to the DOCKED player only.
               `merged` is also true in the hidden state, so the
               filler stayed at full opacity after auto-hide and its
               two inset side lines remained visible left/right of
               the navbar (Mohammad: «دوتا خط سمت چپ و راست
               نویگیشن بار همچنان visible هن»). Fade it out with
               the player and take it fully out of rendering. */
            opacity: hidden ? 0 : 1,
            visibility: hidden ? "hidden" : "visible",
            transition: hidden ? "opacity .4s, visibility 0s linear .4s" : "opacity .4s, visibility 0s",
          }} />
      )}
      <div
        key={song.slug}
        role={onThisSong ? undefined : "button"}
        tabIndex={onThisSong ? undefined : 0}
        aria-label={onThisSong ? undefined : tx(enMode, `رفتن به برگه‌ی آکورد ${song.title}`, `Open the chord sheet for ${song.titleEn}`)}
        title={tx(enMode, "بکش بالا یا پایین تا جاش عوض بشه", "Drag up or down to move the player")}
        onPointerDown={onPointerDown}
        onClick={(e) => {
          if (suppressClickRef.current) { suppressClickRef.current = false; return; }
          if ((e.target as HTMLElement).closest("button,input,[role='slider']")) return;
          openSong();
        }}
        onKeyDown={(e) => { if (e.key === "Enter" && e.target === e.currentTarget) openSong(); }}
        style={{
          height: PILL_H,
          transform: hidden ? `translateY(${PILL_H + 16}px)` : drag && drag.x ? `translateX(${drag.x}px)` : undefined,
          opacity: hidden ? 0 : drag && drag.x ? Math.max(0.35, 1 - Math.abs(drag.x) / 260) : 1,
          pointerEvents: hidden ? "none" : undefined,
          borderRadius: merged ? "28px 28px 0 0" : PILL_R,
          background: merged
            ? "color-mix(in oklab, var(--background) 65%, transparent)"
            : "color-mix(in oklab, var(--background) 94%, transparent)",
          boxShadow: merged
            ? "inset 0 1px 0 rgba(255,255,255,.09), inset 1px 0 0 color-mix(in oklab, var(--foreground) 14%, transparent), inset -1px 0 0 color-mix(in oklab, var(--foreground) 14%, transparent)"
            : "inset 0 0 0 1px color-mix(in oklab, var(--foreground) 14%, transparent), inset 0 1px 0 rgba(255,255,255,.12)",
          transition: drag === null ? "border-radius .5s cubic-bezier(.22,1,.36,1), background .5s, transform .5s cubic-bezier(.22,1,.36,1), opacity .4s" : "border-radius .25s, background .25s",
          gap: 10,
          paddingTop: 6,
          paddingBottom: 6,
          paddingInlineStart: 6,
          paddingInlineEnd: 8,
        }}
        className={
          "gk-mini-pop gk-nav-material isolate pointer-events-auto relative mx-auto flex w-full touch-none select-none items-center gap-2.5 py-1.5 pe-2 ps-1.5 sm:gap-3 sm:pe-3 " +
          (drag !== null ? "cursor-grabbing " : "cursor-grab ")
        }
      >
        <button
          type="button"
          data-gk-poster
          onClick={() => { if (suppressClickRef.current) { suppressClickRef.current = false; return; } playerToggle(); }}
          aria-label={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          title={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          style={{ width: 44, height: 44 }}
          className="relative shrink-0 touch-none rounded-full ring-1 ring-foreground/15 transition hover:scale-105 active:scale-95"
        >
          <img src={song.poster} alt="" aria-hidden className="h-full w-full rounded-full object-cover" draggable={false} />
          <span aria-hidden className="absolute inset-0 flex items-center justify-center rounded-full bg-black/25 text-white">
            {playing ? <Pause className="h-5 w-5 fill-current drop-shadow" /> : <Play className="h-5 w-5 translate-x-px fill-current drop-shadow" />}
          </span>
          {loading && <span aria-hidden className="gk-load-ring pointer-events-none absolute -inset-[3px] rounded-full" />}
        </button>

        <span className="min-w-0 flex-1 basis-24 sm:basis-44">
          <span style={{ fontSize: 14 }} className={(enMode ? "font-magazine italic " : "") + "block truncate font-black leading-5 text-foreground"}>
            {enMode ? song.titleEn : song.title}
          </span>
          <span className="block truncate text-[11px] font-bold leading-4 text-muted-foreground">
            {error
              ? tx(enMode, "فایل صوتی لود نشد؛ دوباره پخش را بزن", "Audio did not load; press play again")
              : enMode ? song.artistEn : song.artist}
          </span>
        </span>

        <span className="chord-latin shrink-0 text-[10px] tabular-nums text-muted-foreground sm:text-[11px]" dir="ltr">
          {fmtTime(time)} / {fmtTime(duration)}
        </span>
        <div className="min-w-0 overflow-hidden" dir="ltr" style={{ flexGrow: 1, flexBasis: 0 }}>
          <SeekBar
            time={time}
            duration={duration}
            onSeek={playerSeek}
            label={tx(enMode, "جلو و عقب بردن آهنگ", "Seek through the song")}
            trackClassName="bg-foreground/20"
          />
        </div>

        <div data-gk-volume className="hidden shrink-0 items-center gap-1.5 border-s border-foreground/10 ps-2 md:flex">
          <button
            type="button"
            onClick={playerToggleMute}
            aria-label={muted || volume === 0 ? tx(enMode, "صدا را روشن کن", "Unmute") : tx(enMode, "صدا را قطع کن", "Mute")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10"
          >
            {muted || volume === 0 ? <VolumeX className="h-4.5 w-4.5" aria-hidden /> : volume < 0.5 ? <Volume1 className="h-4.5 w-4.5" aria-hidden /> : <Volume2 className="h-4.5 w-4.5" aria-hidden />}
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

        <button
          type="button"
          onClick={playerClose}
          aria-label={tx(enMode, "بستن پخش‌کننده", "Close player")}
          title={tx(enMode, "بستن پخش‌کننده", "Close player")}
          style={{ width: 32, height: 32 }}
          className="flex shrink-0 touch-none items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
        >
          <X className="h-4.5 w-4.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** Merged (hidden-into-nav) exports (page.tsx imports), live again
    in gk-v148. Isolated components so the per-frame player clock
    re-renders only these, never the whole page. */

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
