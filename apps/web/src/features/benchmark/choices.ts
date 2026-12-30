import type { Option } from "../../shared/ui/SelectField";
import type { DtypePreset, InferenceDevice, LanguageChoice } from "./types";

export const DEVICE_OPTIONS: readonly Option<InferenceDevice>[] = [
  { value: "wasm", label: "WASM (CPU)" },
  { value: "webgpu", label: "WebGPU" },
];

export const DTYPE_OPTIONS: readonly Option<DtypePreset>[] = [
  { value: "q8", label: "q8 (smallest)" },
  { value: "mixed-fp32-q4", label: "Encoder fp32, decoder q4" },
  { value: "fp32", label: "fp32 (largest)" },
];

export const LANGUAGE_OPTIONS: readonly Option<LanguageChoice>[] = [
  { value: "auto", label: "Auto-detect" },
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi" },
];
