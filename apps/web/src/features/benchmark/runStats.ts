import { MS_PER_SECOND } from "./benchmarkConfig";

export interface DownloadFile {
  loaded: number;
  total: number;
}

export interface DownloadSummary {
  loadedBytes: number;
  totalBytes: number;
  percent: number;
}

export function realTimeFactor(processMs: number, audioSeconds: number): number | null {
  if (audioSeconds <= 0) {
    return null;
  }
  return processMs / MS_PER_SECOND / audioSeconds;
}

export function summarizeDownload(files: ReadonlyMap<string, DownloadFile>): DownloadSummary {
  let loadedBytes = 0;
  let totalBytes = 0;
  for (const file of files.values()) {
    loadedBytes += file.loaded;
    totalBytes += file.total;
  }
  const percent = totalBytes === 0 ? 0 : (loadedBytes / totalBytes) * 100;
  return { loadedBytes, totalBytes, percent };
}
