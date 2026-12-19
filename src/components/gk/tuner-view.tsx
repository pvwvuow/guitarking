"use client";

/* Guitar tuner (Mohammad 2026-12-19): a dedicated tuning page in the
   site's red/black glass look, built to feel like an app screen —
   big note, needle over a cents arc, string selector, reference
   tones and live microphone pitch detection (autocorrelation).
   Works fully client-side, so it ships in the static build too. */

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff, Volume2, Square, Gauge, Music4 } from "lucide-react";
import { tx } from "@/lib/ui-text";
import { cn } from "@/lib/utils";

type TuningId = "standard" | "dropd" | "halfdown";

/* string 6 → 1, frequencies at A4 = 440 */
const TUNINGS: Record<TuningId, { fa: string; en: string; notes: { name: string; freq: number }[] }> = {
  standard: {
    fa: "استاندارد", en: "Standard",
    notes: [
      { name: "E", freq: 82.41 }, { name: "A", freq: 110.0 }, { name: "D", freq: 146.83 },
      { name: "G", freq: 196.0 }, { name: "B", freq: 246.94 }, { name: "e", freq: 329.63 },
    ],
  },
  dropd: {
    fa: "دراپ D", en: "Drop D",
    notes: [
      { name: "D", freq: 73.42 }, { name: "A", freq: 110.0 }, { name: "D", freq: 146.83 },
      { name: "G", freq: 196.0 }, { name: "B", freq: 246.94 }, { name: "e", freq: 329.63 },
    ],
  },
  halfdown: {
    fa: "نیم‌پرده پایین", en: "Half step down",
    notes: [
      { name: "E♭", freq: 77.78 }, { name: "A♭", freq: 103.83 }, { name: "D♭", freq: 138.59 },
      { name: "G♭", freq: 185.0 }, { name: "B♭", freq: 233.08 }, { name: "e♭", freq: 311.13 },
    ],
  },
};
const STRING_FA = ["سیم ۶", "سیم ۵", "سیم ۴", "سیم ۳", "سیم ۲", "سیم ۱"];

/* ── pitch detection: autocorrelation with parabolic interpolation ── */
function detectPitch(buf: Float32Array, sampleRate: number): { freq: number; clarity: number } | null {
  const n = buf.length;
  let rms = 0;
  for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / n);
  if (rms < 0.012) return null; // too quiet — room noise

  const minPeriod = Math.floor(sampleRate / 420);
  const maxPeriod = Math.min(Math.ceil(sampleRate / 55), n - 1);
  const corr = new Float32Array(maxPeriod + 1);
  let best = -1, bestVal = 0;
  for (let lag = minPeriod; lag <= maxPeriod; lag++) {
    let sum = 0, norm = 0;
    for (let i = 0; i + lag < n; i++) { sum += buf[i] * buf[i + lag]; norm += buf[i] * buf[i]; }
    const v = norm > 0 ? sum / norm : 0;
    corr[lag] = v;
    if (v > bestVal) { bestVal = v; best = lag; }
  }
  if (best < 0 || bestVal < 0.55) return null;
  /* prefer the first strong peak (avoids octave-down errors) */
  for (let lag = minPeriod + 1; lag < best; lag++) {
    if (corr[lag] > 0.92 * bestVal && corr[lag] >= corr[lag - 1] && corr[lag] >= corr[lag + 1]) { best = lag; break; }
  }
  let shift = 0;
  if (best > minPeriod && best < maxPeriod) {
    const a = corr[best - 1], b = corr[best], c = corr[best + 1];
    const d = a - 2 * b + c;
    if (d !== 0) shift = 0.5 * (a - c) / d;
  }
  return { freq: sampleRate / (best + shift), clarity: bestVal };
}

const centsBetween = (freq: number, target: number) => 1200 * Math.log2(freq / target);

