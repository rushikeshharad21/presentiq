import { describe, expect, it } from "vitest";
import { validateAudioFile } from "./validateAudioFile";

const MAX_BYTES = 30 * 1024 * 1024;

describe("validateAudioFile", () => {
  it("accepts a normal audio file", () => {
    expect(
      validateAudioFile({ name: "talk.mp3", size: 2_000_000, type: "audio/mpeg" }, MAX_BYTES),
    ).toEqual({
      ok: true,
    });
  });

  it("accepts a voice note whose type is empty but whose extension is known", () => {
    expect(validateAudioFile({ name: "note.opus", size: 50_000, type: "" }, MAX_BYTES)).toEqual({
      ok: true,
    });
  });

  it("rejects an empty file", () => {
    expect(validateAudioFile({ name: "talk.mp3", size: 0, type: "audio/mpeg" }, MAX_BYTES)).toEqual(
      {
        ok: false,
        message: "The file is empty.",
      },
    );
  });

  it("rejects a file above the size limit", () => {
    expect(
      validateAudioFile({ name: "talk.wav", size: MAX_BYTES + 1, type: "audio/wav" }, MAX_BYTES),
    ).toEqual({ ok: false, message: "The file is larger than 30 MB." });
  });

  it("rejects a file that is not audio", () => {
    const result = validateAudioFile(
      { name: "notes.pdf", size: 1000, type: "application/pdf" },
      MAX_BYTES,
    );
    expect(result.ok).toBe(false);
  });
});
