import { BYTES_PER_MB, MS_PER_SECOND } from "./benchmarkConfig";

export function formatBytes(bytes: number): string {
  return `${(Math.max(0, bytes) / BYTES_PER_MB).toFixed(1)} MB`;
}

export function formatMs(milliseconds: number): string {
  return `${(milliseconds / MS_PER_SECOND).toFixed(1)} s`;
}

export function formatFactor(factor: number | null): string {
  return factor === null ? "n/a" : factor.toFixed(2);
}