export function TunerView({ en }: { en: boolean }) {
  const [tuning, setTuning] = useState<TuningId>("standard");
  const [selected, setSelected] = useState<number | null>(null); // null = auto
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [freq, setFreq] = useState<number | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [a4, setA4] = useState(440);

  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef(0);
  const toneRef = useRef<{ stop: () => void } | null>(null);
  const historyRef = useRef<number[]>([]);
  const lastSeenRef = useRef(0);

  const strings = TUNINGS[tuning].notes.map((s) => ({ ...s, freq: s.freq * (a4 / 440) }));

  /* nearest string to the detected pitch (auto mode) */
  const nearest = freq
    ? strings.reduce((bi, s, i) => (Math.abs(centsBetween(freq, s.freq)) < Math.abs(centsBetween(freq, strings[bi].freq)) ? i : bi), 0)
    : null;
  const active = selected ?? nearest;
  const target = active !== null ? strings[active] : null;
  const cents = freq && target ? Math.max(-60, Math.min(60, centsBetween(freq, target.freq))) : null;
  const inTune = cents !== null && Math.abs(cents) <= 5;

  const stopTone = useCallback(() => { toneRef.current?.stop(); toneRef.current = null; setPlaying(null); }, []);

  const playTone = useCallback((i: number, f: number) => {
    if (playing === i) { stopTone(); return; }
    stopTone();
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = ctxRef.current ?? new AC();
    ctxRef.current = ctx;
    void ctx.resume();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.8);
    /* plucked-string flavour: fundamental + soft harmonics */
    const oscs = [1, 2, 3].map((h) => {
      const o = ctx.createOscillator();
      o.type = h === 1 ? "triangle" : "sine";
      o.frequency.value = f * h;
      const g = ctx.createGain();
      g.gain.value = h === 1 ? 1 : 0.35 / h;
      o.connect(g).connect(gain);
      o.start(); o.stop(ctx.currentTime + 2.9);
      return o;
    });
    gain.connect(ctx.destination);
    const timer = window.setTimeout(() => { toneRef.current = null; setPlaying(null); }, 2900);
    toneRef.current = { stop: () => { window.clearTimeout(timer); oscs.forEach((o) => { try { o.stop(); } catch { /* already stopped */ } }); gain.disconnect(); } };
    setPlaying(i);
  }, [playing, stopTone]);

  const stopMic = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setListening(false); setFreq(null); historyRef.current = [];
  }, []);

  const startMic = useCallback(async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      streamRef.current = stream;
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = ctxRef.current ?? new AC();
      ctxRef.current = ctx;
      await ctx.resume();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 4096;
      source.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      setListening(true);
      const tick = () => {
        analyser.getFloatTimeDomainData(buf);
        const hit = detectPitch(buf, ctx.sampleRate);
        const now = performance.now();
        if (hit && hit.freq > 55 && hit.freq < 450) {
          historyRef.current = [...historyRef.current.slice(-4), hit.freq];
          const sorted = [...historyRef.current].sort((a, b) => a - b);
          setFreq(sorted[Math.floor(sorted.length / 2)]);
          lastSeenRef.current = now;
        } else if (now - lastSeenRef.current > 1400) {
          setFreq(null); historyRef.current = [];
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setError(tx(en,
        "دسترسی به میکروفون داده نشد. از تنظیمات مرورگر اجازه بده، یا با صدای مرجع هر سیم کوک کن.",
        "Microphone access was denied. Allow it in your browser settings, or tune with the reference tones."));
    }
  }, [en]);

  useEffect(() => () => { stopMic(); stopTone(); }, [stopMic, stopTone]);

  /* needle geometry: -50..+50 cents over a 120° arc */
  const angle = cents === null ? 0 : (Math.max(-50, Math.min(50, cents)) / 50) * 60;
  const ticks = [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50];

  return (
    <section className="gk-view mx-auto w-full max-w-3xl px-4 py-8" aria-labelledby="tuner-h">
      <p className="gk-overline text-[10px] text-[oklch(0.72_0.1_62)]">Guitar Tuner</p>
      <h1 id="tuner-h" className="font-fantasy mt-1 text-5xl leading-[1.9]">{tx(en, "کوک گیتار", "Tuner")}</h1>
      <p className="text-muted-foreground">
        {tx(en, "سیم رو بزن، سوزن رو بیار وسط. میکروفون رو روشن کن یا با صدای مرجع کوک کن.",
               "Pluck a string and bring the needle to centre. Use the mic, or tune by ear with the reference tones.")}
      </p>
      <div className="gk-rule mt-4" aria-hidden />

      {/* tuning presets */}
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={tx(en, "نوع کوک", "Tuning")}>
        {(Object.keys(TUNINGS) as TuningId[]).map((id) => (
          <button key={id} type="button" onClick={() => setTuning(id)} aria-pressed={tuning === id}
            className={cn("gk-chip", tuning === id && "gk-chip-on")}>
            {en ? TUNINGS[id].en : TUNINGS[id].fa}
          </button>
        ))}
        <button type="button" onClick={() => setSelected(null)} aria-pressed={selected === null}
          className={cn("gk-chip ms-auto", selected === null && "gk-chip-on")}>
          {tx(en, "تشخیص خودکار سیم", "Auto string")}
        </button>
      </div>

      {/* ── the dial ── */}
      <div className={cn(
        "relative mt-6 overflow-hidden rounded-[2rem] px-4 pb-6 pt-8 text-center ring-1 transition-shadow duration-500",
        "bg-[radial-gradient(120%_140%_at_50%_0%,oklch(0.24_0.02_40),oklch(0.13_0.008_55)_70%)] ring-white/10",
        inTune && "shadow-[0_0_70px_-18px_oklch(0.75_0.14_80/0.75)] ring-[oklch(0.75_0.14_80/0.55)]"
      )} dir="ltr">
        <div aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
        <svg viewBox="0 0 320 190" className="mx-auto w-full max-w-md" role="img"
          aria-label={cents === null ? tx(en, "در انتظار صدا", "Waiting for sound") : `${Math.round(cents)} cents`}>
          {ticks.map((t) => {
            const a = ((t / 50) * 60 - 90) * (Math.PI / 180);
            const r1 = t === 0 ? 118 : t % 20 === 0 ? 126 : 132;
            const x1 = 160 + r1 * Math.cos(a), y1 = 168 + r1 * Math.sin(a);
            const x2 = 160 + 142 * Math.cos(a), y2 = 168 + 142 * Math.sin(a);
            const lx = 160 + 104 * Math.cos(a), ly = 168 + 104 * Math.sin(a);
            return (
              <g key={t}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={t === 0 ? 3 : 2}
                  className={t === 0 ? "stroke-[oklch(0.78_0.14_80)]" : "stroke-white/35"} strokeLinecap="round" />
                {(t % 20 === 0 || t === 0) && (
                  <text x={lx} y={ly + 4} textAnchor="middle" fontSize="11" className="fill-white/45" fontWeight="700">
                    {t > 0 ? `+${t}` : t}
                  </text>
                )}
              </g>
            );
          })}
          <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "160px 168px", transition: "transform 120ms ease-out" }}>
            <line x1="160" y1="168" x2="160" y2="42" strokeWidth="4" strokeLinecap="round"
              className={cents === null ? "stroke-white/25" : inTune ? "stroke-[oklch(0.82_0.15_82)]" : "stroke-primary"} />
          </g>
          <circle cx="160" cy="168" r="10" className="fill-[oklch(0.18_0.01_55)] stroke-white/25" strokeWidth="2" />
          <circle cx="160" cy="168" r="3.5" className={inTune ? "fill-[oklch(0.82_0.15_82)]" : "fill-primary"} />
        </svg>

        <div className="-mt-16">
          <div className={cn("font-display text-7xl font-black leading-none transition-colors",
            target ? (inTune ? "text-[oklch(0.85_0.14_82)]" : "text-white") : "text-white/25")}>
            {target ? target.name : "—"}
          </div>
          <div className="mt-2 h-6 text-sm font-bold text-white/60">
            {freq && target
              ? <span dir="ltr">{freq.toFixed(1)} Hz · {cents !== null && cents > 0 ? "+" : ""}{cents !== null ? Math.round(cents) : 0}¢</span>
              : tx(en, listening ? "سیم رو بزن…" : "میکروفون خاموشه", listening ? "Pluck a string…" : "Mic is off")}
          </div>
          <div className={cn("mt-1 h-7 text-base font-black", inTune ? "text-[oklch(0.85_0.14_82)]" : "text-primary")}>
            {cents === null ? "" : inTune
              ? tx(en, "کوکه ✓", "In tune ✓")
              : cents < 0 ? tx(en, "بمه — سفت‌تر کن ↑", "Flat — tighten ↑")
                          : tx(en, "تیزه — شل‌تر کن ↓", "Sharp — loosen ↓")}
          </div>
        </div>

        <button type="button" onClick={() => (listening ? stopMic() : void startMic())}
          aria-pressed={listening}
          className={cn("gk-btn mt-4 inline-flex items-center gap-2 px-7 py-3 text-sm font-black",
            listening ? "gk-glass-on" : "gk-btn-red")}>
          {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          {listening ? tx(en, "خاموش کردن میکروفون", "Stop microphone") : tx(en, "روشن کردن میکروفون", "Start microphone")}
        </button>
        {error && <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-red-300" role="alert">{error}</p>}
      </div>

      {/* ── strings ── */}
      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-6" dir="ltr">
        {strings.map((s, i) => {
          const isActive = active === i;
          return (
            <div key={i} className={cn(
              "rounded-3xl p-3 text-center ring-1 backdrop-blur transition",
              isActive
                ? inTune && freq
                  ? "bg-[oklch(0.75_0.14_80/0.14)] ring-[oklch(0.75_0.14_80/0.6)]"
                  : "bg-primary/15 ring-primary/60"
                : "bg-foreground/[0.05] ring-foreground/10"
            )}>
              <button type="button" onClick={() => setSelected(selected === i ? null : i)}
                aria-pressed={selected === i} aria-label={`${STRING_FA[i]} ${s.name}`}
                className="block w-full">
                <span className="font-display block text-3xl font-black">{s.name}</span>
                <span className="mt-0.5 block text-[11px] font-bold text-muted-foreground" dir={en ? "ltr" : "rtl"}>
                  {en ? `String ${6 - i}` : STRING_FA[i]}
                </span>
                <span className="block text-[11px] text-muted-foreground">{s.freq.toFixed(1)} Hz</span>
              </button>
              <button type="button" onClick={() => playTone(i, s.freq)}
                aria-label={tx(en, `صدای مرجع سیم ${s.name}`, `Reference tone ${s.name}`)}
                className={cn("gk-btn mt-2.5 inline-flex h-10 w-10 items-center justify-center",
                  playing === i ? "gk-glass-on" : "gk-btn-red")}>
                {playing === i ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          );
        })}
      </div>

      {/* ── A4 calibration + tips ── */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl bg-foreground/[0.04] px-5 py-4 ring-1 ring-foreground/10">
        <label className="flex items-center gap-3 text-sm font-bold">
          <Gauge className="h-5 w-5 text-primary" />
          A4 = <span dir="ltr" className="tabular-nums">{a4} Hz</span>
          <input type="range" min={430} max={450} step={1} value={a4}
            onChange={(e) => setA4(Number(e.target.value))}
            aria-label="A4 calibration" className="w-36 accent-[var(--primary)]" dir="ltr" />
        </label>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Music4 className="h-5 w-5 shrink-0 text-primary" />
          {tx(en, "از سیم ۶ شروع کن و یکی‌یکی بیا بالا؛ هر سیم رو چند بار بزن تا سوزن ثابت بشه.",
                 "Start from string 6 and work up; pluck each string a few times until the needle settles.")}
        </p>
      </div>
    </section>
  );
}
