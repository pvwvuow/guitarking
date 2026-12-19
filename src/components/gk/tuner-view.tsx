"use client";

/* Guitar tuner — professional minimal redesign (Mohammad 2026-12-19).
   Same glass-pill language as the song-page controls: dark matte stage,
   translucent pills with hairline borders and backdrop blur, clean
   needle arc, quiet typography. No illustration, no decoration.
   Pitch detection: autocorrelation, fully client-side. */

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff, Volume2, Square, Check, Minus, Plus } from "lucide-react";
import { tx } from "@/lib/ui-text";
import { cn } from "@/lib/utils";

type TuningId = "standard" | "dropd" | "halfdown";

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
    fa: "نیم‌پرده پایین", en: "Half step",
    notes: [
      { name: "E♭", freq: 77.78 }, { name: "A♭", freq: 103.83 }, { name: "D♭", freq: 138.59 },
      { name: "G♭", freq: 185.0 }, { name: "B♭", freq: 233.08 }, { name: "e♭", freq: 311.13 },
    ],
  },
};
const STRING_FA = ["سیم ۶", "سیم ۵", "سیم ۴", "سیم ۳", "سیم ۲", "سیم ۱"];

function detectPitch(buf: Float32Array, sampleRate: number): { freq: number; level: number } | null {
  const n = buf.length;
  let rms = 0;
  for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / n);
  if (rms < 0.012) return null;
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
  for (let lag = minPeriod + 1; lag < best; lag++) {
    if (corr[lag] > 0.92 * bestVal && corr[lag] >= corr[lag - 1] && corr[lag] >= corr[lag + 1]) { best = lag; break; }
  }
  let shift = 0;
  if (best > minPeriod && best < maxPeriod) {
    const a = corr[best - 1], b = corr[best], c = corr[best + 1];
    const d = a - 2 * b + c;
    if (d !== 0) shift = 0.5 * (a - c) / d;
  }
  return { freq: sampleRate / (best + shift), level: Math.min(1, rms * 6) };
}

const centsBetween = (freq: number, target: number) => 1200 * Math.log2(freq / target);
const buzz = (ms: number | number[]) => { try { navigator.vibrate?.(ms); } catch { /* no haptics */ } };
const faNum = (n: number) => n.toLocaleString("fa-IR");

/* flat minimal controls; only the string keys keep the glass bar */

