import { useCallback, useEffect, useRef, useState } from "react";
import { config } from "../../shared/config/config";
import { decodeToMono16k } from "../practice/audio/decodeAudio";
import { validateAudioFile } from "../practice/audio/validateAudioFile";
import { buildRun } from "./buildRun";
import { createSpeechClient } from "./createSpeechClient";
import { readDeviceInfo } from "./deviceInfo";
import { formatBytes } from "./format";
import { summarizeDownload, type DownloadFile } from "./runStats";
import type { SpeechClient } from "./speechClient";
import type { BenchmarkRun, LanguageChoice, LoadResult, ModelConfig } from "./types";

export type ModelState =
  | { status: "idle" }
  | { status: "loading"; percent: number; label: string }
  | { status: "ready"; config: ModelConfig; load: LoadResult }
  | { status: "error"; message: string };

export type RunState =
  | { status: "idle" }
  | { status: "running"; fileName: string; step: "decoding" | "transcribing" }
  | { status: "error"; message: string };

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function useBenchmark() {
  const [model, setModel] = useState<ModelState>({ status: "idle" });
  const [run, setRun] = useState<RunState>({ status: "idle" });
  const [runs, setRuns] = useState<BenchmarkRun[]>([]);
  const clientRef = useRef<SpeechClient | null>(null);

  useEffect(
    () => () => {
      clientRef.current?.terminate();
      clientRef.current = null;
    },
    [],
  );

  const loadModel = useCallback(async (modelConfig: ModelConfig) => {
    clientRef.current?.terminate();
    clientRef.current = null;
    setModel({ status: "loading", percent: 0, label: "Starting…" });
    try {
      const client = await createSpeechClient();
      clientRef.current = client;
      const files = new Map<string, DownloadFile>();
      const load = await client.load(modelConfig, (loaded, total, file) => {
        files.set(file, { loaded, total });
        const summary = summarizeDownload(files);
        setModel({
          status: "loading",
          percent: summary.percent,
          label: `Downloading ${formatBytes(summary.loadedBytes)} of ${formatBytes(summary.totalBytes)}`,
        });
      });
      setModel({ status: "ready", config: modelConfig, load });
    } catch (error) {
      clientRef.current?.terminate();
      clientRef.current = null;
      setModel({ status: "error", message: describeError(error) });
    }
  }, []);

  const runFile = useCallback(
    async (file: File, language: LanguageChoice, referenceText: string) => {
      const client = clientRef.current;
      if (model.status !== "ready" || !client) {
        setRun({ status: "error", message: "Load a model first." });
        return;
      }
      const check = validateAudioFile(file, config.audio.maxUploadBytes);
      if (!check.ok) {
        setRun({ status: "error", message: check.message });
        return;
      }
      try {
        setRun({ status: "running", fileName: file.name, step: "decoding" });
        const audio = await decodeToMono16k(file, config.audio.maxSeconds);
        setRun({ status: "running", fileName: file.name, step: "transcribing" });
        const transcription = await client.transcribe(audio.samples.slice(), language);
        const result = buildRun({
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          fileName: file.name,
          audio,
          config: model.config,
          load: model.load,
          transcription,
          referenceText,
          device: readDeviceInfo(),
        });
        setRuns((previous) => [result, ...previous]);
        setRun({ status: "idle" });
      } catch (error) {
        setRun({ status: "error", message: describeError(error) });
      }
    },
    [model],
  );

  return { model, run, runs, loadModel, runFile };
}
