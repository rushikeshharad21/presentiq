import { MIN_PAUSE_SECONDS } from "./metricsConfig";
import type { Pause, WordTiming } from "./types";

export interface PauseAgreement {
  precision: number | null;
  recall: number | null;
}

export function wordGapPauses(words: readonly WordTiming[]): Pause[] {
  const pauses: Pause[] = [];
  for (let index = 1; index < words.length; index += 1) {
    const previous = words[index - 1];
    const current = words[index];
    if (!previous || !current) {
      continue;
    }
    const duration = current.start - previous.end;
    if (duration >= MIN_PAUSE_SECONDS) {
      pauses.push({ start: previous.end, end: current.start, duration });
    }
  }
  return pauses;
}

function overlaps(a: Pause, b: Pause): boolean {
  return a.start < b.end && b.start < a.end;
}

function shareOverlapping(source: readonly Pause[], other: readonly Pause[]): number | null {
  if (source.length === 0) {
    return null;
  }
  const matched = source.filter((pause) => other.some((candidate) => overlaps(pause, candidate)));
  return matched.length / source.length;
}

export function pauseAgreement(
  energyPauses: readonly Pause[],
  wordGaps: readonly Pause[],
): PauseAgreement {
  return {
    precision: shareOverlapping(wordGaps, energyPauses),
    recall: shareOverlapping(energyPauses, wordGaps),
  };
}
