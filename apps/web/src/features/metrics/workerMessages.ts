import type { AudioMetrics } from "./types";

export interface AnalyzeRequest {
  samples: Float32Array;
  sampleRate: number;
}

export type AnalyzeResponse = { ok: true; metrics: AudioMetrics } | { ok: false; message: string };
