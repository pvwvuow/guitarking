"use client";

/** Sticky mini-player: in-flow under the header (pushes page content
    down, no black band behind it — wallpaper pages extend their photo
    up behind the glass pill), appears once a song is playing
    and stays there while scrolling and across pages (the audio lives in
    the global player store, above routing). Poster carries play/pause;
    clicking the bar anywhere else opens that song's chord page. */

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

export function MiniPlayer({ currentSlug }: { currentSlug: string | null }) {
  const enMode = useEnNames();
  const { song, playing, time, duration, volume, muted, error } = usePlayer();
  if (!song) return null;

  const onThisSong = currentSlug === song.slug;
  const openSong = () => {
    if (!onThisSong) window.location.hash = `#/song/${song.slug}`;
  };

  return (
    <div className="sticky top-16 z-30 bg-transparent px-3 pt-2 sm:px-4" dir={enMode ? "ltr" : "rtl"}>
      <div
        key={song.slug}
        role={onThisSong ? undefined : "button"}
        tabIndex={onThisSong ? undefined : 0}
        aria-label={
          onThisSong
            ? undefined
            : tx(enMode, `رفتن به برگه‌ی آکورد ${song.title}`, `Open the chord sheet for ${song.titleEn}`)
        }
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button,input,[role='slider']")) return;
          openSong();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.target === e.currentTarget) openSong();
        }}
        className={
          "gk-mini-pop mx-auto flex w-full max-w-5xl items-center gap-2.5 rounded-full bg-black/35 py-1.5 pe-2 ps-1.5 ring-1 ring-white/20 shadow-[0_18px_40px_-18px_rgba(0,0,0,.75)] backdrop-blur-xl sm:gap-3 sm:pe-3 " +
          (onThisSong ? "" : "cursor-pointer")
        }
      >
        {/* poster with play/pause on it */}
        <button
          type="button"
          onClick={playerToggle}
          aria-label={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          title={playing ? tx(enMode, "توقف", "Pause") : tx(enMode, "پخش", "Play")}
          className="group relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-white/30 transition hover:ring-primary/70"
        >
          <img src={song.poster} alt="" aria-hidden className="h-full w-full object-cover" />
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
          <span className={(enMode ? "font-magazine italic " : "") + "block truncate text-sm font-black leading-5 text-white"}>
            {enMode ? song.titleEn : song.title}
          </span>
          <span className="block truncate text-[11px] font-bold leading-4 text-white/65">
            {error
              ? tx(enMode, "فایل صوتی لود نشد؛ دوباره پخش را بزن", "Audio did not load; press play again")
              : enMode
                ? song.artistEn
                : song.artist}
          </span>
        </span>

        {/* seek */}
        <span className="chord-latin shrink-0 text-[10px] tabular-nums text-white/75 sm:text-[11px]" dir="ltr">
          {fmtTime(time)} / {fmtTime(duration)}
        </span>
        <div className="min-w-0 flex-1" dir="ltr">
          <SeekBar
            time={time}
            duration={duration}
            onSeek={playerSeek}
            label={tx(enMode, "جلو و عقب بردن آهنگ", "Seek through the song")}
            trackClassName="bg-white/20"
          />
        </div>

        {/* volume */}
        <div className="hidden shrink-0 items-center gap-1.5 border-s border-white/15 ps-2 md:flex">
          <button
            type="button"
            onClick={playerToggleMute}
            aria-label={muted || volume === 0 ? tx(enMode, "صدا را روشن کن", "Unmute") : tx(enMode, "صدا را قطع کن", "Mute")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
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
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4.5 w-4.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
