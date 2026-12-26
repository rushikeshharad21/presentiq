import { PACE_WINDOW_SECONDS, SECONDS_PER_MINUTE } from "./metricsConfig";
import type { PacePoint, TranscriptMetrics, WordTiming } from "./types";

export function wordsPerMinute(wordCount: number, seconds: number): number | null {
  if (seconds <= 0 || wordCount === 0) {
    return null;
  }
  return wordCount / (seconds / SECONDS_PER_MINUTE);
}

export function paceSeries(words: readonly WordTiming[], durationSeconds: number): PacePoint[] {
  const points: PacePoint[] = [];
  for (let start = 0; start < durationSeconds; start += PACE_WINDOW_SECONDS) {
    const end = Math.min(start + PACE_WINDOW_SECONDS, durationSeconds);
    const count = words.filter((word) => word.start >= start && word.start < end).length;
    points.push({ start, end, wpm: count / ((end - start) / SECONDS_PER_MINUTE) });
  }
  return points;
}

export function computeTranscriptMetrics(
  words: readonly WordTiming[],
  durationSeconds: number,
  speakingSeconds: number,
): TranscriptMetrics {
  return {
    wordCount: words.length,
    wordsPerMinuteOverall: wordsPerMinute(words.length, durationSeconds),
    wordsPerMinuteSpeaking: wordsPerMinute(words.length, speakingSeconds),
    paceSeries: paceSeries(words, durationSeconds),
  };
}
