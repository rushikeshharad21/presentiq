import {
  DISCOURSE_PHRASES,
  DISCOURSE_WORDS,
  HESITATION_WORDS,
  SECONDS_PER_MINUTE,
} from "./metricsConfig";
import { tokenize } from "./tokens";
import type { FillerSummary } from "./types";

const hesitationSet = new Set(HESITATION_WORDS);
const discourseSet = new Set(DISCOURSE_WORDS);

function matchesPhrase(
  tokens: readonly string[],
  index: number,
  phrase: readonly string[],
): boolean {
  return phrase.every((word, offset) => tokens[index + offset] === word);
}

function findPhrase(tokens: readonly string[], index: number): readonly string[] | null {
  return DISCOURSE_PHRASES.find((phrase) => matchesPhrase(tokens, index, phrase)) ?? null;
}

function increment(counts: Record<string, number>, key: string): void {
  counts[key] = (counts[key] ?? 0) + 1;
}

export function countFillers(text: string): FillerSummary {
  const tokens = tokenize(text);
  const counts: Record<string, number> = {};
  let hesitationTotal = 0;
  let discourseTotal = 0;
  let index = 0;

  while (index < tokens.length) {
    const token = tokens[index] ?? "";
    const phrase = findPhrase(tokens, index);
    if (phrase) {
      increment(counts, phrase.join(" "));
      discourseTotal += 1;
      index += phrase.length;
      continue;
    }
    if (hesitationSet.has(token)) {
      increment(counts, token);
      hesitationTotal += 1;
    } else if (discourseSet.has(token)) {
      increment(counts, token);
      discourseTotal += 1;
    }
    index += 1;
  }

  return { counts, hesitationTotal, discourseTotal };
}

export function candidatesPerMinute(
  summary: FillerSummary,
  durationSeconds: number,
): number | null {
  if (durationSeconds <= 0) {
    return null;
  }
  return (
    (summary.hesitationTotal + summary.discourseTotal) / (durationSeconds / SECONDS_PER_MINUTE)
  );
}
