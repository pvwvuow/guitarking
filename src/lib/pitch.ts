/* Pitch detection for the GuitarKing tuner.
 *
 * Engine: pitchy (https://github.com/ianprime0509/pitchy, MIT) — the
 * McLeod Pitch Method with FFT-based NSDF, written for real-time tuners.
 * It replaces our hand-rolled O(n·lag) NSDF, which burned several ms per
 * animation frame on an 8192-sample window and fed the needle stale,
 * jumpy readings.
 *
 * Around it, a small tracker (this file) does what a tuner actually needs:
 *  - clarity + volume gates, so speech/handling noise does not lock,
 *  - a candidate must repeat before it is shown (no one-frame ghosts),
 *  - octave-jump folding while a string is locked,
 *  - cents-domain smoothing with real time constants (frame-rate proof),
 *  - brief hold through dropouts as the string decays.
 *
 * The input level meter is a separate, honest measurement: RMS of the
 * most recent ~21 ms, mapped on a wide dB scale with a soft knee and
 * attack/release time constants — it can no longer slam 0→100 in a
 * couple of frames the way the old (db+60)/54 + 0.45/frame mapping did.
 */

import { PitchDetector } from "pitchy";

export const TUNER_BUFFER = 4096; // ~85 ms @48 kHz: >6 periods of low E
const MIN_FREQ = 55; // below Drop C (65.4) even when flat
const MAX_FREQ = 440; // above high e (329.6) even when very sharp
const MIN_CLARITY = 0.9;
const MIN_VOLUME_DB = -52;

export const centsBetween = (freq: number, target: number) =>
  1200 * Math.log2(freq / target);

/* ---------------- input level ---------------- */

/** RMS (0..1 full scale) -> meter position 0..1.
 *  -70 dBFS reads 0, -6 dBFS reads 1, soft-knee exponent in between so
 *  ordinary playing sits mid-meter instead of pinned at the top. */
export function levelFromRms(rms: number): number {
  if (!(rms > 0)) return 0;
  const db = 20 * Math.log10(rms);
  const t = Math.min(1, Math.max(0, (db + 70) / 64));
  return Math.pow(t, 1.5);
}

/** Frame-rate independent attack/release smoothing for the meter. */
export function smoothLevel(prev: number, target: number, dtMs: number): number {
  const tau = target > prev ? 120 : 350; // ms: gentle attack, slow fall
  const k = 1 - Math.exp(-Math.max(0, dtMs) / tau);
  return prev + (target - prev) * k;
}

export function recentRms(input: Float32Array, samples = 1024): number {
  const n = Math.min(samples, input.length);
  let sum = 0;
  let mean = 0;
  for (let i = input.length - n; i < input.length; i++) mean += input[i];
  mean /= n;
  for (let i = input.length - n; i < input.length; i++) {
    const x = input[i] - mean;
    sum += x * x;
  }
  return Math.sqrt(sum / n);
}

/* ---------------- pitch engine + tracker ---------------- */

export interface TunerReading {
  /** locked, smoothed frequency, or null when nothing trustworthy sounds */
  freq: number | null;
  clarity: number;
  /** meter position 0..1, already attack/release smoothed */
  level: number;
  rms: number;
}

export class TunerEngine {
  private detector = PitchDetector.forFloat32Array(TUNER_BUFFER);
  private work = new Float32Array(TUNER_BUFFER);
  private locked: number | null = null;
  private candidate: number | null = null;
  private candidateCount = 0;
  private lastHitAt = 0;
  private lastTickAt = 0;
  private level = 0;

  constructor() {
    this.detector.clarityThreshold = 0.9; // MPM "k" peak-selection constant
    this.detector.minVolumeDecibels = MIN_VOLUME_DB;
  }

  reset() {
    this.locked = null;
    this.candidate = null;
    this.candidateCount = 0;
    this.lastHitAt = 0;
    this.level = 0;
  }

  /** Analyse one TUNER_BUFFER window. `nowMs` is a monotonic clock. */
  analyze(
    input: Float32Array,
    sampleRate: number,
    nowMs: number,
    opts: { pitch?: boolean } = {},
  ): TunerReading {
    const dt = this.lastTickAt ? nowMs - this.lastTickAt : 33;
    this.lastTickAt = nowMs;

    const rms = recentRms(input);
    this.level = smoothLevel(this.level, levelFromRms(rms), dt);

    // DC removal + gentle high-pass: kills mic bias and handling rumble
    // below the lowest string without touching the fundamentals.
    const n = Math.min(TUNER_BUFFER, input.length);
    const src = input.length - n;
    let mean = 0;
    for (let i = 0; i < n; i++) mean += input[src + i];
    mean /= n;
    const rc = 1 / (2 * Math.PI * 45);
    const a = rc / (rc + 1 / sampleRate);
    let prevX = 0;
    let prevY = 0;
    for (let i = 0; i < TUNER_BUFFER; i++) {
      const x = i < n ? input[src + i] - mean : 0;
      const y = a * (prevY + x - prevX);
      prevX = x;
      prevY = y;
      this.work[i] = y;
    }

    // pitch:false while a reference tone plays, so the tuner never
    // tunes itself through the microphone; the level meter still runs.
    const [rawFreq, clarity] = opts.pitch === false
      ? [0, 0]
      : this.detector.findPitch(this.work, sampleRate);
    let freq = rawFreq;
    const usable =
      clarity >= MIN_CLARITY && freq >= MIN_FREQ && freq <= MAX_FREQ;

    if (usable) {
      // Octave folding: while a string is locked and still sounding, a
      // reading exactly one octave away is the harmonic, not a new string.
      if (this.locked && nowMs - this.lastHitAt < 500) {
        for (const folded of [freq / 2, freq * 2]) {
          if (Math.abs(centsBetween(folded, this.locked)) < 60 &&
              Math.abs(centsBetween(freq, this.locked)) > 600) {
            freq = folded;
            break;
          }
        }
      }

      if (this.locked && Math.abs(centsBetween(freq, this.locked)) < 120) {
        // Same string: smooth in cents with a ~90 ms time constant so the
        // needle settles instead of jittering frame to frame.
        const k = 1 - Math.exp(-Math.max(1, dt) / 90);
        this.locked *= Math.pow(2, (centsBetween(freq, this.locked) * k) / 1200);
        this.candidate = null;
        this.candidateCount = 0;
        this.lastHitAt = nowMs;
      } else {
        // New pitch: must repeat within 35 cents before it is shown.
        if (this.candidate && Math.abs(centsBetween(freq, this.candidate)) < 35) {
          this.candidateCount++;
          this.candidate *= Math.pow(
            2, centsBetween(freq, this.candidate) / 2 / 1200);
        } else {
          this.candidate = freq;
          this.candidateCount = 1;
        }
        if (this.candidateCount >= 2 || clarity >= 0.98) {
          this.locked = this.candidate;
          this.candidate = null;
          this.candidateCount = 0;
          this.lastHitAt = nowMs;
        }
      }
    }

    // Hold through brief dropouts (string decay, pick noise), then clear.
    if (this.locked && nowMs - this.lastHitAt > 700) {
      this.locked = null;
      this.candidate = null;
      this.candidateCount = 0;
    }

    return { freq: this.locked, clarity, level: this.level, rms };
  }
}
