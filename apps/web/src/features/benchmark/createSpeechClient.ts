import { config } from "../../shared/config/config";
import type { SpeechClient } from "./speechClient";

export async function createSpeechClient(): Promise<SpeechClient> {
  if (config.features.fakeSpeech) {
    const { FakeSpeechClient } = await import("./fakeSpeechClient");
    return new FakeSpeechClient();
  }
  const { TranscriberClient } = await import("./worker/transcriberClient");
  return new TranscriberClient();
}
