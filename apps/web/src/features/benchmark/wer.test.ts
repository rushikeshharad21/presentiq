import { describe, expect, it } from "vitest";
import { tokenize } from "../metrics/tokens";
import { wordErrorRate } from "./wer";

describe("wordErrorRate", () => {
  it("is zero for identical text", () => {
    expect(wordErrorRate(tokenize("the cat sat"), tokenize("the cat sat")).rate).toBe(0);
  });

  it("counts a substitution, a deletion and an insertion", () => {
    const result = wordErrorRate(tokenize("the cat sat down"), tokenize("a cat down now"));
    expect(result.errors).toBe(3);
    expect(result.rate).toBe(0.75);
  });

  it("returns null when the reference is empty", () => {
    expect(wordErrorRate([], tokenize("anything")).rate).toBeNull();
  });
});
