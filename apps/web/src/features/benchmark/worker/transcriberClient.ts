import type { LanguageChoice, LoadResult, ModelConfig, TranscribeResult } from "../types";
import type { WorkerEvent, WorkerRequest } from "./messages";
import type { SpeechClient } from "../speechClient";

type Listener = (event: WorkerEvent) => void;

export class TranscriberClient implements SpeechClient {
  private readonly worker = new Worker(new URL("./transcribe.worker.ts", import.meta.url), {
    type: "module",
  });
  private listener: Listener | null = null;

  constructor() {
    this.worker.onmessage = (event: MessageEvent<WorkerEvent>) => this.listener?.(event.data);
    this.worker.onerror = (event) => this.listener?.({ type: "error", message: event.message });
  }

  load(
    config: ModelConfig,
    onDownload: (loaded: number, total: number, file: string) => void,
  ): Promise<LoadResult> {
    return this.request({ type: "load", config }, (event, resolve) => {
      if (event.type === "download") {
        onDownload(event.loaded, event.total, event.file);
      }
      if (event.type === "ready") {
        resolve({ loadMs: event.loadMs, downloadedBytes: event.downloadedBytes });
      }
    });
  }

  transcribe(audio: Float32Array, language: LanguageChoice): Promise<TranscribeResult> {
    return this.request(
      { type: "transcribe", audio, language },
      (event, resolve) => {
        if (event.type === "result") {
          resolve({
            text: event.text,
            words: event.words,
            processMs: event.processMs,
            jsHeapMb: event.jsHeapMb,
          });
        }
      },
      [audio.buffer],
    );
  }

  terminate(): void {
    this.worker.terminate();
  }

  private request<T>(
    message: WorkerRequest,
    onEvent: (event: WorkerEvent, resolve: (value: T) => void) => void,
    transfer: Transferable[] = [],
  ): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      this.listener = (event) => {
        if (event.type === "error") {
          this.listener = null;
          reject(new Error(event.message));
          return;
        }
        onEvent(event, (value) => {
          this.listener = null;
          resolve(value);
        });
      };
      this.worker.postMessage(message, transfer);
    });
  }
}