export function TunerView({ en }: { en: boolean }) {
  const [tuning, setTuning] = useState<TuningId>("standard");
  const [selected, setSelected] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [freq, setFreq] = useState<number | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [a4, setA4] = useState(440);
  const [tuned, setTuned] = useState<Set<number>>(new Set());

  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef(0);
  const toneRef = useRef<{ stop: () => void } | null>(null);
  const historyRef = useRef<number[]>([]);
  const lastSeenRef = useRef(0);
  const wasInTuneRef = useRef(false);

  const strings = TUNINGS[tuning].notes.map((s) => ({ ...s, freq: s.freq * (a4 / 440) }));
  const nearest = freq
    ? strings.reduce((bi, s, i) => (Math.abs(centsBetween(freq, s.freq)) < Math.abs(centsBetween(freq, strings[bi].freq)) ? i : bi), 0)
    : null;
  const active = selected ?? nearest ?? 0;
  const target = active !== null ? strings[active] : null;
  const cents = freq && target ? Math.max(-60, Math.min(60, centsBetween(freq, target.freq))) : null;
  const inTune = cents !== null && Math.abs(cents) <= 5;
  const angle = cents === null ? 0 : (Math.max(-50, Math.min(50, cents)) / 50) * 58;

  useEffect(() => {
    if (inTune && !wasInTuneRef.current && active !== null) {
      buzz([18, 40, 28]);
      setTuned((prev) => new Set(prev).add(active));
    }
    wasInTuneRef.current = inTune;
  }, [inTune, active]);

  const stopTone = useCallback(() => { toneRef.current?.stop(); toneRef.current = null; setPlaying(null); }, []);

  const playTone = useCallback((i: number, f: number) => {
    if (playing === i) { stopTone(); return; }
    stopTone();
    buzz(12);
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = ctxRef.current ?? new AC();
    ctxRef.current = ctx;
    void ctx.resume();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.8);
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
    toneRef.current = { stop: () => { window.clearTimeout(timer); oscs.forEach((o) => { try { o.stop(); } catch { /* done */ } }); gain.disconnect(); } };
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
    buzz(15);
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

  const pickString = (i: number) => { buzz(10); setSelected(selected === i ? null : i); };
  const allTuned = tuned.size === 6;
  const refIndex = active ?? 0;

  return (
    <section className="gk-view gk-tuner relative isolate overflow-hidden" aria-labelledby="tuner-h" dir="ltr">
      <div className="relative mx-auto flex w-full max-w-3xl flex-col px-4 pb-24 pt-6 sm:pb-12 lg:pt-10">

        {/* header */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="tn-faint text-[10px] font-bold uppercase tracking-[0.34em]">Guitar King · Tuner</p>
            <h1 id="tuner-h" className="mt-1.5 text-[26px] font-bold leading-tight" dir={en ? "ltr" : "rtl"}>
              {tx(en, "کوک گیتار", "Guitar Tuner")}
            </h1>
          </div>
          <button type="button" onClick={() => { buzz(10); setSelected(null); }} aria-pressed={selected === null}
            className="tn-flat text-[13px]">
            {tx(en, "خودکار", "Auto")}
          </button>
        </div>

        {/* tuning presets — one glass pill, divided */}
        <div className="mx-auto mt-5 flex items-center gap-7" role="group"
          aria-label={tx(en, "نوع کوک", "Tuning")}>
          {(Object.keys(TUNINGS) as TuningId[]).map((id) => (
            <button key={id} type="button" aria-pressed={tuning === id}
              onClick={() => { buzz(10); setTuning(id); setTuned(new Set()); }}
              className="tn-flat text-[13px]">
              {en ? TUNINGS[id].en : TUNINGS[id].fa}
            </button>
          ))}
        </div>

        {/* dial */}
        <div className="mt-4">
          <svg viewBox="0 0 400 216" className="mx-auto w-full max-w-[520px]" role="img"
            aria-label={cents === null ? tx(en, "در انتظار صدا", "Waiting for sound") : `${Math.round(cents)} cents`}>
            <path d="M 44 196 A 162 162 0 0 1 356 196" fill="none"
              stroke="var(--tn-line)" strokeWidth="1.5" strokeLinecap="round" />
            {Array.from({ length: 21 }).map((_, i) => {
              const t = -50 + i * 5;
              const a = ((t / 50) * 58 - 90) * (Math.PI / 180);
              const major = t % 25 === 0, mid = t % 10 === 0;
              const r1 = t === 0 ? 138 : major ? 146 : mid ? 152 : 157;
              const lit = cents !== null && (t === 0 ? inTune : Math.sign(t) === Math.sign(cents) && Math.abs(t) <= Math.abs(cents));
              return (
                <g key={t}>
                  <line x1={200 + r1 * Math.cos(a)} y1={196 + r1 * Math.sin(a)}
                    x2={200 + 162 * Math.cos(a)} y2={196 + 162 * Math.sin(a)}
                    strokeWidth={t === 0 ? 2.5 : major ? 2 : 1.2} strokeLinecap="round"
                    stroke={lit
                      ? (inTune ? "var(--tn-gold)" : "var(--tn-red)")
                      : t === 0 ? "var(--tn-dim)" : "var(--tn-line)"}
                    style={{ transition: "stroke .15s" }} />
                  {major && (
                    <text x={200 + 120 * Math.cos(a)} y={196 + 120 * Math.sin(a) + 4} textAnchor="middle"
                      fontSize="11" fontWeight="600" fill={t === 0 ? "var(--tn-dim)" : "var(--tn-faint)"}>
                      {t > 0 ? `+${t}` : t}
                    </text>
                  )}
                </g>
              );
            })}
            {/* needle */}
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "200px 196px",
              transition: "transform 130ms cubic-bezier(.34,1.3,.5,1)" }}>
              <line x1="200" y1="196" x2="200" y2="52" strokeWidth="2" strokeLinecap="round"
                stroke={cents === null ? "var(--tn-faint)" : inTune ? "var(--tn-gold)" : "var(--tn-red)"} />
              <circle cx="200" cy="52" r="3.5"
                fill={cents === null ? "var(--tn-faint)" : inTune ? "var(--tn-gold)" : "var(--tn-red)"} />
            </g>
            <circle cx="200" cy="196" r="7" fill="var(--tn-hub)" stroke="var(--tn-faint)" strokeWidth="1.2" />
            <circle cx="200" cy="196" r="2.4"
              fill={cents === null ? "var(--tn-faint)" : inTune ? "var(--tn-gold)" : "var(--tn-red)"} />
          </svg>

          <div aria-hidden className="mx-auto -mt-5 flex max-w-[520px] justify-between px-12 tn-faint text-[11px] font-bold">
            <span>♭ {tx(en, "بمه", "Flat")}</span>
            <span>{tx(en, "تیزه", "Sharp")} ♯</span>
          </div>
        </div>

        {/* note + readout */}
        <div className="mt-2 text-center">
          <div key={target?.name ?? "none"}
            className="font-display text-[76px] font-light leading-none tracking-tight transition-colors duration-300 sm:text-[96px]"
            style={{ color: target ? (inTune ? "var(--tn-gold)" : "var(--tn-fg)") : "var(--tn-faint)" }}>
            {target ? target.name : "—"}
          </div>

          <div className="mx-auto mt-4 flex w-fit items-center gap-4 text-sm font-bold tabular-nums">
            <span>{freq ? `${freq.toFixed(1)} Hz` : "— Hz"}</span>
            <span aria-hidden className="tn-faint">·</span>
            <span style={inTune ? { color: "var(--tn-gold)" } : undefined}>
              {cents === null ? "— ¢" : `${cents > 0 ? "+" : ""}${Math.round(cents)} ¢`}
            </span>
            <span aria-hidden className="tn-faint">·</span>
            <span className="tn-dim" dir={en ? "ltr" : "rtl"}>
              {target ? (en ? `String ${6 - (active ?? 0)}` : STRING_FA[active ?? 0]) : tx(en, "سیم", "String")}
            </span>
          </div>

          <p className={cn("mt-4 h-6 text-[15px] font-bold",
            cents === null ? "tn-faint" : "")}
            style={cents !== null ? { color: inTune ? "var(--tn-gold)" : "var(--tn-red)" } : undefined}
            dir={en ? "ltr" : "rtl"} aria-live="polite">
            {cents === null
              ? (listening ? tx(en, "سیم رو بزن…", "Pluck a string…") : tx(en, "میکروفون رو روشن کن و سیم رو بزن", "Start the mic and pluck a string"))
              : inTune
                ? tx(en, "کوکه ✓", "In tune ✓")
                : cents < 0 ? tx(en, "بمه — گوشی رو سفت‌تر کن", "Flat — tighten the peg")
                            : tx(en, "تیزه — گوشی رو شل‌تر کن", "Sharp — loosen the peg")}
          </p>
        </div>

        {/* strings — one long glass pill bar */}
        <div className="tn-keys mt-6 grid grid-cols-6 overflow-hidden rounded-full"
          role="group" aria-label={tx(en, "انتخاب سیم", "Select string")}>
          {strings.map((s, i) => {
            const isActive = active === i;
            return (
              <button key={i} type="button" onClick={() => pickString(i)} aria-pressed={selected === i}
                aria-label={`${en ? `String ${6 - i}` : STRING_FA[i]} ${s.name}`}
                className={cn("relative flex flex-col items-center gap-0.5 px-1 py-3.5 transition-colors duration-300",
                  isActive ? "tn-key-active" : "")}>
                <span className={cn("font-display text-xl font-semibold leading-none",
                  isActive ? "" : "tn-dim")}
                  style={isActive && inTune && freq ? { color: "var(--tn-gold)" } : undefined}>
                  {s.name}
                </span>
                <span className="tn-faint text-[10px] font-semibold tabular-nums">{s.freq.toFixed(0)} Hz</span>
                {tuned.has(i)
                  ? <Check className="absolute end-2 top-2 h-3 w-3" style={{ color: "var(--tn-gold)" }} />
                  : isActive && <span aria-hidden className="absolute bottom-1.5 h-1 w-1 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>

        {/* progress */}
        <div className="mt-4 flex items-center gap-3" dir={en ? "ltr" : "rtl"}>
          <div className="h-px flex-1" style={{ background: "var(--tn-line)" }}>
            <div className="h-px transition-all duration-700"
              style={{ width: `${(tuned.size / 6) * 100}%`, background: "var(--tn-gold)" }} />
          </div>
          <p className="tn-dim text-xs font-semibold">
            {allTuned
              ? tx(en, "هر ۶ سیم کوکه ✓", "All 6 strings in tune ✓")
              : tx(en, `${faNum(tuned.size)} از ۶ سیم کوک شده`, `${tuned.size} of 6 strings tuned`)}
          </p>
        </div>

        {/* reference tone + A4 */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => playTone(refIndex, strings[refIndex].freq)}
            aria-label={tx(en, `صدای مرجع سیم ${strings[refIndex].name}`, `Reference tone ${strings[refIndex].name}`)}
            className="tn-flat flex items-center gap-2 text-sm" aria-pressed={playing === refIndex}>
            {playing === refIndex ? <Square className="h-4 w-4" /> : <Volume2 className="h-[18px] w-[18px]" />}
            <span dir={en ? "ltr" : "rtl"}>
              {tx(en, "صدای مرجع", "Reference")} · <span className="font-display">{strings[refIndex].name}</span>
            </span>
          </button>

          <div className="flex items-center text-sm font-bold tabular-nums">
            <span className="tn-faint text-[11px] font-bold uppercase tracking-widest">A4</span>
            <button type="button" aria-label="A4 -1" onClick={() => { buzz(8); setA4(Math.max(430, a4 - 1)); }}
              className="tn-dim grid h-11 w-9 place-items-center transition active:scale-90">
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-16 text-center">{a4} Hz</span>
            <button type="button" aria-label="A4 +1" onClick={() => { buzz(8); setA4(Math.min(450, a4 + 1)); }}
              className="tn-dim grid h-11 w-9 place-items-center transition active:scale-90">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {error && (
          <p className="mx-auto mt-5 max-w-lg text-center text-sm leading-7" role="alert"
            dir={en ? "ltr" : "rtl"}>{error}</p>
        )}

        {/* mic */}
        <div className="flex justify-center pt-8">
          <button type="button" onClick={() => (listening ? stopMic() : void startMic())} aria-pressed={listening}
            className="tn-flat flex items-center gap-2.5 text-[15px]"
            style={listening ? { color: "var(--tn-red)" } : undefined}>
            <span className="relative">
              {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              {listening && <span aria-hidden className="absolute -end-1.5 -top-1 h-2 w-2 animate-pulse rounded-full bg-red-500" />}
            </span>
            <span dir={en ? "ltr" : "rtl"}>
              {listening ? tx(en, "گوش می‌دم… خاموش کن", "Listening… tap to stop") : tx(en, "شروع کوک با میکروفون", "Tune with microphone")}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
