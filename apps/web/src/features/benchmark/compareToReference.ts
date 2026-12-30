import { countFillers } from "../metrics/fillers";
import { removeHesitations, tokenize } from "../metrics/tokens";
import type { FillerSummary } from "../metrics/types";
import type { ReferenceComparison } from "./types";
import { wordErrorRate } from "./wer";

function ratio(measured: number, expected: number): number | null {
  return expected === 0 ? null : measured / expected;
}

export function compareToReference(
  referenceText: string,
  hypothesisText: string,
  hypothesisFillers: FillerSummary,
): ReferenceComparison {
  const referenceTokens = tokenize(referenceText);
  const hypothesisTokens = tokenize(hypothesisText);
  const referenceFillers = countFillers(referenceText);

  return {
    normalizedWer: wordErrorRate(
      removeHesitations(referenceTokens),
      removeHesitations(hypothesisTokens),
    ).rate,
    verbatimWer: wordErrorRate(referenceTokens, hypothesisTokens).rate,
    referenceWordCount: referenceTokens.length,
    hesitationRatio: ratio(hypothesisFillers.hesitationTotal, referenceFillers.hesitationTotal),
    discourseRatio: ratio(hypothesisFillers.discourseTotal, referenceFillers.discourseTotal),
  };
}
