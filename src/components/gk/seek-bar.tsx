"use client";

/** Native range seek bar. The Radix slider's onValueChange reported
    near-zero values against the frame-updated controlled value, so
    scrubbing restarted the song instead of seeking (verified in a
    real browser, both the header strip and the player card). */
export function SeekBar({
  time,
  duration,
  onSeek,
  label,
  trackClassName = "bg-foreground/15",
  tabIndex,
}: {
  time: number;
  duration: number;
  onSeek: (t: number) => void;
  label: string;
  trackClassName?: string;
  tabIndex?: number;
}) {
  const max = duration || 1;
  const pct = Math.min(100, Math.max(0, (Math.min(time, max) / max) * 100));
  return (
    <input
      type="range"
      dir="ltr"
      className={`gk-seek block h-1.5 touch-none w-full cursor-pointer appearance-none rounded-full ${trackClassName}`}
      style={{
        backgroundImage: `linear-gradient(to right, var(--primary) ${pct}%, transparent ${pct}%)`,
      }}
      min={0}
      max={max}
      step={0.1}
      value={Math.min(time, max)}
      onChange={(e) => onSeek(Number(e.target.value))}
      aria-label={label}
      tabIndex={tabIndex}
    />
  );
}
