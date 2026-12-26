import { RecordingPanel } from "./RecordingPanel";
import { TakeSummary } from "./TakeSummary";
import { UploadPanel } from "./UploadPanel";
import { useTake } from "./useTake";

export function PracticePage() {
  const { take, resetCount, acceptTake, discardTake } = useTake();

  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Practice</h1>
      {take ? <TakeSummary take={take} onDiscard={discardTake} /> : null}
      <RecordingPanel key={`record-${resetCount}`} onTake={acceptTake} />
      <UploadPanel key={`upload-${resetCount}`} onTake={acceptTake} />
    </div>
  );
}
