import { describe, expect, it } from "vitest";
import { buildRun } from "./buildRun";
import { exportFileName, serializeRuns } from "./exportRuns";
import { sampleRunInput } from "./testFixtures";

describe("exportRuns", () => {
  it("wraps the runs with the export time", () => {
    const run = buildRun(sampleRunInput(""));
    const parsed: unknown = JSON.parse(serializeRuns([run], "2026-12-28T10:00:00.000Z"));
    expect(parsed).toMatchObject({
      exportedAt: "2026-12-28T10:00:00.000Z",
      runs: [{ id: "run-1" }],
    });
  });

  it("builds a file name without characters Windows rejects", () => {
    expect(exportFileName(new Date("2026-12-28T10:05:09.123Z"))).toBe(
      "presentiq-benchmark-2026-12-28T10-05-09.json",
    );
  });
});
