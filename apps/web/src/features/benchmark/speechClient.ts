import type { LanguageChoice, LoadResult, ModelConfig, TranscribeResult } from "./types";

export interface SpeechClient {
  load(
    config: ModelConfig,
    onDownload: (loaded: number, total: number, file: string) => void,
  ): Promise<LoadResult>;
  transcribe(audio: Float32Array, language: LanguageChoice): Promise<TranscribeResult>;
  terminate(): void;
}
