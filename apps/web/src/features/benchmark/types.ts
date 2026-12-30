import type { PauseAgreement } from "../metrics/pauseAgreement";
import type { FillerSummary, WordTiming } from "../metrics/types";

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

export interface ReferenceComparison {
  normalizedWer: number | null;
  verbatimWer: number | null;
  referenceWordCount: number;
  hesitationRatio: number | null;
  discourseRatio: number | null;
}

export interface DeviceInfo {
  userAgent: string;
  hardwareConcurrency: number | null;
  deviceMemoryGb: number | null;
  networkType: string | null;
  webGpuAvailable: boolean;
  crossOriginIsolated: boolean;
}

export interface BenchmarkRun {
  id: string;
  createdAt: string;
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
  wordsPerMinuteOverall: number | null;
  wordsPerMinuteSpeaking: number | null;
  audioPauseCount: number;
  wordGapPauseCount: number;
  pauseAgreement: PauseAgreement;
  fillers: FillerSummary;
  reference: ReferenceComparison | null;
  device: DeviceInfo;
}
