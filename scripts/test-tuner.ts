/* Synthetic tests for the tuner engine (pitchy + tracker + level meter).
   Run: bun scripts/test-tuner.ts
   Feeds decaying harmonic string tones, noise and level steps through
   TunerEngine exactly as the mic loop does (4096 window, ~60 fps). */
import {
  TunerEngine, TUNER_BUFFER, centsBetween, levelFromRms, smoothLevel,
} from "../src/lib/pitch";

const SR = 48000;
let failures = 0;
const check = (name: string, ok: boolean, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name} ${detail}`);
  if (!ok) failures++;
};

let seed = 1234567;
const rnd = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648 * 2 - 1;
};

/** One plucked string: harmonics, exponential decay, optional noise. */
function pluck(freq: number, seconds: number, amp = 0.25, noise = 0,
               harm = [1, 0.6, 0.35, 0.18]) {
  const total = Math.floor(SR * seconds);
  const sig = new Float32Array(total);
  const norm = harm.reduce((a, c) => a + c, 0);
  for (let i = 0; i < total; i++) {
    const t = i / SR;
    let v = 0;
    harm.forEach((h, k) => { v += h * Math.sin(2 * Math.PI * freq * (k + 1) * t + k * 0.7); });
    sig[i] = amp * Math.exp(-t * 1.4) * v / norm + noise * rnd();
  }
  return sig;
}

/** Run a signal through the engine frame by frame; return readings. */
function run(sig: Float32Array, engine = new TunerEngine()) {
  const hop = 800; // ~60 fps
  const out: { t: number; freq: number | null; level: number }[] = [];
  for (let start = 0, frame = 0; start + TUNER_BUFFER <= sig.length; start += hop, frame++) {
    const r = engine.analyze(sig.subarray(start, start + TUNER_BUFFER), SR, frame * 16.7);
    out.push({ t: frame * 16.7, freq: r.freq, level: r.level });
  }
  return out;
}

const STRINGS = [65.41, 73.42, 82.41, 110, 146.83, 196, 246.94, 329.63];
for (const f of STRINGS) {
  for (const [name, sig] of [
    ["clean", pluck(f, 1.6)],
    ["quiet", pluck(f, 1.6, 0.03)],
    ["loud", pluck(f, 1.6, 0.8)],
    ["noisy", pluck(f, 1.6, 0.25, 0.015)],
    ["strong-2nd-harmonic", pluck(f, 1.6, 0.3, 0, [0.35, 1, 0.5, 0.3])],
  ] as const) {
    const readings = run(sig);
    const locked = readings.filter((r) => r.freq && r.t > 150 && r.t < 900);
    const worst = locked.length
      ? Math.max(...locked.map((r) => Math.abs(centsBetween(r.freq!, f)))) : Infinity;
    const lockAt = readings.find((r) => r.freq)?.t ?? Infinity;
    check(`${f}Hz ${name}`, locked.length > 20 && worst < 8 && lockAt < 250,
      `lock@${lockAt.toFixed(0)}ms worst=${worst.toFixed(1)}c frames=${locked.length}`);
  }
}

// Detuned strings read their true offset, not the target.
for (const cents of [-40, -12, 18, 45]) {
  const f = 110 * Math.pow(2, cents / 1200);
  const readings = run(pluck(f, 1.2));
  const last = [...readings].reverse().find((r) => r.freq && r.t < 800);
  const err = last?.freq ? Math.abs(centsBetween(last.freq, f)) : Infinity;
  check(`A string ${cents}c`, err < 6, `err=${err.toFixed(1)}c`);
}

// Silence and broadband noise must never lock.
for (const [name, sig] of [
  ["silence", new Float32Array(SR)],
  ["noise", Float32Array.from({ length: SR }, () => rnd() * 0.12)],
  ["quiet-noise", Float32Array.from({ length: SR }, () => rnd() * 0.01)],
] as const) {
  const readings = run(sig);
  check(name, readings.every((r) => r.freq === null));
}

// String change: E then A back to back locks onto A quickly.
{
  const sig = new Float32Array(SR * 2);
  sig.set(pluck(82.41, 1), 0);
  sig.set(pluck(110, 1), SR);
  const readings = run(sig);
  const aLock = readings.find((r) => r.t > 1000 && r.freq &&
    Math.abs(centsBetween(r.freq, 110)) < 25);
  check("string change E->A", !!aLock && aLock.t < 1400,
    `A locked @${aLock?.t.toFixed(0)}ms`);
}

// Level meter: honest scale, no 0->100 slam.
{
  const quiet = levelFromRms(0.003);   // -50 dBFS
  const speech = levelFromRms(0.03);   // -30 dBFS
  const guitar = levelFromRms(0.1);    // -20 dBFS
  const hot = levelFromRms(0.35);      // -9 dBFS
  check("level scale", quiet > 0.05 && quiet < 0.3 && speech > 0.35 && speech < 0.65 &&
    guitar > 0.6 && guitar < 0.85 && hot > 0.9,
    `quiet=${quiet.toFixed(2)} speech=${speech.toFixed(2)} guitar=${guitar.toFixed(2)} hot=${hot.toFixed(2)}`);

  let level = 0;
  level = smoothLevel(level, 1, 16.7);
  const after1 = level;
  for (let i = 0; i < 30; i++) level = smoothLevel(level, 1, 16.7);
  check("level attack", after1 < 0.2 && level > 0.95,
    `1 frame=${after1.toFixed(2)} 0.5s=${level.toFixed(2)}`);

  let falling = 1;
  for (let i = 0; i < 6; i++) falling = smoothLevel(falling, 0, 16.7);
  check("level release", falling > 0.65 && falling < 0.9,
    `after 100ms=${falling.toFixed(2)}`);

  // End-to-end: a sudden loud pluck rises gradually, not instantly.
  const readings = run(pluck(110, 1, 0.8));
  check("level end-to-end", readings[1].level < 0.45 &&
    Math.max(...readings.map((r) => r.level)) > 0.7,
    `frame2=${readings[1].level.toFixed(2)} peak=${Math.max(...readings.map((r) => r.level)).toFixed(2)}`);
}

console.log(failures ? `\n${failures} FAILURES` : "\nALL PASS");
process.exit(failures ? 1 : 0);
