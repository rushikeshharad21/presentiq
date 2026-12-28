import type { WordTiming } from "../../metrics/types";
import type { LanguageChoice, ModelConfig } from "../types";

export type WorkerRequest =
  | { type: "load"; config: ModelConfig }
  | { type: "transcribe"; audio: Float32Array; language: LanguageChoice };

export type WorkerEvent =
  | { type: "download"; file: string; loaded: number; total: number }
  | { type: "ready"; loadMs: number; downloadedBytes: number }
  | {
      type: "result";
      text: string;
      words: WordTiming[];
      processMs: number;
      jsHeapMb: number | null;
    }
  | { type: "error"; message: string };
