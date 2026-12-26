export interface Pause {
  start: number;
  end: number;
  duration: number;
}

export interface AudioMetrics {
  formulaVersion: string;
  durationSeconds: number;
  speakingSeconds: number;
  speakingRatio: number | null;
  pauses: Pause[];
  pauseCount: number;
  totalPauseSeconds: number;
  longestPauseSeconds: number;
  pausesPerMinute: number | null;
  thresholdDb: number;
}

export interface WordTiming {
  text: string;
  start: number;
  end: number;
}

export interface PacePoint {
  start: number;
  end: number;
  wpm: number;
}

export interface TranscriptMetrics {
  wordCount: number;
  wordsPerMinuteOverall: number | null;
  wordsPerMinuteSpeaking: number | null;
  paceSeries: PacePoint[];
}

export interface FillerSummary {
  counts: Record<string, number>;
  hesitationTotal: number;
  discourseTotal: number;
}
