import { computeAudioMetrics } from "./audioMetrics";
import type { AnalyzeRequest, AnalyzeResponse } from "./workerMessages";

function respond(response: AnalyzeResponse): void {
  self.postMessage(response);
}

self.onmessage = (event: MessageEvent<AnalyzeRequest>) => {
  try {
    const { samples, sampleRate } = event.data;
    respond({ ok: true, metrics: computeAudioMetrics(samples, sampleRate) });
  } catch (error) {
    respond({ ok: false, message: error instanceof Error ? error.message : "Analysis failed" });
  }
};
