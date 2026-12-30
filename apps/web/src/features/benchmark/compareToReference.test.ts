import { describe, expect, it } from "vitest";
import { countFillers } from "../metrics/fillers";
import { compareToReference } from "./compareToReference";

describe("compareToReference", () => {
  const hypothesis = "so we start now";
  const result = compareToReference(
    "so um we like start now",
    hypothesis,
    countFillers(hypothesis),
  );

  it("ignores hesitations in the normalized error rate", () => {
    expect(result.normalizedWer).toBeCloseTo(1 / 5);
  });

  it("counts missing hesitations in the verbatim error rate", () => {
    expect(result.verbatimWer).toBeCloseTo(2 / 6);
  });

  it("shows how many hesitations and markers were captured", () => {
    expect(result.hesitationRatio).toBe(0);
    expect(result.discourseRatio).toBe(0);
  });

  it("returns null ratios when the reference has none", () => {
    const clean = compareToReference("we start now", "we start now", countFillers("we start now"));
    expect(clean.hesitationRatio).toBeNull();
    expect(clean.discourseRatio).toBeNull();
  });
});
