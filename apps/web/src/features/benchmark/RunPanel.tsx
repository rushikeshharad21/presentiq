import { useState, type ChangeEvent } from "react";
import { SelectField } from "../../shared/ui/SelectField";
import { FIELD_CLASS, PRIMARY_BUTTON_CLASS } from "../../shared/ui/styles";
import { AUDIO_ACCEPT } from "../practice/audio/validateAudioFile";
import { LANGUAGE_OPTIONS } from "./choices";
import type { LanguageChoice } from "./types";
import type { RunState } from "./useBenchmark";

interface RunPanelProps {
  modelReady: boolean;
  state: RunState;
  onRun: (file: File, language: LanguageChoice, referenceText: string) => void;
}

function describeState(state: RunState): string {
  switch (state.status) {
    case "idle":
      return "Choose a recording to measure.";
    case "running":
      return state.step === "decoding"
        ? `Reading ${state.fileName}…`
        : `Transcribing ${state.fileName}… keep this tab open and visible.`;
    case "error":
      return state.message;
  }
}

export function RunPanel({ modelReady, state, onRun }: RunPanelProps) {
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState<LanguageChoice>("auto");
  const [referenceText, setReferenceText] = useState("");
  const isRunning = state.status === "running";

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    setFile(event.target.files?.[0] ?? null);
  }

  return (
    <section
      aria-labelledby="run-title"
      className="grid gap-3 rounded-card border border-border bg-surface p-4"
    >
      <h2 id="run-title" className="font-semibold">
        2. Recording
      </h2>
      <SelectField
        id="language"
        label="Language hint"
        value={language}
        options={LANGUAGE_OPTIONS}
        onChange={setLanguage}
      />
      <div className="grid gap-1">
        <label htmlFor="benchmark-file" className="text-sm text-muted">
          Audio file
        </label>
        <input
          id="benchmark-file"
          type="file"
          accept={AUDIO_ACCEPT}
          onChange={handleFile}
          className={`${FIELD_CLASS} py-2`}
        />
      </div>
      <div className="grid gap-1">
        <label htmlFor="reference" className="text-sm text-muted">
          Reference transcript (optional, word for word including um and uh)
        </label>
        <textarea
          id="reference"
          rows={4}
          value={referenceText}
          onChange={(event) => setReferenceText(event.target.value)}
          spellCheck={false}
          className={`${FIELD_CLASS} py-2`}
        />
      </div>
      <button
        type="button"
        disabled={!modelReady || isRunning || file === null}
        onClick={() => file && onRun(file, language, referenceText)}
        className={PRIMARY_BUTTON_CLASS}
      >
        Transcribe and measure
      </button>
      <p
        role={state.status === "error" ? "alert" : "status"}
        className={state.status === "error" ? "text-bad" : "text-muted"}
      >
        {describeState(state)}
      </p>
    </section>
  );
}
