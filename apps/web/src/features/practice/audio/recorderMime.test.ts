import { describe, expect, it } from "vitest";
import { pickMimeType } from "./recorderMime";

describe("pickMimeType", () => {
  it("returns the first supported type in preference order", () => {
    expect(pickMimeType((type) => type === "audio/webm" || type === "audio/mp4")).toBe(
      "audio/webm",
    );
  });

  it("returns null when nothing is supported", () => {
    expect(pickMimeType(() => false)).toBeNull();
  });
});
