import { describe, expect, it } from "vitest";
import { computeAudioMetrics } from "./audioMetrics";
import { concat, silence, tone } from "./testSignals";

const RATE = 16000;

describe("computeAudioMetrics", () => {
  const audio = concat([tone(4, RATE), silence(2, RATE), tone(6, RATE)]);
  const metrics = computeAudioMetrics(audio, RATE);

  it("measures the total duration", () => {
    expect(metrics.durationSeconds).toBeCloseTo(12, 5);
  });

  it("counts the pause and finds its length", () => {
    expect(metrics.pauseCount).toBe(1);
    expect(Math.abs(metrics.longestPauseSeconds - 2)).toBeLessThan(0.08);
    expect(Math.abs(metrics.totalPauseSeconds - 2)).toBeLessThan(0.08);
  });

  it("derives talk time and pause rate from the same signal", () => {
    expect(metrics.speakingRatio).toBeGreaterThan(0.8);
    expect(metrics.speakingRatio).toBeLessThan(0.86);
    expect(metrics.pausesPerMinute).toBeCloseTo(5, 5);
  });

  it("records which formula version produced the numbers", () => {
    expect(metrics.formulaVersion).toBe("1");
  });

  it("returns null ratios for empty audio", () => {
    const empty = computeAudioMetrics(new Float32Array(0), RATE);
    expect(empty.speakingRatio).toBeNull();
    expect(empty.pausesPerMinute).toBeNull();
    expect(empty.pauseCount).toBe(0);
  });
});
