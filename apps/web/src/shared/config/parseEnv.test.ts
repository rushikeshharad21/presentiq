import { describe, expect, it } from "vitest";
import { parseEnv } from "./parseEnv";

const validSource = {
  VITE_API_BASE_PATH: "/api",
  VITE_MIN_AUDIO_SECONDS: "10",
  VITE_MAX_AUDIO_SECONDS: "600",
  VITE_MAX_UPLOAD_MB: "30",
  VITE_WHISPER_MODEL_ID: "onnx-community/whisper-base_timestamped",
  VITE_ENABLE_AI_FEEDBACK: "true",
};

describe("parseEnv", () => {
  it("maps valid variables to typed config", () => {
    expect(parseEnv(validSource)).toEqual({
      api: { basePath: "/api" },
      audio: { minSeconds: 10, maxSeconds: 600, maxUploadBytes: 30 * 1024 * 1024 },
      whisper: { modelId: "onnx-community/whisper-base_timestamped" },
      features: { aiFeedback: true, fakeSpeech: false },
    });
  });

  it("names each invalid variable in the error", () => {
    const broken = { ...validSource, VITE_MAX_AUDIO_SECONDS: "abc", VITE_API_BASE_PATH: "api" };
    expect(() => parseEnv(broken)).toThrow(/VITE_API_BASE_PATH/);
    expect(() => parseEnv(broken)).toThrow(/VITE_MAX_AUDIO_SECONDS/);
  });

  it("rejects a missing variable", () => {
    const incomplete = { ...validSource, VITE_WHISPER_MODEL_ID: undefined };
    expect(() => parseEnv(incomplete)).toThrow(/VITE_WHISPER_MODEL_ID/);
  });

  it("rejects an unknown flag value", () => {
    expect(() => parseEnv({ ...validSource, VITE_ENABLE_AI_FEEDBACK: "yes" })).toThrow(
      /VITE_ENABLE_AI_FEEDBACK/,
    );
  });

  it("rejects a minimum length that is not below the maximum", () => {
    expect(() => parseEnv({ ...validSource, VITE_MIN_AUDIO_SECONDS: "600" })).toThrow(
      /VITE_MIN_AUDIO_SECONDS/,
    );
  });

  it("enables the fake speech engine only when asked", () => {
    expect(parseEnv({ ...validSource, VITE_FAKE_SPEECH: "true" }).features.fakeSpeech).toBe(true);
  });
});
