import type { BenchmarkRun } from "./types";

export function serializeRuns(runs: readonly BenchmarkRun[], exportedAt: string): string {
  return JSON.stringify({ exportedAt, runs }, null, 2);
}

export function exportFileName(now: Date): string {
  const stamp = now.toISOString().slice(0, 19).replace(/:/g, "-");
  return `presentiq-benchmark-${stamp}.json`;
}

export function downloadJson(fileName: string, content: string): void {
  const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
