import type { DtypePreset, InferenceDevice } from "./types";

export const CHUNK_LENGTH_SECONDS = 29;
export const STRIDE_LENGTH_SECONDS = 5;
export const BYTES_PER_MB = 1024 * 1024;
export const MS_PER_SECOND = 1000;

export const DEFAULT_DEVICE: InferenceDevice = "wasm";
export const DEFAULT_DTYPE: DtypePreset = "q8";

export interface ModelPreset {
  label: string;
  modelId: string;
}

export const MODEL_PRESETS: readonly ModelPreset[] = [
  { label: "Whisper base, word timestamps", modelId: "onnx-community/whisper-base_timestamped" },
  {
    label: "Whisper tiny, word timestamps (id unverified)",
    modelId: "onnx-community/whisper-tiny_timestamped",
  },
  {
    label: "Whisper small, word timestamps (id unverified)",
    modelId: "onnx-community/whisper-small_timestamped",
  },
];
