import { computeAudioMetrics } from "../metrics/audioMetrics";
import { countFillers } from "../metrics/fillers";
import { pauseAgreement, wordGapPauses } from "../metrics/pauseAgreement";
import { computeTranscriptMetrics } from "../metrics/transcriptMetrics";
import { TARGET_SAMPLE_RATE, type DecodedAudio } from "../practice/audio/decodeAudio";
import { compareToReference } from "./compareToReference";
import { realTimeFactor } from "./runStats";
import type { BenchmarkRun, DeviceInfo, LoadResult, ModelConfig, TranscribeResult } from "./types";

export interface BuildRunInput {
  id: string;
  createdAt: string;
  fileName: string;
  audio: DecodedAudio;
  config: ModelConfig;
  load: LoadResult;
  transcription: TranscribeResult;
  referenceText: string;
  device: DeviceInfo;
}

export function buildRun(input: BuildRunInput): BenchmarkRun {
  const audioMetrics = computeAudioMetrics(input.audio.samples, TARGET_SAMPLE_RATE);
  const gaps = wordGapPauses(input.transcription.words);
  const fillers = countFillers(input.transcription.text);
  const transcript = computeTranscriptMetrics(
    input.transcription.words,
    audioMetrics.durationSeconds,
    audioMetrics.speakingSeconds,
  );
  const reference = input.referenceText.trim();

  return {
    id: input.id,
    createdAt: input.createdAt,
    fileName: input.fileName,
    audioSeconds: audioMetrics.durationSeconds,
    config: input.config,
    loadMs: input.load.loadMs,
    downloadedBytes: input.load.downloadedBytes,
    processMs: input.transcription.processMs,
    realTimeFactor: realTimeFactor(input.transcription.processMs, audioMetrics.durationSeconds),
    jsHeapMb: input.transcription.jsHeapMb,
    text: input.transcription.text,
    wordCount: transcript.wordCount,
    wordsPerMinuteOverall: transcript.wordsPerMinuteOverall,
    wordsPerMinuteSpeaking: transcript.wordsPerMinuteSpeaking,
    audioPauseCount: audioMetrics.pauseCount,
    wordGapPauseCount: gaps.length,
    pauseAgreement: pauseAgreement(audioMetrics.pauses, gaps),
    fillers,
    reference: reference ? compareToReference(reference, input.transcription.text, fillers) : null,
    device: input.device,
  };
}
