import { formatDuration } from "./audio/formatDuration";
import { useRecorder, type RecorderState } from "./useRecorder";

function describeState(state: RecorderState): string {
  switch (state.status) {
    case "idle":
      return "Press the button, then speak at your normal pace.";
    case "requesting":
      return "Waiting for microphone permission…";
    case "recording":
      return "Recording. Press stop when you are done.";
    case "processing":
      return "Preparing your recording…";
    case "ready":
      return `Recording ready. Length ${formatDuration(state.audio.durationSeconds)}.`;
    case "error":
      return state.message;
  }
}

export function RecordingPanel() {
  const { state, elapsedSeconds, level, start, stop } = useRecorder();
  const isRecording = state.status === "recording";
  const isBusy = state.status === "requesting" || state.status === "processing";
  const buttonTone = isRecording ? "bg-bad" : "bg-accent";

  return (
    <section className="grid gap-3 rounded-card border border-border bg-surface p-4">
      <h2 className="font-semibold">Record with your microphone</h2>
      <p role="timer" className="font-mono text-3xl">
        {formatDuration(elapsedSeconds)}
      </p>
      <div aria-hidden="true" className="h-2 overflow-hidden rounded bg-canvas">
        <div className="h-2 rounded bg-good" style={{ width: `${Math.round(level * 100)}%` }} />
      </div>
      <button
        type="button"
        disabled={isBusy}
        onClick={isRecording ? stop : () => void start()}
        className={`min-h-touch rounded-lg px-4 font-semibold text-accent-ink disabled:opacity-50 ${buttonTone}`}
      >
        {isRecording ? "Stop recording" : "Start recording"}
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
