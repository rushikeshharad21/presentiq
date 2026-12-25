import { describe, expect, it } from "vitest";
import { describeMicError } from "./micErrors";

describe("describeMicError", () => {
  it("explains a blocked microphone", () => {
    expect(describeMicError(new DOMException("denied", "NotAllowedError"))).toContain("blocked");
  });

  it("explains a missing microphone", () => {
    expect(describeMicError(new DOMException("none", "NotFoundError"))).toContain("No microphone");
  });

  it("explains a microphone in use", () => {
    expect(describeMicError(new DOMException("busy", "NotReadableError"))).toContain("another app");
  });

  it("falls back for anything else", () => {
    expect(describeMicError(new Error("boom"))).toBe("The microphone could not be started.");
  });
});
