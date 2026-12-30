import { concat, silence, tone } from "../metrics/testSignals";
import type { WordTiming } from "../metrics/types";
import type { BuildRunInput } from "./buildRun";

const RATE = 16000;
const WORD_SPACING_SECONDS = 0.5;
const WORD_LENGTH_SECONDS = 0.3;

function wordsFrom(start: number, count: number): WordTiming[] {
  return Array.from({ length: count }, (_, index) => {
    const wordStart = start + index * WORD_SPACING_SECONDS;
    return { text: "word", start: wordStart, end: wordStart + WORD_LENGTH_SECONDS };
  });
}

export function sampleRunInput(referenceText: string): BuildRunInput {
  return {
    id: "run-1",
    createdAt: "2026-12-28T10:00:00.000Z",
    fileName: "talk.wav",
    audio: {
      samples: concat([tone(4, RATE), silence(2, RATE), tone(4, RATE)]),
      durationSeconds: 10,
    },
    config: { modelId: "test/model", device: "wasm", dtype: "q8" },
    load: { loadMs: 1200, downloadedBytes: 1024 },
    transcription: {
      text: "um so we like start",
      words: [...wordsFrom(0, 8), ...wordsFrom(6, 8)],
      processMs: 5000,
      jsHeapMb: null,
    },
    referenceText,
    device: {
      userAgent: "test",
      hardwareConcurrency: 4,
      deviceMemoryGb: null,
      networkType: null,
      webGpuAvailable: false,
      crossOriginIsolated: false,
    },
  };
}
