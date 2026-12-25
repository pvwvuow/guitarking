"use client";

/** Floating mini-player: fixed overlay, NO band/strip behind it and it
    takes no space in the page flow (content is never pushed down).
    Drag it vertically (pointer/touch, anywhere on the pill except the
    controls): pull it down and release and it drops/snaps floating at
    the bottom; pull it up and it snaps back under the header. The
    chosen dock persists in localStorage. Audio lives in the global
    player store, so it survives scrolling and page changes. Poster
    carries play/pause; clicking the bar elsewhere opens the song. */

import { useEffect, useRef, useState } from "react";
import { songPath } from "@/lib/song-paths";
import { Pause, Play, Volume1, Volume2, VolumeX, X } from "lucide-react";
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

type Dock = "top" | "bottom";
const DOCK_KEY = "gk-mini-dock";
const TOP_OFFSET = 72; // just under the 64px header

export function MiniPlayer({ currentSlug }: { currentSlug: string | null }) {
  const enMode = useEnNames();
  const { song, playing, time, duration, volume, muted, error } = usePlayer();
  const [dock, setDock] = useState<Dock>(() => {
    try { return window.localStorage.getItem(DOCK_KEY) === "bottom" ? "bottom" : "top"; }
    catch { return "top"; }
  });
  const [dragY, setDragY] = useState<number | null>(null); // live top px while dragging
  const [bounds, setBounds] = useState<{ left: number; width: number; top: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startClientY: number; startTop: number; moved: boolean } | null>(null);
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
      const bottomGap = window.innerWidth < 1024 ? 16 + (document.querySelector(".gk-bottom-nav")?.getBoundingClientRect().height || 72) - 10 : 14; // small branch tucked 10px behind the nav pill
      const top =
        dock === "top" ? TOP_OFFSET : Math.max(TOP_OFFSET, window.innerHeight - h - bottomGap);
      setBounds({
        left: panel ? panel.left : 0,
        width: panel ? panel.width : window.innerWidth,
        top,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [song, dock]);

  if (!song) return null;

  const dockedBottom = dock === "bottom" && dragY === null && typeof window !== "undefined" && window.innerWidth < 1024;
  // gradual morph: 0 floating -> 1 docked branch, as it nears the nav
  const navTop = typeof window !== "undefined" ? window.innerHeight - 16 - (document.querySelector(".gk-bottom-nav")?.getBoundingClientRect().height || 72) : 0;
  const curTop = dragY ?? bounds?.top ?? TOP_OFFSET;
  const curH = wrapRef.current?.offsetHeight || 52;
  const gap = navTop - (curTop + curH) + 10; // px until tucked position
  const attach = typeof window !== "undefined" && window.innerWidth < 1024 ? Math.min(1, Math.max(0, 1 - gap / 130)) : 0;
  const ease = attach * attach * (3 - 2 * attach);
  const vw = typeof window !== "undefined" ? window.innerWidth : 400;
  const branchW = Math.min(330, vw - 84);
  const floatW = Math.min(1024, vw - 24);
  const onThisSong = currentSlug === song.slug;
  const openSong = () => {
    if (!onThisSong) goSong(song.slug);
  };

  const clampTop = (y: number) => {
    const h = wrapRef.current?.offsetHeight || 56;
    const bottomGap = window.innerWidth < 1024 ? 16 + (document.querySelector(".gk-bottom-nav")?.getBoundingClientRect().height || 72) - 10 : 14;
    return Math.min(Math.max(y, TOP_OFFSET), Math.max(TOP_OFFSET, window.innerHeight - h - bottomGap));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button,input,[role='slider']")) return;
    dragRef.current = {
      startClientY: e.clientY,
      startTop: dragY ?? bounds?.top ?? TOP_OFFSET,
      moved: false,
    };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = e.clientY - d.startClientY;
    if (Math.abs(dy) > 6) d.moved = true;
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
    const mid = (dragY ?? TOP_OFFSET) + h / 2;
    const next: Dock = mid > window.innerHeight / 2 ? "bottom" : "top";
    setDock(next);
    try {
      window.localStorage.setItem(DOCK_KEY, next);
    } catch {}
    setDragY(null); // transition animates the drop/snap to the dock
  };

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed z-40 bg-transparent px-3 sm:px-4"
      dir={enMode ? "ltr" : "rtl"}
      style={{
        left: bounds?.left ?? 0,
        width: bounds?.width ?? "100%",
        top: dragY ?? bounds?.top ?? TOP_OFFSET,
        transition: dragY === null ? "top .45s cubic-bezier(.22,1,.36,1)" : "none",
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
          maxWidth: floatW + (branchW - floatW) * ease,
          borderRadius: `${28 + 4 * ease}px ${28 + 4 * ease}px ${28 - 10 * ease}px ${28 - 10 * ease}px`,
          transform: `translateY(${6 * ease}px) scale(${1 - 0.015 * ease})`,
          opacity: 1 - 0.03 * ease,
          transition: dragY === null ? "max-width .5s cubic-bezier(.22,1,.36,1),border-radius .5s cubic-bezier(.22,1,.36,1),transform .5s cubic-bezier(.22,1,.36,1),opacity .5s" : "none",
        }}
        className={
          "gk-mini-pop pointer-events-auto relative mx-auto flex w-full touch-none select-none items-center gap-2.5 bg-background/65 py-1 pe-2 ps-1.5 ring-1 ring-foreground/10 shadow-[0_16px_36px_-14px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.09)] backdrop-blur-2xl backdrop-saturate-150 sm:gap-3 sm:pe-3 " +
          (dragY !== null ? "cursor-grabbing " : "cursor-grab ")
        }
      >
        {/* poster with play/pause on it */}
        <button
          type="button"
          onClick={playerToggle}
          aria-label={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          title={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          style={{width:44-8*ease,height:44-8*ease}} className="group relative shrink-0 overflow-hidden rounded-full ring-1 ring-foreground/15 transition hover:ring-foreground/35"
        >
          <img src={song.poster} alt="" aria-hidden className="h-full w-full object-cover" draggable={false} />
          <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white transition group-hover:bg-black/60">
            {playing ? (
              <Pause className="h-5 w-5 fill-current" aria-hidden />
            ) : (
              <Play className="h-5 w-5 fill-current" aria-hidden />
            )}
          </span>
        </button>

        {/* title / artist */}
        <span className="min-w-0 shrink basis-24 sm:basis-44">
          <span className={(enMode ? "font-magazine italic " : "") + "block truncate text-sm font-black leading-5 text-foreground"}>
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
        <div className="min-w-0 flex-1" dir="ltr">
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
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
        >
          <X className="h-4.5 w-4.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
