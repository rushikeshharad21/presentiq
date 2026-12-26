import {
  MIN_PAUSE_SECONDS,
  NOISE_FLOOR_PERCENTILE,
  SILENCE_CEILING_DB,
  SILENCE_FLOOR_DB,
  SILENCE_FRAME_MS,
  SILENCE_MARGIN_DB,
} from "./metricsConfig";
import type { Pause } from "./types";

export interface SilenceAnalysis {
  pauses: Pause[];
  speakingSeconds: number;
  thresholdDb: number;
}

const MIN_RMS = 1e-8;
const DB_FACTOR = 20;
const MS_PER_SECOND = 1000;

interface SilentRun {
  startFrame: number;
  endFrame: number;
}

function frameLevelsDb(samples: Float32Array, frameSize: number): number[] {
  const frameCount = Math.floor(samples.length / frameSize);
  const levels: number[] = [];
  for (let frame = 0; frame < frameCount; frame += 1) {
    let sumSquares = 0;
    const offset = frame * frameSize;
    for (let index = 0; index < frameSize; index += 1) {
      const sample = samples[offset + index] ?? 0;
      sumSquares += sample * sample;
    }
    levels.push(DB_FACTOR * Math.log10(Math.max(Math.sqrt(sumSquares / frameSize), MIN_RMS)));
  }
  return levels;
}

function percentile(values: readonly number[], fraction: number): number {
  const sorted = [...values].sort((a, b) => a - b);
  const position = Math.min(sorted.length - 1, Math.floor(sorted.length * fraction));
  return sorted[position] ?? SILENCE_FLOOR_DB;
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

function findSilentRuns(
  levels: readonly number[],
  thresholdDb: number,
  minFrames: number,
): SilentRun[] {
  const runs: SilentRun[] = [];
  let runStart: number | null = null;

  const closeRun = (endFrame: number): void => {
    if (runStart !== null && endFrame - runStart >= minFrames) {
      runs.push({ startFrame: runStart, endFrame });
    }
    runStart = null;
  };

  levels.forEach((level, frame) => {
    if (level <= thresholdDb) {
      runStart ??= frame;
    } else {
      closeRun(frame);
    }
  });
  closeRun(levels.length);
  return runs;
}

export function analyzeSilence(samples: Float32Array, sampleRate: number): SilenceAnalysis {
  const frameSize = Math.max(1, Math.round((sampleRate * SILENCE_FRAME_MS) / MS_PER_SECOND));
  const frameSeconds = frameSize / sampleRate;
  const levels = frameLevelsDb(samples, frameSize);

  if (levels.length === 0) {
    return { pauses: [], speakingSeconds: 0, thresholdDb: SILENCE_FLOOR_DB };
  }

  const noiseFloor = percentile(levels, NOISE_FLOOR_PERCENTILE);
  const thresholdDb = clamp(noiseFloor + SILENCE_MARGIN_DB, SILENCE_FLOOR_DB, SILENCE_CEILING_DB);
  const minFrames = Math.ceil(MIN_PAUSE_SECONDS / frameSeconds);
  const runs = findSilentRuns(levels, thresholdDb, minFrames);

  const pauses = runs
    .filter((run) => run.startFrame > 0 && run.endFrame < levels.length)
    .map((run) => {
      const start = run.startFrame * frameSeconds;
      const end = run.endFrame * frameSeconds;
      return { start, end, duration: end - start };
    });

  const silentSeconds = runs.reduce(
    (total, run) => total + (run.endFrame - run.startFrame) * frameSeconds,
    0,
  );
  const speakingSeconds = Math.max(0, levels.length * frameSeconds - silentSeconds);

  return { pauses, speakingSeconds, thresholdDb };
}
