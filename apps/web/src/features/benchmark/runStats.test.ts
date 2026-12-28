import { describe, expect, it } from "vitest";
import { realTimeFactor, summarizeDownload } from "./runStats";

describe("realTimeFactor", () => {
  it("is processing time divided by audio time", () => {
    expect(realTimeFactor(60000, 30)).toBe(2);
    expect(realTimeFactor(15000, 30)).toBe(0.5);
  });

  it("is null when there is no audio", () => {
    expect(realTimeFactor(1000, 0)).toBeNull();
  });
});

describe("summarizeDownload", () => {
  it("adds up every file", () => {
    const files = new Map([
      ["encoder.onnx", { loaded: 50, total: 100 }],
      ["decoder.onnx", { loaded: 100, total: 100 }],
    ]);
    expect(summarizeDownload(files)).toEqual({ loadedBytes: 150, totalBytes: 200, percent: 75 });
  });

  it("reports zero progress before any file is known", () => {
    expect(summarizeDownload(new Map())).toEqual({ loadedBytes: 0, totalBytes: 0, percent: 0 });
  });

  it("keeps the latest numbers for a file reported twice", () => {
    const files = new Map([["model.onnx", { loaded: 10, total: 100 }]]);
    files.set("model.onnx", { loaded: 90, total: 100 });
    expect(summarizeDownload(files).percent).toBe(90);
  });
});
