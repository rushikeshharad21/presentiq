import type { SpeechClient } from "./speechClient";
import type { LoadResult, ModelConfig, TranscribeResult } from "./types";

const FAKE_WORDS = ["um", "so", "today", "we", "like", "talk", "about", "pacing"];
const SECONDS_PER_WORD = 0.5;
const WORD_LENGTH_SECONDS = 0.3;
const FAKE_LOAD_MS = 120;
const FAKE_PROCESS_MS = 400;
const FAKE_MODEL_BYTES = 100;
const SAMPLE_RATE = 16000;

export class FakeSpeechClient implements SpeechClient {
  async load(
    config: ModelConfig,
    onDownload: (loaded: number, total: number, file: string) => void,
  ): Promise<LoadResult> {
    onDownload(FAKE_MODEL_BYTES / 2, FAKE_MODEL_BYTES, config.modelId);
    onDownload(FAKE_MODEL_BYTES, FAKE_MODEL_BYTES, config.modelId);
    return { loadMs: FAKE_LOAD_MS, downloadedBytes: FAKE_MODEL_BYTES };
  }

  async transcribe(audio: Float32Array): Promise<TranscribeResult> {
    const seconds = audio.length / SAMPLE_RATE;
    const count = Math.floor(seconds / SECONDS_PER_WORD);
    const words = Array.from({ length: count }, (_, index) => ({
      text: FAKE_WORDS[index % FAKE_WORDS.length] ?? "",
      start: index * SECONDS_PER_WORD,
      end: index * SECONDS_PER_WORD + WORD_LENGTH_SECONDS,
    }));
    return {
      text: words.map((word) => word.text).join(" "),
      words,
      processMs: FAKE_PROCESS_MS,
      jsHeapMb: null,
    };
  }

  terminate(): void {}
}
