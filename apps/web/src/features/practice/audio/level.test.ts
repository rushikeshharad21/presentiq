import { describe, expect, it } from "vitest";
import { rmsLevel, toMeterFraction } from "./level";

describe("rmsLevel", () => {
  it("is zero for silence and for empty input", () => {
    expect(rmsLevel(new Float32Array(100))).toBe(0);
    expect(rmsLevel(new Float32Array(0))).toBe(0);
  });

  it("returns the amplitude of a constant signal", () => {
    expect(rmsLevel(new Float32Array(100).fill(0.5))).toBeCloseTo(0.5);
  });
});

describe("toMeterFraction", () => {
  it("maps silence to 0 and full scale to 1", () => {
    expect(toMeterFraction(0)).toBe(0);
    expect(toMeterFraction(1)).toBeCloseTo(1);
  });

  it("maps minus 30 dB to the middle of the meter", () => {
    expect(toMeterFraction(0.0316)).toBeCloseTo(0.5, 1);
  });
});
