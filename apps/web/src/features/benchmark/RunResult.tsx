import { formatPercent, formatRate, formatSeconds } from "../metrics/formatMetrics";
import { formatBytes, formatFactor, formatMs } from "./format";
import type { BenchmarkRun } from "./types";

interface Row {
  label: string;
  value: string;
}

function referenceRows(run: BenchmarkRun): Row[] {
  if (!run.reference) {
    return [];
  }
  return [
    {
      label: "Word error rate, hesitations ignored",
      value: formatPercent(run.reference.normalizedWer),
    },
    { label: "Word error rate, word for word", value: formatPercent(run.reference.verbatimWer) },
    {
      label: "Hesitations captured vs reference",
      value: formatRate(run.reference.hesitationRatio),
    },
    {
      label: "Discourse markers captured vs reference",
      value: formatRate(run.reference.discourseRatio),
    },
  ];
}

function rowsFor(run: BenchmarkRun): Row[] {
  return [
    { label: "Model", value: `${run.config.modelId} (${run.config.device}, ${run.config.dtype})` },
    { label: "Audio length", value: formatSeconds(run.audioSeconds) },
    { label: "Model download", value: formatBytes(run.downloadedBytes) },
    { label: "Model load", value: formatMs(run.loadMs) },
    { label: "Processing time", value: formatMs(run.processMs) },
    { label: "Speed (processing time ÷ audio length)", value: formatFactor(run.realTimeFactor) },
    {
      label: "JS memory, excludes WASM",
      value: run.jsHeapMb === null ? "n/a" : `${run.jsHeapMb.toFixed(0)} MB`,
    },
    { label: "Words", value: String(run.wordCount) },
    { label: "Pace overall (words per minute)", value: formatRate(run.wordsPerMinuteOverall) },
    {
      label: "Pace while speaking (words per minute)",
      value: formatRate(run.wordsPerMinuteSpeaking),
    },
    { label: "Pauses from audio", value: String(run.audioPauseCount) },
    { label: "Pauses from word gaps", value: String(run.wordGapPauseCount) },
    {
      label: "Word-gap pauses confirmed by audio",
      value: formatPercent(run.pauseAgreement.precision),
    },
    { label: "Audio pauses found in word gaps", value: formatPercent(run.pauseAgreement.recall) },
    { label: "Hesitations found", value: String(run.fillers.hesitationTotal) },
    { label: "Discourse markers found", value: String(run.fillers.discourseTotal) },
    ...referenceRows(run),
  ];
}

export function RunResult({ run }: { run: BenchmarkRun }) {
  return (
    <section
      aria-label={`Result for ${run.fileName}`}
      className="grid gap-3 rounded-card border border-border bg-surface p-4"
    >
      <h3 className="break-all font-semibold">{run.fileName}</h3>
      <dl className="grid gap-2 text-sm">
        {rowsFor(run).map((row) => (
          <div key={row.label} className="grid grid-cols-2 gap-2">
            <dt className="text-muted">{row.label}</dt>
            <dd className="break-words">{row.value}</dd>
          </div>
        ))}
      </dl>
      <h4 className="text-sm text-muted">Transcript</h4>
      <p className="whitespace-pre-wrap break-words text-sm">{run.text || "(empty)"}</p>
    </section>
  );
}
