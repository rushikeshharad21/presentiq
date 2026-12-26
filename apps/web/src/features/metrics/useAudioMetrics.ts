import { useEffect, useState } from "react";
import { startAudioAnalysis } from "./startAudioAnalysis";
import type { AudioMetrics } from "./types";

export type MetricsState =
  | { status: "computing" }
  | { status: "ready"; metrics: AudioMetrics }
  | { status: "error"; message: string };

type SettledState = Exclude<MetricsState, { status: "computing" }>;

interface Settled {
  samples: Float32Array;
  state: SettledState;
}

const COMPUTING: MetricsState = { status: "computing" };
const FAILURE_MESSAGE = "The audio could not be analysed. Try recording or uploading it again.";

export function useAudioMetrics(samples: Float32Array, sampleRate: number): MetricsState {
  const [settled, setSettled] = useState<Settled | null>(null);

  useEffect(() => {
    const analysis = startAudioAnalysis(samples, sampleRate);
    let active = true;

    analysis.result
      .then((metrics) => {
        if (active) {
          setSettled({ samples, state: { status: "ready", metrics } });
        }
      })
      .catch(() => {
        if (active) {
          setSettled({ samples, state: { status: "error", message: FAILURE_MESSAGE } });
        }
      });

    return () => {
      active = false;
      analysis.cancel();
    };
  }, [samples, sampleRate]);

  return settled && settled.samples === samples ? settled.state : COMPUTING;
}
