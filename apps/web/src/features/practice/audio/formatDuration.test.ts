import { describe, expect, it } from "vitest";
import { formatDuration } from "./formatDuration";

describe("formatDuration", () => {
  it("formats seconds as minutes and seconds", () => {
    expect(formatDuration(5)).toBe("0:05");
    expect(formatDuration(65)).toBe("1:05");
    expect(formatDuration(600)).toBe("10:00");
  });

  it("rounds to the nearest second", () => {
    expect(formatDuration(59.6)).toBe("1:00");
  });

  it("never returns a negative time", () => {
    expect(formatDuration(-3)).toBe("0:00");
  });
});
