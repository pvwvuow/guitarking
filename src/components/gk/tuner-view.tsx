"use client";

/* Guitar tuner — premium app screen (Mohammad 2026-12-19 redesign).
   Full-bleed immersive stage: glowing cents arc + needle, a drawn
   guitar headstock whose tuning pegs ARE the string selector, string
   orbs with reference tones, tuned-string progress, sonar mic button,
   haptic feedback (navigator.vibrate) and in-tune gold celebration.
   Pitch detection: autocorrelation, fully client-side. */

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff, Volume2, Square, Check, Crown, Minus, Plus, AudioLines } from "lucide-react";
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
/* headstock geometry: nut x per string (E→e), peg centre per string */
const NUT_X = [128, 149, 170, 191, 212, 233];
const PEGS = [
  { x: 88, y: 92 }, { x: 82, y: 168 }, { x: 86, y: 244 },
  { x: 274, y: 244 }, { x: 278, y: 168 }, { x: 272, y: 92 },
];
const NUT_Y = 322;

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

export function TunerView({ en }: { en: boolean }) {
  const [tuning, setTuning] = useState<TuningId>("standard");
  const [selected, setSelected] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [freq, setFreq] = useState<number | null>(null);
  const [level, setLevel] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const [a4, setA4] = useState(440);
  const [tuned, setTuned] = useState<Set<number>>(new Set());
  const [celebrate, setCelebrate] = useState(0);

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
  const active = selected ?? nearest;
  const target = active !== null ? strings[active] : null;
  const cents = freq && target ? Math.max(-60, Math.min(60, centsBetween(freq, target.freq))) : null;
  const inTune = cents !== null && Math.abs(cents) <= 5;
  const angle = cents === null ? 0 : (Math.max(-50, Math.min(50, cents)) / 50) * 62;

  /* in-tune moment: haptic + mark string tuned + celebration pulse */
  useEffect(() => {
    if (inTune && !wasInTuneRef.current && active !== null) {
      buzz([18, 40, 28]);
      setCelebrate((c) => c + 1);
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
    setListening(false); setFreq(null); setLevel(0); historyRef.current = [];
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
          setLevel(hit.level);
          lastSeenRef.current = now;
        } else {
          setLevel(0);
          if (now - lastSeenRef.current > 1400) { setFreq(null); historyRef.current = []; }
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

  return (
    <section className="gk-view relative isolate overflow-hidden text-white" aria-labelledby="tuner-h" dir="ltr"
      style={{ background: "radial-gradient(90% 60% at 50% -10%, oklch(0.32 0.09 25 / .55), transparent 60%), radial-gradient(70% 50% at 85% 110%, oklch(0.3 0.08 60 / .35), transparent 60%), linear-gradient(180deg, oklch(0.16 0.015 40), oklch(0.09 0.01 40) 55%, oklch(0.07 0.008 40))" }}>
      <style>{`
        @keyframes gkt-sonar{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.9);opacity:0}}
        @keyframes gkt-vibe{0%,100%{transform:translateX(0)}25%{transform:translateX(.9px)}75%{transform:translateX(-.9px)}}
        @keyframes gkt-bar{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
        @keyframes gkt-pop{0%{transform:scale(.82);opacity:.4}60%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}
        @keyframes gkt-ring{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.65);opacity:0}}
        @keyframes gkt-spark{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-90px) scale(.2);opacity:0}}
        @keyframes gkt-drift{0%,100%{transform:translate(0,0)}50%{transform:translate(24px,-18px)}}
        @keyframes gkt-shine{0%{transform:translateX(-130%) skewX(-18deg)}100%{transform:translateX(240%) skewX(-18deg)}}
        .gkt-string-vibe{animation:gkt-vibe .09s linear infinite}
        @media (prefers-reduced-motion:reduce){.gkt-anim{animation:none!important}}
      `}</style>

      {/* ambient glow orbs + giant watermark */}
      <div aria-hidden className="gkt-anim pointer-events-none absolute -top-32 left-[8%] h-80 w-80 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: inTune ? "oklch(0.75 0.14 80 / .28)" : "oklch(0.55 0.21 26 / .30)", animation: "gkt-drift 11s ease-in-out infinite" }} />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 right-[4%] h-96 w-96 rounded-full blur-3xl"
        style={{ background: "oklch(0.5 0.16 20 / .18)" }} />
      <div aria-hidden className="font-display pointer-events-none absolute inset-x-0 top-16 select-none text-center text-[19vw] font-black leading-none tracking-tight text-white/[0.035] lg:text-[11rem]">TUNER</div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-32 pt-6 sm:pb-16 lg:pt-10">
        {/* ── app bar ── */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/20 ring-1 ring-primary/50 backdrop-blur">
              <Crown className="h-6 w-6 text-primary" />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-black uppercase tracking-[0.32em] text-white/50">Guitar King</p>
              <h1 id="tuner-h" className="font-fantasy text-2xl leading-[1.6] text-white" dir={en ? "ltr" : "rtl"}>
                {tx(en, "کوک گیتار", "Guitar Tuner")}
              </h1>
            </div>
          </div>

          {/* segmented tuning presets */}
          <div className="relative ms-auto flex rounded-full bg-white/[0.06] p-1 ring-1 ring-white/12 backdrop-blur-xl" role="group"
            aria-label={tx(en, "نوع کوک", "Tuning")}>
            {(Object.keys(TUNINGS) as TuningId[]).map((id) => (
              <button key={id} type="button" aria-pressed={tuning === id}
                onClick={() => { buzz(10); setTuning(id); setTuned(new Set()); }}
                className={cn("relative rounded-full px-3.5 py-2 text-[13px] font-black transition-all duration-300 sm:px-5",
                  tuning === id ? "bg-primary text-white shadow-[0_8px_28px_-8px_oklch(0.55_0.21_26/.9)]" : "text-white/55 hover:text-white")}>
                {en ? TUNINGS[id].en : TUNINGS[id].fa}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { buzz(10); setSelected(null); }} aria-pressed={selected === null}
            className={cn("flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-black ring-1 backdrop-blur-xl transition-all",
              selected === null ? "bg-white text-black ring-white" : "bg-white/[0.06] text-white/60 ring-white/12 hover:text-white")}>
            <AudioLines className="h-4 w-4" />
            {tx(en, "خودکار", "Auto")}
          </button>
        </div>

        {/* tuned progress */}
        <div className="mt-5 flex items-center gap-3" dir={en ? "ltr" : "rtl"}>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${(tuned.size / 6) * 100}%`, background: "linear-gradient(90deg, oklch(0.55 0.21 26), oklch(0.8 0.14 82))" }} />
          </div>
          <p className="text-xs font-black text-white/60">
            {allTuned
              ? tx(en, "هر ۶ سیم کوکه ✓", "All 6 strings in tune ✓")
              : tx(en, `${faNum(tuned.size)} از ۶ سیم کوک شده`, `${tuned.size} of 6 strings tuned`)}
          </p>
        </div>

        <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-[1.25fr_1fr]">
          {/* ═══ DIAL STAGE ═══ */}
          <div className={cn("relative overflow-hidden rounded-[2.2rem] px-4 pb-6 pt-4 ring-1 backdrop-blur-2xl transition-shadow duration-700 sm:px-8",
            "bg-white/[0.045] ring-white/12",
            inTune && "shadow-[0_0_90px_-18px_oklch(0.78_0.14_80/.85)] ring-[oklch(0.78_0.14_80/.6)]")}>
            <div aria-hidden className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            {celebrate > 0 && inTune && (
              <div key={celebrate} aria-hidden className="pointer-events-none absolute inset-0">
                {Array.from({ length: 14 }).map((_, i) => (
                  <span key={i} className="gkt-anim absolute bottom-[38%] h-1.5 w-1.5 rounded-full"
                    style={{ left: `${18 + i * 4.8}%`, background: i % 2 ? "oklch(0.85 0.14 82)" : "oklch(0.62 0.21 26)",
                      animation: `gkt-spark ${0.9 + (i % 5) * 0.14}s ease-out ${i * 0.03}s both` }} />
                ))}
              </div>
            )}

            <svg viewBox="0 0 380 238" className="mx-auto w-full max-w-[560px]" role="img"
              aria-label={cents === null ? tx(en, "در انتظار صدا", "Waiting for sound") : `${Math.round(cents)} cents`}>
              <defs>
                <linearGradient id="gkt-arc" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.21 26)" />
                  <stop offset="50%" stopColor="oklch(0.82 0.14 82)" />
                  <stop offset="100%" stopColor="oklch(0.55 0.21 26)" />
                </linearGradient>
                <radialGradient id="gkt-hub" cx="38%" cy="32%">
                  <stop offset="0%" stopColor="oklch(0.45 0.02 50)" />
                  <stop offset="100%" stopColor="oklch(0.14 0.01 50)" />
                </radialGradient>
              </defs>
              {/* glow arc track */}
              <path d="M 42 208 A 158 158 0 0 1 338 208" fill="none" stroke="url(#gkt-arc)" strokeWidth="5"
                strokeLinecap="round" opacity={cents === null ? 0.25 : 0.9}
                style={{ filter: "drop-shadow(0 0 10px oklch(0.6 0.19 30 / .65))", transition: "opacity .4s" }} />
              {Array.from({ length: 21 }).map((_, i) => {
                const t = -50 + i * 5;
                const a = ((t / 50) * 62 - 90) * (Math.PI / 180);
                const major = t % 25 === 0, mid = t % 10 === 0;
                const r1 = t === 0 ? 128 : major ? 136 : mid ? 142 : 147;
                const lit = cents !== null && (t === 0 ? inTune : Math.sign(t) === Math.sign(cents) && Math.abs(t) <= Math.abs(cents));
                return (
                  <g key={t}>
                    <line x1={190 + r1 * Math.cos(a)} y1={208 + r1 * Math.sin(a)}
                      x2={190 + 154 * Math.cos(a)} y2={208 + 154 * Math.sin(a)}
                      strokeWidth={t === 0 ? 4 : major ? 3 : 1.6} strokeLinecap="round"
                      stroke={lit ? (inTune ? "oklch(0.85 0.14 82)" : "oklch(0.65 0.21 26)") : "oklch(1 0 0 / .28)"}
                      style={{ transition: "stroke .15s" }} />
                    {major && (
                      <text x={190 + 112 * Math.cos(a)} y={208 + 112 * Math.sin(a) + 4} textAnchor="middle"
                        fontSize="12" fontWeight="800" fill={t === 0 ? "oklch(0.85 0.14 82)" : "oklch(1 0 0 / .45)"}>
                        {t > 0 ? `+${t}` : t}
                      </text>
                    )}
                  </g>
                );
              })}
              {/* needle */}
              <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "190px 208px",
                transition: "transform 130ms cubic-bezier(.34,1.4,.5,1)",
                filter: `drop-shadow(0 0 9px ${inTune ? "oklch(0.82 0.14 82 / .9)" : "oklch(0.6 0.21 26 / .9)"})` }}>
                <path d="M 186.5 208 L 190 66 L 193.5 208 Z"
                  fill={cents === null ? "oklch(1 0 0 / .3)" : inTune ? "oklch(0.87 0.14 82)" : "oklch(0.64 0.21 26)"} />
              </g>
              <circle cx="190" cy="208" r="17" fill="url(#gkt-hub)" stroke="oklch(1 0 0 / .3)" strokeWidth="1.5" />
              <circle cx="190" cy="208" r="5" fill={inTune ? "oklch(0.87 0.14 82)" : "oklch(0.64 0.21 26)"} />
            </svg>

            <div aria-hidden className="pointer-events-none -mt-9 flex justify-between px-3 text-xs font-black text-white/40 sm:px-8">
              <span>♭ {tx(en, "بمه", "Flat")}</span><span>{tx(en, "تیزه", "Sharp")} ♯</span>
            </div>
            {/* note readout */}
            <div className="relative -mt-14 text-center sm:-mt-16">
              {inTune && <span key={celebrate} aria-hidden className="gkt-anim absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[oklch(0.82_0.14_82/.7)]"
                style={{ animation: "gkt-ring .8s ease-out both" }} />}
              <div key={target?.name ?? "none"} className="gkt-anim font-display text-[6.5rem] font-black leading-none sm:text-[8rem]"
                style={{ animation: "gkt-pop .45s cubic-bezier(.34,1.5,.5,1) both",
                  color: target ? (inTune ? "oklch(0.87 0.14 82)" : "#fff") : "oklch(1 0 0 / .38)",
                  textShadow: target ? `0 0 44px ${inTune ? "oklch(0.8 0.14 82 / .55)" : "oklch(0.55 0.21 26 / .5)"}` : "none" }}>
                {target ? target.name : "♪"}
              </div>
              <div className="mt-1 flex h-8 items-center justify-center gap-2 text-sm font-black">
                {freq && target ? (
                  <>
                    <span className="rounded-full bg-white/[0.08] px-3 py-1 tabular-nums ring-1 ring-white/12">{freq.toFixed(1)} Hz</span>
                    <span className={cn("rounded-full px-3 py-1 tabular-nums ring-1",
                      inTune ? "bg-[oklch(0.8_0.14_82/.18)] text-[oklch(0.87_0.14_82)] ring-[oklch(0.8_0.14_82/.5)]"
                             : "bg-primary/15 text-red-200 ring-primary/40")}>
                      {cents !== null && cents > 0 ? "+" : ""}{cents !== null ? Math.round(cents) : 0}¢
                    </span>
                  </>
                ) : (
                  <span className="text-white/45" dir={en ? "ltr" : "rtl"}>
                    {listening ? tx(en, "سیم رو بزن…", "Pluck a string…") : tx(en, "میکروفون رو روشن کن و سیم رو بزن", "Start the mic and pluck a string")}
                  </span>
                )}
              </div>
              <div className={cn("mt-1.5 h-8 text-lg font-black", inTune ? "text-[oklch(0.87_0.14_82)]" : "text-red-300")}
                dir={en ? "ltr" : "rtl"}>
                {cents === null ? "" : inTune
                  ? tx(en, "کوکه ✓", "In tune ✓")
                  : cents < 0 ? tx(en, "بمه — گوشی رو سفت‌تر کن ↑", "Flat — tighten the peg ↑")
                              : tx(en, "تیزه — گوشی رو شل‌تر کن ↓", "Sharp — loosen the peg ↓")}
              </div>

              {/* live waveform */}
              <div aria-hidden className="mx-auto mt-2 flex h-9 items-center justify-center gap-[3px]">
                {Array.from({ length: 27 }).map((_, i) => (
                  <span key={i} className={cn("w-[3px] rounded-full", listening && level > 0.03 && "gkt-anim")}
                    style={{ height: `${7 + Math.abs(Math.sin(i * 1.7)) * 26}px`,
                      background: inTune ? "oklch(0.82 0.14 82)" : "oklch(0.62 0.21 26)",
                      opacity: listening ? 0.35 + level * 0.65 : 0.14,
                      transformOrigin: "center",
                      animation: listening && level > 0.03 ? `gkt-bar ${0.5 + (i % 6) * 0.09}s ease-in-out ${i * 0.035}s infinite` : undefined }} />
                ))}
              </div>
            </div>
          </div>

          {/* ═══ HEADSTOCK ═══ */}
          <div className="relative overflow-hidden rounded-[2.2rem] bg-white/[0.045] px-4 pb-5 pt-4 ring-1 ring-white/12 backdrop-blur-2xl">
            <div aria-hidden className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-white/45">
              {tx(en, "گوشی سیم رو انتخاب کن", "Tap a tuning peg")}
            </p>
            <svg viewBox="0 0 360 430" className="mx-auto -mt-1 w-full max-w-[380px]" role="group"
              aria-label={tx(en, "سر گیتار و گوشی‌های کوک", "Guitar headstock and tuning pegs")}>
              <defs>
                <linearGradient id="gkt-wood" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="oklch(0.34 0.05 45)" />
                  <stop offset="45%" stopColor="oklch(0.2 0.035 40)" />
                  <stop offset="100%" stopColor="oklch(0.12 0.02 40)" />
                </linearGradient>
                <linearGradient id="gkt-neck" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.16 0.025 45)" />
                  <stop offset="50%" stopColor="oklch(0.3 0.045 48)" />
                  <stop offset="100%" stopColor="oklch(0.14 0.02 45)" />
                </linearGradient>
                <radialGradient id="gkt-metal" cx="35%" cy="30%">
                  <stop offset="0%" stopColor="oklch(0.92 0.01 60)" />
                  <stop offset="55%" stopColor="oklch(0.55 0.015 55)" />
                  <stop offset="100%" stopColor="oklch(0.3 0.01 55)" />
                </radialGradient>
                <radialGradient id="gkt-peg-on" cx="38%" cy="32%">
                  <stop offset="0%" stopColor="oklch(0.78 0.17 30)" />
                  <stop offset="100%" stopColor="oklch(0.42 0.16 26)" />
                </radialGradient>
                <radialGradient id="gkt-peg-gold" cx="38%" cy="32%">
                  <stop offset="0%" stopColor="oklch(0.92 0.13 85)" />
                  <stop offset="100%" stopColor="oklch(0.58 0.13 70)" />
                </radialGradient>
              </defs>

              {/* neck + frets */}
              <path d="M118 322 L242 322 L252 430 L108 430 Z" fill="url(#gkt-neck)" />
              {[352, 384, 414].map((y) => (
                <line key={y} x1={116 - (y - 322) * 0.09} y1={y} x2={244 + (y - 322) * 0.09} y2={y}
                  stroke="oklch(0.75 0.02 60 / .55)" strokeWidth="3" />
              ))}
              <circle cx="180" cy="399" r="5" fill="oklch(0.9 0.03 80 / .8)" />

              {/* headstock body */}
              <path d="M180 18 C 232 18 258 52 262 104 L 258 250 C 256 292 248 312 242 322 L 118 322 C 112 312 104 292 102 250 L 98 104 C 102 52 128 18 180 18 Z"
                fill="url(#gkt-wood)" stroke="oklch(0.75 0.1 55 / .35)" strokeWidth="1.5" />
              <path d="M180 34 C 222 34 244 62 247 108 L 244 246 C 242 282 236 300 231 308 L 129 308 C 124 300 118 282 116 246 L 113 108 C 116 62 138 34 180 34 Z"
                fill="none" stroke="oklch(1 0 0 / .09)" strokeWidth="1.5" />
              {/* crown inlay */}
              <g transform="translate(180 66)" opacity="0.95">
                <path d="M-17 10 L-20 -8 L-8 2 L0 -13 L8 2 L20 -8 L17 10 Z" fill="oklch(0.82 0.13 82)"
                  style={{ filter: "drop-shadow(0 0 7px oklch(0.8 0.14 82 / .7))" }} />
                <rect x="-17" y="13" width="34" height="4" rx="2" fill="oklch(0.82 0.13 82)" />
              </g>
              <text x="180" y="112" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="3.5"
                fill="oklch(1 0 0 / .55)" className="font-display">GUITAR KING</text>

              {/* nut */}
              <rect x="114" y="316" width="132" height="9" rx="3" fill="oklch(0.92 0.02 80)" />

              {/* strings: peg → nut → neck */}
              {strings.map((s, i) => {
                const isActive = active === i;
                const vibrating = isActive && !!freq;
                const col = isActive
                  ? (inTune && freq ? "oklch(0.87 0.14 82)" : "oklch(0.68 0.21 26)")
                  : "oklch(0.9 0.02 70 / .8)";
                return (
                  <g key={i} className={vibrating ? "gkt-string-vibe gkt-anim" : undefined}
                    style={{ filter: isActive ? `drop-shadow(0 0 6px ${col})` : undefined }}>
                    <line x1={PEGS[i].x} y1={PEGS[i].y} x2={NUT_X[i]} y2={NUT_Y}
                      stroke={col} strokeWidth={isActive ? 3.6 - i * 0.32 : 3 - i * 0.3} strokeLinecap="round" />
                    <line x1={NUT_X[i]} y1={NUT_Y} x2={NUT_X[i] + (i - 2.5) * 3.4} y2={430}
                      stroke={col} strokeWidth={isActive ? 3.6 - i * 0.32 : 3 - i * 0.3} strokeLinecap="round" />
                  </g>
                );
              })}

              {/* tuning pegs (the selector) */}
              {strings.map((s, i) => {
                const isActive = active === i;
                const isTuned = tuned.has(i);
                const left = PEGS[i].x < 180;
                return (
                  <g key={i} onClick={() => pickString(i)} className="cursor-pointer"
                    role="button" aria-label={`${en ? `String ${6 - i}` : STRING_FA[i]} ${s.name}`}>
                    {/* peg button wing */}
                    <rect x={left ? PEGS[i].x - 34 : PEGS[i].x + 8} y={PEGS[i].y - 10} width="26" height="20" rx="9"
                      fill="url(#gkt-metal)" stroke="oklch(0 0 0 / .45)" />
                    <line x1={left ? PEGS[i].x - 8 : PEGS[i].x + 8} y1={PEGS[i].y}
                      x2={PEGS[i].x} y2={PEGS[i].y} stroke="oklch(0.6 0.015 55)" strokeWidth="5" />
                    {isActive && (
                      <circle cx={PEGS[i].x} cy={PEGS[i].y} r="24" fill="none" strokeWidth="2"
                        stroke={inTune && freq ? "oklch(0.85 0.14 82 / .85)" : "oklch(0.65 0.21 26 / .85)"}
                        className="gkt-anim" style={{ transformOrigin: `${PEGS[i].x}px ${PEGS[i].y}px`, animation: "gkt-sonar 1.6s ease-out infinite" }} />
                    )}
                    <circle cx={PEGS[i].x} cy={PEGS[i].y} r={isActive ? 19 : 16}
                      fill={isActive ? (inTune && freq ? "url(#gkt-peg-gold)" : "url(#gkt-peg-on)") : "url(#gkt-metal)"}
                      stroke={isActive ? "oklch(1 0 0 / .65)" : "oklch(0 0 0 / .5)"} strokeWidth="1.5"
                      style={{ transition: "r .25s", filter: isActive ? "drop-shadow(0 6px 16px oklch(0.5 0.18 26 / .65))" : undefined }} />
                    <circle cx={PEGS[i].x} cy={PEGS[i].y} r="5.5" fill="oklch(0.12 0.01 50)" stroke="oklch(1 0 0 / .35)" />
                    <text x={PEGS[i].x} y={PEGS[i].y + 34} textAnchor="middle" fontSize="14" fontWeight="900"
                      fill={isActive ? "#fff" : "oklch(1 0 0 / .6)"} className="font-display">{s.name}</text>
                    {isTuned && (
                      <g transform={`translate(${PEGS[i].x + (left ? -17 : 17)} ${PEGS[i].y - 17})`}>
                        <circle r="9" fill="oklch(0.8 0.14 82)" stroke="oklch(0.1 0.01 50)" strokeWidth="2" />
                        <path d="M-4 0 L-1 3.4 L4.4 -3.4" fill="none" stroke="oklch(0.16 0.02 60)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* string orbs + reference tones */}
            <div className="mt-1 grid grid-cols-6 gap-1.5 sm:gap-2">
              {strings.map((s, i) => {
                const isActive = active === i;
                return (
                  <div key={i} className={cn("relative overflow-hidden rounded-2xl px-1 py-2.5 text-center ring-1 backdrop-blur transition-all duration-300",
                    isActive
                      ? (inTune && freq ? "bg-[oklch(0.8_0.14_82/.16)] ring-[oklch(0.8_0.14_82/.65)]" : "bg-primary/18 ring-primary/60")
                      : "bg-white/[0.05] ring-white/10")}>
                    {playing === i && <span aria-hidden className="gkt-anim absolute inset-y-0 w-1/2 bg-white/18 blur-md"
                      style={{ animation: "gkt-shine 1.1s ease-in-out infinite" }} />}
                    <button type="button" onClick={() => pickString(i)} aria-pressed={selected === i}
                      aria-label={`${en ? `String ${6 - i}` : STRING_FA[i]} ${s.name}`} className="relative block w-full">
                      <span className="font-display block text-[22px] font-black leading-none">{s.name}</span>
                      <span className="mt-1 block text-[9px] font-bold tabular-nums text-white/45">{s.freq.toFixed(0)} Hz</span>
                    </button>
                    <button type="button" onClick={() => playTone(i, s.freq)}
                      aria-label={tx(en, `صدای مرجع سیم ${s.name}`, `Reference tone ${s.name}`)}
                      className={cn("relative mx-auto mt-2 grid h-9 w-9 place-items-center rounded-full ring-1 transition-all active:scale-90",
                        playing === i ? "bg-white text-black ring-white" : "bg-primary/85 text-white ring-primary/60 shadow-[0_8px_20px_-8px_oklch(0.55_0.21_26/.95)]")}>
                      {playing === i ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    {tuned.has(i) && <Check className="absolute end-1 top-1 h-3.5 w-3.5 text-[oklch(0.85_0.14_82)]" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── A4 calibration bar ── */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full bg-white/[0.045] px-5 py-2.5 ring-1 ring-white/10 backdrop-blur-xl">
          <span className="text-xs font-black uppercase tracking-widest text-white/45">A4</span>
          <button type="button" aria-label="A4 -1" onClick={() => { buzz(8); setA4(Math.max(430, a4 - 1)); }}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.07] ring-1 ring-white/12 transition active:scale-90">
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-20 text-center text-base font-black tabular-nums">{a4} Hz</span>
          <button type="button" aria-label="A4 +1" onClick={() => { buzz(8); setA4(Math.min(450, a4 + 1)); }}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.07] ring-1 ring-white/12 transition active:scale-90">
            <Plus className="h-4 w-4" />
          </button>
          <input type="range" min={430} max={450} step={1} value={a4} aria-label="A4 calibration"
            onChange={(e) => setA4(Number(e.target.value))} className="w-32 accent-[var(--primary)] sm:w-44" />
          <span className="text-xs font-bold text-white/40" dir={en ? "ltr" : "rtl"}>
            {tx(en, "از سیم ۶ شروع کن، یکی‌یکی بیا بالا", "Start from string 6 and work up")}
          </span>
        </div>
        {error && <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-7 text-red-300" role="alert" dir={en ? "ltr" : "rtl"}>{error}</p>}
      </div>

      {/* ── floating mic dock ── */}
      <div className="fixed inset-x-0 bottom-24 z-40 flex justify-center px-4 sm:bottom-8 lg:absolute lg:bottom-8">
        <button type="button" onClick={() => (listening ? stopMic() : void startMic())} aria-pressed={listening}
          className={cn("group relative flex items-center gap-3 rounded-full py-2.5 pe-7 ps-2.5 text-base font-black ring-1 backdrop-blur-2xl transition-all duration-300 active:scale-95",
            listening
              ? "bg-white text-black ring-white shadow-[0_18px_50px_-12px_oklch(1_0_0/.45)]"
              : "bg-primary text-white ring-primary/70 shadow-[0_18px_50px_-10px_oklch(0.55_0.21_26/.95)]")}>
          {listening && <>
            <span aria-hidden className="gkt-anim absolute inset-0 rounded-full ring-2 ring-white/60" style={{ animation: "gkt-sonar 1.8s ease-out infinite" }} />
            <span aria-hidden className="gkt-anim absolute inset-0 rounded-full ring-2 ring-white/40" style={{ animation: "gkt-sonar 1.8s ease-out .6s infinite" }} />
          </>}
          <span className={cn("relative grid h-12 w-12 place-items-center rounded-full",
            listening ? "bg-primary text-white" : "bg-white/20 ring-1 ring-white/40")}>
            {listening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </span>
          <span dir={en ? "ltr" : "rtl"}>
            {listening ? tx(en, "گوش می‌دم… خاموش کن", "Listening… tap to stop") : tx(en, "شروع کوک با میکروفون", "Tune with microphone")}
          </span>
          {listening && (
            <span aria-hidden className="relative flex items-end gap-[3px]">
              {[0, 1, 2].map((i) => (
                <span key={i} className="gkt-anim w-[3px] rounded-full bg-primary"
                  style={{ height: `${8 + i * 5}px`, transformOrigin: "bottom",
                    animation: `gkt-bar ${0.55 + i * 0.13}s ease-in-out ${i * 0.1}s infinite` }} />
              ))}
            </span>
          )}
        </button>
      </div>
    </section>
  );
}
