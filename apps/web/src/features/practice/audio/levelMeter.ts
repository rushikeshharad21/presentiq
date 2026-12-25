import { rmsLevel, toMeterFraction } from "./level";

const FFT_SIZE = 1024;
const UPDATE_INTERVAL_MS = 66;

export function startLevelMeter(
  stream: MediaStream,
  onLevel: (fraction: number) => void,
): () => void {
  const context = new AudioContext();
  void context.resume();
  const analyser = context.createAnalyser();
  analyser.fftSize = FFT_SIZE;
  context.createMediaStreamSource(stream).connect(analyser);

  const buffer = new Float32Array(analyser.fftSize);
  let frameId = 0;
  let lastUpdate = 0;

  const tick = (now: number) => {
    if (now - lastUpdate >= UPDATE_INTERVAL_MS) {
      analyser.getFloatTimeDomainData(buffer);
      onLevel(toMeterFraction(rmsLevel(buffer)));
      lastUpdate = now;
    }
    frameId = requestAnimationFrame(tick);
  };
  frameId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frameId);
    void context.close();
  };
}
