import { describe, expect, it } from "vitest";
import { formatPercent, formatRate, formatSeconds } from "./formatMetrics";

describe("formatMetrics", () => {
  it("formats seconds with one decimal", () => {
    expect(formatSeconds(2)).toBe("2.0 s");
    expect(formatSeconds(1.96)).toBe("2.0 s");
  });

  it("formats a fraction as a whole percent", () => {
    expect(formatPercent(0.834)).toBe("83%");
  });

  it("shows n/a for missing values", () => {
    expect(formatPercent(null)).toBe("n/a");
    expect(formatRate(null)).toBe("n/a");
  });

  it("formats a rate with one decimal", () => {
    expect(formatRate(5)).toBe("5.0");
  });
});
