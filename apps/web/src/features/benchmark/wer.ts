export interface WerResult {
  errors: number;
  referenceWords: number;
  rate: number | null;
}

export function wordErrorRate(
  reference: readonly string[],
  hypothesis: readonly string[],
): WerResult {
  const referenceWords = reference.length;
  let previous = Array.from({ length: hypothesis.length + 1 }, (_, column) => column);

  for (let row = 1; row <= referenceWords; row += 1) {
    const current = [row];
    for (let column = 1; column <= hypothesis.length; column += 1) {
      const substitutionCost = reference[row - 1] === hypothesis[column - 1] ? 0 : 1;
      current.push(
        Math.min(
          (previous[column] ?? 0) + 1,
          (current[column - 1] ?? 0) + 1,
          (previous[column - 1] ?? 0) + substitutionCost,
        ),
      );
    }
    previous = current;
  }

  const errors = previous[hypothesis.length] ?? 0;
  return { errors, referenceWords, rate: referenceWords === 0 ? null : errors / referenceWords };
}
