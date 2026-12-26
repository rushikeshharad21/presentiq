import type { AudioMetrics } from "./types";
import type { AnalyzeRequest, AnalyzeResponse } from "./workerMessages";

export interface AudioAnalysis {
  result: Promise<AudioMetrics>;
  cancel: () => void;
}

export function startAudioAnalysis(samples: Float32Array, sampleRate: number): AudioAnalysis {
  const worker = new Worker(new URL("./metrics.worker.ts", import.meta.url), { type: "module" });

  const result = new Promise<AudioMetrics>((resolve, reject) => {
    worker.onmessage = (event: MessageEvent<AnalyzeResponse>) => {
      worker.terminate();
      if (event.data.ok) {
        resolve(event.data.metrics);
      } else {
        reject(new Error(event.data.message));
      }
    };
    worker.onerror = (event) => {
      worker.terminate();
      reject(new Error(event.message));
    };
    const copy = samples.slice();
    const request: AnalyzeRequest = { samples: copy, sampleRate };
    worker.postMessage(request, [copy.buffer]);
  });

  return { result, cancel: () => worker.terminate() };
}
