import { describe, expect, it } from "vitest";
import { buildRun } from "./buildRun";
import { sampleRunInput } from "./testFixtures";

describe("buildRun", () => {
  const run = buildRun(sampleRunInput(""));

  it("combines audio pauses with word-gap pauses and checks that they agree", () => {
    expect(run.audioPauseCount).toBe(1);
    expect(run.wordGapPauseCount).toBe(1);
    expect(run.pauseAgreement).toEqual({ precision: 1, recall: 1 });
  });

  it("derives pace and speed from the transcript and timings", () => {
    expect(run.wordCount).toBe(16);
    expect(run.wordsPerMinuteOverall).toBeCloseTo(96);
    expect(run.realTimeFactor).toBeCloseTo(0.5);
  });

  it("counts filler candidates in the transcript", () => {
    expect(run.fillers.hesitationTotal).toBe(1);
    expect(run.fillers.discourseTotal).toBe(1);
  });

  it("has no reference comparison without a reference", () => {
    expect(run.reference).toBeNull();
  });

  it("compares with a reference when one is given", () => {
    const withReference = buildRun(sampleRunInput("um so we like start"));
    expect(withReference.reference?.normalizedWer).toBe(0);
    expect(withReference.reference?.hesitationRatio).toBe(1);
  });
});
