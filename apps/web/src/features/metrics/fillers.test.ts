import { describe, expect, it } from "vitest";
import { candidatesPerMinute, countFillers } from "./fillers";

describe("countFillers", () => {
  it("separates hesitations from discourse markers", () => {
    const summary = countFillers("Um, basically we, uh, like, matlab we start");
    expect(summary.hesitationTotal).toBe(2);
    expect(summary.discourseTotal).toBe(3);
    expect(summary.counts["matlab"]).toBe(1);
  });

  it("counts multi-word phrases once", () => {
    const summary = countFillers("You know, it is kind of simple, you know");
    expect(summary.counts["you know"]).toBe(2);
    expect(summary.counts["kind of"]).toBe(1);
    expect(summary.discourseTotal).toBe(3);
  });

  it("returns zeros for clean text", () => {
    expect(countFillers("We shipped the release on Monday")).toEqual({
      counts: {},
      hesitationTotal: 0,
      discourseTotal: 0,
    });
  });

  it("keeps Devanagari words intact", () => {
    expect(countFillers("हम मतलब शुरू करते हैं").discourseTotal).toBe(0);
  });
});

describe("candidatesPerMinute", () => {
  it("divides all candidates by minutes", () => {
    const summary = countFillers("um like uh basically");
    expect(candidatesPerMinute(summary, 120)).toBe(2);
  });

  it("returns null for zero duration", () => {
    expect(candidatesPerMinute(countFillers("um"), 0)).toBeNull();
  });
});
