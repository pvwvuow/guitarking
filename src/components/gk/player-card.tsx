"use client";

import type { RefObject } from "react";
import { Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeekBar } from "./seek-bar";
import { fmtTime, chordDisplay, chordRoot, chordRootFa, chordQuality } from "@/lib/format";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";

interface Props {
  /** only the analyzer results view owns an element; song pages use
      the global player and pass nothing */
  audioRef?: RefObject<HTMLAudioElement | null>;
  playing: boolean;
  time: number;
  duration: number;
  currentChord: string;
  onToggle: () => void;
  onSeek: (t: number) => void;
  /** next chord (beat-synced timeline) */
  nextChord?: string | null;
  /** beats left until the next chord */
  beatsToNext?: number | null;
  /** 0-based position of the current beat in its bar */
  beatInBar?: number | null;
  /** beats per bar */
  bpb?: number;
  /** lyric/chord highlight offset (s): + earlier, - later (wireless
      headphones play late, so the sheet must follow later) */
  syncOffset?: number;
  onSyncOffset?: (v: number) => void;
  /** song pages: mini-player owns play/seek, keep only chord/beats/sync */
  hideTransport?: boolean;
}

const STEP = 0.05;

function offsetLabel(v: number, en: boolean) {
  if (Math.abs(v) < 0.005) return tx(en, "هم‌زمان", "In sync");
  const s = Math.abs(v).toFixed(2);
  return v > 0
    ? tx(en, `${s} ثانیه زودتر`, `${s}s earlier`)
    : tx(en, `${s} ثانیه دیرتر`, `${s}s later`);
}

/** English chord quality, mirroring chordQuality() in lib/format. */
function chordQualityEn(chord: string): string {
  if (chord === "N") return "no chord";
  if (chord.endsWith("m7")) return "minor seventh";
  if (chord.endsWith("maj7")) return "major seventh";
  if (chord.endsWith("7")) return "dominant seventh";
  if (chord.endsWith("m")) return "minor";
  return "major";
}

export function PlayerCard({
  audioRef,
  playing,
  time,
  duration,
  currentChord,
  onToggle,
  onSeek,
  nextChord,
  beatsToNext,
  beatInBar,
  bpb,
  syncOffset = 0,
  onSyncOffset,
  hideTransport = false,
}: Props) {
  const en = useEnNames();
  const isN = currentChord === "N";
  const showBeats = typeof beatInBar === "number" && !!bpb && bpb > 1;
  const showNext = !!nextChord && nextChord !== "N" && nextChord !== currentChord;
  const soon = showNext && typeof beatsToNext === "number" && beatsToNext > 0 && beatsToNext <= 2;

  return (
    <div className="relative mx-auto max-w-2xl px-2 py-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        {/* current chord */}
        <div
          className="flex min-w-36 items-center justify-center px-3 py-2"
          aria-live="polite"
        >
          <div className="text-center">
            <p className="mb-1 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">{tx(en, "آکورد همین حالا", "Current chord")}<span className={`gk-eq ${playing?"on":""}`} aria-hidden><i/><i/><i/><i/><i/></span></p>
            <p
              key={currentChord}
              className={`chord-latin text-4xl sm:text-5xl font-black leading-none transition-transform duration-150 ${
                isN ? "text-muted-foreground" : "text-primary"
              } ${playing && !isN ? "animate-in zoom-in-90 fade-in-0 duration-150" : ""}`}
            >
              {chordDisplay(currentChord)}
            </p>
            <p className="text-xs text-muted-foreground mt-1.5">
              {isN ? tx(en, "بدون آکورد مشخص", "No clear chord") : tx(en, `${chordRootFa(currentChord)} — ${chordQuality(currentChord)}`, `${chordRoot(currentChord)} — ${chordQualityEn(currentChord)}`)}
            </p>
            {showBeats && (
              <div className="flex justify-center gap-1.5 mt-2.5" dir="ltr" aria-hidden>
                {Array.from({ length: bpb as number }, (_, i) => (
                  <span
                    key={i}
                    className={`h-2 w-2 rounded-full transition-transform duration-75 ${
                      playing && i === beatInBar
                        ? i === 0
                          ? "bg-primary scale-150"
                          : "bg-primary/70 scale-125"
                        : "bg-foreground/15"
                    }`}
                  />
                ))}
              </div>
            )}
            {showNext && (
              <p
                className={`text-[11px] mt-1.5 transition-colors ${
                  soon ? "text-primary font-bold" : "text-muted-foreground"
                }`}
              >
                {tx(en, "بعدی:", "Next:")}{" "}
                <b className="chord-latin text-foreground">{chordDisplay(nextChord as string)}</b>
                {typeof beatsToNext === "number" && beatsToNext > 0 && beatsToNext <= 16 && (
                  <>
                    {" · "}
                    <span className="chord-latin tabular-nums">{beatsToNext}</span> {tx(en, "ضرب دیگر", beatsToNext === 1 ? "beat to go" : "beats to go")}
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        {/* transport */}
        <div className="flex-1 w-full">
          {!hideTransport && (
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              onClick={onToggle}
              className="gk-play h-14 w-14 shrink-0 rounded-full"
              aria-label={playing ? tx(en, "مکث", "Pause") : tx(en, "پخش", "Play")}
            >
              {playing ? (
                <Pause className="h-6 w-6 fill-current" aria-hidden />
              ) : (
                <Play className="h-6 w-6 fill-current" aria-hidden />
              )}
            </Button>
            <div className="flex-1" dir="ltr">
              <SeekBar
                time={time}
                duration={duration}
                onSeek={onSeek}
                label={tx(en, "جلو و عقب بردن آهنگ", "Seek through the song")}
              />
            </div>
            <span className="chord-latin text-xs text-muted-foreground tabular-nums shrink-0" dir="ltr">
              {fmtTime(time)} / {fmtTime(duration)}
            </span>
          </div>
          )}
          {onSyncOffset && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-muted-foreground sm:justify-start">
              <span>{tx(en, "هماهنگی متن با صدا:", "Lyrics sync offset:")}</span>
              <button
                type="button"
                onClick={() => onSyncOffset(syncOffset - STEP)}
                className="min-h-9 rounded-full px-3 py-1 font-bold transition-colors hover:bg-foreground/[0.07] hover:text-primary"
                title={tx(en, "متن و آکورد کمی دیرتر روشن شوند (مثلاً با هدفون بی‌سیم)", "Light up lyrics and chords a bit later (e.g. with wireless headphones)")}
              >
                {tx(en, "دیرتر", "Later")}
              </button>
              <span className="min-w-24 text-center tabular-nums text-foreground">
                {offsetLabel(syncOffset, en)}
              </span>
              <button
                type="button"
                onClick={() => onSyncOffset(syncOffset + STEP)}
                className="min-h-9 rounded-full px-3 py-1 font-bold transition-colors hover:bg-foreground/[0.07] hover:text-primary"
                title={tx(en, "متن و آکورد کمی زودتر روشن شوند", "Light up lyrics and chords a bit earlier")}
              >
                {tx(en, "زودتر", "Earlier")}
              </button>
              {Math.abs(syncOffset) >= 0.005 && (
                <button
                  type="button"
                  onClick={() => onSyncOffset(0)}
                  className="px-1.5 py-0.5 hover:text-primary transition-colors"
                >
                  {tx(en, "بازنشانی", "Reset")}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      {audioRef && <audio ref={audioRef} preload="auto" className="hidden" />}
    </div>
  );
}
