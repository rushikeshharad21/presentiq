import { describe, expect, it } from "vitest";
import type { DecodedAudio } from "../audio/decodeAudio";
import { assessTake } from "./assessTake";

const SAMPLE_RATE = 16000;

function audioOf(seconds: number, amplitude: number): DecodedAudio {
  return {
    samples: new Float32Array(seconds * SAMPLE_RATE).fill(amplitude),
    durationSeconds: seconds,
  };
}

describe("assessTake", () => {
  it("finds no issue in a long, audible take", () => {
    expect(assessTake(audioOf(20, 0.3), 10)).toEqual([]);
  });

  it("flags a take shorter than the minimum", () => {
    expect(assessTake(audioOf(5, 0.3), 10)).toEqual([{ kind: "too-short", minSeconds: 10 }]);
  });

  it("flags a take that is almost silent", () => {
    expect(assessTake(audioOf(20, 0.005), 10)).toEqual([{ kind: "too-quiet" }]);
  });

  it("reports both problems together", () => {
    expect(assessTake(audioOf(3, 0), 10)).toEqual([
      { kind: "too-short", minSeconds: 10 },
      { kind: "too-quiet" },
    ]);
  });

  it("measures the peak, so one loud moment is enough", () => {
    const audio = audioOf(20, 0.001);
    audio.samples[100] = 0.5;
    expect(assessTake(audio, 10)).toEqual([]);
  });
});
