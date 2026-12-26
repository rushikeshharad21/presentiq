import { describe, expect, it } from "vitest";
import { analyzeSilence } from "./silence";
import { concat, silence, tone } from "./testSignals";

const RATE = 16000;

describe("analyzeSilence", () => {
  it("finds a one second pause between two tones", () => {
    const audio = concat([tone(2, RATE), silence(1, RATE), tone(2, RATE)]);
    const { pauses } = analyzeSilence(audio, RATE);
    expect(pauses).toHaveLength(1);
    expect(Math.abs((pauses[0]?.duration ?? 0) - 1)).toBeLessThan(0.08);
  });

  it("ignores silence at the start and the end", () => {
    const audio = concat([silence(1, RATE), tone(2, RATE), silence(1, RATE)]);
    expect(analyzeSilence(audio, RATE).pauses).toHaveLength(0);
  });

  it("ignores gaps shorter than half a second", () => {
    const audio = concat([tone(2, RATE), silence(0.3, RATE), tone(2, RATE)]);
    expect(analyzeSilence(audio, RATE).pauses).toHaveLength(0);
  });

  it("excludes long silences from speaking time", () => {
    const audio = concat([tone(2, RATE), silence(2, RATE), tone(2, RATE)]);
    const { speakingSeconds } = analyzeSilence(audio, RATE);
    expect(speakingSeconds).toBeGreaterThan(3.8);
    expect(speakingSeconds).toBeLessThan(4.2);
  });

  it("adapts to a noisy room", () => {
    const noise = tone(1, RATE, 0.004);
    const audio = concat([tone(2, RATE), noise, tone(2, RATE)]);
    expect(analyzeSilence(audio, RATE).pauses).toHaveLength(1);
  });

  it("handles empty input", () => {
    expect(analyzeSilence(new Float32Array(0), RATE).pauses).toEqual([]);
  });
});
