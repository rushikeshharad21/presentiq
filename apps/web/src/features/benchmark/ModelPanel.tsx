import { useState } from "react";
import { SelectField } from "../../shared/ui/SelectField";
import { FIELD_CLASS, PRIMARY_BUTTON_CLASS } from "../../shared/ui/styles";
import { DEFAULT_DEVICE, DEFAULT_DTYPE, MODEL_PRESETS } from "./benchmarkConfig";
import { DEVICE_OPTIONS, DTYPE_OPTIONS } from "./choices";
import { formatBytes, formatMs } from "./format";
import type { DtypePreset, InferenceDevice, ModelConfig } from "./types";
import type { ModelState } from "./useBenchmark";

interface ModelPanelProps {
  state: ModelState;
  onLoad: (config: ModelConfig) => void;
}

function describeState(state: ModelState): string {
  switch (state.status) {
    case "idle":
      return "No model loaded yet.";
    case "loading":
      return state.label;
    case "ready":
      return `Model ready. Loaded in ${formatMs(state.load.loadMs)}, ${formatBytes(state.load.downloadedBytes)} of model files.`;
    case "error":
      return state.message;
  }
}

export function ModelPanel({ state, onLoad }: ModelPanelProps) {
  const [modelId, setModelId] = useState(MODEL_PRESETS[0]?.modelId ?? "");
  const [device, setDevice] = useState<InferenceDevice>(DEFAULT_DEVICE);
  const [dtype, setDtype] = useState<DtypePreset>(DEFAULT_DTYPE);
  const isLoading = state.status === "loading";

  return (
    <section
      aria-labelledby="model-title"
      className="grid gap-3 rounded-card border border-border bg-surface p-4"
    >
      <h2 id="model-title" className="font-semibold">
        1. Speech model
      </h2>
      <div className="grid gap-1">
        <label htmlFor="model-id" className="text-sm text-muted">
          Model id
        </label>
        <input
          id="model-id"
          list="model-presets"
          value={modelId}
          onChange={(event) => setModelId(event.target.value)}
          autoComplete="off"
          spellCheck={false}
          className={FIELD_CLASS}
        />
        <datalist id="model-presets">
          {MODEL_PRESETS.map((preset) => (
            <option key={preset.modelId} value={preset.modelId}>
              {preset.label}
            </option>
          ))}
        </datalist>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          id="device"
          label="Device"
          value={device}
          options={DEVICE_OPTIONS}
          onChange={setDevice}
        />
        <SelectField
          id="dtype"
          label="Precision"
          value={dtype}
          options={DTYPE_OPTIONS}
          onChange={setDtype}
        />
      </div>
      <button
        type="button"
        disabled={isLoading || modelId.trim() === ""}
        onClick={() => onLoad({ modelId: modelId.trim(), device, dtype })}
        className={PRIMARY_BUTTON_CLASS}
      >
        Load model
      </button>
      {state.status === "loading" ? (
        <progress
          max={100}
          value={state.percent}
          aria-label="Model download progress"
          className="w-full"
        />
      ) : null}
      <p
        role={state.status === "error" ? "alert" : "status"}
        className={state.status === "error" ? "text-bad" : "text-muted"}
      >
        {describeState(state)}
      </p>
    </section>
  );
}
