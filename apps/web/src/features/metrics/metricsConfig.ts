export const METRICS_FORMULA_VERSION = "1";

export const MIN_PAUSE_SECONDS = 0.5;
export const SILENCE_FRAME_MS = 30;
export const SILENCE_MARGIN_DB = 9;
export const SILENCE_FLOOR_DB = -60;
export const SILENCE_CEILING_DB = -35;
export const NOISE_FLOOR_PERCENTILE = 0.1;
export const PACE_WINDOW_SECONDS = 10;
export const SECONDS_PER_MINUTE = 60;

export const HESITATION_WORDS: readonly string[] = [
  "um",
  "umm",
  "uh",
  "uhh",
  "er",
  "erm",
  "hmm",
  "mm",
  "ah",
];
export const DISCOURSE_WORDS: readonly string[] = [
  "like",
  "basically",
  "actually",
  "literally",
  "matlab",
  "yaar",
];
export const DISCOURSE_PHRASES: readonly (readonly string[])[] = [
  ["you", "know"],
  ["i", "mean"],
  ["kind", "of"],
  ["sort", "of"],
];
