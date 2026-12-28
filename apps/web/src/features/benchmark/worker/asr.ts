import { pipeline } from "@huggingface/transformers";
import type { WordTiming } from "../../metrics/types";
import { CHUNK_LENGTH_SECONDS, STRIDE_LENGTH_SECONDS } from "../benchmarkConfig";
import type { DtypePreset, LanguageChoice, ModelConfig } from "../types";

interface AsrChunk {
  text: string;
  timestamp: [number, number | null];
}

interface AsrOutput {
  text: string;
  chunks?: AsrChunk[];
}

interface AsrOptions {
  return_timestamps: "word";
  chunk_length_s: number;
  stride_length_s: number;
  task: "transcribe";
  language?: string;
}

export type Transcriber = (
  audio: Float32Array,
  options: AsrOptions,
) => Promise<AsrOutput | AsrOutput[]>;

export interface DownloadProgress {
  file: string;
  loaded: number;
  total: number;
}

type DtypeConfig = "q8" | "fp32" | { encoder_model: "fp32"; decoder_model_merged: "q4" };

function resolveDtype(preset: DtypePreset): DtypeConfig {
  if (preset === "mixed-fp32-q4") {
    return { encoder_model: "fp32", decoder_model_merged: "q4" };
  }
  return preset;
}

function isDownloadProgress(value: unknown): value is DownloadProgress & { status: "progress" } {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    record["status"] === "progress" &&
    typeof record["file"] === "string" &&
    typeof record["loaded"] === "number" &&
    typeof record["total"] === "number"
  );
}

export async function loadTranscriber(
  config: ModelConfig,
  onDownload: (progress: DownloadProgress) => void,
): Promise<Transcriber> {
  const instance = await pipeline("automatic-speech-recognition", config.modelId, {
    device: config.device,
    dtype: resolveDtype(config.dtype),
    progress_callback: (info: unknown) => {
      if (isDownloadProgress(info)) {
        onDownload({ file: info.file, loaded: info.loaded, total: info.total });
      }
    },
  });
  return instance as unknown as Transcriber;
}

function languageOption(modelId: string, language: LanguageChoice): Pick<AsrOptions, "language"> {
  const supportsLanguage = !modelId.endsWith(".en") && language !== "auto";
  return supportsLanguage ? { language } : {};
}

function toWords(chunks: readonly AsrChunk[]): WordTiming[] {
  return chunks.map((chunk) => ({
    text: chunk.text.trim(),
    start: chunk.timestamp[0],
    end: chunk.timestamp[1] ?? chunk.timestamp[0],
  }));
}

export async function transcribe(
  transcriber: Transcriber,
  modelId: string,
  audio: Float32Array,
  language: LanguageChoice,
): Promise<{ text: string; words: WordTiming[] }> {
  const output = await transcriber(audio, {
    return_timestamps: "word",
    chunk_length_s: CHUNK_LENGTH_SECONDS,
    stride_length_s: STRIDE_LENGTH_SECONDS,
    task: "transcribe",
    ...languageOption(modelId, language),
  });
  const first = Array.isArray(output) ? output[0] : output;
  if (!first) {
    return { text: "", words: [] };
  }
  return { text: first.text.trim(), words: toWords(first.chunks ?? []) };
}
