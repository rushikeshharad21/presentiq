import { SECONDARY_BUTTON_CLASS } from "../../shared/ui/styles";
import { DeviceCard } from "./DeviceCard";
import { downloadJson, exportFileName, serializeRuns } from "./exportRuns";
import { ModelPanel } from "./ModelPanel";
import { RunPanel } from "./RunPanel";
import { RunResult } from "./RunResult";
import { useBenchmark } from "./useBenchmark";

export function BenchmarkPage() {
  const { model, run, runs, loadModel, runFile } = useBenchmark();

  function handleExport() {
    const now = new Date();
    downloadJson(exportFileName(now), serializeRuns(runs, now.toISOString()));
  }

  return (
    <div className="grid gap-4 pb-8">
      <h1 className="text-2xl font-semibold">Speech benchmark</h1>
      <p className="text-muted">
        Transcription runs on this device. Your audio is never uploaded. Only the model files are
        downloaded.
      </p>
      <DeviceCard />
      <ModelPanel state={model} onLoad={(config) => void loadModel(config)} />
      <RunPanel
        modelReady={model.status === "ready"}
        state={run}
        onRun={(file, language, reference) => void runFile(file, language, reference)}
      />
      <section aria-labelledby="results-title" className="grid gap-3">
        <h2 id="results-title" className="font-semibold">
          3. Results
        </h2>
        {runs.length === 0 ? <p className="text-muted">No runs yet.</p> : null}
        {runs.map((item) => (
          <RunResult key={item.id} run={item} />
        ))}
        <button
          type="button"
          disabled={runs.length === 0}
          onClick={handleExport}
          className={SECONDARY_BUTTON_CLASS}
        >
          Export results as JSON
        </button>
      </section>
    </div>
  );
}
