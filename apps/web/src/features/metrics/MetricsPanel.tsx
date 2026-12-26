import { formatPercent, formatRate, formatSeconds } from "./formatMetrics";
import {
  MIN_PAUSE_SECONDS,
  NOISE_FLOOR_PERCENTILE,
  SILENCE_CEILING_DB,
  SILENCE_FLOOR_DB,
  SILENCE_MARGIN_DB,
} from "./metricsConfig";
import type { AudioMetrics } from "./types";
import { useAudioMetrics } from "./useAudioMetrics";

interface MetricsPanelProps {
  samples: Float32Array;
  sampleRate: number;
}

const PERCENT = 100;

function metricTiles(metrics: AudioMetrics): { label: string; value: string }[] {
  return [
    { label: "Talk time", value: formatPercent(metrics.speakingRatio) },
    { label: `Pauses over ${MIN_PAUSE_SECONDS} s`, value: String(metrics.pauseCount) },
    { label: "Longest pause", value: formatSeconds(metrics.longestPauseSeconds) },
    { label: "Pauses per minute", value: formatRate(metrics.pausesPerMinute) },
  ];
}

export function MetricsPanel({ samples, sampleRate }: MetricsPanelProps) {
  const state = useAudioMetrics(samples, sampleRate);

  return (
    <section
      aria-labelledby="audio-metrics-title"
      className="grid gap-3 rounded-card border border-border bg-surface p-4"
    >
      <h2 id="audio-metrics-title" className="font-semibold">
        Audio metrics
      </h2>

      {state.status === "computing" ? (
        <p role="status" className="text-muted">
          Analysing your audio…
        </p>
      ) : null}

      {state.status === "error" ? (
        <p role="alert" className="text-bad">
          {state.message}
        </p>
      ) : null}

      {state.status === "ready" ? (
        <dl className="grid grid-cols-2 gap-3">
          {metricTiles(state.metrics).map((tile) => (
            <div key={tile.label} className="rounded-lg bg-canvas p-3">
              <dt className="text-sm text-muted">{tile.label}</dt>
              <dd className="mt-1 text-xl font-semibold">{tile.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <p className="text-sm text-muted">
        Speaking pace and filler words need a transcript, which comes in the next phase.
      </p>

      <details className="text-sm text-muted">
        <summary className="flex min-h-touch cursor-pointer items-center">
          How these are measured
        </summary>
        <ul className="grid gap-2 pb-2">
          <li>
            A silence is a stretch of at least {MIN_PAUSE_SECONDS} seconds quieter than a level that
            adapts to your room: the {Math.round(NOISE_FLOOR_PERCENTILE * PERCENT)}th percentile
            loudness plus {SILENCE_MARGIN_DB} dB, kept between {SILENCE_FLOOR_DB} and{" "}
            {SILENCE_CEILING_DB} dBFS.
          </li>
          <li>A pause is a silence that is not at the very start or end of the recording.</li>
          <li>Talk time is the non-silent seconds divided by the total seconds.</li>
          <li>Pauses per minute is the pause count divided by the length in minutes.</li>
          <li>
            These come from the audio signal alone. Background noise or a very quiet voice can
            change them.
          </li>
        </ul>
      </details>
    </section>
  );
}
