import type { WordTiming } from "../metrics/types";

export type InferenceDevice = "wasm" | "webgpu";
export type DtypePreset = "q8" | "fp32" | "mixed-fp32-q4";
export type LanguageChoice = "auto" | "en" | "hi";

export interface ModelConfig {
  modelId: string;
  device: InferenceDevice;
  dtype: DtypePreset;
}

export interface LoadResult {
  loadMs: number;
  downloadedBytes: number;
}

export interface TranscribeResult {
  text: string;
  words: WordTiming[];
  processMs: number;
  jsHeapMb: number | null;
}

export interface BenchmarkRun {
  fileName: string;
  audioSeconds: number;
  config: ModelConfig;
  loadMs: number;
  downloadedBytes: number;
  processMs: number;
  realTimeFactor: number | null;
  jsHeapMb: number | null;
  text: string;
  wordCount: number;
}
