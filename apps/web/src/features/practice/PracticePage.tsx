import { RecordingPanel } from "./RecordingPanel";
import { UploadPanel } from "./UploadPanel";

export function PracticePage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Practice</h1>
      <RecordingPanel />
      <UploadPanel />
    </div>
  );
}
