import { useMemo } from "react";
import { config } from "../../shared/config/config";
import { formatDuration } from "./audio/formatDuration";
import { assessTake, describeIssue } from "./take/assessTake";
import type { Take } from "./take/take";

interface TakeSummaryProps {
  take: Take;
  onDiscard: () => void;
}

const SOURCE_LABELS = { recording: "Recorded", upload: "Uploaded" } as const;

export function TakeSummary({ take, onDiscard }: TakeSummaryProps) {
  const issues = useMemo(() => assessTake(take.audio, config.audio.minSeconds), [take]);

  return (
    <section className="grid gap-3 rounded-card border border-accent bg-surface p-4">
      <h2 className="font-semibold">Current take</h2>
      <p className="text-muted">
        {SOURCE_LABELS[take.source]}: {take.label}. Length{" "}
        {formatDuration(take.audio.durationSeconds)}.
      </p>
      {issues.length > 0 ? (
        <ul className="grid gap-1 text-warn">
          {issues.map((issue) => (
            <li key={issue.kind}>{describeIssue(issue)}</li>
          ))}
        </ul>
      ) : null}
      <button
        type="button"
        onClick={onDiscard}
        className="min-h-touch rounded-lg border border-border px-4 font-semibold"
      >
        Discard take
      </button>
    </section>
  );
}
