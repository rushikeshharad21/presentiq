import { config } from "../shared/config/config";
export function App() {
  return (
    <main className="mx-auto grid max-w-2xl gap-4 p-4">
      <h1 className="text-2xl font-semibold">PresentIQ</h1>
      <p className="text-muted">Practice your talk. Get honest feedback.</p>
      <section className="rounded-card border border-border bg-surface p-4">
        <p className="text-sm text-muted">Tokens check</p>
        <p className="text-sm text-muted">token </p>
        <p className="text-sm text-muted">
          Maximum recording length: {config.audio.maxSeconds / 60} minutes
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded bg-good px-2 py-1 text-sm text-accent-ink">good</span>
          <span className="rounded bg-warn px-2 py-1 text-sm text-accent-ink">warn</span>
          <span className="rounded bg-bad px-2 py-1 text-sm text-accent-ink">bad</span>
        </div>
        <button
          type="button"
          className="mt-4 min-h-touch min-w-touch rounded-lg bg-accent px-4 font-semibold text-accent-ink"
        >
          Start practice
        </button>
      </section>
    </main>
  );
}
