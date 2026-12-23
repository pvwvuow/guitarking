"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  KeyRound,
  Gauge,
  Clock3,
  Sparkles,
  RotateCcw,
  Download,
  Copy,
  ImageDown,
  Loader2,
  ListMusic,
} from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import {
  buildChordSheet,
  chordDisplay,
  chordRoot,
  chordRootFa,
  fmtTime,
  keyLabelFa,
  keyLabelLatin,
} from "@/lib/format";
import { downloadAnalysisSheetImage } from "@/lib/sheet-image";
import { useAudioClock, VISUAL_LEAD } from "@/lib/use-audio-clock";
import {
  beatPositions,
  beatState,
  beatsBetween,
  lastAtOrBefore,
} from "@/lib/sheet-sync";
import { PlayerCard } from "./player-card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";

interface Props {
  result: AnalysisResult;
  audioUrl: string;
  fileName: string;
  onReset: () => void;
}

export function ResultsView({ result, audioUrl, fileName, onReset }: Props) {
  const en = useEnNames();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const { toast } = useToast();

  // frame-accurate clock (timeupdate only fires ~4x/s)
  const { time: clock, playing, seekTo } = useAudioClock(audioRef, audioUrl);
  const time = clock + VISUAL_LEAD;

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }, []);

  const seek = useCallback(
    (t: number) => {
      seekTo(Math.min(Math.max(t, 0), result.duration));
    },
    [result.duration, seekTo]
  );

  // ---- chord timeline (beat-exact since engine v7) ----
  const segStarts = useMemo(
    () => result.segments.map((s) => s.start),
    [result.segments]
  );
  const curIdx = useMemo(() => {
    const i = lastAtOrBefore(segStarts, time);
    return i >= 0 && time < result.segments[i].end ? i : -1;
  }, [segStarts, time, result.segments]);
  const currentSegment = curIdx >= 0 ? result.segments[curIdx] : null;
  const nextSegment = useMemo(() => {
    for (let i = Math.max(curIdx + 1, 0); i < result.segments.length; i++) {
      const s = result.segments[i];
      if (s.chord !== "N" && s.chord !== currentSegment?.chord) return s;
    }
    return null;
  }, [curIdx, currentSegment, result.segments]);

  // ---- beat grid ----
  const beats = useMemo(() => result.beats ?? [], [result.beats]);
  const bpb = result.bpb ?? 4;
  const beatPos = useMemo(
    () => beatPositions(beats, result.downbeats, bpb),
    [beats, result.downbeats, bpb]
  );
  const beatNow = beats.length > 1 ? beatState(beats, beatPos, time) : null;
  const beatsToNext =
    nextSegment && beats.length > 1 ? beatsBetween(beats, time, nextSegment.start) : null;

  // keep the active row centred inside the list while playing
  useEffect(() => {
    if (!playing || curIdx < 0) return;
    const box = listRef.current;
    const row = box?.querySelector<HTMLElement>(`[data-seg="${curIdx}"]`);
    if (!box || !row) return;
    box.scrollTo({
      top: row.offsetTop - box.clientHeight / 2 + row.clientHeight / 2,
      behavior: "smooth",
    });
  }, [curIdx, playing]);

  const ribbonSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    seek((x / rect.width) * result.duration);
  };

  const copySheet = async () => {
    try {
      await navigator.clipboard.writeText(buildChordSheet(fileName, result));
      toast({ title: tx(en, "کپی شد", "Copied"), description: tx(en, "برگه‌ی آکورد در کلیپ‌بورد است.", "The chord sheet is on your clipboard.") });
    } catch {
      toast({ title: tx(en, "کپی ناموفق بود", "Copy failed"), variant: "destructive" });
    }
  };

  const downloadSheet = () => {
    const blob = new Blob([buildChordSheet(fileName, result)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName.replace(/\.[^.]+$/, "") || "chords"}-chords.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    toast({ title: tx(en, "دانلود شد", "Downloaded"), description: tx(en, "برگه‌ی آکورد ذخیره شد.", "The chord sheet was saved.") });
  };

  const [exportingImg, setExportingImg] = useState(false);
  const downloadImage = async () => {
    setExportingImg(true);
    try {
      await downloadAnalysisSheetImage(fileName, result);
      toast({ title: tx(en, "عکس ساخته شد", "Image created"), description: tx(en, "برگه‌ی اکورد به‌صورت تصویر ذخیره شد.", "The chord sheet was saved as an image.") });
    } catch {
      toast({ title: tx(en, "ساخت عکس ناموفق بود", "Image export failed"), variant: "destructive" });
    } finally {
      setExportingImg(false);
    }
  };

  const stats = [
    {
      icon: KeyRound,
      label: tx(en, "کلید آهنگ", "Song key"),
      value: en ? keyLabelLatin(result.key) : keyLabelFa(result.key),
      sub: tx(en, keyLabelLatin(result.key), "Tonic and mode"),
      big: true,
    },
    {
      icon: Gauge,
      label: tx(en, "تمپو", "Tempo"),
      value: `${Math.round(result.tempo)}`,
      sub: result.bpb === 3
        ? tx(en, "ضرب در دقیقه · سه‌ضربی", "beats per minute · triple time")
        : tx(en, "ضرب در دقیقه", "beats per minute"),
      big: false,
    },
    {
      icon: Clock3,
      label: tx(en, "مدت آهنگ", "Song length"),
      value: fmtTime(result.duration),
      sub: tx(en, "از اول تا آخر", "start to finish"),
      big: false,
    },
    {
      icon: Sparkles,
      label: tx(en, "اطمینان تشخیص", "Detection confidence"),
      value: tx(en, `${Math.round(result.confidence * 100)}٪`, `${Math.round(result.confidence * 100)}%`),
      sub: tx(en, "میانگین تطبیق الگوها", "average pattern match"),
      big: false,
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-5">
      {/* back — the analyze & play section had no way out */}
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowRight className="w-4 h-4" aria-hidden />
        {tx(en, "بازگشت", "Back")}
      </button>

      {/* header row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold">{tx(en, "برگه‌ی آکورد آماده است!", "Your chord sheet is ready!")}</h2>
          <p className="text-sm text-muted-foreground chord-latin truncate max-w-sm" dir="ltr">
            {fileName}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={downloadImage} disabled={exportingImg}>
            {exportingImg ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden />
            ) : (
              <ImageDown className="w-4 h-4" aria-hidden />
            )}
            {tx(en, "خروجی عکس", "Export image")}
          </Button>
          <Button variant="outline" size="sm" onClick={downloadSheet}>
            <Download className="w-4 h-4" aria-hidden />
            {tx(en, "دانلود برگه", "Download sheet")}
          </Button>
          <Button variant="outline" size="sm" onClick={copySheet}>
            <Copy className="w-4 h-4" aria-hidden />
            {tx(en, "کپی متن", "Copy text")}
          </Button>
          <Button variant="secondary" size="sm" onClick={onReset}>
            <RotateCcw className="w-4 h-4" aria-hidden />
            {tx(en, "آهنگ جدید", "New song")}
          </Button>
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-foreground/[0.04] p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
              <s.icon className="w-4 h-4 text-primary" aria-hidden />
              {s.label}
            </div>
            <p
              className={cn(
                "text-xl font-extrabold",
                s.big && "text-lg"
              )}
            >
              {s.value}
            </p>
            <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* player */}
      <PlayerCard
        audioRef={audioRef}
        playing={playing}
        time={clock}
        duration={result.duration}
        currentChord={currentSegment?.chord ?? "N"}
        onToggle={toggle}
        onSeek={seek}
        nextChord={nextSegment?.chord ?? null}
        beatsToNext={beatsToNext}
        beatInBar={beatNow ? beatNow.inBar : null}
        bpb={beats.length > 1 ? bpb : undefined}
      />

      {/* chord ribbon — the whole song at a glance, click to jump */}
      <div>
        <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1.5">
          <ListMusic className="w-4 h-4" aria-hidden />
          {tx(en, "روی خط زمانی کلیک کن تا پخش از آن نقطه شروع شود:", "Click the timeline to start playback from that point:")}
        </p>
        <div
          dir="ltr"
          className="relative rounded-xl border overflow-hidden select-none"
        >
          <div
            className="flex h-20 w-full cursor-pointer bg-secondary/50"
            onClick={ribbonSeek}
            role="slider"
            aria-label={tx(en, "خط زمانی آکوردها", "Chord timeline")}
            aria-valuenow={Math.round(clock)}
            aria-valuemin={0}
            aria-valuemax={Math.round(result.duration)}
          >
            {result.sections.map((sec) => {
              const frac = (sec.end - sec.start) / result.duration;
              return (
                <div
                  key={sec.id}
                  className="relative h-full border-r-2 border-background/60 overflow-hidden"
                  style={{ width: `${frac * 100}%` }}
                >
                  {sec.segments.map((sg, i) => {
                    const left =
                      ((sg.start - sec.start) / (sec.end - sec.start)) * 100;
                    const width =
                      ((sg.end - sg.start) / (sec.end - sec.start)) * 100;
                    const now = time >= sg.start && time < sg.end;
                    return (
                      <div
                        key={i}
                        className="absolute top-0 h-full flex items-center justify-center"
                        style={{
                          left: `${left}%`,
                          width: `${width}%`,
                          backgroundColor: `${sec.color ?? "#f59e0b"}${now ? "66" : "26"}`,
                          borderLeft: `1px solid ${sec.color ?? "#f59e0b"}55`,
                        }}
                      >
                        {width > 7 && (
                          <span className="chord-latin text-[10px] sm:text-xs font-bold text-foreground/90 truncate px-0.5">
                            {chordDisplay(sg.chord)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <span
                    className="chord-latin absolute bottom-0.5 left-1 text-[10px] font-black"
                    style={{ color: sec.color ?? "#f59e0b" }}
                  >
                    {sec.label}
                  </span>
                </div>
              );
            })}
          </div>
          {/* playhead */}
          <div
            className="absolute top-0 h-full w-0.5 bg-white/90 pointer-events-none shadow-[0_0_8px_rgba(255,255,255,0.7)]"
            style={{ left: `${(clock / result.duration) * 100}%` }}
            aria-hidden
          />
        </div>
      </div>

      {/* all chords in order */}
      <div className="rounded-2xl bg-foreground/[0.04]">
        <p className="text-sm font-bold px-4 pt-3 pb-2">{tx(en, "همه‌ی آکوردها به ترتیب", "All chords in order")}</p>
        <div ref={listRef} className="relative max-h-96 overflow-y-auto gk-scroll border-t">
          {result.segments.map((sg, i) => {
            const active = i === curIdx;
            return (
              <button
                key={i}
                type="button"
                data-seg={i}
                onClick={() => seek(sg.start + 0.01)}
                className={cn(
                  "w-full grid grid-cols-[70px_1fr_auto] items-center ps-4 pe-7 py-2 text-sm transition-colors duration-100 hover:bg-secondary/70",
                  active && "bg-primary/15",
                  i > 0 && "border-t"
                )}
              >
                <span
                  className="chord-latin text-xs text-muted-foreground tabular-nums text-left"
                  dir="ltr"
                >
                  {fmtTime(sg.start)}
                </span>
                <span
                  className={cn(
                    "chord-latin font-bold text-left",
                    active ? "text-primary" : "text-foreground"
                  )}
                >
                  {chordDisplay(sg.chord)}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {active ? tx(en, "◄ همین حالا", "◄ Now") : en ? chordRoot(sg.chord) : chordRootFa(sg.chord)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground leading-6 px-1">
        {tx(en, "نکته: تشخیص آکورد به‌صورت خودکار با تحلیل طیف هارمونیک انجام می‌شود و در آهنگ‌های پیچیده ممکن است خطا داشته باشد؛ برگه را به‌عنوان نقطه‌ی شروع تمرین در نظر بگیر.", "Note: chords are detected automatically by harmonic spectrum analysis and may be wrong in complex songs; treat this sheet as a starting point for practice.")}
      </p>
    </div>
  );
}
