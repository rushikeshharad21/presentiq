const TICK_INTERVAL_MS = 250;
const MS_PER_SECOND = 1000;

export function startTimer(onTick: (elapsedSeconds: number) => void): () => void {
  const startedAt = performance.now();
  const intervalId = window.setInterval(() => {
    onTick((performance.now() - startedAt) / MS_PER_SECOND);
  }, TICK_INTERVAL_MS);
  return () => window.clearInterval(intervalId);
}
