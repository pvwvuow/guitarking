/* Pitch detection for the GuitarKing tuner.
   McLeod Pitch Method (NSDF) — far more octave-resistant than plain
   autocorrelation because the function is normalised by the energy of
   BOTH windows, and the chosen peak is the first key maximum above a
   fraction of the global maximum, not the global maximum itself. */

export interface PitchHit {
  freq: number;
  /** 0..1 NSDF clarity of the chosen peak */
  clarity: number;
  /** 0..1 input level (RMS mapped) */
  level: number;
  rms: number;
}

export interface PitchOptions {
  minFreq?: number; // Hz, default 55 (below Drop D 73.4 / Drop C 65.4)
  maxFreq?: number; // Hz, default 500 (above high e 329.6, allows sharp)
  /** absolute RMS floor; below this we treat input as silence */
  rmsFloor?: number;
  /** minimum NSDF clarity to accept, default 0.82 */
  minClarity?: number;
}

export function detectPitch(
  input: Float32Array,
  sampleRate: number,
  opts: PitchOptions = {},
): PitchHit | null {
  const minFreq = opts.minFreq ?? 50;
  const maxFreq = opts.maxFreq ?? 520;
  const rmsFloor = opts.rmsFloor ?? 0.004;
  const minClarity = opts.minClarity ?? 0.82;

  const n = input.length;
  if (n < 512 || sampleRate <= 0) return null;

  // DC removal (mic bias) + light one-pole low-pass to tame pick noise /
  // string squeak above the fundamental range without touching 50-520 Hz.
  const buf = new Float32Array(n);
  let mean = 0;
  for (let i = 0; i < n; i++) mean += input[i];
  mean /= n;
  const alpha = Math.min(1, (2 * Math.PI * 1200) / sampleRate);
  let lp = 0;
  let rms = 0;
  for (let i = 0; i < n; i++) {
    const x = input[i] - mean;
    lp += alpha * (x - lp);
    buf[i] = lp;
    rms += x * x;
  }
  rms = Math.sqrt(rms / n);
  if (rms < rmsFloor) return null;

  const minPeriod = Math.max(2, Math.floor(sampleRate / maxFreq));
  const maxPeriod = Math.min(Math.ceil(sampleRate / minFreq), n - 2);
  if (maxPeriod <= minPeriod) return null;

  // NSDF: 2*ACF(tau) / (energy of window A + energy of window B)
  // Prefix energy makes the denominator O(1) per lag.
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + buf[i] * buf[i];
  const nsdf = new Float32Array(maxPeriod + 2);
  for (let tau = minPeriod; tau <= maxPeriod; tau++) {
    let acf = 0;
    const limit = n - tau;
    for (let i = 0; i < limit; i++) acf += buf[i] * buf[i + tau];
    const denom = prefix[limit] + (prefix[n] - prefix[tau]);
    nsdf[tau] = denom > 0 ? (2 * acf) / denom : 0;
  }

  // Key maxima: peaks between positive-going zero crossings (McLeod).
  const peaks: { tau: number; value: number }[] = [];
  let inPositive = nsdf[minPeriod] > 0;
  let peakTau = minPeriod;
  let peakVal = nsdf[minPeriod];
  for (let tau = minPeriod + 1; tau <= maxPeriod; tau++) {
    const v = nsdf[tau];
    if (v > 0) {
      if (!inPositive) { inPositive = true; peakTau = tau; peakVal = v; }
      else if (v > peakVal) { peakVal = v; peakTau = tau; }
    } else if (inPositive) {
      inPositive = false;
      peaks.push({ tau: peakTau, value: peakVal });
    }
  }
  if (inPositive) peaks.push({ tau: peakTau, value: peakVal });
  if (peaks.length === 0) return null;

  const globalMax = Math.max(...peaks.map((p) => p.value));
  if (globalMax < minClarity) return null;

  // First peak reaching 90% of the global max = fundamental, not harmonic.
  const chosen = peaks.find((p) => p.value >= 0.9 * globalMax) ?? peaks[0];
  if (chosen.value < minClarity) return null;

  // Parabolic interpolation for sub-sample period.
  let shift = 0;
  const t = chosen.tau;
  if (t > minPeriod && t < maxPeriod) {
    const a = nsdf[t - 1], b = nsdf[t], c = nsdf[t + 1];
    const d = a - 2 * b + c;
    if (d !== 0) shift = Math.max(-1, Math.min(1, (0.5 * (a - c)) / d));
  }
  const freq = sampleRate / (t + shift);
  if (freq < minFreq || freq > maxFreq) return null;
  return { freq, clarity: chosen.value, level: Math.min(1, rms * 5), rms };
}

export const centsBetween = (freq: number, target: number) =>
  1200 * Math.log2(freq / target);
