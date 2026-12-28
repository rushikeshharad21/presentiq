import { describe, expect, it } from "vitest";
import { formatBytes, formatFactor, formatMs } from "./format";

describe("benchmark formatting", () => {
  it("formats bytes as megabytes", () => {
    expect(formatBytes(0)).toBe("0.0 MB");
    expect(formatBytes(5 * 1024 * 1024)).toBe("5.0 MB");
  });

  it("never shows negative bytes", () => {
    expect(formatBytes(-10)).toBe("0.0 MB");
  });

  it("formats milliseconds as seconds", () => {
    expect(formatMs(2500)).toBe("2.5 s");
  });

  it("shows n/a when the real-time factor is unknown", () => {
    expect(formatFactor(null)).toBe("n/a");
    expect(formatFactor(1.234)).toBe("1.23");
  });
});
