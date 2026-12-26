import { describe, expect, it } from "vitest";
import { computeTranscriptMetrics, paceSeries, wordsPerMinute } from "./transcriptMetrics";
import type { WordTiming } from "./types";

function wordsEvery(intervalSeconds: number, count: number): WordTiming[] {
  return Array.from({ length: count }, (_, index) => ({
    text: "word",
    start: index * intervalSeconds,
    end: index * intervalSeconds + 0.2,
  }));
}

describe("wordsPerMinute", () => {
  it("divides words by minutes", () => {
    expect(wordsPerMinute(150, 60)).toBe(150);
  });

  it("returns null without usable input", () => {
    expect(wordsPerMinute(0, 60)).toBeNull();
    expect(wordsPerMinute(10, 0)).toBeNull();
  });
});

describe("paceSeries", () => {
  it("measures each ten second window separately", () => {
    const words = wordsEvery(0.5, 20);
    const series = paceSeries(words, 20);
    expect(series).toHaveLength(2);
    expect(series[0]?.wpm).toBe(120);
    expect(series[1]?.wpm).toBe(0);
  });

  it("scales a short final window to words per minute", () => {
    const series = paceSeries(wordsEvery(1, 14), 14);
    expect(series[1]?.end).toBe(14);
    expect(series[1]?.wpm).toBe(4 / (4 / 60));
  });

  it("returns nothing for zero duration", () => {
    expect(paceSeries([], 0)).toEqual([]);
  });
});

describe("computeTranscriptMetrics", () => {
  it("reports overall and speaking pace separately", () => {
    const metrics = computeTranscriptMetrics(wordsEvery(0.5, 60), 60, 30);
    expect(metrics.wordCount).toBe(60);
    expect(metrics.wordsPerMinuteOverall).toBe(60);
    expect(metrics.wordsPerMinuteSpeaking).toBe(120);
  });
});
