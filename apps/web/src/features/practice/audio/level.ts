const MIN_RMS = 1e-8;
const FLOOR_DB = -60;

export function rmsLevel(samples: Float32Array): number {
  if (samples.length === 0) {
    return 0;
  }
  let sumSquares = 0;
  for (const sample of samples) {
    sumSquares += sample * sample;
  }
  return Math.sqrt(sumSquares / samples.length);
}

export function toMeterFraction(rms: number): number {
  const db = 20 * Math.log10(Math.max(rms, MIN_RMS));
  const clamped = Math.min(0, Math.max(FLOOR_DB, db));
  return (clamped - FLOOR_DB) / -FLOOR_DB;
}
