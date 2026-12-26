import type { DecodedAudio } from "../audio/decodeAudio";

const QUIET_PEAK_THRESHOLD = 0.02;

export type TakeIssue = { kind: "too-short"; minSeconds: number } | { kind: "too-quiet" };

function peakAmplitude(samples: Float32Array): number {
  let peak = 0;
  for (const sample of samples) {
    const magnitude = Math.abs(sample);
    if (magnitude > peak) {
      peak = magnitude;
    }
  }
  return peak;
}

export function assessTake(audio: DecodedAudio, minSeconds: number): TakeIssue[] {
  const issues: TakeIssue[] = [];
  if (audio.durationSeconds < minSeconds) {
    issues.push({ kind: "too-short", minSeconds });
  }
  if (peakAmplitude(audio.samples) < QUIET_PEAK_THRESHOLD) {
    issues.push({ kind: "too-quiet" });
  }
  return issues;
}

export function describeIssue(issue: TakeIssue): string {
  switch (issue.kind) {
    case "too-short":
      return `This take is shorter than ${issue.minSeconds} seconds. Pace and pause numbers are unreliable on very short takes.`;
    case "too-quiet":
      return "This take is very quiet. Check that the right microphone is selected, or move closer to it.";
  }
}
