const PERCENT = 100;

export function formatSeconds(value: number): string {
  return `${value.toFixed(1)} s`;
}

export function formatPercent(fraction: number | null): string {
  return fraction === null ? "n/a" : `${Math.round(fraction * PERCENT)}%`;
}

export function formatRate(value: number | null): string {
  return value === null ? "n/a" : value.toFixed(1);
}
