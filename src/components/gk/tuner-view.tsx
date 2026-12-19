"use client";

/* Guitar tuner — professional minimal redesign (Mohammad 2026-12-19).
   Same glass-pill language as the song-page controls: dark matte stage,
   translucent pills with hairline borders and backdrop blur, clean
   needle arc, quiet typography. No illustration, no decoration.
   Pitch detection: autocorrelation, fully client-side. */

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, Volume2, Square, Minus, Plus } from "lucide-react";
import { tx } from "@/lib/ui-text";
import { cn } from "@/lib/utils";
import { TunerEngine, TUNER_BUFFER, centsBetween } from "@/lib/pitch";

type TuningId = "standard" | "dropd" | "halfdown" | "wholedown" | "dropc" | "dadgad" | "openg";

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
  wholedown: {
    fa: "یک پرده پایین", en: "Whole step",
    notes: [
      { name: "D", freq: 73.42 }, { name: "G", freq: 98.0 }, { name: "C", freq: 130.81 },
      { name: "F", freq: 174.61 }, { name: "A", freq: 220.0 }, { name: "d", freq: 293.66 },
    ],
  },
  dropc: {
    fa: "دراپ C", en: "Drop C",
    notes: [
      { name: "C", freq: 65.41 }, { name: "G", freq: 98.0 }, { name: "C", freq: 130.81 },
      { name: "F", freq: 174.61 }, { name: "A", freq: 220.0 }, { name: "d", freq: 293.66 },
    ],
  },
  dadgad: {
    fa: "DADGAD", en: "DADGAD",
    notes: [
      { name: "D", freq: 73.42 }, { name: "A", freq: 110.0 }, { name: "D", freq: 146.83 },
      { name: "G", freq: 196.0 }, { name: "A", freq: 220.0 }, { name: "d", freq: 293.66 },
    ],
  },
  openg: {
    fa: "اوپن G", en: "Open G",
    notes: [
      { name: "D", freq: 73.42 }, { name: "G", freq: 98.0 }, { name: "D", freq: 146.83 },
      { name: "G", freq: 196.0 }, { name: "B", freq: 246.94 }, { name: "d", freq: 293.66 },
    ],
  },
};
const STRING_FA = ["سیم ۶", "سیم ۵", "سیم ۴", "سیم ۳", "سیم ۲", "سیم ۱"];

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
  const [level, setLevel] = useState(0);
  const [autoNext, setAutoNext] = useState(true);
  const [starting, setStarting] = useState(false);
  const [success, setSuccess] = useState<{ i: number; n: number } | null>(null);

  const engineRef = useRef<TunerEngine | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef(0);
  const toneRef = useRef<{ stop: () => void } | null>(null);
  const wasInTuneRef = useRef(false);
  const inTuneSinceRef = useRef(0);
  const generationRef = useRef(0);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const wakeRef = useRef<{ release: () => Promise<void> } | null>(null);
  const playingRef = useRef<number | null>(null);
  const autoNextRef = useRef(true);
  const advanceRef = useRef(0);
  const successRef = useRef(0);
  autoNextRef.current = autoNext;

  useEffect(() => {
    try {
      const raw = localStorage.getItem("gk-tuner");
      if (raw) { const v = JSON.parse(raw);
        if (v.tuning in TUNINGS) setTuning(v.tuning);
        if (v.a4 >= 430 && v.a4 <= 450) setA4(v.a4);
        if (typeof v.autoNext === "boolean") setAutoNext(v.autoNext);
      }
    } catch { /* private mode */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    try { localStorage.setItem("gk-tuner", JSON.stringify({ tuning, a4, autoNext })); } catch { /* ignore */ }
  }, [tuning, a4, autoNext]);

  const strings = TUNINGS[tuning].notes.map((s) => ({ ...s, freq: s.freq * (a4 / 440) }));
  const nearestIdx = freq
    ? strings.reduce((bi, s, i) => (Math.abs(centsBetween(freq, s.freq)) < Math.abs(centsBetween(freq, strings[bi].freq)) ? i : bi), 0)
    : null;
  const nearest = nearestIdx !== null && freq && Math.abs(centsBetween(freq, strings[nearestIdx].freq)) <= 150
    ? nearestIdx : null;
  const active = selected ?? nearest ?? 0;
  const target = active !== null ? strings[active] : null;
  const cents = freq && target ? Math.max(-60, Math.min(60, centsBetween(freq, target.freq))) : null;
  const inTune = cents !== null && Math.abs(cents) <= 5;
  const angle = cents === null ? 0 : (Math.max(-50, Math.min(50, cents)) / 50) * 58;

  useEffect(() => {
    if (!inTune || active === null) { inTuneSinceRef.current = 0; wasInTuneRef.current = false; return; }
    if (!inTuneSinceRef.current) inTuneSinceRef.current = performance.now();
    const t = window.setTimeout(() => {
      if (wasInTuneRef.current) return;
      wasInTuneRef.current = true;
      buzz([18, 40, 28]);
      setSuccess({ i: active, n: Date.now() });
      window.clearTimeout(successRef.current);
      successRef.current = window.setTimeout(() => setSuccess(null), 1650);
      setTuned((prev) => {
        const next = new Set(prev).add(active);
        if (autoNextRef.current && next.size < 6) {
          const nxt = [0,1,2,3,4,5].find((i) => !next.has(i));
          if (nxt !== undefined) {
            window.clearTimeout(advanceRef.current);
            advanceRef.current = window.setTimeout(() => setSelected(nxt), 1600);
          }
        }
        return next;
      });
    }, Math.max(0, 700 - (performance.now() - inTuneSinceRef.current)));
    return () => window.clearTimeout(t);
  }, [inTune, active]);

  const stopTone = useCallback(() => { toneRef.current?.stop(); toneRef.current = null; playingRef.current = null; setPlaying(null); }, []);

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
    const timer = window.setTimeout(() => { toneRef.current = null; playingRef.current = null; setPlaying(null); }, 2900);
    toneRef.current = { stop: () => { window.clearTimeout(timer); try { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.03); } catch { /* done */ } window.setTimeout(() => { oscs.forEach((o) => { try { o.stop(); } catch { /* done */ } }); gain.disconnect(); }, 120); } };
    playingRef.current = i; setPlaying(i);
  }, [playing, stopTone]);

  const stopMic = useCallback(() => {
    generationRef.current++;
    cancelAnimationFrame(rafRef.current);
    sourceRef.current?.disconnect(); sourceRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    wakeRef.current?.release().catch(() => {}); wakeRef.current = null;
    window.clearTimeout(advanceRef.current); setSuccess(null);
    setListening(false); setStarting(false); setFreq(null); setLevel(0);
    engineRef.current?.reset();
  }, []);

  const startMic = useCallback(async () => {
    if (starting || listening) return;
    setError(""); setStarting(true); buzz(15);
    const gen = ++generationRef.current;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      if (gen !== generationRef.current) { stream.getTracks().forEach((t) => t.stop()); return; }
      streamRef.current = stream;
      stream.getAudioTracks().forEach((t) => { t.onended = () => { if (gen === generationRef.current) stopMic(); }; });
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = ctxRef.current ?? new AC();
      ctxRef.current = ctx;
      await ctx.resume();
      const source = ctx.createMediaStreamSource(stream);
      sourceRef.current = source;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = TUNER_BUFFER;
      source.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      setListening(true); setStarting(false);
      try {
        const nav = navigator as Navigator & { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } };
        wakeRef.current = (await nav.wakeLock?.request("screen")) ?? null;
      } catch { /* wake lock optional */ }
      engineRef.current ??= new TunerEngine();
      engineRef.current.reset();
      let lastUi = 0;
      const tick = () => {
        if (gen !== generationRef.current) return;
        analyser.getFloatTimeDomainData(buf);
        const now = performance.now();
        // pitchy (McLeod) engine + tracker; pitch paused while a
        // reference tone plays so the tuner never tunes itself.
        const reading = engineRef.current!.analyze(buf, ctx.sampleRate, now, {
          pitch: playingRef.current === null,
        });
        if (now - lastUi > 33) {
          lastUi = now;
          setFreq(reading.freq);
          setLevel(reading.level);
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch (e) {
      setStarting(false);
      const name = e instanceof Error ? e.name : "";
      setError(name === "NotFoundError" || name === "OverconstrainedError"
        ? tx(en, "میکروفونی پیدا نشد. با صدای مرجع هر سیم کوک کن.", "No microphone found. Tune with the reference tones.")
        : name === "NotReadableError"
          ? tx(en, "میکروفون درگیر برنامه دیگریه. ببندش و دوباره تلاش کن.", "Microphone is busy in another app. Close it and retry.")
          : tx(en, "دسترسی به میکروفون داده نشد. از تنظیمات مرورگر اجازه بده، یا با صدای مرجع هر سیم کوک کن.",
              "Microphone access was denied. Allow it in your browser settings, or tune with the reference tones."));
    }
  }, [en, starting, listening, stopMic]);

  useEffect(() => () => { stopMic(); stopTone(); }, [stopMic, stopTone]);

  const pickString = (i: number) => { buzz(10); window.clearTimeout(advanceRef.current); setSelected(selected === i ? null : i); };
  const allTuned = tuned.size === 6;
  const refIndex = active ?? 0;

  return (
    <section className="gk-view gk-tuner relative isolate overflow-hidden" aria-labelledby="tuner-h" dir="ltr">
      <div className="relative mx-auto flex w-full max-w-3xl flex-col px-4 pb-24 pt-6 sm:pb-12 lg:pt-10">
        {success && (
          <div key={success.n} aria-hidden className="pointer-events-none absolute inset-0 z-10">
            <div className="tn-success-glow absolute inset-0" />
            <div className="absolute inset-x-0 top-[30%] flex justify-center">
              <span className="tn-success-pop flex items-center gap-2 rounded-full px-5 py-2.5 text-base font-bold text-white shadow-lg"
                style={{ background: "oklch(0.55 0.18 150/.92)", backdropFilter: "blur(10px)" }}
                dir={en ? "ltr" : "rtl"}>
                ✓ {tx(en, `${strings[success.i].name} in tune`, `${STRING_FA[success.i]} کوک شد`)}
              </span>
            </div>
          </div>
        )}

        {/* header */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="tn-faint text-[10px] font-bold uppercase tracking-[0.34em]">Guitar King · Tuner</p>
            <h1 id="tuner-h" className="mt-1.5 text-[26px] font-bold leading-tight" dir={en ? "ltr" : "rtl"}>
              {tx(en, "کوک گیتار", "Guitar Tuner")}
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <button type="button" onClick={() => (listening ? stopMic() : void startMic())} aria-pressed={listening}
              aria-label={listening ? tx(en, "خاموش کردن میکروفون", "Stop microphone") : tx(en, "شروع کوک با میکروفون", "Tune with microphone")}
              title={listening ? tx(en, "خاموش کردن میکروفون", "Stop microphone") : tx(en, "شروع کوک با میکروفون", "Tune with microphone")}
              className="tn-flat flex items-center">
              <Mic aria-hidden className={`h-6 w-6 ${listening || starting ? "animate-pulse text-green-500" : "text-red-500"}`} />
            </button>
            <button type="button" onClick={() => { buzz(10); setSelected(null); }} aria-pressed={selected === null}
              className="tn-flat text-[13px]">
              {tx(en, "خودکار", "Auto")}
            </button>
          </div>
        </div>

        {/* tuning presets — one glass pill, divided */}
        <div className="mx-auto mt-5 flex max-w-full items-center gap-6 overflow-x-auto px-2 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group"
          aria-label={tx(en, "نوع کوک", "Tuning")}>
          {(Object.keys(TUNINGS) as TuningId[]).map((id) => (
            <button key={id} type="button" aria-pressed={tuning === id}
              onClick={() => { buzz(10); window.clearTimeout(advanceRef.current); setSuccess(null); setTuning(id); setTuned(new Set()); }}
              className="tn-flat shrink-0 whitespace-nowrap text-[13px]">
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
                      ? (inTune ? "var(--tn-green)" : "var(--tn-red)")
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
                stroke={cents === null ? "var(--tn-faint)" : inTune ? "var(--tn-green)" : "var(--tn-red)"} />
              <circle cx="200" cy="52" r="3.5"
                fill={cents === null ? "var(--tn-faint)" : inTune ? "var(--tn-green)" : "var(--tn-red)"} />
            </g>
            <circle cx="200" cy="196" r="7" fill="var(--tn-hub)" stroke="var(--tn-faint)" strokeWidth="1.2" />
            <circle cx="200" cy="196" r="2.4"
              fill={cents === null ? "var(--tn-faint)" : inTune ? "var(--tn-green)" : "var(--tn-red)"} />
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
            style={{ color: target ? (inTune ? "var(--tn-green)" : "var(--tn-fg)") : "var(--tn-faint)" }}>
            {target ? target.name : "—"}
          </div>

          <div className="mx-auto mt-4 flex w-fit items-center gap-4 text-sm font-bold tabular-nums">
            <span>{freq ? `${freq.toFixed(1)} Hz` : "— Hz"}</span>
            <span aria-hidden className="tn-faint">·</span>
            <span style={inTune ? { color: "var(--tn-green)" } : undefined}>
              {cents === null ? "— ¢" : `${cents > 0 ? "+" : ""}${Math.round(cents)} ¢`}
            </span>
            <span aria-hidden className="tn-faint">·</span>
            <span className="tn-dim" dir={en ? "ltr" : "rtl"}>
              {target ? (en ? `String ${6 - (active ?? 0)}` : STRING_FA[active ?? 0]) : tx(en, "سیم", "String")}
            </span>
          </div>

          <p className={cn("mt-4 h-6 text-[15px] font-bold",
            cents === null ? "tn-faint" : "")}
            style={cents !== null ? { color: inTune ? "var(--tn-green)" : "var(--tn-red)" } : undefined}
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
                className={cn("relative flex flex-col items-center gap-0.5 px-1 py-3.5 transition-colors duration-500",
                  tuned.has(i) ? "tn-key-tuned" : isActive ? "tn-key-active" : "")}>
                <span className={cn("font-display text-xl font-semibold leading-none",
                  tuned.has(i) || isActive ? "" : "tn-dim")}
                  style={tuned.has(i) || (isActive && inTune && freq) ? { color: "var(--tn-green)" } : undefined}>
                  {s.name}
                </span>
                <span className="tn-faint text-[10px] font-semibold tabular-nums">{s.freq.toFixed(0)} Hz</span>
                {!tuned.has(i) && isActive && <span aria-hidden className="absolute bottom-1.5 h-1 w-1 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>

        {/* progress */}
        <div className="mt-4 flex items-center gap-3" dir={en ? "ltr" : "rtl"}>
          <div className="h-px flex-1" style={{ background: "var(--tn-line)" }}>
            <div className="h-px transition-all duration-700"
              style={{ width: `${(tuned.size / 6) * 100}%`, background: "var(--tn-green)" }} />
          </div>
          <p className="tn-dim text-xs font-semibold">
            {allTuned
              ? tx(en, "هر ۶ سیم کوکه ✓", "All 6 strings in tune ✓")
              : tx(en, `${faNum(tuned.size)} از ۶ سیم کوک شده`, `${tuned.size} of 6 strings tuned`)}
          </p>
        </div>

        {/* input level + auto-advance */}
        <div className="mt-5 flex items-center gap-3" dir={en ? "ltr" : "rtl"}>
          <span className="tn-faint text-[11px] font-bold">{tx(en, "صدای ورودی", "Input")}</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: "var(--tn-line)" }}>
            <div className="h-full rounded-full transition-[width,background-color] duration-75 ease-linear"
              style={{
                width: `${(level * 100).toFixed(1)}%`,
                background: cents === null
                  ? "var(--tn-dim)"
                  : `hsl(${Math.round(45 - Math.min(1, Math.abs(cents) / 50) * 45)} 85% 52%)`,
              }} />
          </div>
          <button type="button" aria-pressed={autoNext} onClick={() => { buzz(8); setAutoNext(!autoNext); }}
            className="tn-flat text-xs">
            {tx(en, "سیم بعدی خودکار", "Auto next")}
          </button>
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
            <button type="button" aria-label="A4 -1" onClick={() => { buzz(8); setA4(Math.max(430, a4 - 1)); setTuned(new Set()); }}
              className="tn-dim grid h-11 w-9 place-items-center transition active:scale-90">
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-16 text-center">{a4} Hz</span>
            <button type="button" aria-label="A4 +1" onClick={() => { buzz(8); setA4(Math.min(450, a4 + 1)); setTuned(new Set()); }}
              className="tn-dim grid h-11 w-9 place-items-center transition active:scale-90">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {error && (
          <p className="mx-auto mt-5 max-w-lg text-center text-sm leading-7" role="alert"
            dir={en ? "ltr" : "rtl"}>{error}</p>
        )}

      </div>
    </section>
  );
}
