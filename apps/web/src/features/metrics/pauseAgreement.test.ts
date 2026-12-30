import { describe, expect, it } from "vitest";
import { pauseAgreement, wordGapPauses } from "./pauseAgreement";
import type { Pause, WordTiming } from "./types";

const words: WordTiming[] = [
  { text: "hello", start: 0, end: 0.4 },
  { text: "world", start: 0.5, end: 0.9 },
  { text: "again", start: 2.0, end: 2.4 },
];

describe("wordGapPauses", () => {
  it("keeps only gaps of at least half a second", () => {
    const pauses = wordGapPauses(words);
    expect(pauses).toHaveLength(1);
    expect(pauses[0]?.duration).toBeCloseTo(1.1);
  });

  it("returns nothing for fewer than two words", () => {
    expect(wordGapPauses([])).toEqual([]);
  });
});

describe("pauseAgreement", () => {
  it("measures overlap in both directions", () => {
    const energy: Pause[] = [
      { start: 1, end: 2, duration: 1 },
      { start: 5, end: 6, duration: 1 },
    ];
    const gaps: Pause[] = [{ start: 0.9, end: 2.1, duration: 1.2 }];
    expect(pauseAgreement(energy, gaps)).toEqual({ precision: 1, recall: 0.5 });
  });

  it("returns null when a side has no pauses", () => {
    expect(pauseAgreement([], [])).toEqual({ precision: null, recall: null });
  });
});
