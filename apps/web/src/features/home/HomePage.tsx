import { Link } from "react-router";
import { config } from "../../shared/config/config";

export function HomePage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">PresentIQ</h1>
      <p className="text-muted">Practice your talk. Get honest feedback.</p>
      <section className="rounded-card border border-border bg-surface p-4">
        <p className="text-sm text-muted">
          Maximum recording length: {config.audio.maxSeconds / 60} minutes
        </p>
        <Link
          to="/practice"
          className="mt-4 inline-flex min-h-touch min-w-touch items-center justify-center rounded-lg bg-accent px-4 font-semibold text-accent-ink"
        >
          Start practice
        </Link>
      </section>
    </div>
  );
}
