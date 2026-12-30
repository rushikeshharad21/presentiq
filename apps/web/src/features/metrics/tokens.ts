import { HESITATION_WORDS } from "./metricsConfig";

const NON_WORD = /[^\p{L}\p{M}\p{N}'\s]/gu;
const hesitationSet = new Set(HESITATION_WORDS);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(NON_WORD, " ")
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

export function removeHesitations(tokens: readonly string[]): string[] {
  return tokens.filter((token) => !hesitationSet.has(token));
}
