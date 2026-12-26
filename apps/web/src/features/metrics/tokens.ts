const NON_WORD = /[^\p{L}\p{M}\p{N}'\s]/gu;

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(NON_WORD, " ")
    .split(/\s+/)
    .filter((token) => token.length > 0);
}
