import { useEffect, type ChangeEvent } from "react";
import { config } from "../../shared/config/config";
import { formatDuration } from "./audio/formatDuration";
import { AUDIO_ACCEPT } from "./audio/validateAudioFile";
import type { TakeInput } from "./take/take";
import { useAudioUpload, type UploadState } from "./useAudioUpload";

const BYTES_PER_MB = 1024 * 1024;

interface UploadPanelProps {
  onTake: (input: TakeInput) => void;
}

function describeState(state: UploadState): string {
  switch (state.status) {
    case "idle":
      return "No file chosen yet.";
    case "decoding":
      return `Reading ${state.fileName}…`;
    case "ready":
      return `${state.fileName} is ready. Length ${formatDuration(state.audio.durationSeconds)}.`;
    case "error":
      return state.message;
  }
}

export function UploadPanel({ onTake }: UploadPanelProps) {
  const { state, selectFile } = useAudioUpload();
  const maxMb = Math.round(config.audio.maxUploadBytes / BYTES_PER_MB);

  useEffect(() => {
    if (state.status === "ready") {
      onTake({ source: "upload", label: state.fileName, audio: state.audio });
    }
  }, [state, onTake]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      void selectFile(file);
    }
  }

  return (
    <section className="grid gap-3 rounded-card border border-border bg-surface p-4">
      <label htmlFor="audio-file" className="font-semibold">
        Upload a practice recording
      </label>
      <p className="text-sm text-muted">
        Up to {config.audio.maxSeconds / 60} minutes and {maxMb} MB. The audio stays on your device.
      </p>
      <input
        id="audio-file"
        type="file"
        accept={AUDIO_ACCEPT}
        disabled={state.status === "decoding"}
        onChange={handleChange}
        className="min-h-touch w-full rounded-lg border border-border bg-canvas p-2"
      />
      <p
        role={state.status === "error" ? "alert" : "status"}
        className={state.status === "error" ? "text-bad" : "text-muted"}
      >
        {describeState(state)}
      </p>
    </section>
  );
}
