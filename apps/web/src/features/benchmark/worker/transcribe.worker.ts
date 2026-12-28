import type { ModelConfig } from "../types";
import { loadTranscriber, transcribe, type DownloadProgress, type Transcriber } from "./asr";
import type { WorkerEvent, WorkerRequest } from "./messages";

interface HeapPerformance {
  memory?: { usedJSHeapSize: number };
}

const BYTES_PER_MB = 1024 * 1024;

let transcriber: Transcriber | null = null;
let activeConfig: ModelConfig | null = null;

function emit(event: WorkerEvent): void {
  self.postMessage(event);
}

function readHeapMb(): number | null {
  const memory = (performance as Performance & HeapPerformance).memory;
  return memory ? memory.usedJSHeapSize / BYTES_PER_MB : null;
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function sumTotals(files: Map<string, DownloadProgress>): number {
  return [...files.values()].reduce((total, file) => total + file.total, 0);
}

async function handleLoad(config: ModelConfig): Promise<void> {
  const files = new Map<string, DownloadProgress>();
  const startedAt = performance.now();
  transcriber = await loadTranscriber(config, (progress) => {
    files.set(progress.file, progress);
    emit({ type: "download", ...progress });
  });
  activeConfig = config;
  emit({ type: "ready", loadMs: performance.now() - startedAt, downloadedBytes: sumTotals(files) });
}

async function handleTranscribe(
  request: Extract<WorkerRequest, { type: "transcribe" }>,
): Promise<void> {
  if (!transcriber || !activeConfig) {
    throw new Error("Load a model before transcribing.");
  }
  const startedAt = performance.now();
  const result = await transcribe(
    transcriber,
    activeConfig.modelId,
    request.audio,
    request.language,
  );
  emit({
    type: "result",
    text: result.text,
    words: result.words,
    processMs: performance.now() - startedAt,
    jsHeapMb: readHeapMb(),
  });
}

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const request = event.data;
  const task = request.type === "load" ? handleLoad(request.config) : handleTranscribe(request);
  task.catch((error: unknown) => emit({ type: "error", message: describeError(error) }));
};
