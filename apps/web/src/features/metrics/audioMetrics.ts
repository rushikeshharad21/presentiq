import { METRICS_FORMULA_VERSION, SECONDS_PER_MINUTE } from "./metricsConfig";
import { analyzeSilence } from "./silence";
import type { AudioMetrics } from "./types";

export function computeAudioMetrics(samples: Float32Array, sampleRate: number): AudioMetrics {
  const durationSeconds = samples.length / sampleRate;
  const silence = analyzeSilence(samples, sampleRate);
  const totalPauseSeconds = silence.pauses.reduce((total, pause) => total + pause.duration, 0);
  const longestPauseSeconds = silence.pauses.reduce(
    (longest, pause) => Math.max(longest, pause.duration),
    0,
  );
  const hasDuration = durationSeconds > 0;

  return {
    formulaVersion: METRICS_FORMULA_VERSION,
    durationSeconds,
    speakingSeconds: silence.speakingSeconds,
    speakingRatio: hasDuration ? silence.speakingSeconds / durationSeconds : null,
    pauses: silence.pauses,
    pauseCount: silence.pauses.length,
    totalPauseSeconds,
    longestPauseSeconds,
    pausesPerMinute: hasDuration
      ? silence.pauses.length / (durationSeconds / SECONDS_PER_MINUTE)
      : null,
    thresholdDb: silence.thresholdDb,
  };
}
